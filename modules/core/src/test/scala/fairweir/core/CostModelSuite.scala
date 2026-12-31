package fairweir.core

import munit.FunSuite

class CostModelSuite extends FunSuite:
  test("starts from the caller's own output limit, or a fixed guess without one"):
    assertEquals(CostModel().estimate(100, None), 612L)
    assertEquals(CostModel().estimate(100, Some(50)), 150L)
    assertEquals(CostModel().estimate(100, Some(4_000)), 4_100L)

  test("what was learned replaces a generous output limit, never a tight one"):
    val learned = CostModel().observe(100, Usage(100, 200))
    assertEquals(learned.estimate(100, Some(4_000)), 300L)
    assertEquals(learned.estimate(100, Some(50)), 150L)

  test("converges on what the tenant's requests really use"):
    val learned = (1 to 40).foldLeft(CostModel())((m, _) => m.observe(100, Usage(150, 80)))
    assertEquals(learned.estimate(100, None), 230L)

  test("a response without input usage leaves the input ratio alone"):
    assertEquals(CostModel().observe(100, Usage(0, 40)).inputRatio, 1.0)

  test("one odd response cannot move the input ratio without limit"):
    assert(CostModel().observe(1, Usage(1_000_000, 1)).inputRatio < 3.0)
