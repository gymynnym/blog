import type { APIRoute } from 'astro';
import { seriesPages } from '@/lib/archives';
import { locales, ui } from '@/lib/i18n';
import { publishedPosts } from '@/lib/posts';
import { feedPath, homePath, postsPath, projectsPath, seriesPath } from '@/lib/routes';

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('Set site in astro.config.mjs to generate llms.txt.');

  const series = await seriesPages(await publishedPosts());
  const languages = new Intl.DisplayNames('en', { type: 'language' });
  const link = (title: string, path: string) => `- [${title}](${new URL(path, site).href})`;
  const lines = [
    '# gymynnym blog',
    '',
    `> ${ui.en.blogDescription}`,
    '',
    'Korean is the default language. Each article links to its available translations.',
    ...locales.flatMap((locale) => [
      '',
      `## ${languages.of(locale)}`,
      '',
      link(ui[locale].latestPosts, homePath(locale)),
      link(ui[locale].allPosts, postsPath(locale)),
      link(ui[locale].projects, projectsPath(locale)),
      ...series
        .filter(({ params }) => params.lang === locale)
        .map(({ params, props }) => link(props.entry.data.name[locale], seriesPath(locale, params.slug))),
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
