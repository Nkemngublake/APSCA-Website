// Two languages: French at the root of the site, English under /en/.
export type Lang = 'fr' | 'en';

export const langOf = (url: URL | string): Lang => {
  const p = typeof url === 'string' ? url : url.pathname;
  return p === '/en' || p.startsWith('/en/') ? 'en' : 'fr';
};

// French path -> English path, for every page that exists in both languages.
const routes: [string, string][] = [
  ['/', '/en/'],
  ['/a-propos', '/en/about'],
  ['/expertise', '/en/expertise'],
  ['/projets', '/en/projects'],
  ['/actualites', '/en/news'],
  ['/conseils-sante', '/en/health-tips'],
  ['/evenements', '/en/events'],
  ['/nous-rejoindre', '/en/careers'],
  ['/contact', '/en/contact'],
  ['/collaborer', '/en/work-with-us'],
  ['/mentions-legales', '/en/legal-notice'],
  ['/confidentialite', '/en/privacy'],
  ['/rss.xml', '/en/rss.xml'],
];

const split = (href: string) => {
  const m = href.match(/^([^#?]*)([?#].*)?$/)!;
  return [m[1] || '/', m[2] || ''];
};

/** Turn a French link into the link for the given language. */
export const u = (href: string, lang: Lang) => {
  if (lang === 'fr' || /^(https?:|mailto:|tel:)/.test(href)) return href;
  const [path, rest] = split(href);
  const clean = path.replace(/\/$/, '') || '/';
  for (const [fr, en] of routes) {
    if (clean === fr) return en + rest;
    if (fr !== '/' && clean.startsWith(fr + '/')) return en + clean.slice(fr.length) + rest;
  }
  return href;
};

/** The same page in the other language. */
export const otherLang = (pathname: string): { lang: Lang; href: string } => {
  const clean = pathname.replace(/\/$/, '') || '/';
  if (langOf(clean) === 'en') {
    for (const [fr, en] of routes) {
      const e = en.replace(/\/$/, '') || '/en';
      if (clean === e) return { lang: 'fr', href: fr };
      if (e !== '/en' && clean.startsWith(e + '/')) return { lang: 'fr', href: fr + clean.slice(e.length) };
    }
    return { lang: 'fr', href: '/' };
  }
  return { lang: 'en', href: u(clean, 'en') };
};

/** Pick the text for the current language. */
export const tr = (lang: Lang) => (fr: string, en: string) => (lang === 'en' ? en : fr);

export const locale = (lang: Lang) => (lang === 'en' ? 'en-GB' : 'fr-FR');
