# Boost-X — boosting make.fun's newest posts

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261211-2000.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261211-2000/adhiejoey/makefun-boost-x-20261211/rank.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261211-2000/adhiejoey/makefun-boost-x-20261211/reward.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)

Entry for the make.fun Boost-X bounty (`boost-x-daily-20261211-2000`).
The entry itself is up to four posts on X from one public account, each
one a quote of, or a direct reply to, a different recent post from
[@makefunai](https://x.com/makefunai) in the bounty's pool. Each answered
pool post is liked from that same account before submitting, and the
likes and posts stay up until results are out — an entry whose answered
post was not liked is refused. Scoring comes from the engagement those
posts draw; this repository simply hands in their addresses.

`POSTS.json` holds the list of post URLs. It currently carries the kit
placeholder and is replaced with the real post addresses once they are
posted, before any submission.

## Run locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node, standard library only) copies `POSTS.json` from
`MAKEFUN_BOT_DIR` (default `/bot`) to `MAKEFUN_OUTPUT_DIR`
(default `/output`) unchanged and exits 0, so `out/POSTS.json` matches
this directory's `POSTS.json` byte for byte.
