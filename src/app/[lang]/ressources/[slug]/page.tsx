import { getArticles } from '@/lib/ressources';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Link from 'next/link';
import { getArticleMeta } from '@/lib/article-meta';
import { getDictionary } from '@/lib/dictionaries';

export async function generateStaticParams() {
  const fr = getArticles('fr').map((article) => ({ lang: 'fr', slug: article.slug }));
  const de = getArticles('de').map((article) => ({ lang: 'de', slug: article.slug }));
  const it = getArticles('it').map((article) => ({ lang: 'it', slug: article.slug }));
  const en = getArticles('en').map((article) => ({ lang: 'en', slug: article.slug }));
  return [...fr, ...de, ...it, ...en];
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params;
  const articles = getArticles(lang);
  const article = articles.find((a) => a.slug === slug);
  if (!article) return {};
  
  const meta = getArticleMeta(slug, lang) || { title: article.title, description: article.description };
  
  const alternates: Record<string, string> = {};
  ['fr', 'de', 'it', 'en'].forEach((l) => {
    const lArticles = getArticles(l);
    const translatedArticle = lArticles.find(a => a.originalSlug === article.originalSlug);
    if (translatedArticle) {
      alternates[l] = `/${l}/ressources/${translatedArticle.slug}`;
    }
  });

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      languages: alternates,
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const articles = getArticles(lang);
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const dict = await getDictionary(lang);

  const toc: { id: string, title: string }[] = [];
  let contentWithIds = article.content;

  let counter = 0;
  contentWithIds = contentWithIds.replace(/<h2>(.*?)<\/h2>/g, (fullMatch, title) => {
    const id = `section-${counter++}`;
    toc.push({ id, title: title.replace(/<[^>]*>?/gm, '') });
    return `<h2 id="${id}" class="text-3xl font-extrabold mt-14 mb-6 text-gray-900 scroll-mt-24 border-b border-gray-100 pb-2">${title}</h2>`;
  });

  contentWithIds = contentWithIds.replace(/<h3>/g, '<h3 class="text-2xl font-bold mt-10 mb-4 text-gray-800">');
  contentWithIds = contentWithIds.replace(/<p>/g, '<p class="mb-6 text-gray-700 leading-relaxed text-lg">');
  contentWithIds = contentWithIds.replace(/<ul>/g, '<ul class="list-disc pl-6 mb-8 text-gray-700 space-y-2 text-lg">');
  contentWithIds = contentWithIds.replace(/<ol>/g, '<ol class="list-decimal pl-6 mb-8 text-gray-700 space-y-2 text-lg">');

  const loc = {
    fr: {
      home: 'Accueil',
      res: 'Ressources',
      toc: 'Sommaire de l\'article',
      testTitle: 'Testez GETIPTV SUISSE',
      testDesc: 'Accès immédiat à +22,000 chaînes & VOD en 4K.',
      testBtn: '1 Mois pour 9 CHF',
      published: 'Publié le'
    },
    de: {
      home: 'Startseite',
      res: 'Ressourcen',
      toc: 'Inhaltsverzeichnis',
      testTitle: 'Testen Sie GETIPTV SUISSE',
      testDesc: 'Sofortiger Zugriff auf 22.000+ Kanäle & VOD in 4K.',
      testBtn: '1 Monat für 9 CHF',
      published: 'Veröffentlicht am'
    },
    it: {
      home: 'Home',
      res: 'Risorse',
      toc: 'Sommario dell\'articolo',
      testTitle: 'Prova GETIPTV SVIZZERA',
      testDesc: 'Accesso immediato a 22.000+ canali e VOD in 4K.',
      testBtn: '1 Mese a 9 CHF',
      published: 'Pubblicato il'
    },
    en: {
      home: 'Home',
      res: 'Resources',
      toc: 'Table of Contents',
      testTitle: 'Try GETIPTV SWITZERLAND',
      testDesc: 'Immediate access to 22,000+ channels & VOD in 4K.',
      testBtn: '1 Month for 9 CHF',
      published: 'Published on'
    }
  };
  const t = loc[lang as keyof typeof loc] || loc.fr;

  return (
    <div className="bg-white min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        
        {/* Breadcrumb */}
        <nav className="mb-10 text-sm text-gray-500 font-medium">
          <Link href={`/${lang}`} className="hover:text-blue-600 transition-colors">{t.home}</Link>
          <span className="mx-3">›</span>
          <Link href={`/${lang}/ressources`} className="hover:text-blue-600 transition-colors">{t.res}</Link>
          <span className="mx-3">›</span>
          <span className="text-gray-900">{article.title}</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          
          {/* Sidebar TOC (Fixed on Desktop) */}
          <aside className="lg:w-1/4 order-2 lg:order-1">
            <div className="sticky top-28 bg-gray-50 p-6 rounded-2xl border border-gray-200 shadow-sm">
              <h3 className="font-bold text-gray-900 uppercase tracking-wider text-xs mb-5">{t.toc}</h3>
              <ul className="space-y-3 border-l-2 border-gray-200 pl-4">
                {toc.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="block text-gray-600 hover:text-[var(--color-primary)] hover:translate-x-1 transition-transform text-sm font-medium">
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
              
              <div className="mt-8 pt-8 border-t border-gray-200">
                <p className="font-extrabold text-gray-900 mb-2">{t.testTitle}</p>
                <p className="text-sm text-gray-600 mb-5">{t.testDesc}</p>
                <Link href={`/${lang}#offres`} className="block w-full bg-[#FF0000] text-white text-center font-bold py-3 px-4 rounded-xl hover:bg-red-700 transition-colors shadow-md">
                  {t.testBtn}
                </Link>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <article className="lg:w-3/4 order-1 lg:order-2">
            <header className="mb-12">
              <div className="flex items-center gap-3 text-sm text-gray-500 mb-6">
                <span className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 font-bold text-blue-800 uppercase tracking-wider text-xs">
                  {article.language}
                </span>
                <span>{t.published} {new Date(article.date).toLocaleDateString(
                  article.language === 'en' ? 'en-US' : article.language === 'it' ? 'it-IT' : article.language === 'de' ? 'de-DE' : 'fr-FR'
                )}</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-[1.15]">
                {article.title}
              </h1>
              <p className="text-xl md:text-2xl text-gray-500 font-medium leading-relaxed">
                {article.description}
              </p>
            </header>

            <div 
              className="article-content"
              dangerouslySetInnerHTML={{ __html: contentWithIds }} 
            />
          </article>
        </div>
      </div>
    </div>
  );
}
