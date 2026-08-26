import { describe, expect, it } from "vitest";

import { ArgError, greet, parseArgs } from "./greet.ts";

describe("greet", () => {
  it("greets the world by default", () => {
    expect(greet()).toBe("Hello, world!");
  });

  it("greets a name", () => {
    expect(greet({ name: "Fredrin" })).toBe("Hello, Fredrin!");
  });

  it("falls back to the world when the name is blank", () => {
    expect(greet({ name: "   " })).toBe("Hello, world!");
  });

  it("shouts", () => {
    expect(greet({ name: "Fredrin", shout: true })).toBe("HELLO, FREDRIN!");
  });
});

describe("parseArgs", () => {
  it("reads nothing from no arguments", () => {
    expect(parseArgs([])).toEqual({});
  });

  it("reads a positional name", () => {
    expect(parseArgs(["Fredrin"])).toEqual({ name: "Fredrin" });
  });

  it("reads --name and --name=", () => {
    expect(parseArgs(["--name", "Fredrin"])).toEqual({ name: "Fredrin" });
    expect(parseArgs(["--name=Fredrin"])).toEqual({ name: "Fredrin" });
  });

  it("reads --shout and -s", () => {
    expect(parseArgs(["--shout"])).toEqual({ shout: true });
    expect(parseArgs(["-s"])).toEqual({ shout: true });
  });

  it("combines a name and a flag in either order", () => {
    expect(parseArgs(["Fredrin", "--shout"])).toEqual({
      name: "Fredrin",
      shout: true,
    });
    expect(parseArgs(["--shout", "Fredrin"])).toEqual({
      name: "Fredrin",
      shout: true,
    });
  });

  it("rejects --name without a value", () => {
    expect(() => parseArgs(["--name"])).toThrow(ArgError);
  });

  it("rejects unknown options", () => {
    expect(() => parseArgs(["--nope"])).toThrow(ArgError);
  });

  it("rejects a second positional argument", () => {
    expect(() => parseArgs(["a", "b"])).toThrow(ArgError);
  });
});
