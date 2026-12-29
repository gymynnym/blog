import type { APIRoute } from 'astro';
import { seriesPages, topicPages } from '@/lib/archives';
import { locales, type LanguageLinks, type Locale } from '@/lib/i18n';
import { postRoute, publishedPosts, translationLinks } from '@/lib/posts';
import { alternateLinks, homePath, localizedLinks, postPath, postsPath, projectsPath } from '@/lib/routes';

interface SitemapEntry {
  path: string;
  lastmod?: Date;
  image?: string;
  languageLinks: LanguageLinks;
}

function localizedPages(pathForLocale: (locale: Locale) => string): SitemapEntry[] {
  const languageLinks = localizedLinks(pathForLocale);
  return locales.map((locale) => ({ path: pathForLocale(locale), languageLinks }));
}

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export const GET: APIRoute = async ({ site }) => {
  if (!site) {
    throw new Error('Set site in astro.config.mjs to generate sitemap.xml.');
  }

  const posts = await publishedPosts();
  const [topics, series] = await Promise.all([topicPages(posts), seriesPages(posts)]);

  const entries: SitemapEntry[] = [
    ...localizedPages(homePath),
    ...localizedPages(postsPath),
    ...localizedPages(projectsPath),
    ...posts.map((post) => {
      const { locale, slug } = postRoute(post);
      return {
        path: postPath(locale, slug),
        image: post.data.thumbnail,
        lastmod: post.data.updatedAt ?? post.data.publishedAt,
        languageLinks: translationLinks(post, posts),
      };
    }),
    ...[...topics, ...series].map(({ props: { languageLinks, lang } }) => ({
      path: languageLinks[lang]!,
      languageLinks,
    })),
  ];

  const urls = entries
    .sort((a, b) => a.path.localeCompare(b.path))
    .map(({ path, lastmod, image, languageLinks }) => {
      const alternates = alternateLinks(languageLinks, site).map(
        ({ language, href }) => `    <xhtml:link rel="alternate" hreflang="${language}" href="${escapeXml(href)}" />`,
      );
      return [
        '  <url>',
        `    <loc>${escapeXml(new URL(path, site).href)}</loc>`,
        ...(lastmod ? [`    <lastmod>${lastmod.toISOString()}</lastmod>`] : []),
        ...alternates,
        ...(image ? [`    <image:image><image:loc>${escapeXml(image)}</image:loc></image:image>`] : []),
        '  </url>',
      ].join('\n');
    });
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
