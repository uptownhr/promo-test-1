# CONTEXT.md

The vocabulary of **promo-test-1** — what the words in this repo mean, so every
ticket uses the same word for the same thing.

This is the project glossary (`fredrin project memory` points here). It covers
*this repo's* nouns only. Fredrin's own vocabulary — Ticket, Worker, Project,
Goal, Board — lives in `FREDRIN.md` and is identical in every project; don't
redefine it here. How we work is in `AGENTS.md`.

## What this project is

A **harness**: a deliberately small program whose purpose is to be built,
tested, shipped and reviewed, over and over, so the pipeline around it gets
exercised. The program is not the point. The trip it takes through the board is.

Say "the harness" for the repo as a whole. Don't call it an app, a product, or a
service — it is none of those, and the name is the reminder.

A note on the name: **`promo` here carries no meaning.** This project is not
about promotions, promo codes, discounts, or marketing. The name came from the
folder it was created in. If a later ticket introduces a real promo domain, that
is a new concept and belongs in this file — until then, read `promo-test-1` as
an opaque label.

## The three pieces

**The core** — `src/greet.ts`. Plain functions over plain values. No `process`,
no I/O, no globals, no clock. Everything worth testing lives here, and a test
can call it directly with no setup. When a ticket says "put it in the core", it
means this file (or a sibling like it).

**The shell** — `src/index.ts`. The only place that touches the outside world:
reads `process.argv`, writes stdout and stderr, sets the exit code. It should
stay short enough to read in one glance. "Thin shell" is the standing
instruction: if you are tempted to put a branch in here, it belongs in the core.

**The suite** — `src/*.test.ts`. Vitest, colocated with what it covers.

The core/shell split is the project's only real architectural idea. It is worth
naming because it is what a later ticket is most likely to erode.

## Terms

**greeting** — the string the harness produces: `Hello, <name>!`, uppercased when
shouting. Produced by `greet()`, and the only output on the success path.

**name** — who is being greeted. Comes from a bare positional argument,
`--name <value>`, or `--name=<value>`. A missing, empty or whitespace-only name
falls back to the default, `world` — that fallback is behaviour, not an accident,
and there is a test pinning it.

**shout** — the `--shout` / `-s` flag. Uppercases the greeting. Nothing more.

**options** — the parsed shape (`GreetOptions`) handed from `parseArgs` to
`greet`: `{ name?, shout? }`. This is the seam between shell and core. An
absent key means "not supplied", which is distinct from an empty string.

**usage error** — input the user got wrong: an unknown option, `--name` with no
value, a second positional argument. Represented by the `ArgError` class,
reported to stderr with the usage line, and exits **2**.

**crash** — any other thrown error. A real bug. It propagates with its stack; the
shell deliberately does not catch it. Keep these two words distinct: a usage
error is the harness working correctly, a crash is not.

## Exit codes

| Code | Means |
|---|---|
| `0` | greeting printed |
| `2` | usage error — bad arguments, message + usage on stderr |
| other | crash — an unexpected throw, stack included |

These are part of the harness's contract. A ticket that changes them is changing
behaviour and should say so in its plan.
