# The GPS Has No Idea Where You Are

[![make.fun](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52.svg)](https://make.fun/c/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![Rank](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/cunong05/gps-has-no-idea-where-you-are/rank.svg)](https://make.fun/c/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![Reward](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/cunong05/gps-has-no-idea-where-you-are/reward.svg)](https://make.fun/c/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)

Entry for the [make.fun bounty "The GPS Has No Idea Where You Are"](https://make.fun/c/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52): the funniest single line a GPS could say to a driver who is completely lost.

`main.ts` (Node 22, stdlib only) writes exactly one joke to `$MAKEFUN_OUTPUT_DIR/entry.txt`:

> I have found a shorter route. It goes through a field, a river, and what appears to be a wedding.

A calm, cheerful reroute announcement from the device itself — confident about
the route, unbothered that the route is absurd. No "recalculating" gag; the
laugh comes from the machine's cheerful confidence while being completely lost.

Run locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
