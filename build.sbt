import org.scalajs.linker.interface.ModuleKind
import sbtcrossproject.CrossPlugin.autoImport.{crossProject, CrossType}

ThisBuild / version := "0.1.1"
ThisBuild / scalaVersion := "3.9.0"
ThisBuild / organization := "io.github.singhsamjot"
ThisBuild / licenses := List("MIT" -> url("https://opensource.org/license/mit"))
ThisBuild / homepage := Some(url("https://github.com/singhsamjot/fairweir"))
ThisBuild / scalacOptions ++= Seq(
  "-deprecation",
  "-feature",
  "-unchecked",
  "-Wunused:all",
  "-Werror"
)

lazy val site = taskKey[File]("Builds the browser lab into site/")

lazy val testDependencies = Def.setting(
  Seq(
    "org.scalameta" %%% "munit" % "1.3.7" % Test,
    "org.scalameta" %%% "munit-scalacheck" % "1.3.1" % Test
  )
)

lazy val core = crossProject(JVMPlatform, JSPlatform)
  .crossType(CrossType.Pure)
  .in(file("modules/core"))
  .settings(name := "fairweir-core", libraryDependencies ++= testDependencies.value)

lazy val gateway = project
  .in(file("modules/gateway"))
  .dependsOn(core.jvm)
  .settings(
    name := "fairweir",
    libraryDependencies ++= Seq(
      "com.lihaoyi" %% "ujson" % "4.4.3",
      "com.typesafe" % "config" % "1.4.10"
    ) ++ testDependencies.value,
    Compile / mainClass := Some("fairweir.gateway.Main"),
    Compile / packageBin / packageOptions += Package.ManifestAttributes(
      "Implementation-Version" -> version.value
    ),
    Test / fork := true,
    run / fork := true,
    assembly / mainClass := Some("fairweir.gateway.Main"),
    assembly / assemblyJarName := "fairweir.jar",
    assembly / packageOptions += Package.ManifestAttributes(
      "Implementation-Version" -> version.value
    ),
    assembly / assemblyMergeStrategy := {
      case PathList("META-INF", "versions", _, "module-info.class") => MergeStrategy.discard
      case "module-info.class"                                      => MergeStrategy.discard
      case other => (assembly / assemblyMergeStrategy).value(other)
    }
  )

lazy val lab = project
  .in(file("modules/lab"))
  .enablePlugins(ScalaJSPlugin)
  .dependsOn(core.js)
  .settings(
    name := "fairweir-lab",
    libraryDependencies += "org.scala-js" %%% "scalajs-dom" % "2.8.1",
    scalaJSUseMainModuleInitializer := true,
    scalaJSLinkerConfig ~= (_.withModuleKind(ModuleKind.NoModule)),
    site := {
      val linked = (Compile / fullLinkJS).value
      val js = (Compile / fullLinkJS / scalaJSLinkerOutputDirectory).value / "main.js"
      val out = (ThisBuild / baseDirectory).value / "site"
      IO.delete(out)
      IO.copyDirectory(baseDirectory.value / "web", out)
      IO.copyFile(js, out / "main.js")
      IO.touch(out / ".nojekyll")
      streams.value.log.info(s"Lab written to $out (${linked.data.publicModules.size} module)")
      out
    }
  )

lazy val root = project
  .in(file("."))
  .aggregate(core.jvm, core.js, gateway, lab)
  .settings(name := "fairweir-root", publish / skip := true)
