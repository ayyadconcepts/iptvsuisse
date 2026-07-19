import type { MetadataRoute } from 'next';
import { landingPages } from '@/lib/landing-pages-config';
import { getArticles } from '@/lib/ressources';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://getiptv.ch';
  const locales = ['fr', 'de', 'it', 'en'];

  const sitemapEntries: MetadataRoute.Sitemap = [];

  // Helper function to generate hreflang alternates
  const getAlternates = (path: string) => {
    const alternates: Record<string, string> = {};
    locales.forEach((l) => {
      alternates[l] = `${baseUrl}/${l}${path}`;
    });
    return { languages: alternates };
  };

  locales.forEach((lang) => {
    // Static Pages
    sitemapEntries.push(
      {
        url: `${baseUrl}/${lang}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 1,
        alternates: getAlternates(''),
      },
      {
        url: `${baseUrl}/${lang}/ressources`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.8,
        alternates: getAlternates('/ressources'),
      },
      {
        url: `${baseUrl}/${lang}/cgv`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.5,
        alternates: getAlternates('/cgv'),
      },
      {
        url: `${baseUrl}/${lang}/privacy`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.5,
        alternates: getAlternates('/privacy'),
      },
      {
        url: `${baseUrl}/${lang}/impressum`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.5,
        alternates: getAlternates('/impressum'),
      }
    );

    // Landing Pages
    landingPages.forEach((page) => {
      sitemapEntries.push({
        url: `${baseUrl}/${lang}/${page.slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.9,
        alternates: getAlternates(`/${page.slug}`),
      });
    });

    // Articles
    const articles = getArticles(lang);
    articles.forEach((article) => {
      
      const getArticleAlternates = () => {
        const alternates: Record<string, string> = {};
        locales.forEach((l) => {
          const lArticles = getArticles(l);
          const translatedArticle = lArticles.find(a => a.originalSlug === article.originalSlug);
          if (translatedArticle) {
            alternates[l] = `${baseUrl}/${l}/ressources/${translatedArticle.slug}`;
          }
        });
        return { languages: alternates };
      };

      sitemapEntries.push({
        url: `${baseUrl}/${lang}/ressources/${article.slug}`,
        lastModified: new Date(article.date),
        changeFrequency: 'monthly',
        priority: 0.7,
        alternates: getArticleAlternates(),
      });
    });
  });

  return sitemapEntries;
}
