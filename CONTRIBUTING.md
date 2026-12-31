# Contributing

Thanks for considering a contribution. For anything larger than a small fix, please open an issue first.

## Setup

You need JDK 21 and [sbt](https://www.scala-sbt.org/download/). The JavaScript tests also need Node.js.

```bash
git clone https://github.com/singhsamjot/fairweir.git
cd fairweir
sbt scalafmtCheckAll test
```

With Docker, `docker build -t fairweir . && scripts/smoke-test-image.sh fairweir` sends requests through a running container. CI runs all of this on every pull request.

## Ground rules

- **The core stays pure.** Nothing in `modules/core` reads a clock, blocks or does I/O. It must also compile to JavaScript.
- **A change to the scheduler needs a test that fails without it.** The properties in `FairSchedulerProperties` must hold for every sequence of events.
- **Gateway behavior is tested over HTTP** in `GatewaySuite`, against a scripted upstream.
- **Sharing a quota across copies is tested over HTTP** in `ShareSuite`, against one mock provider and one board, including a board stop, a fenced replacement, and a waiting standby.
- **Say where numbers come from.** Text that quotes a result states whether it was simulated or measured.

## Publishing the lab

`sbt lab/site` builds the page into `site/`. GitHub Pages serves the `gh-pages` branch, which holds a copy of that folder. After a push to `main`, CI updates the branch if the page changed.

## Conduct

Be respectful and assume good faith. Harassment of any kind is not tolerated.
