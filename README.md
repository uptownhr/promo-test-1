# promo-test-1

A deliberately tiny TypeScript CLI that exists to be pushed through the
[Fredrin](https://fredrin.com) board — ticket → Worker → branch → PR → review —
so the pipeline always has something real to carry.

It is a **harness, not a product**. The greeter below is scaffolding; the trip it
takes is the point. Despite the name, this project has nothing to do with
promotions or promo codes.

```sh
pnpm install

pnpm dev                # Hello, world!
pnpm dev Fredrin -s     # HELLO, FREDRIN!

pnpm test               # vitest
pnpm typecheck          # tsc --noEmit
```

- `AGENTS.md` — stack, commands, conventions
- `CONTEXT.md` — vocabulary
- `FREDRIN.md` — how tickets and shipping work
