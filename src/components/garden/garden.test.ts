import { describe, expect, test } from "bun:test";

import { CHECKS, CONFIGS, THIRSTY, summarize } from "./checks";
import { highlight } from "./highlight";

describe("sample check", () => {
  // Same wording as eden-cli `src/main.rs`
  test("closes the way the CLI does", () => {
    expect(summarize(3, 1)).toBe("🌱 3 sprouted, 🥀 1 needs water");
    expect(summarize(2, 2)).toBe("🌱 2 sprouted, 🥀 2 need water");
    expect(summarize(4, 0)).toBe(
      "🌻 The garden is flourishing! All 4 checks passed",
    );
  });

  test("the missing one is the environment variable", () => {
    expect(CHECKS[THIRSTY].type).toBe("Env");
  });

  // `eden check` only says whether a variable is set
  test("never shows a variable's value", () => {
    const env = CHECKS.filter(({ type }) => type === "Env");
    expect(env.map(({ message }) => message)).toEqual(["set"]);
  });

  test("every config format lists the same things", () => {
    const expected = {
      checks: {
        binaries: CHECKS.filter((c) => c.type === "Binary").map((c) => c.name),
        environment: CHECKS.filter((c) => c.type === "Env").map((c) => c.name),
      },
    };
    const [toml, yaml, json] = CONFIGS;

    expect(Bun.TOML.parse(toml.body)).toEqual(expected);
    expect(Bun.YAML.parse(yaml.body)).toEqual(expected);
    expect(JSON.parse(json.body)).toEqual(expected);
  });
});

describe("code colors", () => {
  const kinds = (code: string) =>
    highlight(code).flatMap(({ text, kind }) => (kind ? [[kind, text]] : []));

  test("never change the code itself", () => {
    for (const { body } of CONFIGS) {
      const text = highlight(body).map((token) => token.text);
      expect(text.join("")).toBe(body);
    }
  });

  test("name the same things in every format", () => {
    for (const { body } of CONFIGS) {
      const strings = kinds(body)
        .filter(([kind]) => kind === "string")
        .map(([, text]) => text?.replaceAll('"', ""));
      expect(strings).toEqual(CHECKS.map(({ name }) => name));
    }
  });

  test("tell a command from its key", () => {
    expect(kinds("- run: eden check")).toEqual([
      ["punctuation", "-"],
      ["key", "run"],
      ["punctuation", ":"],
      ["command", "eden"],
    ]);
  });
});
