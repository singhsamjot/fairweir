package fairweir.gateway

import com.typesafe.config.{Config as Hocon, ConfigException, ConfigFactory, ConfigUtil}
import fairweir.core.{Limits, TenantPolicy}

import java.net.URI
import java.nio.file.{Files, Path}
import scala.concurrent.duration.*
import scala.jdk.CollectionConverters.*

final case class Address(host: String, port: Int)

final case class TenantConfig(name: String, apiKey: String, policy: TenantPolicy)

/** One upstream quota and the models that draw from it. A model ending in `*` is a prefix. */
final case class PoolConfig(name: String, models: Vector[String], limits: Limits):
  def serves(model: String): Boolean = models.exists { pattern =>
    if pattern.endsWith("*") then model.startsWith(pattern.dropRight(1)) else model == pattern
  }

final case class GatewayConfig(
    listen: Address,
    admin: Option[Address],
    upstream: URI,
    upstreamKey: Option[String],
    responseTimeout: FiniteDuration,
    maxAttempts: Int,
    maxBodyBytes: Int,
    tenants: Vector[TenantConfig],
    pools: Vector[PoolConfig]
)

final class InvalidConfig(message: String) extends Exception(message)

object GatewayConfig:
  private val MinKeyLength = 16
  private val Sections = Set("tenant-defaults", "tenants", "pools")
  private val PolicyKeys = Set("weight", "max-queued", "max-wait")
  private val PoolKeys =
    Set("models", "tokens-per-minute", "requests-per-minute", "max-concurrent", "burst", "cushion")

  def load(path: Path): GatewayConfig =
    if !Files.isReadable(path) then throw InvalidConfig(s"cannot read $path")
    parsing(ConfigFactory.parseFile(path.toFile))

  def parse(text: String): GatewayConfig = parsing(ConfigFactory.parseString(text))

  private def parsing(raw: => Hocon): GatewayConfig =
    try
      val root = raw.withFallback(ConfigFactory.parseResources("defaults.conf")).resolve()
      validated(read(root))
    catch
      case e: ConfigException          => throw InvalidConfig(e.getMessage)
      case e: IllegalArgumentException => throw InvalidConfig(e.getMessage)

  private def read(root: Hocon): GatewayConfig =
    rejectUnknown(root, "", Set("listen", "admin", "upstream", "max-body-size") ++ Sections)
    rejectUnknown(root, "listen", Set("host", "port"))
    rejectUnknown(root, "admin", Set("enabled", "host", "port"))
    rejectUnknown(
      root,
      "upstream",
      Set("base-url", "api-key", "response-timeout", "max-attempts")
    )
    rejectUnknown(root, "tenant-defaults", PolicyKeys)
    entries(root, "tenants")((name, _) =>
      rejectUnknown(root, entryPath("tenants", name), PolicyKeys + "api-key")
    )
    entries(root, "pools")((name, _) => rejectUnknown(root, entryPath("pools", name), PoolKeys))

    val defaults = root.getConfig("tenant-defaults")
    GatewayConfig(
      listen = address(root.getConfig("listen")),
      admin = Option.when(root.getBoolean("admin.enabled"))(address(root.getConfig("admin"))),
      upstream = URI.create(root.getString("upstream.base-url").stripSuffix("/")),
      upstreamKey = optional(root, "upstream.api-key")(_.getString(_)).filter(_.nonEmpty),
      responseTimeout = root.getDuration("upstream.response-timeout").toMillis.millis,
      maxAttempts = root.getInt("upstream.max-attempts"),
      maxBodyBytes = math.toIntExact(root.getBytes("max-body-size")),
      tenants = entries(root, "tenants")((name, c) => tenant(name, c.withFallback(defaults))),
      pools = entries(root, "pools")(pool)
    )

  private def address(c: Hocon) = Address(c.getString("host"), c.getInt("port"))

  private def tenant(name: String, c: Hocon) = TenantConfig(
    name,
    c.getString("api-key"),
    TenantPolicy(c.getDouble("weight"), c.getInt("max-queued"), c.getDuration("max-wait").toMillis)
  )

  private def pool(name: String, c: Hocon) = PoolConfig(
    name,
    c.getStringList("models").asScala.toVector,
    Limits(
      tokensPerMinute = optional(c, "tokens-per-minute")(_.getDouble(_)),
      requestsPerMinute = optional(c, "requests-per-minute")(_.getDouble(_)),
      maxConcurrent = optional(c, "max-concurrent")(_.getInt(_)),
      burstSeconds = optional(c, "burst")(_.getDuration(_).toMillis / 1000.0).getOrElse(60.0),
      cushion = optional(c, "cushion")(_.getDouble(_)).getOrElse(0.1)
    )
  )

  private def optional[A](c: Hocon, path: String)(get: (Hocon, String) => A): Option[A] =
    Option.when(c.hasPath(path))(get(c, path))

  private def entries[A](root: Hocon, path: String)(read: (String, Hocon) => A): Vector[A] =
    root
      .getObject(path)
      .keySet
      .asScala
      .toVector
      .sorted
      .map(name => read(name, root.getConfig(entryPath(path, name))))

  private def entryPath(section: String, name: String) =
    s"$section.${ConfigUtil.quoteString(name)}"

  /** A misspelt weight would otherwise be ignored, and the shares would silently be wrong. */
  private def rejectUnknown(root: Hocon, path: String, known: Set[String]): Unit =
    val section = if path.isEmpty then root else root.getConfig(path)
    section.root.keySet.asScala.toVector.sorted.find(!known(_)).foreach { key =>
      val where = if path.isEmpty then "" else s" in $path"
      throw InvalidConfig(
        s"unknown setting $key$where; known: ${known.toVector.sorted.mkString(", ")}"
      )
    }

  private def validated(c: GatewayConfig): GatewayConfig =
    val keys = c.tenants.map(_.apiKey)
    val problems = Vector(
      Option.when(c.tenants.isEmpty)("add at least one entry under tenants"),
      Option.when(c.pools.isEmpty)("add at least one entry under pools"),
      Option.when(keys.distinct.size != keys.size)("two tenants have the same api-key"),
      c.tenants
        .find(_.apiKey.length < MinKeyLength)
        .map(t => s"tenants.${t.name}.api-key must have at least $MinKeyLength characters"),
      c.pools.find(_.models.isEmpty).map(p => s"pools.${p.name}.models is empty"),
      Option.when(!Set("http", "https")(c.upstream.getScheme) || c.upstream.getHost == null)(
        "upstream.base-url must be an http or https URL"
      ),
      Option.when(c.maxAttempts < 1)("upstream.max-attempts must be at least 1")
    ).flatten
    if problems.nonEmpty then throw InvalidConfig(problems.mkString("; "))
    c
