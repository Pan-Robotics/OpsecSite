// Per-route head tags for the production SPA. The client bundle is one static
// index.html whose head describes the homepage, so without this every URL
// (including the app launcher and any typo) told search engines "I am a copy of
// https://cryptoopsec.com/" with HTTP 200. Here each known route gets its own
// canonical URL, title and description, and unknown paths get a real 404 with
// noindex (the SPA still renders its Not Found page).

export const SITE_URL = "https://cryptoopsec.com";
export const APPS_URL = "https://apps.cryptoopsec.com";

type Page = { canonical: string; title: string; description: string };

const LAUNCHER: Page = {
  // The launcher is served both at apps.cryptoopsec.com/ and cryptoopsec.com/apps;
  // the subdomain is the one URL search engines should index.
  canonical: `${APPS_URL}/`,
  title: "CryptoOpsec Apps: Free Crypto Research and Self-Custody Tools",
  description:
    "Every CryptoOpsec tool in one place: DYOR token scoring on fundamentals, tokenomics and on-chain data, the legacy OP Mainnet bridge, and more. Free, no custody.",
};

/** Head overrides for a known route ("/" or "/apps"); null keeps the homepage head as built. */
function pageFor(host: string, p: "/" | "/apps"): Page | null {
  const isApps = host.toLowerCase().startsWith("apps.");
  return p === "/apps" || isApps ? LAUNCHER : null;
}

const escapeAttr = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function setMeta(html: string, attr: "name" | "property", key: string, value: string): string {
  const re = new RegExp(`(<meta ${attr}="${key.replace(/[.:]/g, "\\$&")}" content=")[^"]*(")`);
  return html.replace(re, `$1${escapeAttr(value)}$2`);
}

/** The HTML and status for one request, from the built index.html template. */
export function renderIndex(template: string, host: string, urlPath: string): { status: number; html: string } {
  const p = urlPath.replace(/\/+$/, "") || "/";
  const known = p === "/" || p === "/apps";
  if (!known) {
    const html = template
      .replace(/\s*<link rel="canonical" href="[^"]*">/, "")
      .replace("</head>", '    <meta name="robots" content="noindex">\n  </head>')
      .replace(/<title>[^<]*<\/title>/, "<title>Page not found: CryptoOpsec</title>");
    return { status: 404, html };
  }
  const page = pageFor(host, p as "/" | "/apps");
  if (!page) return { status: 200, html: template };
  let html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(page.title)}</title>`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${page.canonical}$2`);
  html = setMeta(html, "name", "description", page.description);
  html = setMeta(html, "property", "og:url", page.canonical);
  html = setMeta(html, "property", "og:title", page.title);
  html = setMeta(html, "property", "og:description", page.description);
  html = setMeta(html, "name", "twitter:title", page.title);
  html = setMeta(html, "name", "twitter:description", page.description);
  return { status: 200, html };
}
