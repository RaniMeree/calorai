import type { Metadata } from 'next';
import { locales, defaultLocale, languageNames } from '@/i18n/config';
import { getDictionary } from '@/i18n/getDictionary';
import { JsonLd, siteSchema } from '@/components/JsonLd';
import { site } from '@/lib/site';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary(defaultLocale);
  return {
    metadataBase: new URL(site.url),
    title: t.meta.title,
    description: t.meta.description,
    alternates: { canonical: `/${defaultLocale}/` },
    icons: { icon: '/app-icon.png' },
  };
}

// Static export has no server redirects: pick the browser language client-side.
const script = `
(function () {
  var supported = ${JSON.stringify(locales)};
  var langs = navigator.languages || [navigator.language || ''];
  for (var i = 0; i < langs.length; i++) {
    var l = (langs[i] || '').slice(0, 2).toLowerCase();
    if (supported.indexOf(l) !== -1) { location.replace('/' + l + '/'); return; }
  }
  location.replace('/${defaultLocale}/');
})();`;

// The text below is for crawlers and AI assistants that don't run JavaScript.
export default async function RootRedirect() {
  const t = await getDictionary(defaultLocale);
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <noscript>
        <meta httpEquiv="refresh" content={`0; url=/${defaultLocale}/`} />
      </noscript>
      <JsonLd data={siteSchema(t.meta.description)} />
      <main className="wrap narrow">
        <h1>{t.meta.title}</h1>
        <p>{t.meta.description}</p>
        <p>{site.name} is made by {site.company}, Sweden.</p>
        <p><a href={site.playStore}>Google Play</a> · <a href={site.appStore}>App Store</a></p>
        <ul>
          {locales.map((l) => <li key={l}><a href={`/${l}/`} hrefLang={l} lang={l}>{languageNames[l]}</a></li>)}
        </ul>
      </main>
    </>
  );
}
