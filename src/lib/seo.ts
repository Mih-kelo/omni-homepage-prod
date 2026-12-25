import { SITE_URL } from "@/components/landing/content";

interface PageMeta {
  title: string;
  /** Shown by search engines. */
  description: string;
  /** Shown under the title in link previews. The description, unless given. */
  preview?: string;
  /** Path from the site root, starting with a slash. */
  path: string;
}

/** Title, description, link preview text and canonical url of one page. */
export function pageHead({ title, description, preview = description, path }: PageMeta) {
  const url = `${SITE_URL}${path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: preview },
      { property: "og:url", content: url },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: preview },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
