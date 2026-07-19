import { offers } from '@/lib/offers';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import Link from 'next/link';

export default function OffersGrid({ dict, lang = 'fr' }: { dict?: any, lang?: string }) {
  const paidOffers = offers.filter(o => o.id !== 'test-1-mois' && o.id !== 'test-24h');

  const loc = {
    fr: {
      tag: "Un seul abonnement, toutes les chaînes",
      title: "Choisissez votre forfait",
      desc: "Nous acceptons plusieurs types de paiements suisses sécurisés (Revolut, Neon, Yuh, Zak, Virement Bancaire). Attention, aucun remboursement n'est effectué après l'activation.",
      classic: "Abonnement Classique",
      replace: "À Remplacer",
      avgYear: "Par an en moyenne",
      classicFeatures: [
        "Bouquet TV de base limité",
        "Options Sports & Cinéma payantes",
        "Location de Box TV obligatoire",
        "Frais d'activation & cachés",
        "Engagement contraignant (12-24 mois)",
        "Support technique souvent lent"
      ],
      tooExpensive: "Trop cher",
      orderBtn: "Commander",
      commonFeatures: [
        '+22 000 chaînes HD/4K',
        'Chaînes Suisses & Européennes',
        'Football européen & international',
        'Films et séries Premium VOD',
        'Support WhatsApp VIP',
        'Multi-écrans inclus',
        'Mises à jour gratuites'
      ],
      savings: {
        "3-mois": "Économisez 15 CHF",
        "6-mois": "Économisez 33 CHF",
        "1-an": "Économisez 71 CHF"
      },
      badgeTester: "Pour tester"
    },
    de: {
      tag: "Ein Abo, alle Sender",
      title: "Wählen Sie Ihr Paket",
      desc: "Wir akzeptieren verschiedene sichere Schweizer Zahlungsmethoden (Revolut, Neon, Yuh, Zak, Banküberweisung). Achtung, nach der Aktivierung ist keine Rückerstattung möglich.",
      classic: "Klassisches Abonnement",
      replace: "Zu ersetzen",
      avgYear: "Durchschnittlich pro Jahr",
      classicFeatures: [
        "Begrenztes Basis-TV-Paket",
        "Kostenpflichtige Sport- & Filmoptionen",
        "Zwingende TV-Box-Miete",
        "Aktivierungs- & versteckte Kosten",
        "Bindende Verträge (12-24 Monate)",
        "Oft langsamer technischer Support"
      ],
      tooExpensive: "Zu teuer",
      orderBtn: "Bestellen",
      commonFeatures: [
        '+22.000 HD/4K-Sender',
        'Schweizer & Europäische Sender',
        'Europäischer & internationaler Fußball',
        'Premium Filme und Serien VOD',
        'VIP WhatsApp-Support',
        'Multi-Screen inklusive',
        'Kostenlose Updates'
      ],
      savings: {
        "3-mois": "Sparen Sie 15 CHF",
        "6-mois": "Sparen Sie 33 CHF",
        "1-an": "Sparen Sie 71 CHF"
      },
      badgeTester: "Zum Testen"
    },
    it: {
      tag: "Un solo abbonamento, tutti i canali",
      title: "Scegli il tuo pacchetto",
      desc: "Accettiamo diversi metodi di pagamento svizzeri sicuri (Revolut, Neon, Yuh, Zak, Bonifico bancario). Attenzione, nessun rimborso verrà effettuato dopo l'attivazione.",
      classic: "Abbonamento Classico",
      replace: "Da sostituire",
      avgYear: "In media all'anno",
      classicFeatures: [
        "Pacchetto TV base limitato",
        "Opzioni Sport e Cinema a pagamento",
        "Noleggio TV Box obbligatorio",
        "Costi di attivazione e nascosti",
        "Vincoli contrattuali (12-24 mesi)",
        "Supporto tecnico spesso lento"
      ],
      tooExpensive: "Troppo caro",
      orderBtn: "Ordinare",
      commonFeatures: [
        '+22.000 canali HD/4K',
        'Canali Svizzeri ed Europei',
        'Calcio europeo e internazionale',
        'Film e serie Premium VOD',
        'Supporto VIP WhatsApp',
        'Multi-schermo incluso',
        'Aggiornamenti gratuiti'
      ],
      savings: {
        "3-mois": "Risparmia 15 CHF",
        "6-mois": "Risparmia 33 CHF",
        "1-an": "Risparmia 71 CHF"
      },
      badgeTester: "Per provare"
    },
    en: {
      tag: "One subscription, all channels",
      title: "Choose your package",
      desc: "We accept several secure Swiss payment methods (Revolut, Neon, Yuh, Zak, Bank Transfer). Please note, no refunds are issued after activation.",
      classic: "Classic Subscription",
      replace: "To Replace",
      avgYear: "Per year on average",
      classicFeatures: [
        "Limited basic TV package",
        "Paid Sports & Movie options",
        "Mandatory TV Box rental",
        "Activation & hidden fees",
        "Binding contracts (12-24 months)",
        "Often slow technical support"
      ],
      tooExpensive: "Too expensive",
      orderBtn: "Order",
      commonFeatures: [
        '+22,000 HD/4K channels',
        'Swiss & European channels',
        'European & international football',
        'Premium movies and series VOD',
        'VIP WhatsApp support',
        'Multi-screen included',
        'Free updates'
      ],
      savings: {
        "3-mois": "Save 15 CHF",
        "6-mois": "Save 33 CHF",
        "1-an": "Save 71 CHF"
      },
      badgeTester: "To test"
    }
  };
  const t = loc[lang as keyof typeof loc] || loc.fr;

  return (
    <section id="offres" className="pt-12 md:pt-16 pb-4 bg-white relative overflow-hidden">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-medium tracking-widest text-[var(--color-primary)] uppercase">
            {t.tag}
          </p>
          <h2 className="mb-3 text-3xl font-bold tracking-tight sm:text-4xl text-gray-900">
            {t.title}
          </h2>
          <p className="mx-auto max-w-2xl text-base text-gray-600">
            {t.desc}
          </p>
        </div>

        {/* 4 Plans Grid */}
        <div className="mx-auto max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Classic Operator Card (To be canceled) */}
          <div className="relative flex flex-col items-center rounded-2xl border border-gray-300 bg-gray-50/50 p-6 text-center opacity-80 grayscale-[0.5]">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <span className="rounded-full bg-gray-400 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm whitespace-nowrap">
                {t.replace}
              </span>
            </div>

            <p className="mt-2 text-xs font-bold uppercase tracking-widest text-gray-500">
              {t.classic}
            </p>

            <div className="mt-4 mb-5 flex items-baseline gap-1 text-gray-500 line-through decoration-gray-400 decoration-2">
              <span className="text-3xl font-extrabold lg:text-4xl">420</span>
              <span className="text-sm font-bold">CHF</span>
            </div>

            <p className="mb-4 text-xs font-semibold text-gray-400">
              {t.avgYear}
            </p>

            <ul className="w-full mb-5 space-y-3 text-left">
              {t.classicFeatures.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-gray-500">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-bold bg-gray-200 text-gray-400 cursor-not-allowed">
              {t.tooExpensive}
            </div>
          </div>

          {paidOffers.map((offer) => {
            const isAnnual = offer.id === '1-an';
            const offerName = dict?.offers?.items?.[offer.id]?.name || offer.name;
            const popularBadge = dict?.offers?.popular || 'Populaire';
            const savingsText = t.savings[offer.id as keyof typeof t.savings];
            const badgeText = offer.badgeColor === 'rouge' ? popularBadge : t.badgeTester;
            
            return (
              <div
                key={offer.id}
                className={`relative flex flex-col items-center rounded-2xl border p-6 text-center transition-transform hover:scale-[1.02] ${
                  isAnnual
                    ? 'border-[var(--color-primary)] bg-blue-50 shadow-xl shadow-blue-900/5'
                    : 'border-gray-200 bg-white shadow-sm hover:shadow-md'
                }`}
              >
                {/* Badge */}
                {offer.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span
                      className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider shadow-sm whitespace-nowrap ${
                        offer.badgeColor === 'rouge'
                          ? 'bg-[var(--color-accent)] text-white'
                          : 'bg-blue-600 text-white'
                      }`}
                    >
                      {badgeText}
                    </span>
                  </div>
                )}

                {/* Duration */}
                <p className="mt-2 text-xs font-bold uppercase tracking-widest text-gray-500">
                  {offerName}
                </p>

                {/* Price */}
                <div className="mt-4 mb-5 flex items-baseline gap-1 text-[var(--color-primary)]">
                  <span className="text-3xl font-extrabold lg:text-4xl">
                    {offer.price}
                  </span>
                  <span className="text-sm font-bold">CHF</span>
                </div>

                {/* Savings */}
                {savingsText && (
                  <p className="mb-4 text-xs font-semibold text-[var(--color-accent)]">
                    {savingsText}
                  </p>
                )}

                {/* Features */}
                <ul className="w-full mb-5 space-y-3 text-left">
                  {t.commonFeatures.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-gray-600">
                      <svg className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href={getWhatsAppUrl(offerName, offer.priceLabel, lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-auto flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-bold text-white transition-all hover:scale-105 ${
                    isAnnual
                      ? 'bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] shadow-md'
                      : 'bg-gray-800 hover:bg-gray-900 shadow-sm'
                  }`}
                >
                  {t.orderBtn}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
