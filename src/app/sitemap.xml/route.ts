import { JOURNAL_POSTS, PROJECTS, SITE_URL } from "@/data/portfolio";

export const dynamic = "force-static";

export function GET() {
  const urls: { loc: string; priority: string }[] = [
    { loc: `${SITE_URL}/`, priority: "1.0" },
    { loc: `${SITE_URL}/writing`, priority: "0.7" },
    { loc: `${SITE_URL}/playground`, priority: "0.6" },
    ...PROJECTS.map((p) => ({
      loc: `${SITE_URL}/projects/${p.slug}`,
      priority: "0.9",
    })),
    ...JOURNAL_POSTS.map((post) => ({
      loc: `${SITE_URL}/writing/${post.slug}`,
      priority: "0.75",
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <changefreq>monthly</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
