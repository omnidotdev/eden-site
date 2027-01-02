/**
 * Just enough highlighting for the short snippets on this page: TOML, YAML,
 * JSON, Markdown headings and shell commands. First match wins.
 */
const TOKEN = new RegExp(
  [
    /(?<comment>^#.*$)/,
    /(?<section>^\[[^\]"]+\]$)/,
    /(?<key>"[^"]+"(?=\s*:)|[\w.-]+(?=\s*[:=]))/,
    /(?<string>"[^"]*"|(?<=^\s*- )\S+$)/,
    /(?<command>\b(?:eden|bun)\b)/,
    /(?<punctuation>[[\]{}=:,]|-(?=\s))/,
  ]
    .map(({ source }) => source)
    .join("|"),
  "gm",
);

export interface Token {
  text: string;
  /** Left out for plain text. */
  kind?: string;
}

/** Split a snippet into colored and plain pieces that join back to the same text. */
export const highlight = (code: string) => {
  const tokens: Token[] = [];
  let end = 0;

  for (const match of code.matchAll(TOKEN)) {
    if (match.index > end) tokens.push({ text: code.slice(end, match.index) });

    const kind = Object.entries(match.groups ?? {}).find(
      ([, text]) => text !== undefined,
    )?.[0];

    tokens.push({ text: match[0], kind });
    end = match.index + match[0].length;
  }

  if (end < code.length) tokens.push({ text: code.slice(end) });

  return tokens;
};
