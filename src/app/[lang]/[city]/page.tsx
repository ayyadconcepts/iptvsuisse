import { notFound } from 'next/navigation';
import { landingPages } from '@/lib/landing-pages-config';
import { landingPageTranslations } from '@/lib/landing-pages-translations';
import LandingTemplate from '@/components/LandingTemplate';
import { getDictionary } from '@/lib/dictionaries';

export async function generateStaticParams() {
  const locales = ['fr', 'de', 'it', 'en'];
  const params: { lang: string; city: string }[] = [];

  locales.forEach((lang) => {
    landingPages.forEach((page) => {
      params.push({ lang, city: page.slug });
    });
  });

  return params;
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; city: string }> }) {
  const { lang, city } = await params;
  const config = landingPages.find(p => p.slug === city);
  if (!config) return {};

  const translations = landingPageTranslations[config.slug]?.[lang] || {};

  return {
    title: translations.metaTitle || config.metaTitle,
    description: translations.metaDescription || config.metaDescription,
    alternates: {
      languages: {
        'fr': `/fr/${city}`,
        'de': `/de/${city}`,
        'it': `/it/${city}`,
        'en': `/en/${city}`,
      },
    },
  };
}

export default async function CityLandingPage({ params }: { params: Promise<{ lang: string; city: string }> }) {
  const { lang, city } = await params;
  const config = landingPages.find(p => p.slug === city);
  
  if (!config) {
    notFound();
  }

  const dict = await getDictionary(lang);
  const translations = landingPageTranslations[config.slug]?.[lang] || {};

  // We override the language of the config with the current URL parameter and apply translations
  const localizedConfig = { ...config, ...translations, language: lang as any };

  return <LandingTemplate config={localizedConfig} dict={dict} />;
}
