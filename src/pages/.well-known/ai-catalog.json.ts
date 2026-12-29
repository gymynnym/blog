import type { APIRoute } from 'astro';
import { locales, ui } from '@/lib/i18n';
import { feedPath, llmsPath } from '@/lib/routes';

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('Set site in astro.config.mjs to generate the AI catalog.');

  const languages = new Intl.DisplayNames('en', { type: 'language' });
  const publisher = `urn:air:${site.hostname}`;
  const catalog = {
    specVersion: '1.0',
    host: { displayName: 'gymynnym blog', documentationUrl: new URL(llmsPath, site).href },
    entries: [
      {
        identifier: `${publisher}:sitemap`,
        displayName: 'gymynnym blog sitemap',
        type: 'application/xml',
        url: new URL('/sitemap.xml', site).href,
        representativeQueries: [
          'Which articles and projects are published on gymynnym’s blog?',
          'Where can I find translations of a blog post by Jimin Park?',
        ],
      },
      ...locales.map((locale) => {
        const language = languages.of(locale);
        return {
          identifier: `${publisher}:posts-${locale}`,
          displayName: `${ui[locale].feedTitle} RSS`,
          type: 'application/rss+xml',
          url: new URL(feedPath(locale), site).href,
          representativeQueries: [
            `What are Jimin Park’s latest technical posts in ${language}?`,
            `How can I subscribe to gymynnym’s blog in ${language}?`,
          ],
        };
      }),
    ],
  };

  return Response.json(catalog, { headers: { 'Content-Type': 'application/ai-catalog+json' } });
};
