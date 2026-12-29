import { defaultLocale, locales, type LanguageLinks, type Locale } from '@/lib/i18n';

export const catalogPath = '/.well-known/ai-catalog.json';
export const llmsPath = '/llms.txt';
export const homePath = (locale: Locale) => `/${locale}/`;
export const postsPath = (locale: Locale) => `/${locale}/posts/`;
export const projectsPath = (locale: Locale) => `/${locale}/projects/`;
export const feedPath = (locale: Locale) => `/${locale}/feed.xml`;
export const postPath = (locale: Locale, slug: string) => `${postsPath(locale)}${slug}/`;
export const topicPath = (locale: Locale, slug: string) => `${postsPath(locale)}topics/${slug}/`;
export const seriesPath = (locale: Locale, slug: string) => `${postsPath(locale)}series/${slug}/`;

export function localizedLinks(
  path: (locale: Locale) => string,
  languages: readonly Locale[] = locales,
): LanguageLinks {
  return Object.fromEntries(languages.map((locale) => [locale, path(locale)]));
}

export function alternateLinks(links: LanguageLinks, site: URL) {
  const fallback = links[defaultLocale] ?? locales.map((locale) => links[locale]).find(Boolean);
  if (!fallback) throw new Error('A page must have at least one language.');
  return Object.entries({ ...links, 'x-default': fallback }).map(([language, path]) => ({
    language,
    href: new URL(path, site).href,
  }));
}
