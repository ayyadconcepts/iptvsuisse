import Link from 'next/link';
import PaymentMethods from './PaymentMethods';
import { getArticles } from '@/lib/ressources';

export default function Footer({ lang = 'fr', dict }: { lang?: string, dict?: any }) {
  const articles = getArticles(lang);
  const getSlug = (origSlug: string) => articles.find(a => a.originalSlug === origSlug)?.slug || origSlug;

  const loc = {
    fr: {
      navTitle: "Navigation",
      home: "Accueil",
      offers: "Nos Offres",
      catalog: "Catalogue (Chaînes & VOD)",
      install: "Guide d'installation",
      resTitle: "Ressources & Blog",
      allArticles: "Tous les articles",
      guideApps: "Guide des applications",
      isLegal: "L'IPTV est-il légal ?",
      howTo: "Comment activer l'IPTV",
      supportTitle: "Aide & Support",
      techSupport: "Support technique",
      contact: "Contact",
      faq: "Questions Fréquentes (FAQ)",
      citiesTitle: "Villes & Régions",
      cities: [
        { name: "Télévision IP", href: "/television-ip" },
        { name: "IPTV Genève", href: "/iptv-geneve" },
        { name: "IPTV Lausanne / Vaud", href: "/iptv-lausanne" },
        { name: "IPTV Zürich", href: "/iptv-zurich" },
        { name: "IPTV Basel", href: "/iptv-basel" },
        { name: "IPTV Bern", href: "/iptv-bern" },
        { name: "IPTV Ticino", href: "/iptv-ticino" }
      ],
      rights: "© 2026 IPTV Suisse. Tous droits réservés.",
      cgv: "Conditions générales",
      privacy: "Protection des données",
      impressum: "Impressum"
    },
    de: {
      navTitle: "Navigation",
      home: "Startseite",
      offers: "Angebote",
      catalog: "Katalog (Sender & VOD)",
      install: "Installationsanleitung",
      resTitle: "Ressourcen & Blog",
      allArticles: "Alle Artikel",
      guideApps: "App-Anleitung",
      isLegal: "Ist IPTV legal?",
      howTo: "Wie aktiviere ich IPTV",
      supportTitle: "Hilfe & Support",
      techSupport: "Technischer Support",
      contact: "Kontakt",
      faq: "Häufig gestellte Fragen (FAQ)",
      citiesTitle: "Städte & Regionen",
      cities: [
        { name: "IPTV Schweiz", href: "/television-ip" },
        { name: "IPTV Genf", href: "/iptv-geneve" },
        { name: "IPTV Lausanne / Waadt", href: "/iptv-lausanne" },
        { name: "IPTV Zürich", href: "/iptv-zurich" },
        { name: "IPTV Basel", href: "/iptv-basel" },
        { name: "IPTV Bern", href: "/iptv-bern" },
        { name: "IPTV Tessin", href: "/iptv-ticino" }
      ],
      rights: "© 2026 IPTV Schweiz. Alle Rechte vorbehalten.",
      cgv: "Allgemeine Geschäftsbedingungen",
      privacy: "Datenschutz",
      impressum: "Impressum"
    },
    it: {
      navTitle: "Navigazione",
      home: "Home",
      offers: "Le Nostre Offerte",
      catalog: "Catalogo (Canali e VOD)",
      install: "Guida all'installazione",
      resTitle: "Risorse e Blog",
      allArticles: "Tutti gli articoli",
      guideApps: "Guida alle app",
      isLegal: "L'IPTV è legale?",
      howTo: "Come attivare l'IPTV",
      supportTitle: "Aiuto e Supporto",
      techSupport: "Supporto tecnico",
      contact: "Contatti",
      faq: "Domande Frequenti (FAQ)",
      citiesTitle: "Città e Regioni",
      cities: [
        { name: "IPTV Svizzera", href: "/television-ip" },
        { name: "IPTV Ginevra", href: "/iptv-geneve" },
        { name: "IPTV Losanna / Vaud", href: "/iptv-lausanne" },
        { name: "IPTV Zurigo", href: "/iptv-zurich" },
        { name: "IPTV Basilea", href: "/iptv-basel" },
        { name: "IPTV Berna", href: "/iptv-bern" },
        { name: "IPTV Ticino", href: "/iptv-ticino" }
      ],
      rights: "© 2026 IPTV Svizzera. Tutti i diritti riservati.",
      cgv: "Condizioni generali",
      privacy: "Protezione dei dati",
      impressum: "Impressum"
    },
    en: {
      navTitle: "Navigation",
      home: "Home",
      offers: "Our Offers",
      catalog: "Catalog (Channels & VOD)",
      install: "Installation Guide",
      resTitle: "Resources & Blog",
      allArticles: "All articles",
      guideApps: "Apps guide",
      isLegal: "Is IPTV legal?",
      howTo: "How to activate IPTV",
      supportTitle: "Help & Support",
      techSupport: "Technical support",
      contact: "Contact",
      faq: "Frequently Asked Questions (FAQ)",
      citiesTitle: "Cities & Regions",
      cities: [
        { name: "IPTV Switzerland", href: "/television-ip" },
        { name: "IPTV Geneva", href: "/iptv-geneve" },
        { name: "IPTV Lausanne / Vaud", href: "/iptv-lausanne" },
        { name: "IPTV Zurich", href: "/iptv-zurich" },
        { name: "IPTV Basel", href: "/iptv-basel" },
        { name: "IPTV Bern", href: "/iptv-bern" },
        { name: "IPTV Ticino", href: "/iptv-ticino" }
      ],
      rights: "© 2026 IPTV Switzerland. All rights reserved.",
      cgv: "Terms and conditions",
      privacy: "Data protection",
      impressum: "Impressum"
    }
  };
  const t = loc[lang as keyof typeof loc] || loc.fr;

  return (
    <footer className="w-full bg-white text-gray-800">
      {/* Payment Methods Section inside Footer */}
      <PaymentMethods lang={lang} />

      {/* Main Footer Links */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div>
            <h3 className="mb-4 text-sm font-bold text-gray-900">{t.navTitle}</h3>
            <ul className="space-y-1">
              <li><Link href={`/${lang}`} className="text-sm text-gray-600 hover:text-[var(--color-primary)]">{t.home}</Link></li>
              <li><Link href={`/${lang}/#offres`} className="text-sm text-gray-600 hover:text-[var(--color-primary)]">{t.offers}</Link></li>
              <li><Link href={`/${lang}/#catalogue`} className="text-sm text-gray-600 hover:text-[var(--color-primary)]">{t.catalog}</Link></li>
              <li><Link href={`/${lang}/#installation`} className="text-sm text-gray-600 hover:text-[var(--color-primary)]">{t.install}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-bold text-gray-900">{t.resTitle}</h3>
            <ul className="space-y-1">
              <li><Link href={`/${lang}/ressources`} className="text-sm text-gray-600 hover:text-[var(--color-primary)]">{t.allArticles}</Link></li>
              <li><Link href={`/${lang}/ressources/${getSlug('guide-ultime-players-apps-iptv')}`} className="text-sm text-gray-600 hover:text-[var(--color-primary)]">{t.guideApps}</Link></li>
              <li><Link href={`/${lang}/ressources/${getSlug('est-ce-que-l-iptv-est-legal')}`} className="text-sm text-gray-600 hover:text-[var(--color-primary)]">{t.isLegal}</Link></li>
              <li><Link href={`/${lang}/ressources/${getSlug('comment-activer-iptv')}`} className="text-sm text-gray-600 hover:text-[var(--color-primary)]">{t.howTo}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-bold text-gray-900">{t.supportTitle}</h3>
            <ul className="space-y-1">
              <li><Link href={`/${lang}/#support`} className="text-sm text-gray-600 hover:text-[var(--color-primary)]">{t.techSupport}</Link></li>
              <li><Link href={`/${lang}/contact`} className="text-sm text-gray-600 hover:text-[var(--color-primary)]">{t.contact}</Link></li>
              <li><Link href={`/${lang}/#faq`} className="text-sm text-gray-600 hover:text-[var(--color-primary)]">{t.faq}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold text-gray-900">{t.citiesTitle}</h3>
            <ul className="space-y-1">
              {t.cities.map((city, idx) => (
                <li key={idx}><Link href={`/${lang}${city.href}`} className="text-sm text-gray-600 hover:text-[var(--color-primary)]">{city.name}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-gray-200 pt-8 lg:flex-row">
          <div className="flex flex-col items-center gap-4 md:flex-row md:gap-8">
            <span className="text-sm text-gray-500">{t.rights}</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/fr" className={`text-sm ${lang === 'fr' ? 'font-medium text-gray-600 cursor-default' : 'text-gray-400 hover:text-gray-600 transition-colors'}`}>FR</Link>
            <Link href="/de" className={`text-sm ${lang === 'de' ? 'font-medium text-gray-600 cursor-default' : 'text-gray-400 hover:text-gray-600 transition-colors'}`}>DE</Link>
            <Link href="/it" className={`text-sm ${lang === 'it' ? 'font-medium text-gray-600 cursor-default' : 'text-gray-400 hover:text-gray-600 transition-colors'}`}>IT</Link>
            <Link href="/en" className={`text-sm ${lang === 'en' ? 'font-medium text-gray-600 cursor-default' : 'text-gray-400 hover:text-gray-600 transition-colors'}`}>EN</Link>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-gray-500">
          <Link href={`/${lang}/cgv`} className="hover:text-[var(--color-primary)] transition-colors">{t.cgv}</Link>
          <span className="hidden md:inline text-gray-300">•</span>
          <Link href={`/${lang}/privacy`} className="hover:text-[var(--color-primary)] transition-colors">{t.privacy}</Link>
          <span className="hidden md:inline text-gray-300">•</span>
          <Link href={`/${lang}/impressum`} className="hover:text-[var(--color-primary)] transition-colors">{t.impressum}</Link>
        </div>
      </div>
    </footer>
  );
}
