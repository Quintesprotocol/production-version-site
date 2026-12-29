/**
 * Articles are authored on Paragraph (paragraph.com/@quintes) and published
 * on quintes.org from Paragraph's RSS feed, so posts read on our own site
 * instead of sending visitors to Paragraph. New Paragraph posts show up
 * automatically after the revalidation window.
 */
import { APPROVED_ARTICLE_SLUGS } from "./approved-articles";

const APPROVED = new Set(APPROVED_ARTICLE_SLUGS);

const FEED_URL = "https://api.paragraph.xyz/blogs/rss/@quintes";
export const ARTICLES_REVALIDATE_SECONDS = 3600;

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO string
  html: string;
  coverImage?: string;
  sourceUrl: string;
};

function decodeEntities(s: string): string {
  return s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&amp;/g, "&");
}

function unwrap(raw: string | undefined): string {
  if (!raw) return "";
  const cdata = raw.match(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/);
  return cdata ? cdata[1] : decodeEntities(raw);
}

function tag(item: string, name: string): string {
  const escaped = name.replace(":", "\\:");
  const m = item.match(new RegExp(`<${escaped}(?:\\s[^>]*)?>([\\s\\S]*?)</${escaped}>`));
  return unwrap(m?.[1]).trim();
}

/** Paragraph serves originals up to ~11000px / 3MB; ask its image CDN for a web-sized copy. */
function resizeImages(s: string): string {
  return s.replace(/img\.paragraph\.com\/cdn-cgi\/image\/format=auto\//g, "img.paragraph.com/cdn-cgi/image/format=auto,width=1400/");
}

/** Defensive cleanup: the feed is our own content, but never ship scripts or inline handlers. */
function sanitize(html: string): string {
  return resizeImages(html)
    .replace(/<img(?![^>]*\bloading=)/gi, '<img loading="lazy"')
    .replace(/<(script|style|iframe|object|embed)[\s\S]*?<\/\1>/gi, "")
    .replace(/<(script|iframe|object|embed)[^>]*\/?>/gi, "")
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/(href|src)\s*=\s*(["'])\s*javascript:[^"']*\2/gi, '$1="#"')
    // Our own site's URLs should stay in the same tab.
    .replace(/<a([^>]*?)href="https?:\/\/(?:www\.)?quintes\.org\/?([^"]*)"([^>]*)>/gi, (_m, a, path, b) =>
      `<a${a.replace(/\starget="[^"]*"/, "")}href="/${path}"${b.replace(/\starget="[^"]*"/, "")}>`,
    )
    // Links to other approved Quintes posts point to the on-site article instead.
    .replace(/https?:\/\/paragraph\.(?:xyz|com)\/@quintes\/([a-z0-9-]+)/gi, (url, slug) =>
      APPROVED.has(slug.toLowerCase()) ? `/articles/${slug}` : url,
    );
}

function parseFeed(xml: string): Article[] {
  const items = xml.match(/<item>[\s\S]*?<\/item>/g) ?? [];
  return items
    .map((item): Article | null => {
      const link = tag(item, "link");
      const slug = link.split("/").filter(Boolean).pop() ?? "";
      const html = tag(item, "content:encoded");
      if (!slug || !html || !APPROVED.has(slug)) return null;
      const pub = new Date(tag(item, "pubDate"));
      const enclosure = item.match(/<enclosure[^>]*\burl="([^"]+)"/)?.[1];
      const firstImg = html.match(/<img[^>]*\bsrc="([^"]+)"/)?.[1];
      return {
        slug,
        title: tag(item, "title"),
        excerpt: tag(item, "description").replace(/\s+/g, " ").slice(0, 200),
        date: isNaN(pub.getTime()) ? new Date(0).toISOString() : pub.toISOString(),
        html: sanitize(html),
        coverImage: resizeImages(decodeEntities(enclosure || firstImg || "")) || undefined,
        sourceUrl: link,
      };
    })
    .filter((a): a is Article => a !== null)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getArticles(): Promise<Article[]> {
  try {
    const res = await fetch(FEED_URL, { next: { revalidate: ARTICLES_REVALIDATE_SECONDS } });
    if (!res.ok) throw new Error(`Feed responded ${res.status}`);
    return parseFeed(await res.text());
  } catch (err) {
    console.error("[articles] Could not load Paragraph feed:", err);
    return [];
  }
}

export async function getArticle(slug: string): Promise<Article | undefined> {
  return (await getArticles()).find((a) => a.slug === slug);
}

export function formatArticleDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}
