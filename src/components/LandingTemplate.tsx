import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';
import { LandingPageConfig } from '@/lib/landing-pages-config';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import ChannelShowcase from '@/components/ChannelShowcase';
import { generateLocalBusinessJsonLd, generateProductJsonLd } from '@/lib/jsonld';
import { offers } from '@/lib/offers';

const localDict = {
  fr: {
    heroAction: "Action",
    heroExclusive: "Pour tous:\nnos exclusivités TV, Sports & Cinéma.",
    heroBtn: "Profiter",
    test1Mois: "Test 1 Mois",
    stats: { channels: "Chaînes", movies: "Films", series: "Séries", uhd: "Ultra HD", noBuffering: "Coupure" },
    catalogSubtitle: "Notre catalogue complet",
    catalogTitle: "Tout ce que vous aimez,\nen un seul abonnement",
    catalogSwiss: "Chaînes Suisses & Européennes",
    catalogSports: "Chaînes sportives",
    catalogSportsTags: ['Hockey sur glace', 'Football européen', 'Ligue des Champions', 'Premier League', 'Liga', 'Serie A', 'Formule 1', 'MotoGP', 'NBA', 'Tennis en direct'],
    catalogIntl: "Chaînes internationales",
    catalogIntlSub: "190+ pays couverts",
    catalogVod: "Films et séries — VOD",
    catalogVodTags: ['Séries Premium', 'Films Récents', 'Documentaires', 'Animation'],
    offersTitle: "Nos Offres Premium",
    offersSubtitle: "Choisissez le plan qui vous convient",
    month: "Mois",
    months: "Mois",
    popular: "Populaire",
    perMonth: "/mois",
    getOffer: "Choisir cette offre",
    testBannerTitle: "Pas encore prêt ? Testez pour un mois à seulement 9 CHF",
    testBannerDesc: "Accès complet à toutes les chaînes et VOD pour 30 jours.",
    testBtn: "Tester 1 mois",
    homeCtaSubtitle: "Envie d'en savoir plus ? Parcourez la liste complète de nos chaînes, nos tutoriels d'installation et tous les avantages de notre service IPTV.",
    homeCtaBtn: "Visiter le site complet"
  },
  de: {
    heroAction: "Aktion",
    heroExclusive: "Für alle:\nunsere TV-, Sport- & Kino-Exklusivitäten.",
    heroBtn: "Profitieren",
    test1Mois: "1 Monat Test",
    stats: { channels: "Sender", movies: "Filme", series: "Serien", uhd: "Ultra HD", noBuffering: "Pufferung" },
    catalogSubtitle: "Unser kompletter Katalog",
    catalogTitle: "Alles was Sie lieben,\nin einem Abo",
    catalogSwiss: "Schweizer & Europäische Sender",
    catalogSports: "Sportsender",
    catalogSportsTags: ['Eishockey', 'Europäischer Fussball', 'Champions League', 'Premier League', 'Liga', 'Serie A', 'Formel 1', 'MotoGP', 'NBA', 'Live Tennis'],
    catalogIntl: "Internationale Sender",
    catalogIntlSub: "190+ Länder",
    catalogVod: "Filme und Serien — VOD",
    catalogVodTags: ['Premium Serien', 'Aktuelle Filme', 'Dokumentationen', 'Animation'],
    offersTitle: "Unsere Premium-Angebote",
    offersSubtitle: "Wählen Sie Ihren Plan",
    month: "Monat",
    months: "Monate",
    popular: "Beliebt",
    perMonth: "/Monat",
    getOffer: "Angebot wählen",
    testBannerTitle: "Noch nicht bereit? Testen Sie einen Monat für nur 9 CHF",
    testBannerDesc: "Voller Zugriff auf alle Sender und VOD für 30 Tage.",
    testBtn: "1 Monat testen",
    homeCtaSubtitle: "Möchten Sie mehr erfahren? Durchsuchen Sie unsere komplette Senderliste, Installationsanleitungen und alle Vorteile unseres IPTV-Dienstes.",
    homeCtaBtn: "Zur kompletten Website"
  },
  it: {
    heroAction: "Promozione",
    heroExclusive: "Per tutti:\nle nostre esclusive TV, Sport e Cinema.",
    heroBtn: "Approfitta",
    test1Mois: "Prova 1 Mese",
    stats: { channels: "Canali", movies: "Film", series: "Serie", uhd: "Ultra HD", noBuffering: "Blocchi" },
    catalogSubtitle: "Il nostro catalogo completo",
    catalogTitle: "Tutto ciò che ami,\nin un solo abbonamento",
    catalogSwiss: "Canali Svizzeri ed Europei",
    catalogSports: "Canali sportivi",
    catalogSportsTags: ['Hockey su ghiaccio', 'Calcio Europeo', 'Champions League', 'Premier League', 'Liga', 'Serie A', 'Formula 1', 'MotoGP', 'NBA', 'Tennis Live'],
    catalogIntl: "Canali Internazionali",
    catalogIntlSub: "190+ Paesi",
    catalogVod: "Film e Serie — VOD",
    catalogVodTags: ['Serie Premium', 'Film Recenti', 'Documentari', 'Animazione'],
    offersTitle: "Le Nostre Offerte Premium",
    offersSubtitle: "Scegli il piano che fa per te",
    month: "Mese",
    months: "Mesi",
    popular: "Popolare",
    perMonth: "/mese",
    getOffer: "Scegli questa offerta",
    testBannerTitle: "Non sei ancora pronto? Prova per un mese a soli 9 CHF",
    testBannerDesc: "Accesso completo a tutti i canali e VOD per 30 giorni.",
    testBtn: "Prova 1 mese",
    homeCtaSubtitle: "Vuoi saperne di più? Sfoglia la nostra lista completa di canali, i tutorial di installazione e tutti i vantaggi del nostro servizio IPTV.",
    homeCtaBtn: "Visita il sito completo"
  },
  en: {
    heroAction: "Promotion",
    heroExclusive: "For everyone:\nour exclusive TV, Sports & Movies.",
    heroBtn: "Enjoy now",
    test1Mois: "1 Month Test",
    stats: { channels: "Channels", movies: "Movies", series: "Series", uhd: "Ultra HD", noBuffering: "Buffering" },
    catalogSubtitle: "Our complete catalog",
    catalogTitle: "Everything you love,\nin one subscription",
    catalogSwiss: "Swiss & European Channels",
    catalogSports: "Sports Channels",
    catalogSportsTags: ['Ice Hockey', 'European Football', 'Champions League', 'Premier League', 'Liga', 'Serie A', 'Formula 1', 'MotoGP', 'NBA', 'Live Tennis'],
    catalogIntl: "International Channels",
    catalogIntlSub: "190+ Countries",
    catalogVod: "Movies and Series — VOD",
    catalogVodTags: ['Premium Series', 'Recent Movies', 'Documentaries', 'Animation'],
    offersTitle: "Our Premium Offers",
    offersSubtitle: "Choose the plan that suits you",
    month: "Month",
    months: "Months",
    popular: "Popular",
    perMonth: "/month",
    getOffer: "Choose this offer",
    testBannerTitle: "Not ready yet? Test for one month for only 9 CHF",
    testBannerDesc: "Full access to all channels and VOD for 30 days.",
    testBtn: "Test 1 month",
    homeCtaSubtitle: "Want to know more? Browse our complete channel list, installation tutorials, and all the benefits of our IPTV service.",
    homeCtaBtn: "Visit the full website"
  }
};

