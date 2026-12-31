package fairweir.sim

/** SplitMix64. Seeded, so the same scenario gives the same numbers on the JVM and in a browser. */
final class Rng(seed: Long):
  private var state = seed

  def nextLong(): Long =
    state += 0x9e3779b97f4a7c15L
    val a = (state ^ (state >>> 30)) * 0xbf58476d1ce4e5b9L
    val b = (a ^ (a >>> 27)) * 0x94d049bb133111ebL
    b ^ (b >>> 31)

  def uniform(): Double = (nextLong() >>> 11).toDouble / (1L << 53).toDouble

  def between(low: Double, high: Double): Double = low + (high - low) * uniform()

  def exponential(mean: Double): Double = -mean * math.log(1.0 - uniform())
