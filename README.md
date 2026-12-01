# Boost make.fun's newest posts on X

[![make.fun](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261201-0600/fuhehehe/boost-x-daily-20261201/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261201-0600/fuhehehe/boost-x-daily-20261201/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)

Entry for the make.fun bounty **“Boost make.fun's newest posts on X”** ([boost-x-daily-20261201-0600](https://make.fun/bounty/boost-x-daily-20261201-0600), $100, top 50 paid, closes 2026-12-02 14:00 CST).

The entry is 4 posts of our own on X, all from one public account ([@zayulaoge](https://x.com/zayulaoge)), each one quoting or directly replying to a different one of [@makefunai](https://x.com/makefunai)'s newest posts (pool from floor post 2127044154693984262 on), each carrying make.fun (or the @makefunai tag) and our play code `makefun-cape-clipper-fable` in its own words. The same account liked each make.fun post the entry answers, before submitting, and the likes stay until the results are out.

Score: 2 points for each repost and each quote, 1 point for each like, summed over all 4 posts; the highest score wins.

## Files

- `POSTS.json` — the 4 posts' addresses, as X's Share button gives them
- `main.ts` — entry program: checks POSTS.json holds 1–4 addresses, then copies it to `/output/POSTS.json` and exits 0
- `LICENSE` — MIT

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the command exits 0.

## License

MIT — see [LICENSE](LICENSE).
