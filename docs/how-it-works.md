# How it works

## Who goes next

This is start-time fair queueing, counted in tokens. Each tenant has a counter: what it was served, divided by its weight. Whenever there is quota, the waiting tenant with the lowest counter goes next. With weights 3 and 1, chat's counter grows a third as fast as batch's for the same tokens, so chat gets three quarters of the quota while both are waiting.

When a pool has both a token and a request limit, a request is charged for whichever it uses more of. With 200,000 tokens and 500 requests a minute, a request counts as at least 400 tokens. Without this, a tenant sending 50-token requests would look cheap while it used up the requests everyone needs. This follows the idea of dominant-resource fair queueing. With only a request limit, every request counts the same. With only a concurrency limit, tokens stand in for how long a request occupies a slot.

Two rules keep this honest:

- **No saving up.** A tenant that returns from idle starts level with the others. It is served promptly, but it can't claim the hours it was away.
- **No skipping.** If the next request needs more tokens than are available, everyone waits for it. Letting smaller requests past would starve large ones, which is what happens when clients call the provider directly.

## Paying before the price is known

A request's output length is unknown when it is admitted. fairweir charges an estimate and corrects it when the response ends:

- **Input** is guessed from the number of characters, then scaled by what earlier responses of the same tenant reported.
- **Output** starts from the request's own limit (`max_tokens` and its variants), or 512 tokens without one. After the first response, the tenant's moving average replaces it, but never above the request's limit.
- **The correction** goes to both the tenant's counter and the token bucket. The bucket may go below zero, in which case nothing is admitted until it has recovered.

One low estimate could still push the provider over its limit, so part of the burst (`cushion`) is kept in reserve. This doesn't lower throughput over time, because the refill rate is unchanged.

## Staying in step with the provider

- **Remaining quota.** `x-ratelimit-remaining-tokens` and `x-ratelimit-remaining-requests` can lower the local count but never raise it. That covers traffic on the same account that doesn't pass through the gateway.
- **429.** The whole pool pauses for the delay the provider asks for (`retry-after-ms`, then `Retry-After`, then exponential backoff). The refused request returns to its place in the queue. Its tokens are refunded, but not its request, because [refused requests can count toward the limit](https://developers.openai.com/api/docs/guides/rate-limits).
- **No point in retrying.** `insufficient_quota` and `x-should-retry: false` go straight back to the caller.

## Structure

`FairScheduler` is an immutable value with functions such as `offer`, `poll` and `settle`. Each takes the current time as an argument and returns a new value. That makes three things possible:

- Property-based tests can run hundreds of random sequences against the rules above without sleeping.
- The simulator replays three minutes of traffic in milliseconds, with the same result every time.
- Scala.js compiles the same code for the [browser lab](https://singhsamjot.github.io/fairweir/).

The gateway's `Pool` puts one lock around that value. A dispatcher thread wakes when something changes or the next request could fit. Each waiting request blocks its own virtual thread, so the code reads from top to bottom without callbacks.

When several copies share a quota, that same scheduler lives on a board. Each copy offers its tickets to the board and waits. The board admits in the usual fair order, so a team that arrives on a quiet copy still goes ahead of another team's backlog on a busy one.

The board process holds a fence file before it admits. If the board stops, joining copies refuse new requests; they do not fall back to a local scheduler. A standby waits without listening while another process holds that fence. When the fence is free, one standby takes it, restores leftover admissions, and listens on the same board address. Admissions the previous board recorded stay charged until a copy settles them or `share.admission-bound` expires. Queued tickets that lived only in the dead board's memory are gone. The fence is a lock and a ledger on disk. It is not consensus, and it does not make the board highly available.

## Simulated and measured

`fairweir demo` measures: real HTTP on loopback, against a mock provider. The lab simulates, and lists its simplifications at the bottom of the page. Neither says how a particular provider behaves under your load.
