package fairweir.gateway

import munit.FunSuite

class ConfigSuite extends FunSuite:
  private val minimal =
    """upstream.base-url = "https://api.example.com/"
      |tenants { chat { api-key = "chat-key-0123456789", weight = 3 }, batch { api-key = "batch-key-0123456789" } }
      |pools { main { models = ["gpt-*", "exact"], tokens-per-minute = 1000 } }
      |""".stripMargin

  private def problem(text: String) = intercept[InvalidConfig](GatewayConfig.parse(text)).getMessage

  test("fills in safe defaults"):
    val config = GatewayConfig.parse(minimal)
    assertEquals(config.listen, Address("127.0.0.1", 8080))
    assertEquals(config.admin, Some(Address("127.0.0.1", 9090)))
    assertEquals(config.upstream.toString, "https://api.example.com")
    assertEquals(
      config.tenants.map(t => t.name -> t.policy.weight),
      Vector("batch" -> 1.0, "chat" -> 3.0)
    )
    assertEquals(config.pools.head.limits.cushion, 0.1)

  test("matches models exactly or by prefix"):
    val pool = GatewayConfig.parse(minimal).pools.head
    assert(pool.serves("gpt-5") && pool.serves("exact"))
    assert(!pool.serves("exact-2") && !pool.serves("other"))

  test("names may contain dots"):
    val config =
      GatewayConfig.parse(minimal + """tenants."team.a".api-key = "team-a-key-0123456789"""")
    assert(config.tenants.exists(_.name == "team.a"))

  test("explains what is wrong"):
    assert(problem("").contains("upstream"))
    assert(problem("""upstream.base-url = "https://a"""").contains("tenants"))
    assert(problem(minimal + """tenants.chat.api-key = "short"""").contains("at least 16"))
    assert(
      problem(minimal + """tenants.chat.api-key = "batch-key-0123456789"""").contains(
        "same api-key"
      )
    )
    assert(problem(minimal + "tenants.chat.weight = 0").contains("weight must be positive"))
    assert(problem(minimal + """upstream.base-url = "ftp://a"""").contains("http"))
    assert(problem(minimal + "pools.main.tokens-per-minute = null").contains("at least one of"))
    assert(
      problem(minimal + "tenants.chat.api-key = ${FAIRWEIR_TEST_UNSET}").contains(
        "FAIRWEIR_TEST_UNSET"
      )
    )

  test("rejects settings it does not know, so a typo cannot change the shares"):
    assert(problem(minimal + "tenants.chat.wieght = 5").contains("unknown setting wieght"))
    assert(problem(minimal + "tenant-defaults.wait = 5s").contains("unknown setting wait"))
    assert(problem(minimal + "pools.main.tpm = 5").contains("unknown setting tpm"))
    assert(problem(minimal + "limits = {}").contains("unknown setting limits"))

  test("a summary never contains a key"):
    val config = GatewayConfig.parse(minimal + """upstream.api-key = "upstream-secret"""")
    val text = Main.describe(config)
    assert(!text.contains("key-0123456789") && !text.contains("upstream-secret"), text)
    assert(text.contains("chat: at least 75%"), text)
