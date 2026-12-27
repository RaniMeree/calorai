import { load, pageMeta, type LangParams } from '@/lib/page';
import { calcTexts } from '@/content/calculator';
import { site } from '@/lib/site';
import { PageHero } from '@/components/Sections';
import CalorieCalculator from '@/components/CalorieCalculator';
import StoreButtons from '@/components/StoreButtons';
import { JsonLd, faqSchema } from '@/components/JsonLd';

export async function generateMetadata(p: LangParams) {
  const { lang } = await load(p);
  const c = calcTexts[lang];
  return pageMeta(lang, 'calorie-calculator', c.title, c.description);
}

export default async function CalorieCalculatorPage(p: LangParams) {
  const { lang, t } = await load(p);
  const c = calcTexts[lang];
  const base = `10 × ${c.weight} (kg) + 6.25 × ${c.height} (cm) − 5 × ${c.age}`;
  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'WebApplication', name: c.h1, description: c.description,
        url: `${site.url}/${lang}/calorie-calculator/`, applicationCategory: 'HealthApplication', operatingSystem: 'Any', inLanguage: lang,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, publisher: { '@type': 'Organization', name: site.company },
      }} />
      <JsonLd data={faqSchema(c.faq)} />
      <PageHero heading={c.h1} sub={c.sub} />
      <div className="wrap narrow calc-page">
        <CalorieCalculator lang={lang} c={c} />
        <aside className="post-cta">
          <img src="/app-icon.png" alt="" width={64} height={64} />
          <div>
            <b>{t.blogPage.ctaTitle}</b>
            <p>{t.blogPage.ctaText}</p>
            <StoreButtons t={t} campaign="calorie-calculator" />
          </div>
        </aside>
        <div className="prose">
          <h2>{c.how}</h2>
          <p>{c.how1}</p>
          <ul>
            <li>{c.female}: <bdi>{base} − 161</bdi></li>
            <li>{c.male}: <bdi>{base} + 5</bdi></li>
          </ul>
          <p>{c.how2}</p>
          <h2>{t.home.faq.title}</h2>
          {c.faq.map((f) => <div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}
          <div className="sources calc-sources">
            <h2>{t.blogPage.sources}</h2>
            <ul>
              <li lang="en" dir="ltr">Mifflin MD et al. A new predictive equation for resting energy expenditure in healthy individuals. Am J Clin Nutr, 1990. <a href="https://pubmed.ncbi.nlm.nih.gov/2305711/" rel="noopener">PubMed</a></li>
              <li lang="en" dir="ltr"><a href="/en/blog/how-calorai-calculates-your-calories/" hrefLang="en">How CalorAI calculates your daily calories</a></li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
