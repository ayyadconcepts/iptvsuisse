import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';

// Components
import OffersGrid from '@/components/OffersGrid';
import ChannelShowcase from '@/components/ChannelShowcase';
import InstallationGuide from '@/components/InstallationGuide';
import AboutIPTV from '@/components/AboutIPTV';
import FAQSection from '@/components/FAQSection';

// Data
import { generalFAQ } from '@/lib/faq';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { offers } from '@/lib/offers';
import { generateProductJsonLd } from '@/lib/jsonld';
import { getDictionary } from '@/lib/dictionaries';

// Generate metadata dynamically to avoid statically exporting the hardcoded ones
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return {
    title: dict.metadata.title,
    description: dict.metadata.description,
  };
}

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const popularOffer = offers.find(o => o.id === '1-an') || offers[0];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Script
        id="home-json-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateProductJsonLd(popularOffer)) }}
      />
      
      {/* 1. Hero Section (Split Banner) */}
      <section className="w-full flex flex-col md:flex-row">
        {/* Left Side */}
        <div className="w-full md:w-1/2 bg-[#0a1128] text-white p-8 md:p-16 lg:p-24 flex flex-col justify-center relative overflow-hidden min-h-[400px]">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight max-w-md pr-16 md:pr-0 mt-4 md:mt-0" dangerouslySetInnerHTML={{ __html: dict.hero.title }}></h1>
          <div className="absolute right-4 top-4 md:right-16 md:top-24 bg-[var(--color-accent)] rounded-full h-20 w-20 md:h-24 md:w-24 flex items-center justify-center transform rotate-12 shadow-lg">
            <span className="text-white font-bold text-center leading-tight text-sm md:text-base">
              {dict.hero.priceLabel}<br /><span className="text-xl md:text-2xl">{dict.hero.price}</span>
            </span>
          </div>
          <div>
            <Link href={`/${lang}/#offres`} className="btn-primary mt-4 text-lg px-8 py-3 inline-block">
              {dict.hero.btn}
            </Link>
          </div>
          {/* Abstract placeholder shape */}
          <div className="absolute bottom-[-20%] right-[-10%] w-64 h-64 bg-white/5 rounded-xl transform rotate-45"></div>
        </div>

        {/* Right Side */}
        <div className="w-full md:w-1/2 bg-[#f0f5ff] text-[#0a1128] p-8 md:p-16 lg:p-24 flex flex-col justify-center relative min-h-[400px]">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 max-w-md text-[var(--color-primary)]" dangerouslySetInnerHTML={{ __html: dict.hero.subtitle }}></h2>
          <div className="mt-8 flex items-center justify-center relative w-full h-48 md:h-64 bg-blue-100/50 rounded-2xl shadow-md border border-gray-100">
             <Image src="/iptv-suisse-premium.jpg" alt="Abonnement IPTV Suisse sur TV et mobile" fill className="object-cover rounded-2xl" priority />
             <div className="absolute -bottom-4 right-8 bg-[var(--color-accent)] text-white text-xs font-bold px-3 py-2 rounded-full transform -rotate-6 shadow-md z-10">
                {dict.hero.testBtn}
             </div>
          </div>
        </div>
      </section>

      {/* 2. Stats Section */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="mx-auto max-w-5xl px-4 flex flex-wrap justify-center gap-8 md:gap-16">
          {[
            { icon: '📡', value: '22 000+', label: dict.stats.channels },
            { icon: '🎬', value: '118 000+', label: dict.stats.movies },
            { icon: '📺', value: '44 000+', label: dict.stats.series },
            { icon: '⚡', value: '4K', label: dict.stats.uhd },
            { icon: '🛡️', value: '0', label: dict.stats.noCuts }
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-4 group cursor-default">
              <div className="h-20 w-20 rounded-full bg-gray-50 flex items-center justify-center text-3xl group-hover:bg-blue-50 group-hover:scale-110 transition-all border border-gray-100">
                {item.icon}
              </div>
              <div className="text-center whitespace-nowrap">
                <span className="text-lg font-bold text-gray-900 group-hover:text-[var(--color-primary)] transition-colors">{item.value}</span>
                <span className="ml-1.5 text-sm font-semibold text-gray-500 uppercase tracking-wider">{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Channel Showcase */}
      <ChannelShowcase lang={lang} />

      {/* 4. Offers Grid */}
      <OffersGrid dict={dict} lang={lang} />

      {/* 1 Month Test Banner (Below Plans) */}
      <section className="mx-auto max-w-7xl px-4 pt-2 pb-16 md:pb-24">
        <div className="w-full rounded-2xl bg-[#0044cc] bg-gradient-to-r from-[#0055ff] to-[#0044cc] p-6 md:py-8 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
          <div className="absolute right-0 top-0 w-1/2 h-full bg-white/10 skew-x-12 transform translate-x-1/4"></div>
          <div className="z-10">
            <h3 className="text-white text-xl md:text-2xl font-bold mb-1">
              {dict.testBanner.title}
            </h3>
            <p className="text-blue-50 text-sm md:text-base font-medium">
              {dict.testBanner.desc}
            </p>
          </div>
          <a href={getWhatsAppUrl("Abonnement Test 1 Mois", "9 CHF", lang)} target="_blank" rel="noopener noreferrer" className="btn-white whitespace-nowrap z-10 px-8 py-3 inline-block text-center font-bold text-[#0055ff] shrink-0">
            {dict.testBanner.btn}
          </a>
        </div>
      </section>

      {/* 8. Installation Guide */}
      <InstallationGuide lang={lang} />

      {/* 9. About IPTV */}
      <AboutIPTV lang={lang} />

      {/* 11. FAQ Section */}
      <FAQSection faqs={generalFAQ} lang={lang} />
    </div>
  );
}
