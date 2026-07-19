import Link from 'next/link';
import { getArticles } from '@/lib/ressources';
import { Metadata } from 'next';

import { getDictionary } from '@/lib/dictionaries';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return {
    title: dict.blogMeta.title,
    description: dict.blogMeta.desc,
    alternates: {
      languages: {
        'fr': '/fr/ressources',
        'de': '/de/ressources',
        'it': '/it/ressources',
        'en': '/en/ressources',
      },
    },
  };
}

export default async function RessourcesIndex({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const articles = getArticles(lang);

  const loc = {
    fr: {
      title: 'Ressources & Guides IPTV',
      subtitle: 'Tout ce que vous devez savoir sur l\'IPTV, de l\'installation au choix de la meilleure application.',
      readBtn: 'Lire l\'article'
    },
    de: {
      title: 'Ressourcen & IPTV-Leitfäden',
      subtitle: 'Alles, was Sie über IPTV wissen müssen, von der Installation bis zur Auswahl der besten Anwendung.',
      readBtn: 'Artikel lesen'
    },
    it: {
      title: 'Risorse e Guide IPTV',
      subtitle: 'Tutto quello che devi sapere sull\'IPTV, dall\'installazione alla scelta della migliore applicazione.',
      readBtn: 'Leggi l\'articolo'
    },
    en: {
      title: 'Resources & IPTV Guides',
      subtitle: 'Everything you need to know about IPTV, from installation to choosing the best application.',
      readBtn: 'Read article'
    }
  };
  const t = loc[lang as keyof typeof loc] || loc.fr;

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            {t.title}
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            {t.subtitle}
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <Link key={article.slug} href={`/${lang}/ressources/${article.slug}`} className="flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 uppercase tracking-wider">
                    {article.language}
                  </span>
                  <span className="text-sm text-gray-500">
                    {new Date(article.date).toLocaleDateString(
                      article.language === 'en' ? 'en-US' : article.language === 'it' ? 'it-IT' : article.language === 'de' ? 'de-DE' : 'fr-FR',
                      { year: 'numeric', month: 'long', day: 'numeric' }
                    )}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3 line-clamp-2">
                  {article.title}
                </h2>
                <p className="text-gray-600 line-clamp-3 mb-6 flex-1">
                  {article.description}
                </p>
                <div className="mt-auto flex items-center text-[var(--color-primary)] font-semibold">
                  {t.readBtn}
                  <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
