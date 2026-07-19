import type { FAQItem } from '@/lib/faq';

const defaultTitles: Record<string, string> = {
  fr: 'Questions fréquentes',
  en: 'Frequently Asked Questions',
  de: 'Häufig gestellte Fragen',
  it: 'Domande frequenti'
};

export default function FAQSection({ 
  faqs, 
  title, 
  lang = 'fr' 
}: { 
  faqs: FAQItem[] | Record<string, FAQItem[]>; 
  title?: string;
  lang?: string;
}) {
  const displayTitle = title || defaultTitles[lang] || defaultTitles['fr'];
  const items = Array.isArray(faqs) ? faqs : (faqs[lang] || faqs['fr']);

  return (
    <section id="faq" className="py-12 md:py-16 bg-white">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="mb-4 text-center text-2xl font-bold text-gray-900">{displayTitle}</h2>
        <div className="space-y-3">
          {items.map((faq, index) => (
            <details
              key={index}
              className="group rounded-xl border border-gray-200 bg-gray-50 transition-all hover:bg-gray-100 open:bg-white open:shadow-sm"
              suppressHydrationWarning
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 text-sm font-bold text-gray-900 sm:text-base">
                <span>{faq.question}</span>
                <svg
                  className="faq-chevron h-5 w-5 shrink-0 text-gray-400 group-open:text-[var(--color-primary)] transition-colors"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                    clipRule="evenodd"
                  />
                </svg>
              </summary>
              <div className="faq-answer px-5 pb-4 text-sm leading-relaxed text-gray-600" suppressHydrationWarning>
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
