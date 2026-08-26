/**
 * The pure core of the harness. Everything here is a plain function over plain
 * values — no `process`, no I/O — so tests can call it directly.
 */

export interface GreetOptions {
  /** Who to greet. Defaults to "world". */
  name?: string;
  /** Uppercase the result. */
  shout?: boolean;
}

export function greet(options: GreetOptions = {}): string {
  const name = options.name?.trim() || "world";
  const line = `Hello, ${name}!`;
  return options.shout ? line.toUpperCase() : line;
}

export class ArgError extends Error {}

/**
 * Parse the CLI's arguments (i.e. `process.argv.slice(2)`).
 *
 * Accepts a bare positional name, `--name <value>`, `--name=<value>`, and the
 * `--shout` / `-s` flag. Anything else is an {@link ArgError} — the shell turns
 * that into a usage message and a non-zero exit.
 */
export function parseArgs(argv: readonly string[]): GreetOptions {
  const options: GreetOptions = {};

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i] as string;

    if (arg === "--shout" || arg === "-s") {
      options.shout = true;
    } else if (arg === "--name") {
      const value = argv[++i];
      if (value === undefined) throw new ArgError("--name needs a value");
      options.name = value;
    } else if (arg.startsWith("--name=")) {
      options.name = arg.slice("--name=".length);
    } else if (arg.startsWith("-")) {
      throw new ArgError(`unknown option: ${arg}`);
    } else if (options.name === undefined) {
      options.name = arg;
    } else {
      throw new ArgError(`unexpected argument: ${arg}`);
    }
  }

  return options;
}

export const usage = "usage: promo-test-1 [name] [--name <name>] [--shout]";
