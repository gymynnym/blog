import type { APIRoute } from 'astro';
import { locales, ui } from '@/lib/i18n';
import { feedPath, homePath, postsPath, projectsPath } from '@/lib/routes';

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('Set site in astro.config.mjs to generate llms.txt.');

  const languages = new Intl.DisplayNames('en', { type: 'language' });
  const link = (title: string, path: string) => `- [${title}](${new URL(path, site).href})`;
  const lines = [
    '# gymynnym blog',
    '',
    `> ${ui.en.blogDescription}`,
    ...locales.flatMap((locale) => [
      '',
      `## ${languages.of(locale)}`,
      '',
      link(ui[locale].latestPosts, homePath(locale)),
      link(ui[locale].allPosts, postsPath(locale)),
      link(ui[locale].projects, projectsPath(locale)),
      link(`${ui[locale].feedTitle} RSS`, feedPath(locale)),
    ]),
    '',
    '## Optional',
    '',
    link('XML sitemap', '/sitemap.xml'),
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
