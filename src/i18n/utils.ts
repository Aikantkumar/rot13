import { defaultLang, languages, showDefaultLang, ui, type Lang } from './ui';

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang && lang in ui) return lang as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]): string {
    return ui[lang][key] || ui[defaultLang][key];
  };
}

export function stripLangFromPath(pathname: string): string {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length > 0 && segments[0] in languages) {
    segments.shift();
  }
  return segments.length === 0 ? '/' : `/${segments.join('/')}`;
}

export function getLocalizedPath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const basePath = stripLangFromPath(clean);
  if (!showDefaultLang && lang === defaultLang) {
    return basePath;
  }
  return basePath === '/' ? `/${lang}/` : `/${lang}${basePath}`;
}

export function useTranslatedPath(lang: Lang) {
  return function translatePath(path: string, targetLang: Lang = lang): string {
    return getLocalizedPath(path, targetLang);
  };
}

export interface AlternateLink {
  lang: string;
  href: string;
}

export function getAlternateLinks(
  basePath: string,
  siteOrigin = 'https://rot-13.com',
): AlternateLink[] {
  const cleanBase = stripLangFromPath(basePath);
  const links: AlternateLink[] = (Object.keys(languages) as Lang[]).map((l) => ({
    lang: l,
    href: `${siteOrigin}${getLocalizedPath(cleanBase, l)}`,
  }));
  links.push({
    lang: 'x-default',
    href: `${siteOrigin}${getLocalizedPath(cleanBase, defaultLang)}`,
  });
  return links;
}

export function getLangStaticPaths(): Array<{ params: { lang: string | undefined } }> {
  return (Object.keys(languages) as Lang[]).map((l) => ({
    params: { lang: l === defaultLang && !showDefaultLang ? undefined : l },
  }));
}