export default function LandingTemplate({ config, dict }: { config: LandingPageConfig; dict: any }) {
  const popularOffer = offers.find(o => o.id === '1-an') || offers[0];
  const t = localDict[config.language as keyof typeof localDict] || localDict.fr;

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Script
        id={`json-ld-${config.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            generateLocalBusinessJsonLd(config.city, 'Suisse'),
            generateProductJsonLd(popularOffer)
          ]),
        }}
      />
      {/* 1. Hero Section */}
      <section className="w-full flex flex-col md:flex-row">
        {/* Left Side */}
        <div className="w-full md:w-1/2 bg-[#0a1128] text-white p-8 md:p-16 lg:p-24 flex flex-col justify-center relative overflow-hidden min-h-[400px]">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight max-w-md pr-16 md:pr-0 mt-4 md:mt-0">
            {config.heroTitle}
          </h1>
          <p className="text-xl text-blue-100 mb-8 max-w-md leading-relaxed">
            {config.heroSubtitle}
          </p>
          <div className="absolute right-4 top-4 md:right-16 md:top-24 bg-[var(--color-accent)] rounded-full h-20 w-20 md:h-24 md:w-24 flex items-center justify-center transform rotate-12 shadow-lg z-10">
            <span className="text-white font-bold text-center leading-tight text-sm md:text-base">
              {dict?.hero?.priceLabel || "Dès"}<br /><span className="text-xl md:text-2xl">{dict?.hero?.price || "9 CHF"}</span>
            </span>
          </div>
          <div className="relative z-10">
            <Link href="#offres" className="btn-primary text-lg px-8 py-3 inline-block">
              {dict?.hero?.btn || t.heroBtn}
            </Link>
          </div>
          <div className="absolute bottom-[-20%] right-[-10%] w-64 h-64 bg-white/5 rounded-xl transform rotate-45 z-0"></div>
        </div>

        {/* Right Side */}
        <div className="w-full md:w-1/2 bg-[#f0f5ff] text-[#0a1128] p-8 md:p-16 lg:p-24 flex flex-col justify-center relative min-h-[400px]">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 max-w-md text-[var(--color-primary)] whitespace-pre-line" dangerouslySetInnerHTML={{ __html: dict?.hero?.subtitle || t.heroExclusive }} />
          <div className="mt-8 flex items-center justify-center relative w-full h-48 md:h-64 bg-blue-100/50 rounded-2xl shadow-md border border-gray-100">
             <Image src="/iptv-suisse-premium.jpg" alt={config.metaTitle} fill className="object-cover rounded-2xl" priority />
             <div className="absolute -bottom-4 right-8 bg-[var(--color-accent)] text-white text-xs font-bold px-3 py-2 rounded-full transform -rotate-6 shadow-md z-10">
                {dict?.hero?.testBtn || t.test1Mois}
             </div>
          </div>
        </div>
      </section>

      {/* 2. Stats Section */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="mx-auto max-w-5xl px-4 flex flex-wrap justify-center gap-8 md:gap-16">
          {[
            { icon: '📡', value: '22 000+', label: dict?.stats?.channels || t.stats.channels },
            { icon: '🎬', value: '118 000+', label: dict?.stats?.movies || t.stats.movies },
            { icon: '📺', value: '44 000+', label: dict?.stats?.series || t.stats.series },
            { icon: '⚡', value: '4K', label: dict?.stats?.uhd || t.stats.uhd },
            { icon: '🛡️', value: '0', label: dict?.stats?.noCuts || t.stats.noBuffering }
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

      {/* 3. About Section (SEO Specific) */}
      <section className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">{config.aboutTitle}</h2>
          </div>
          <div className="prose prose-lg prose-blue mx-auto text-gray-600">
            <p className="mb-6 leading-relaxed">{config.aboutText1}</p>
            <p className="leading-relaxed">{config.aboutText2}</p>
          </div>
        </div>
      </section>

      {/* 4. Channel Showcase */}
      <ChannelShowcase lang={config.language} />

      {/* 5. Pricing (Static Mini Version) */}
      <section id="offres" className="py-20 md:py-32 bg-gray-900 text-white relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/20 blur-[120px]"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-red-600/20 blur-[120px]"></div>
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="mb-4 text-4xl font-extrabold tracking-tight sm:text-5xl">{dict?.offers?.title || t.offersTitle}</h2>
            <p className="text-lg text-gray-400">{dict?.offers?.subtitle || t.offersSubtitle}</p>
          </div>
          <div className="grid max-w-5xl mx-auto grid-cols-1 gap-8 md:grid-cols-3 lg:gap-12 items-center">
            {offers.filter(o => o.id !== 'test-1-mois' && o.id !== 'test-24h').map((offer) => {
              const offerName = dict?.offers?.items?.[offer.id]?.name || offer.name;
              const popularBadge = dict?.offers?.popular || t.popular;
              return (
                <div key={offer.id} className={`rounded-3xl p-8 border ${offer.popular ? 'bg-gradient-to-b from-[#0055ff] to-[#0044cc] border-blue-400/30 shadow-2xl shadow-blue-900/50 transform md:-translate-y-4' : 'bg-gray-800/50 border-gray-700 hover:border-gray-500'} transition-all`}>
                  {offer.popular && (
                    <div className="absolute top-0 right-8 transform -translate-y-1/2">
                      <span className="bg-[var(--color-accent)] text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full shadow-lg">{popularBadge}</span>
                    </div>
                  )}
                  <h3 className="text-2xl font-bold">{offerName}</h3>
                  <div className="mt-4 flex items-baseline text-5xl font-extrabold">
                    {offer.price} <span className="ml-1 text-xl font-medium text-blue-200">CHF</span>
                  </div>
                  <a
                    href={getWhatsAppUrl(`${offerName} (${config.city})`, offer.priceLabel, config.language)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-8 block w-full rounded-full px-6 py-4 text-center font-bold transition-colors ${offer.popular ? 'bg-white text-[#0055ff] hover:bg-gray-50 shadow-lg' : 'bg-gray-700 text-white hover:bg-gray-600'}`}
                  >
                    {dict?.offers?.btn || t.getOffer}
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Test Banner */}
      <section className="mx-auto max-w-7xl px-4 pt-2 pb-16 md:pb-24">
        <div className="w-full rounded-2xl bg-[#0044cc] bg-gradient-to-r from-[#0055ff] to-[#0044cc] p-6 md:py-8 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
          <div className="absolute right-0 top-0 w-1/2 h-full bg-white/10 skew-x-12 transform translate-x-1/4"></div>
          <div className="z-10">
            <h3 className="text-white text-xl md:text-2xl font-bold mb-1">
              {dict?.testBanner?.title || t.testBannerTitle}
            </h3>
            <p className="text-red-100 text-sm md:text-base font-medium">
              {dict?.testBanner?.desc || t.testBannerDesc}
            </p>
          </div>
          <a href={getWhatsAppUrl("Abonnement Test 1 Mois", "9 CHF", config.language)} target="_blank" rel="noopener noreferrer" className="btn-white whitespace-nowrap z-10 px-8 py-3 inline-block text-center font-bold text-[#0055ff] shrink-0">
            {dict?.testBanner?.btn || t.testBtn}
          </a>
        </div>
      </section>

      {/* 7. Creative CTA to Homepage */}
      <section className="py-12 bg-blue-50 border-t border-blue-100">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <p className="text-blue-900 font-medium mb-8 text-lg">
            {t.homeCtaSubtitle}
          </p>
          <Link href={`/${config.language}`} className="inline-flex items-center gap-2 bg-[var(--color-primary)] text-white font-bold py-4 px-10 rounded-full hover:bg-blue-800 transition-all hover:scale-105 shadow-xl text-lg mb-4">
            {t.homeCtaBtn}
            <svg className="w-6 h-6 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
          </Link>
          <p className="text-center text-sm font-medium text-gray-500">
            {dict?.offers?.activation || "Activation en moins de 5 minutes après confirmation du paiement"}
          </p>
        </div>
      </section>

    </div>
  );
}
