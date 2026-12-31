package fairweir.lab

import fairweir.sim.{Result, Strategy}

/** Says in a sentence or two what the charts show, including when the gateway is not needed. */
object Verdict:
  def of(results: Vector[Result]): String =
    val by = results.map(r => r.strategy -> r).toMap
    val (direct, queue, fair) =
      (by(Strategy.Direct), by(Strategy.SharedQueue), by(Strategy.Fair))
    val total = direct.chat.answered + direct.chat.failed
    if total == 0 then "No chat requests arrived in this run."
    else if fair.chat.failed > total / 10 then
      s"The chat product alone wants more than its share. Even with fairweir, ${fair.chat.failed} of " +
        s"$total chat requests failed. Sharing cannot replace quota: raise it or the chat weight."
    else if direct.chat.failed == 0 && queue.chat.p95WaitMs < 1_000 then
      "There is enough quota for everyone here, so you do not need fairweir for this traffic."
    else if direct.chat.failed <= total / 10 then
      s"Going direct works here: ${failedOf(direct.chat.failed, total)}. " +
        "Small requests slip through the gaps that large batch requests leave."
    else
      s"Straight to the provider, ${direct.chat.failed} of $total chat requests failed. One shared " +
        s"queue ${queueOutcome(queue)}. With fairweir, ${fairOutcome(fair, total)}."

  private def failedOf(failed: Int, total: Int) =
    if failed == 0 then s"all $total chat requests were answered"
    else s"only $failed of $total chat requests failed"

  def seconds(ms: Long): String =
    if ms < 100 then "0.1 s" else s"${math.rint(ms / 100.0) / 10} s"

  private def queueOutcome(queue: Result) =
    val wait = s"made them wait up to about ${seconds(queue.chat.p95WaitMs)}"
    if queue.chat.failed == 0 then s"answered them all, but $wait"
    else s"failed ${queue.chat.failed} and $wait"

  private def fairOutcome(fair: Result, total: Int) =
    val answered =
      if fair.chat.failed == 0 then s"all $total were answered"
      else s"${fair.chat.answered} were answered"
    s"$answered, 95% of them within ${seconds(fair.chat.p95WaitMs)}"
