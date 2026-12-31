package fairweir.sim

import munit.FunSuite

class SimulationSuite extends FunSuite:
  private val results = Simulation.compare(Scenario()).map(r => r.strategy -> r).toMap
  private val direct = results(Strategy.Direct)
  private val shared = results(Strategy.SharedQueue)
  private val fair = results(Strategy.Fair)

  test("the same scenario always gives the same result"):
    assertEquals(Simulation.compare(Scenario()), Simulation.compare(Scenario()))

  test("without a gateway some chat requests fail"):
    assert(direct.chat.failed > 0, direct.chat.toString)

  test("queueing alone stops failures but makes chat wait behind the batch job"):
    assertEquals(shared.chat.failed, 0)
    assert(shared.chat.p95WaitMs > 10_000, shared.chat.toString)

  test("fair sharing answers every chat request with a short wait"):
    assertEquals(fair.chat.failed, 0)
    assert(fair.chat.p95WaitMs < shared.chat.p95WaitMs / 4, fair.chat.toString)

  test("fair sharing does not leave quota unused"):
    assert(fair.quotaUsed > 0.95, fair.quotaUsed.toString)

  test("every strategy sees the same chat traffic"):
    assertEquals(results.values.map(_.chatPoints.map(_.arrivedAt)).toSet.size, 1)

  test("the batch job gets everything when chat is quiet"):
    val quiet = Simulation.run(Scenario(chatPerMinute = 0), Strategy.Fair)
    assertEquals(quiet.chat.answered + quiet.chat.failed, 0)
    assert(quiet.quotaUsed > 0.95, quiet.quotaUsed.toString)

  test("percentiles use the nearest rank"):
    val values = Vector.range(1L, 101L)
    assertEquals(Simulation.percentile(values, 0.95), 95L)
    assertEquals(Simulation.percentile(Vector.empty, 0.95), 0L)
