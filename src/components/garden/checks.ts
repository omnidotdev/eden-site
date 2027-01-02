/**
 * The sample project in the garden bed. Names, versions and paths come from a
 * real `eden check`, and the wording matches eden-cli `src/output.rs` and
 * `src/main.rs`.
 */
export const CHECKS = [
  {
    name: "git",
    type: "Binary",
    message: "v2.98.0 (/usr/bin/git)",
    tone: "poppy",
    height: 215,
  },
  {
    name: "docker",
    type: "Binary",
    message: "v29.10.2 (/usr/bin/docker)",
    tone: "cornflower",
    height: 160,
  },
  {
    name: "bun",
    type: "Binary",
    message: "v1.5.0 (/usr/bin/bun)",
    tone: "marigold",
    height: 190,
  },
  {
    name: "DATABASE_URL",
    type: "Env",
    message: "set",
    tone: "sunflower",
    height: 235,
  },
] as const;

export type Check = (typeof CHECKS)[number];

/** The one that starts out missing. */
export const THIRSTY = 3;

/** The closing line `eden check` prints. */
export const summarize = (passed: number, failed: number) => {
  if (!failed)
    return `🌻 The garden is flourishing! All ${passed} checks passed`;

  return `🌱 ${passed} sprouted, 🥀 ${failed} ${failed === 1 ? "needs" : "need"} water`;
};

/** `eden.toml`, `eden.yaml` and `eden.json` for the same sample project. */
export const CONFIGS = [
  {
    file: "eden.toml",
    body: `[checks]
binaries = ["git", "docker", "bun"]
environment = ["DATABASE_URL"]`,
  },
  {
    file: "eden.yaml",
    body: `checks:
  binaries:
    - git
    - docker
    - bun
  environment:
    - DATABASE_URL`,
  },
  {
    file: "eden.json",
    body: `{
  "checks": {
    "binaries": ["git", "docker", "bun"],
    "environment": ["DATABASE_URL"]
  }
}`,
  },
] as const;
