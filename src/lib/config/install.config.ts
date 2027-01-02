/**
 * Every way to install Eden that the site shows. `bun install:check` confirms
 * each one still works, so a broken command can't stay on the page unnoticed.
 */
const INSTALL = [
  {
    name: "Homebrew",
    platform: "macOS and Linux",
    command: "brew install omnidotdev/tap/eden",
    tone: "poppy",
  },
  {
    name: "AUR",
    platform: "Arch Linux",
    command: "paru -S omnidotdev-eden-bin",
    tone: "cornflower",
  },
  {
    name: "Cargo",
    platform: "Anywhere with Rust",
    command: "cargo install eden-cli",
    tone: "marigold",
  },
] as const;

export default INSTALL;
