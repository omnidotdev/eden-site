import ogImage from "@/assets/og/og.png?url";
import app from "@/lib/config/app.config";
import { BASE_URL } from "@/lib/config/env.config";

/**
 * Default share image, imported so Vite fingerprints its URL
 * (`/assets/og-<hash>.png`). Link previews cache an image by URL for days, so
 * a changed image must get a new URL, and the hash does that automatically.
 * The unversioned `public/og.png` copy keeps serving links already shared
 */
const DEFAULT_OG_IMAGE = new URL(ogImage, BASE_URL).toString();

interface Params {
  title?: string;
  description?: string;
  image?: string;
  keywords?: string;
  url?: string;
}

/**
 * Create meta tags.
 */
const createMetaTags = ({
  title: _title,
  description: _description,
  url: _url,
  image,
  keywords,
}: Params = {}) => {
  const title = _title
    ? `${_title} | ${app.name}`
    : `${app.name} - ${app.tagline}`;
  const description = _description ?? app.description;
  const url = _url ?? BASE_URL;

  const tags = [
    { title },
    {
      name: "description",
      content: description,
    },
    { name: "keywords", content: keywords ?? app.keywords.join(", ") },
    { name: "twitter:title", content: title },
    {
      name: "twitter:description",
      content: description,
    },
    { name: "twitter:creator", content: "@omnidotdev" },
    { name: "twitter:url", content: url },
    { property: "og:type", content: "website" },
    { property: "og:title", content: title },
    {
      property: "og:description",
      content: description,
    },
    { property: "og:url", content: url },
    ...(image
      ? [
          { name: "twitter:image", content: image },
          { name: "twitter:card", content: "summary_large_image" },
          { property: "og:image", content: image },
          { property: "og:image:width", content: "1200" },
          { property: "og:image:height", content: "630" },
        ]
      : [
          { name: "twitter:image", content: DEFAULT_OG_IMAGE },
          { name: "twitter:card", content: "summary_large_image" },
          { property: "og:image", content: DEFAULT_OG_IMAGE },
          { property: "og:image:width", content: "1200" },
          { property: "og:image:height", content: "630" },
        ]),
  ];

  return tags;
};

export default createMetaTags;
