import React from 'react';

const dict: Record<string, any> = {
  fr: {
    badge: 'Comparatif',
    title: 'Pourquoi nous choisir ?',
    subtitle: 'Comparez notre offre premium face aux abonnements classiques hors de prix et aux autres IPTV instables du marché.',
    criteria: 'Critères d\'évaluation',
    bestChoice: 'Le meilleur choix',
    ourIptv: 'Notre IPTV<br/>Premium',
    classicTv: 'TV Classique',
    otherIptv: 'Autres IPTV',
    data: [
      { feature: "Qualité d'image", us: "4K / UHD garantie", classic: "HD (4K en option)", others: "HD / SD (compressé)", usIcon: true, classicIcon: 'neutral', othersIcon: 'bad' },
      { feature: "Nombre de chaînes", us: "+22 000 mondiales", classic: "~250 à 500", others: "Aléatoire", usIcon: true, classicIcon: 'bad', othersIcon: 'bad' },
      { feature: "Films & Séries (VOD)", us: "Inclus (+150k)", classic: "Payant (à la carte)", others: "Inclus (peu à jour)", usIcon: true, classicIcon: 'bad', othersIcon: 'neutral' },
      { feature: "Stabilité du flux", us: "99.9% Premium", classic: "99.9%", others: "Coupures fréquentes", usIcon: true, classicIcon: 'good', othersIcon: 'bad' },
      { feature: "Installation", us: "100% Application", classic: "Box TV & Technicien", others: "Souvent complexe", usIcon: true, classicIcon: 'bad', othersIcon: 'bad' },
      { feature: "Support Client", us: "7j/7 WhatsApp", classic: "Lent (Téléphone)", others: "Inexistant", usIcon: true, classicIcon: 'neutral', othersIcon: 'bad' },
      { feature: "Flexibilité de paiement", us: "Revolut, Neon, Yuh, Zak, Virement (Sans engagement)", classic: "Prélèvement auto (Engagement 12-24 mois)", others: "Cryptos ou moyens non sécurisés", usIcon: true, classicIcon: 'bad', othersIcon: 'bad' },
      { feature: "Prix annuel moyen", us: "Dès 88 CHF", classic: "~420 CHF", others: "Peu fiable", usIcon: true, classicIcon: 'bad', othersIcon: 'bad' }
    ]
  },
  en: {
    badge: 'Comparison',
    title: 'Why choose us?',
    subtitle: 'Compare our premium offer against overpriced classic subscriptions and other unstable IPTVs on the market.',
    criteria: 'Evaluation criteria',
    bestChoice: 'The best choice',
    ourIptv: 'Our Premium<br/>IPTV',
    classicTv: 'Classic TV',
    otherIptv: 'Other IPTVs',
    data: [
      { feature: "Image quality", us: "4K / UHD guaranteed", classic: "HD (4K optional)", others: "HD / SD (compressed)", usIcon: true, classicIcon: 'neutral', othersIcon: 'bad' },
      { feature: "Number of channels", us: "22,000+ worldwide", classic: "~250 to 500", others: "Random", usIcon: true, classicIcon: 'bad', othersIcon: 'bad' },
      { feature: "Movies & Series (VOD)", us: "Included (150k+)", classic: "Paid (on demand)", others: "Included (rarely updated)", usIcon: true, classicIcon: 'bad', othersIcon: 'neutral' },
      { feature: "Stream stability", us: "99.9% Premium", classic: "99.9%", others: "Frequent cuts", usIcon: true, classicIcon: 'good', othersIcon: 'bad' },
      { feature: "Installation", us: "100% Application", classic: "TV Box & Technician", others: "Often complex", usIcon: true, classicIcon: 'bad', othersIcon: 'bad' },
      { feature: "Customer Support", us: "24/7 WhatsApp", classic: "Slow (Phone)", others: "Non-existent", usIcon: true, classicIcon: 'neutral', othersIcon: 'bad' },
      { feature: "Payment flexibility", us: "Revolut, Neon, Yuh, Zak, Transfer (No commitment)", classic: "Direct debit (12-24 months)", others: "Crypto or unsecured", usIcon: true, classicIcon: 'bad', othersIcon: 'bad' },
      { feature: "Average annual price", us: "From 88 CHF", classic: "~420 CHF", others: "Unreliable", usIcon: true, classicIcon: 'bad', othersIcon: 'bad' }
    ]
  },
  de: {
    badge: 'Vergleich',
    title: 'Warum uns wählen?',
    subtitle: 'Vergleichen Sie unser Premium-Angebot mit überteuerten klassischen Abonnements und anderen instabilen IPTVs auf dem Markt.',
    criteria: 'Bewertungskriterien',
    bestChoice: 'Die beste Wahl',
    ourIptv: 'Unser Premium<br/>IPTV',
    classicTv: 'Klassisches TV',
    otherIptv: 'Andere IPTVs',
    data: [
      { feature: "Bildqualität", us: "4K / UHD garantiert", classic: "HD (4K optional)", others: "HD / SD (komprimiert)", usIcon: true, classicIcon: 'neutral', othersIcon: 'bad' },
      { feature: "Anzahl der Kanäle", us: "22.000+ weltweit", classic: "~250 bis 500", others: "Zufällig", usIcon: true, classicIcon: 'bad', othersIcon: 'bad' },
      { feature: "Filme & Serien (VOD)", us: "Inbegriffen (150k+)", classic: "Kostenpflichtig", others: "Inbegriffen (selten aktualisiert)", usIcon: true, classicIcon: 'bad', othersIcon: 'neutral' },
      { feature: "Stream-Stabilität", us: "99.9% Premium", classic: "99.9%", others: "Häufige Ausfälle", usIcon: true, classicIcon: 'good', othersIcon: 'bad' },
      { feature: "Installation", us: "100% Anwendung", classic: "TV-Box & Techniker", others: "Oft komplex", usIcon: true, classicIcon: 'bad', othersIcon: 'bad' },
      { feature: "Kundensupport", us: "24/7 WhatsApp", classic: "Langsam (Telefon)", others: "Nicht existent", usIcon: true, classicIcon: 'neutral', othersIcon: 'bad' },
      { feature: "Zahlungsflexibilität", us: "Revolut, Neon, Yuh, Zak, Überweisung (Ohne Bindung)", classic: "Lastschrift (12-24 Monate)", others: "Kryptos oder unsicher", usIcon: true, classicIcon: 'bad', othersIcon: 'bad' },
      { feature: "Durchschnittlicher Jahrespreis", us: "Ab 88 CHF", classic: "~420 CHF", others: "Unzuverlässig", usIcon: true, classicIcon: 'bad', othersIcon: 'bad' }
    ]
  },
  it: {
    badge: 'Confronto',
    title: 'Perché sceglierci?',
    subtitle: 'Confronta la nostra offerta premium con abbonamenti classici troppo cari e altre IPTV instabili sul mercato.',
    criteria: 'Criteri di valutazione',
    bestChoice: 'La scelta migliore',
    ourIptv: 'La nostra IPTV<br/>Premium',
    classicTv: 'TV Classica',
    otherIptv: 'Altre IPTV',
    data: [
      { feature: "Qualità dell'immagine", us: "4K / UHD garantito", classic: "HD (4K opzionale)", others: "HD / SD (compresso)", usIcon: true, classicIcon: 'neutral', othersIcon: 'bad' },
      { feature: "Numero di canali", us: "22.000+ mondiali", classic: "~250 a 500", others: "Casuale", usIcon: true, classicIcon: 'bad', othersIcon: 'bad' },
      { feature: "Film e Serie (VOD)", us: "Inclusi (150k+)", classic: "A pagamento", others: "Inclusi (raramente aggiornati)", usIcon: true, classicIcon: 'bad', othersIcon: 'neutral' },
      { feature: "Stabilità del flusso", us: "99.9% Premium", classic: "99.9%", others: "Tagli frequenti", usIcon: true, classicIcon: 'good', othersIcon: 'bad' },
      { feature: "Installazione", us: "100% Applicazione", classic: "TV Box e Tecnico", others: "Spesso complessa", usIcon: true, classicIcon: 'bad', othersIcon: 'bad' },
      { feature: "Supporto Clienti", us: "24/7 WhatsApp", classic: "Lento (Telefono)", others: "Inesistente", usIcon: true, classicIcon: 'neutral', othersIcon: 'bad' },
      { feature: "Flessibilità di pagamento", us: "Revolut, Neon, Yuh, Zak, Bonifico (Senza vincoli)", classic: "Addebito diretto (12-24 mesi)", others: "Cripto o non sicuro", usIcon: true, classicIcon: 'bad', othersIcon: 'bad' },
      { feature: "Prezzo medio annuo", us: "Da 88 CHF", classic: "~420 CHF", others: "Inaffidabile", usIcon: true, classicIcon: 'bad', othersIcon: 'bad' }
    ]
  }
};

