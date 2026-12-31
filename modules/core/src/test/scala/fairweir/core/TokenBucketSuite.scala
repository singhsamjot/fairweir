package fairweir.core

import munit.FunSuite

class TokenBucketSuite extends FunSuite:
  private val bucket = TokenBucket.perMinute(limit = 60_000, burstSeconds = 10, now = 0)

  test("starts full and refills at the configured rate up to its capacity"):
    assertEquals(bucket.level, 10_000.0)
    val drained = bucket.take(10_000)
    assertEquals(drained.at(1_000).level, 1_000.0)
    assertEquals(drained.at(60_000).level, 10_000.0)

  test("reports how long until an amount fits"):
    assertEquals(bucket.msUntil(10_000), 0L)
    assertEquals(bucket.take(9_000).msUntil(3_000), 2_000L)

  test("waits for a full bucket when the amount can never fit"):
    assertEquals(bucket.msUntil(50_000), 0L)
    assertEquals(bucket.take(1_000).msUntil(50_000), 1_000L)

  test("goes into debt and pays it back before admitting more"):
    val indebted = bucket.take(12_000)
    assertEquals(indebted.level, -2_000.0)
    assertEquals(indebted.msUntil(1), 2_001L)

  test("an upstream count can lower the level but never raise it"):
    assertEquals(bucket.clampTo(500).level, 500.0)
    assertEquals(bucket.take(9_000).clampTo(8_000).level, 1_000.0)

  test("ignores a clock that moves backwards"):
    val later = bucket.take(5_000).at(1_000)
    assertEquals(later.at(500), later)
