# AGENTS.md

Conventions for AI coding agents working in **promo-test-1**. This file is the
canonical entry point under the [AGENTS.md](https://agents.md) standard, and it
is the first thing a Fredrin Worker reads.

Read `CONTEXT.md` alongside it — this file is *how we work*, that one is *what
the words mean*.

## Project

promo-test-1 is a **test harness, not a product.** It exists to exercise the
Fredrin board end to end — ticket → Worker → branch → PR → review → merge — so
there is always something small, real and runnable to push through the pipeline.

That framing is the whole spec, and it is deliberate: there is no product
domain, no users, no data to protect. The code is a tiny TypeScript CLI that
greets you. Its job is to compile, test, run, and be easy to change.

Treat it as disposable. If a ticket wants to rip out the greeter and replace it
with something else, that is fine — keep the toolchain and the shape, not the
feature.

## Stack

| Piece | Choice |
|---|---|
| Language | TypeScript 5.9, `strict` + `noUncheckedIndexedAccess` |
| Modules | ESM (`"type": "module"`) |
| Runtime | Node >= 22 (developed on 24) |
| Package manager | pnpm 10 |
| Dev runner | `tsx` — run `.ts` directly, no build step |
| Tests | `vitest` |

There is **no bundler and no build output.** `tsc` runs with `--noEmit` purely
as a typechecker. Keep it that way unless a ticket's plan explicitly says
otherwise — adding a build step is a decision, not a detail.

## Commands

```sh
pnpm install        # install (Node >= 22, pnpm 10)

pnpm dev            # run the CLI            -> "Hello, world!"
pnpm dev Fredrin -s # ...with arguments      -> "HELLO, FREDRIN!"

pnpm test           # vitest, single run
pnpm test:watch     # vitest, watch mode
pnpm typecheck      # tsc --noEmit
```

`pnpm typecheck && pnpm test` is the full check. It takes a couple of seconds —
run both before you finish a ticket, whatever the ticket's verification preset
says you have to *record*.

## Conventions

**Pure core, thin shell.** `src/greet.ts` is plain functions over plain values —
no `process`, no I/O, no globals — and `src/index.ts` is the only file allowed to
touch argv, stdout/stderr and the exit code. New logic goes in the core so a test
can call it directly; the shell stays boring. This is the one convention worth
defending, because it is what keeps the harness testable without mocks.

**Tests live next to their subject** as `<name>.test.ts` and import through the
public surface, not internals. Vitest only collects `src/**/*.test.ts`.

**Import with the `.ts` extension** — `from "./greet.ts"`. That is what `tsx`
and `vitest` resolve natively, and `allowImportingTsExtensions` in
`tsconfig.json` is what makes `tsc` agree. Dropping the extension breaks the
runtime; using `.js` lies about what is on disk.

**Errors the user caused are not crashes.** Bad input throws `ArgError`, the
shell prints a usage line to stderr and sets exit code 2. Anything else is a
genuine bug and is allowed to propagate with its stack intact. Don't catch
broadly.

**Dependencies are a decision.** The tree is four dev dependencies and no
runtime ones. Prefer the Node standard library; if a ticket genuinely needs a
package, say so in its plan rather than adding it quietly.

**Commits** are conventional (`feat:`, `fix:`, `chore:`, `docs:`), subject in the
imperative and under 72 characters, body explaining *why*. Project Context
changes go in their own `context:`-prefixed commit.

## Where things live

```
src/greet.ts       the pure core: greet(), parseArgs(), ArgError
src/greet.test.ts  its tests
src/index.ts       the shell: argv in, stdout/exit code out
tsconfig.json      strict, ESM, noEmit
vitest.config.ts   collects src/**/*.test.ts
CONTEXT.md         vocabulary
FREDRIN.md         how tickets, Workers and shipping work (platform-level)
```