export default function AboutIPTV({ lang = 'fr' }: { lang?: string }) {
  const t = dict[lang] || dict['fr'];
  const comparisonData = t.data;

  const renderIcon = (type: string | boolean) => {
    if (type === 'good' || type === true) {
      return (
        <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center shrink-0">
          <svg className="w-3.5 h-3.5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      );
    }
    if (type === 'neutral') {
      return (
        <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
          <svg className="w-3.5 h-3.5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M20 12H4" />
          </svg>
        </div>
      );
    }
    return (
      <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center shrink-0">
        <svg className="w-3.5 h-3.5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </div>
    );
  };

  return (
    <section id="comparatif" className="py-20 md:py-28 bg-gray-50/50 relative border-y border-gray-100">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-[var(--color-primary)] text-sm font-bold tracking-widest uppercase mb-4 shadow-sm border border-blue-100/50">
            {t.badge}
          </span>
          <h3 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
            {t.title}
          </h3>
          <p className="text-gray-600 text-lg">
            {t.subtitle}
          </p>
        </div>

        {/* Modern Table Container (Mobile scrollable) */}
        <div className="w-full overflow-x-auto pb-8 -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="min-w-[800px] grid grid-cols-[1.5fr_1fr_1fr_1fr] bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 p-2">
            
            {/* Header Row */}
            <div className="contents relative z-10">
              <div className="py-6 px-6 font-bold text-gray-400 uppercase tracking-widest text-xs flex items-end">
                {t.criteria}
              </div>
              <div className="py-6 px-4 text-center flex flex-col items-center justify-end relative bg-blue-50/40 rounded-t-2xl border-x border-blue-100/50">
                <div className="absolute -top-3 bg-[var(--color-primary)] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-md">
                  {t.bestChoice}
                </div>
                <span className="text-lg font-extrabold text-[var(--color-primary)] leading-tight" dangerouslySetInnerHTML={{ __html: t.ourIptv }}></span>
              </div>
              <div className="py-6 px-4 text-center flex items-end justify-center font-bold text-gray-500">
                {t.classicTv}
              </div>
              <div className="py-6 px-4 text-center flex items-end justify-center font-bold text-gray-500">
                {t.otherIptv}
              </div>
            </div>

            {/* Rows */}
            {comparisonData.map((row: any, idx: number) => (
              <div key={idx} className="contents group relative z-10">
                {/* Feature Name */}
                <div className={`py-5 px-6 font-semibold text-gray-800 flex items-center border-t border-gray-50 group-hover:bg-gray-50/50 transition-colors ${idx === comparisonData.length - 1 ? 'rounded-bl-2xl' : ''}`}>
                  {row.feature}
                </div>
                
                {/* Us (Highlighted) */}
                <div className={`py-5 px-4 flex flex-col items-center justify-center text-center border-t border-blue-100/50 bg-blue-50/40 group-hover:bg-blue-100/40 transition-colors border-x ${idx === comparisonData.length - 1 ? 'rounded-b-2xl' : ''}`}>
                  {renderIcon('good')}
                  <span className="mt-2 text-sm font-bold text-[var(--color-primary)]">{row.us}</span>
                </div>
                
                {/* Classic */}
                <div className={`py-5 px-4 flex flex-col items-center justify-center text-center border-t border-gray-50 group-hover:bg-gray-50/50 transition-colors`}>
                  {renderIcon(row.classicIcon as string)}
                  <span className="mt-2 text-sm font-medium text-gray-500">{row.classic}</span>
                </div>
                
                {/* Others */}
                <div className={`py-5 px-4 flex flex-col items-center justify-center text-center border-t border-gray-50 group-hover:bg-gray-50/50 transition-colors ${idx === comparisonData.length - 1 ? 'rounded-br-2xl' : ''}`}>
                  {renderIcon(row.othersIcon as string)}
                  <span className="mt-2 text-sm font-medium text-gray-500">{row.others}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
