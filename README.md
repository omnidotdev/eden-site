# 🌿 Eden Site

Marketing and documentation website for [Eden](https://github.com/omnidotdev/eden-cli), a Rust-powered CLI tool for developer onboarding preflight checks.

## Local Development

Install dependencies:

```sh
bun i
```

Run dev server:

```sh
bun dev
```

## Brand Kit

The product logo, favicons, and app icons come from the Omni product catalog (omni-api owns every product logo), not from hand-kept files. `bun brand:sync` pulls the kit for the `productId` set in `src/lib/config/app.config.ts` into `public/brand/` (and copies the favicon to `public/favicon.ico`). Commit the output, so builds never depend on the network:

```sh
bun brand:sync
```

Run it again whenever the logo changes in the catalog. A missing `productId`, an unknown product, or a network failure prints a warning and leaves the committed kit in place.

## License

The code in this repository is licensed under Apache 2.0, &copy; [Omni LLC](https://omni.dev). See [LICENSE.md](LICENSE.md) for more information.
