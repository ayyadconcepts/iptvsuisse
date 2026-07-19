const features = [
  {
    icon: 'M4 5a1 1 0 011-1h14a1 1 0 011 1v10a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm3 14h10',
    title: 'Un catalogue pensé pour la Suisse',
    description: 'Tout le sport européen et international en direct, les grandes chaînes, films, séries et plateformes de streaming réunis dans un seul abonnement IPTV Suisse.',
  },
  {
    icon: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z',
    title: 'Qualité 4K UHD & technologie Anti-Freeze™',
    description: "Image nette en Full HD et 4K, sans coupures ni gel d'écran — même quand votre connexion n'est pas parfaite. Un flux fluide, fiable à 99,9 % du temps.",
  },
  {
    icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z',
    title: 'Paiement local simple et sécurisé',
    description: 'Réglez votre abonnement en toute confiance via Twint, carte de crédit ou virement. Aucun frais caché, tout se fait en CHF, en quelques secondes.',
  },
  {
    icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
    title: 'Compatible avec tous vos appareils',
    description: "Smart TV Samsung & LG, Android, iPhone, iPad, Apple TV, box Android... Votre IPTV fonctionne partout, sur jusqu'à 3 écrans selon votre formule.",
  },
  {
    icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z',
    title: 'Support client 24/7 en français',
    description: "Une question, un réglage, une aide à l'installation ? Notre équipe vous répond directement sur WhatsApp, 7j/7. Vous n'êtes jamais seul.",
  },
  {
    icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
    title: 'Activation en moins de 5 minutes',
    description: "Après votre paiement, vous recevez vos accès immédiatement sur WhatsApp. Installation guidée, pas de matériel à acheter : vous regardez vos chaînes le jour même.",
  },
];

export default function FeatureList() {
  return (
    <section className="bg-blue-50/50 py-12 md:py-16 text-gray-900 border-t border-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5 text-xs font-bold text-[var(--color-primary)] mb-3 uppercase tracking-wider">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]"></span>
            Abonnement IPTV Suisse
          </div>
          <h2 className="mb-3 text-3xl font-bold tracking-tight sm:text-4xl text-gray-900">
            Pourquoi choisir notre abonnement
            <br />
            <span className="text-[var(--color-primary)]">IPTV Suisse</span> ?
          </h2>
          <p className="text-base leading-relaxed text-gray-600">
            Un bon abonnement <strong>IPTV Suisse</strong> ne se résume pas à un nombre de chaînes. Il doit être stable, simple à payer en local et adapté à ce que vous regardez vraiment — du sport européen en direct aux grandes ligues, en passant par vos chaînes préférées et les plateformes de streaming. Voici pourquoi des milliers de Suisses nous font confiance.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col rounded-[24px] bg-white p-8 shadow-sm border border-gray-100 transition-transform hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-primary)] text-white shadow-md shadow-blue-500/20">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={feature.icon} />
                </svg>
              </div>
              <h3 className="mb-3 text-lg font-bold text-gray-900 leading-snug">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
