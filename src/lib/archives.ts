import { getCollection, type CollectionEntry } from 'astro:content';
import { locales } from '@/lib/i18n';
import { postRoute, type Post } from '@/lib/posts';
import { localizedLinks, seriesPath, topicPath } from '@/lib/routes';

function archivePages<T extends CollectionEntry<'topics' | 'series'>>(
  entries: T[],
  posts: Post[],
  belongsTo: (post: Post, id: string) => boolean,
  path: typeof topicPath,
) {
  return entries.flatMap((entry) => {
    const { slug } = entry.data;
    const matches = posts.filter((post) => belongsTo(post, entry.id));
    const languages = locales.filter((locale) => matches.some((post) => postRoute(post).locale === locale));
    const languageLinks = localizedLinks((locale) => path(locale, slug), languages);
    return languages.map((lang) => ({
      params: { lang, slug },
      props: { lang, entry, languageLinks, posts: matches.filter((post) => postRoute(post).locale === lang) },
    }));
  });
}

export async function topicPages(posts: Post[]) {
  return archivePages(
    await getCollection('topics'),
    posts,
    (post, id) => post.data.topics?.some((topic) => topic.id === id) ?? false,
    topicPath,
  );
}

export async function seriesPages(posts: Post[]) {
  return archivePages(await getCollection('series'), posts, (post, id) => post.data.series?.id === id, seriesPath);
}
