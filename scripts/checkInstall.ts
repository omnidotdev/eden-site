/**
 * Checks that every install command on the site still works: the package is
 * published, and the files it downloads exist. Run with `bun install:check`.
 */

import INSTALL from "@/lib/config/install.config";

const get = async (url: string) => {
  const response = await fetch(url, {
    headers: { "User-Agent": "install-check" },
  });
  if (!response.ok) throw new Error(`${url} returned ${response.status}`);

  return response;
};

/** Every quoted URL in a package recipe, with its version filled in. */
const downloads = (recipe: string, version: string) =>
  [...recipe.matchAll(/"(?:LICENSE::)?(https:[^"]+\/eden-cli\/[^"]+)"/g)]
    .map(([, url]) => url?.replace(/#\{version\}|\$\{?pkgver\}?/g, version))
    .filter((url) => url !== undefined);

const checkRecipe = async (url: string, pattern: RegExp) => {
  const recipe = await (await get(url)).text();
  const version = recipe.match(pattern)?.[1];
  if (!version) throw new Error("No version in the package");
  if (recipe.includes("PLACEHOLDER"))
    throw new Error("Checksums not filled in");

  const urls = downloads(recipe, version);
  if (!urls.length) throw new Error("No downloads in the package");
  await Promise.all(urls.map(get));
};

const CHECKS: Record<
  (typeof INSTALL)[number]["name"],
  (pkg: string) => Promise<unknown>
> = {
  Homebrew: (pkg) =>
    checkRecipe(
      `https://raw.githubusercontent.com/omnidotdev/homebrew-tap/master/Formula/${pkg.split("/").at(-1)}.rb`,
      /version "([^"]+)"/,
    ),
  AUR: (pkg) =>
    checkRecipe(
      `https://aur.archlinux.org/cgit/aur.git/plain/PKGBUILD?h=${pkg}`,
      /^pkgver=(.+)$/m,
    ),
  Cargo: (pkg) => get(`https://crates.io/api/v1/crates/${pkg}`),
};

const results = await Promise.allSettled(
  INSTALL.map(({ name, command }) =>
    CHECKS[name](command.split(" ").at(-1) ?? ""),
  ),
);

results.forEach((result, i) => {
  const command = INSTALL[i]?.command;

  if (result.status === "rejected") {
    process.exitCode = 1;
    console.error(`FAIL ${command}: ${result.reason.message}`);
  } else console.warn(`ok   ${command}`);
});
