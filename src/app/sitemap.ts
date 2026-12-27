import type { MetadataRoute } from 'next';
import { translatedLocales } from '@/i18n/getDictionary';
import { posts, postLang } from '@/content/posts';
import { dishes } from '@/content/dishes';
import { site, pages, legalPages } from '@/lib/site';

export const dynamic = 'force-static';

// Only translated languages are listed; English copies in other languages are noindex.
// Legal texts and most blog posts are English only, so they are listed once, under /en/.
// Posts written in another language are listed once, under that language.
const postDates = new Map(posts.map((p) => [`blog/${p.slug}`, p.date]));

export default function sitemap(): MetadataRoute.Sitemap {
  const postPaths = posts.filter((p) => postLang(p) === 'en').map((p) => `blog/${p.slug}`);
  const englishOnly = ['privacy', 'terms', ...postPaths];
  const paths = ['', ...pages, 'calorie-calculator', ...legalPages, ...postPaths];
  const url = (l: string, p: string) => `${site.url}/${l}/${p ? `${p}/` : ''}`;
  return paths.flatMap((p) => {
    const langs = englishOnly.includes(p) ? ['en'] : translatedLocales;
    return langs.map((lang) => ({
      url: url(lang, p),
      // Only pages with a real content date get one; a build date would tell Google everything changed.
      lastModified: postDates.get(p),
      changeFrequency: p === '' || p === 'blog' ? 'weekly' as const : 'monthly' as const,
      priority: p === '' ? 1 : p.startsWith('blog/') ? 0.6 : 0.8,
      alternates: { languages: Object.fromEntries(langs.map((l) => [l, url(l, p)])) },
    }));
  }).concat(posts.filter((p) => postLang(p) !== 'en').map((p) => ({
    url: url(postLang(p), `blog/${p.slug}`),
    lastModified: p.date,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
    alternates: { languages: { [postLang(p)]: url(postLang(p), `blog/${p.slug}`) } },
  }))).concat(dishes.map((d) => ({
    url: url(d.lang, `calories/${d.slug}`),
    lastModified: d.updated ?? d.date,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
    alternates: { languages: { [d.lang]: url(d.lang, `calories/${d.slug}`) } },
  })));
}
