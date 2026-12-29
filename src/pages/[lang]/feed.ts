import rss from '@astrojs/rss';
import type { APIRoute, GetStaticPaths } from 'astro';
import { isLocale, languageTags, locales, ui } from '@/lib/i18n';
import { postDescription, postRoute, publishedPosts } from '@/lib/posts';
import { homePath, postPath } from '@/lib/routes';

export const getStaticPaths = (() => locales.map((lang) => ({ params: { lang } }))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ params, site }) => {
  if (!isLocale(params.lang)) {
    return new Response('Not found', { status: 404 });
  }

  const locale = params.lang;
  const posts = await publishedPosts(locale);

  return rss({
    title: ui[locale].feedTitle,
    description: ui[locale].blogDescription,
    site: new URL(homePath(locale), site),
    customData: `<language>${languageTags[locale]}</language>`,
    items: posts.map((post) => {
      const { slug } = postRoute(post);

      return {
        title: post.data.title,
        description: postDescription(post),
        pubDate: post.data.publishedAt,
        link: postPath(locale, slug),
      };
    }),
  });
};
