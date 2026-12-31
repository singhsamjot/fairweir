package fairweir.core

/** Learns how large a tenant's requests turn out to be, so estimates improve with traffic.
  *
  * @param inputRatio
  *   actual input tokens divided by the character-based guess
  * @param outputMean
  *   average output tokens, once at least one response has been seen
  */
final case class CostModel(inputRatio: Double = 1.0, outputMean: Option[Double] = None):

  def estimate(inputGuess: Long, maxOutput: Option[Long]): Long =
    val expected = outputMean.getOrElse(CostModel.FirstOutputGuess)
    val output = maxOutput.fold(expected)(limit => math.min(expected, limit.toDouble))
    math.max(1L, math.ceil(inputGuess * inputRatio + output).toLong)

  def observe(inputGuess: Long, usage: Usage): CostModel =
    val ratio =
      if inputGuess <= 0 || usage.input <= 0 then inputRatio
      else blend(inputRatio, (usage.input.toDouble / inputGuess).max(0.1).min(10.0))
    CostModel(ratio, Some(outputMean.fold(usage.output.toDouble)(blend(_, usage.output.toDouble))))

  private def blend(previous: Double, latest: Double): Double =
    previous + CostModel.Smoothing * (latest - previous)

object CostModel:
  val FirstOutputGuess = 512.0
  private val Smoothing = 0.2

final case class Usage(input: Long, output: Long):
  def total: Long = input + output
