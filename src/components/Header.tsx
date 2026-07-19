'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useRef, useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function Header({ lang = 'fr', dict }: { lang?: string, dict?: any }) {
  const [isLangOpen, setIsLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const loc = {
    fr: { offers: "Nos Offres", channels: "Chaînes", compare: "Comparatif", install: "Installation", faq: "FAQ" },
    de: { offers: "Angebote", channels: "Sender", compare: "Vergleich", install: "Installation", faq: "FAQ" },
    it: { offers: "Offerte", channels: "Canali", compare: "Confronto", install: "Installazione", faq: "FAQ" },
    en: { offers: "Offers", channels: "Channels", compare: "Compare", install: "Installation", faq: "FAQ" }
  };
  const t = loc[lang as keyof typeof loc] || loc.fr;

  const languages = [
    { code: 'fr', label: 'Français' },
    { code: 'de', label: 'Deutsch' },
    { code: 'it', label: 'Italiano' },
    { code: 'en', label: 'English' }
  ];

  // Helper to change the language in the current path
  const getLocalizedPath = (targetLang: string) => {
    if (!pathname) return `/${targetLang}`;
    const segments = pathname.split('/');
    // Check if the first segment is a known language code
    if (['fr', 'de', 'it', 'en'].includes(segments[1])) {
      segments[1] = targetLang;
      return segments.join('/');
    }
    return `/${targetLang}${pathname}`;
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setIsLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Left Section: Logo */}
        <div className="flex items-center">
          <Link href={`/${lang}`} className="flex items-center gap-2" aria-label="GETIPTV SUISSE - Accueil">
            <div className="relative flex h-12 w-12 items-center justify-center">
              <Image 
                src="/images/logo-suisse.png" 
                alt="GETIPTV SUISSE Logo" 
                fill
                priority
                className="object-contain"
              />
            </div>
            <span className="text-2xl tracking-tight hidden sm:block font-[family-name:var(--font-russo-one)] mt-1">
              <span className="text-gray-900">GET</span><span className="text-[#FF0000] ml-1">IPTV SUISSE</span>
            </span>
          </Link>
        </div>

        {/* Right Section: Nav & Actions */}
        <div className="flex items-center gap-8">
          <nav className="hidden items-center gap-6 md:flex">
            <Link href={`/${lang}/#offres`} className="text-sm font-semibold text-gray-800 hover:text-[#FF0000]">
              {t.offers}
            </Link>
            <Link href={`/${lang}/#chaines`} className="text-sm font-semibold text-gray-800 hover:text-[#FF0000]">
              {t.channels}
            </Link>
            <Link href={`/${lang}/#comparatif`} className="text-sm font-semibold text-gray-800 hover:text-[#FF0000]">
              {t.compare}
            </Link>
            <Link href={`/${lang}/#installation`} className="text-sm font-semibold text-gray-800 hover:text-[#FF0000]">
              {t.install}
            </Link>
            <Link href={`/${lang}/#faq`} className="text-sm font-semibold text-gray-800 hover:text-[#FF0000]">
              {t.faq}
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            {/* Language Selector Dropdown */}
            <div className="relative flex items-center pr-2 border-l border-gray-200 pl-4 md:border-l-0 md:pl-0" ref={langRef}>
              <button 
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center gap-1 text-sm font-semibold text-gray-800 hover:text-[var(--color-primary)] focus:outline-none"
                aria-expanded={isLangOpen}
                aria-haspopup="true"
              >
                <span className="uppercase">{lang}</span>
                <svg className={`w-4 h-4 transition-transform duration-200 ${isLangOpen ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>

              {/* Dropdown Menu */}
              {isLangOpen && (
                <div className="absolute right-0 top-full mt-2 w-32 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-50">
                  <div className="py-1">
                    {languages.map((l) => (
                      <Link
                        key={l.code}
                        href={getLocalizedPath(l.code)}
                        onClick={() => setIsLangOpen(false)}
                        className={`block px-4 py-2 text-sm ${l.code === lang ? 'bg-gray-100 font-bold text-[var(--color-primary)]' : 'text-gray-700 hover:bg-gray-50'}`}
                      >
                        {l.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Mobile hamburger */}
            <label htmlFor="mobile-menu-toggle" className="cursor-pointer p-2 md:hidden text-gray-800" aria-label="Menu">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            </label>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <input type="checkbox" id="mobile-menu-toggle" className="mobile-menu-toggle hidden" aria-hidden="true" />
      <div className="mobile-menu border-t border-gray-200 md:hidden bg-white">
        <div className="mx-auto max-w-7xl space-y-1 px-4 py-3">
          <Link href={`/${lang}/#offres`} className="block rounded-lg px-3 py-2 text-sm font-semibold text-gray-800 hover:bg-gray-100 hover:text-[var(--color-primary)]">
            {t.offers}
          </Link>
          <Link href={`/${lang}/#chaines`} className="block rounded-lg px-3 py-2 text-sm font-semibold text-gray-800 hover:bg-gray-100 hover:text-[var(--color-primary)]">
            {t.channels}
          </Link>
          <Link href={`/${lang}/#comparatif`} className="block rounded-lg px-3 py-2 text-sm font-semibold text-gray-800 hover:bg-gray-100 hover:text-[var(--color-primary)]">
            {t.compare}
          </Link>
          <Link href={`/${lang}/#installation`} className="block rounded-lg px-3 py-2 text-sm font-semibold text-gray-800 hover:bg-gray-100 hover:text-[var(--color-primary)]">
            {t.install}
          </Link>
          <Link href={`/${lang}/#faq`} className="block rounded-lg px-3 py-2 text-sm font-semibold text-gray-800 hover:bg-gray-100 hover:text-[var(--color-primary)]">
            {t.faq}
          </Link>
        </div>
      </div>
    </header>
  );
}
