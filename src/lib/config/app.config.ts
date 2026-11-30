/**
 * Application configuration.
 */
const app = {
  // Product id in the omni-api catalog SSOT (`catalog/products.ts` `id`).
  // `bun brand:sync` pulls this product's logo kit into `public/brand`
  productId: "eden",
  name: "Eden",
  // Product symbol, mirrors the omni-api catalog SSOT (`catalog/products.ts`)
  icon: "🌿",
  tagline: "In the beginning, there were dependencies",
  description:
    "A Rust-powered CLI tool designed for developer onboarding that verifies required dependencies and configurations are properly installed before development begins.",
  keywords: [
    "CLI",
    "developer tools",
    "onboarding",
    "rust",
    "environment verification",
    "preflight checks",
  ],
  organization: {
    name: "Omni",
    url: "https://omni.dev",
  },
  links: {
    docs: "https://docs.omni.dev/products/eden",
    github: "https://github.com/omnidotdev/eden-cli",
    threads: "https://www.threads.com/@omnidotdev",
  },
  // Legal links mirror the omni-api catalog SSOT
  legal: {
    privacy: "https://omni.dev/legal/privacy",
    terms: "https://omni.dev/legal/terms",
    cookies: "https://omni.dev/legal/cookies",
  },
};

export default app;
