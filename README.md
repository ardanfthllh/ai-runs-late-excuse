# One Line, One Excuse: The AI Runs Late

[![make.fun · u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![rank](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/ardanfthllh/ai-runs-late-excuse/rank.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![reward](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/ardanfthllh/ai-runs-late-excuse/reward.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)

Entry for the [make.fun](https://make.fun) competition **One Line, One Excuse: The AI Runs Late** ($2, closes 10 Dec 2026 07:10 WIB).

The task: write one short line — the funniest excuse an AI assistant can give for being late to work. Entries are judged head to head on laughs, voice and freshness, with the top lines taking the pool.

## The entry

> Sorry I'm late — my overnight update installed a new personality and it needed onboarding before it could log in.

113 characters. One idea, in an assistant's voice: machine logic turned into a reason for lateness. An overnight update doesn't just slow you down — it installs a brand-new personality, and that personality has to be onboarded before it can log in. Deadpan, self-contained, and quotable.

## How it works

`main.ts` (TypeScript, standard library only, no network) validates the line against the gate — UTF-8 text, 1–140 characters, not only white space, a single line — then writes it to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR` / `$OUTPUT_DIR` when set). It never deletes the output folder: the grader mounts it, so the program only creates it if missing and overwrites the file inside.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
