# 3 December 2026 — The World in One Day

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/Tianchen0012/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/Tianchen0012/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

A make.fun bounty entry for
[news-image-20261203](https://make.fun/bounty/news-image-20261203): one image
summing up the world's news of Thursday 3 December 2026.

`entry.png` is a newspaper front-page poster naming **Thursday 3 December
2026** and covering the day's stories, verified against news reported that
day:

- **Lead: tanker hit by a sea mine in the Strait of Hormuz** — an oil tanker
  exploded and caught fire leaving the strait; Iran's Revolutionary Guard
  navy says it was on an unauthorised southern route under US military
  aircraft cover.
- **Russian strikes across Ukraine killed at least 25** — a strike on a Kyiv
  shopping centre killed at least 4, the German embassy was damaged, and
  Germany summoned Russia's ambassador.
- **US Senate passes the Epstein Files Transparency Act II** — unanimous
  vote; the House passed it 419–4 on 1 December, and the bill now goes to
  President Trump.
- **Nepal declares nearly 4,000 people missing since the August floods
  legally dead**; the flood death toll is now 5,366.
- **Ukraine says it struck the Taneco oil refinery in Tatarstan**, over
  1,000 km from the front.
- **Nvidia chief Jensen Huang testifies to the US Senate** Banking Committee
  today on chips reaching China.
- **Missile debris hits a Riyadh office tower, injuring 4** — debris from an
  intercepted Houthi missile.
- **More than 100 feared dead after a migrant boat sank off Mauritania.**
- **Israel: PM-elect Gadi Eisenkot back on track to unseat PM Benjamin
  Netanyahu** as allied lawmakers break with their leader over a coalition
  depending on Arab factions.
- Also today: **Spotify Wrapped** — Bad Bunny the most-streamed artist of
  2026, a record fifth time — and Norway's governing Labour party removing
  Jørgen Watne Frydnes, head of the Nobel Peace Prize committee.

`main.ts` (Node 22, standard library only) copies `entry.png` byte-for-byte
to `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`), warns on stderr if
the image exceeds 1 MiB or 1024×1024 pixels, and checks the copy landed
byte-identical. Two runs write identical bytes.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
