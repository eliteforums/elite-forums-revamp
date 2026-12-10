export const SITE_URL = "https://eliteforums.co.in";

type PageMetaOptions = {
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  noIndex?: boolean;
  noFollow?: boolean;
  keywords?: string;
};

export function absoluteUrl(pathOrUrl: string) {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_URL}${pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`}`;
}

/** Keep meta descriptions within the ~160 characters search results show. */
function clampDescription(text: string, max = 158) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,.;:—-]+$/, "")}…`;
}

export function pageMeta(
  title: string,
  description: string,
  path = "/",
  options: PageMetaOptions = {},
) {
  // Search engines cut titles at roughly 60–65 characters; drop the brand
  // suffix rather than let a long page title get truncated.
  const branded = `${title} — Elite Forums`;
  const fullTitle = branded.length > 65 ? title : branded;
  description = clampDescription(description);
  const canonical = absoluteUrl(path);
  const image = absoluteUrl(options.image ?? "/og-image.png");
  const usesDefaultImage = options.image === undefined;
  const imageAlt = options.imageAlt ?? "Elite Forums founder and startup ecosystem";
  const robots = options.noIndex
    ? options.noFollow
      ? "noindex, nofollow"
      : "noindex, follow"
    : "index, follow, max-image-preview:large";
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      ...(options.keywords ? [{ name: "keywords", content: options.keywords }] : []),
      { name: "robots", content: robots },
      { name: "googlebot", content: robots },
      { name: "author", content: "Elite Forums" },
      { name: "application-name", content: "Elite Forums" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: options.type ?? "website" },
      { property: "og:url", content: canonical },
      { property: "og:site_name", content: "Elite Forums" },
      { property: "og:image", content: image },
      { property: "og:image:secure_url", content: image },
      { property: "og:image:alt", content: imageAlt },
      ...(usesDefaultImage
        ? [
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
            { property: "og:image:type", content: "image/png" },
          ]
        : []),
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: fullTitle },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
      { name: "twitter:image:alt", content: imageAlt },
    ],
    links: [
      { rel: "canonical", href: canonical },
      { rel: "alternate", type: "text/plain", href: `${SITE_URL}/llms.txt` },
    ],
  };
}
