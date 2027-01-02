import caprasimo from "@fontsource/caprasimo/files/caprasimo-latin-400-normal.woff2?url";
import { createFileRoute } from "@tanstack/react-router";

import {
  Code,
  CopyButton,
  Footer,
  GardenBed,
  Header,
  PlantingInstructions,
} from "@/components/garden";
import app from "@/lib/config/app.config";
import INSTALL from "@/lib/config/install.config";

import "@/lib/styles/garden.css";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [
      // The headline font, early enough that the words never change shape
      {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: caprasimo,
        crossOrigin: "anonymous",
      },
    ],
  }),
  component: LandingPage,
});

const PLACES = [
  {
    title: "In the README",
    body: "Make it the first step for anyone new.",
    code: "## Getting started\neden check",
  },
  {
    title: "In CI",
    body: "A missing item ends the job with an error, before the tests run.",
    code: "- run: eden check\n- run: bun test",
  },
  {
    title: "Before each commit",
    body: "Add it to a pre-commit hook, and a commit stops if something is missing.",
    code: "# .husky/pre-commit\neden check",
  },
] as const;

/**
 * Landing page.
 */
function LandingPage() {
  const [{ command }] = INSTALL;

  return (
    <div className="garden">
      <GardenBed>
        <Header />

        <div className="hero">
          <h1>
            Check your dev setup before you <span>dig in</span>
          </h1>

          <div>
            <p>
              Eden is a command line tool that checks whether your computer has
              everything a project needs, like Docker or an API key, and tells
              you what's missing.
            </p>
            <CopyButton text={command} className="copy-command">
              <code>{command}</code>
            </CopyButton>
            <a href="#install">Other ways to install</a>
          </div>
        </div>
      </GardenBed>

      <main>
        <section className="list">
          <PlantingInstructions />

          <div>
            <h2>List what your project needs</h2>
            <p>
              Name each tool and environment variable in one small file. Anyone
              who clones the project runs <code>eden check</code> to see what
              they still have to set up.
            </p>
            <p>
              <code>eden init</code> writes a starter file for you, in TOML,
              YAML or JSON.
            </p>
          </div>
        </section>

        <section className="places">
          <h2>Run it where work starts</h2>
          <ol>
            {PLACES.map(({ title, body, code }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
                <Code>{code}</Code>
              </li>
            ))}
          </ol>
        </section>

        <section id="install" className="install">
          <h2>Install Eden</h2>
          <ul>
            {INSTALL.map(({ name, platform, command, tone }) => (
              <li key={name} data-tone={tone}>
                <div className="flap" />
                <h3>{name}</h3>
                <p>{platform}</p>
                <code>{command}</code>
                <CopyButton text={command} className="copy-packet" />
              </li>
            ))}
          </ul>
          <p>
            Or{" "}
            <a href={`${app.links.github}/releases`}>
              download it from GitHub Releases
            </a>
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
