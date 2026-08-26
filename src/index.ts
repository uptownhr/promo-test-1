#!/usr/bin/env tsx
/**
 * The shell: read argv, call the core, write to stdout/stderr, pick an exit
 * code. Keep it this thin — logic worth testing belongs in `greet.ts`.
 */
import { ArgError, greet, parseArgs, usage } from "./greet.ts";

try {
  console.log(greet(parseArgs(process.argv.slice(2))));
} catch (error) {
  if (!(error instanceof ArgError)) throw error;
  console.error(`promo-test-1: ${error.message}\n${usage}`);
  process.exitCode = 2;
}
