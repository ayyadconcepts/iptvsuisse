import React from 'react';

export default function ChannelShowcase({ lang = 'fr' }: { lang?: string }) {
  const loc = {
    fr: {
      subtitle: "Notre catalogue complet",
      title: "Tout ce que vous aimez,<br />en un seul abonnement",
      card1Title: "Chaînes Suisses & Européennes",
      card1Tags: ['Canaux généralistes', "Chaînes d'information", 'Chaînes sportives', 'Canaux thématiques', 'Chaînes culturelles', 'Chaînes de divertissement', 'Chaînes pour enfants', 'Chaînes documentaires', 'Canaux régionaux', 'Chaînes musicales'],
      card2Title: "Chaînes sportives",
      card2Tags: ['Hockey sur glace', 'Football européen', 'Ligue des Champions', 'Premier League', 'Liga', 'Serie A', 'Formule 1', 'MotoGP', 'NBA', 'UFC', 'Rugby', 'Tennis en direct', "Sports d'hiver"],
      card2Plus: "+1 000 chaînes sportives",
      card3Title: "Chaînes internationales",
      card3Desc: "190+ pays couverts",
      countries: [
        { flag: '🇨🇭', name: 'Suisse' }, { flag: '🇫🇷', name: 'France' }, { flag: '🇩🇪', name: 'Allemagne' },
        { flag: '🇮🇹', name: 'Italie' }, { flag: '🇬🇧', name: 'Royaume-Uni' }, { flag: '🇺🇸', name: 'États-Unis' },
        { flag: '🇪🇸', name: 'Espagne' }, { flag: '🇵🇹', name: 'Portugal' }, { flag: '🇹🇷', name: 'Turquie' },
        { flag: '🇲🇦', name: 'Maroc' }, { flag: '🇧🇷', name: 'Brésil' }, { flag: '🇦🇪', name: 'Moyen-Orient' }
      ],
      card4Title: "Films et séries — VOD",
      card4Tags: ['Cinéma international', 'Séries Premium', 'Animation & Famille', "Films d'action", 'Documentaires', 'Adultes (18+)']
    },
    de: {
      subtitle: "Unser kompletter Katalog",
      title: "Alles was Sie lieben,<br />in einem Abo",
      card1Title: "Schweizer & Europäische Sender",
      card1Tags: ['Allgemeine Sender', 'Nachrichtensender', 'Sportsender', 'Themensender', 'Kultursender', 'Unterhaltungssender', 'Kindersender', 'Dokumentationssender', 'Regionale Sender', 'Musiksender'],
      card2Title: "Sportsender",
      card2Tags: ['Eishockey', 'Europäischer Fußball', 'Champions League', 'Premier League', 'Liga', 'Serie A', 'Formel 1', 'MotoGP', 'NBA', 'UFC', 'Rugby', 'Live-Tennis', 'Wintersport'],
      card2Plus: "+1.000 Sportsender",
      card3Title: "Internationale Sender",
      card3Desc: "190+ Länder abgedeckt",
      countries: [
        { flag: '🇨🇭', name: 'Schweiz' }, { flag: '🇫🇷', name: 'Frankreich' }, { flag: '🇩🇪', name: 'Deutschland' },
        { flag: '🇮🇹', name: 'Italien' }, { flag: '🇬🇧', name: 'Großbritannien' }, { flag: '🇺🇸', name: 'USA' },
        { flag: '🇪🇸', name: 'Spanien' }, { flag: '🇵🇹', name: 'Portugal' }, { flag: '🇹🇷', name: 'Türkei' },
        { flag: '🇲🇦', name: 'Marokko' }, { flag: '🇧🇷', name: 'Brasilien' }, { flag: '🇦🇪', name: 'Naher Osten' }
      ],
      card4Title: "Filme und Serien — VOD",
      card4Tags: ['Internationales Kino', 'Premium-Serien', 'Animation & Familie', 'Actionfilme', 'Dokumentationen', 'Erwachsene (18+)']
    },
    it: {
      subtitle: "Il nostro catalogo completo",
      title: "Tutto ciò che ami,<br />in un solo abbonamento",
      card1Title: "Canali Svizzeri ed Europei",
      card1Tags: ['Canali generalisti', 'Canali di notizie', 'Canali sportivi', 'Canali tematici', 'Canali culturali', 'Canali di intrattenimento', 'Canali per bambini', 'Canali di documentari', 'Canali regionali', 'Canali musicali'],
      card2Title: "Canali sportivi",
      card2Tags: ['Hockey su ghiaccio', 'Calcio europeo', 'Champions League', 'Premier League', 'Liga', 'Serie A', 'Formula 1', 'MotoGP', 'NBA', 'UFC', 'Rugby', 'Tennis in diretta', 'Sport invernali'],
      card2Plus: "+1.000 canali sportivi",
      card3Title: "Canali internazionali",
      card3Desc: "190+ paesi coperti",
      countries: [
        { flag: '🇨🇭', name: 'Svizzera' }, { flag: '🇫🇷', name: 'Francia' }, { flag: '🇩🇪', name: 'Germania' },
        { flag: '🇮🇹', name: 'Italia' }, { flag: '🇬🇧', name: 'Regno Unito' }, { flag: '🇺🇸', name: 'Stati Uniti' },
        { flag: '🇪🇸', name: 'Spagna' }, { flag: '🇵🇹', name: 'Portogallo' }, { flag: '🇹🇷', name: 'Turchia' },
        { flag: '🇲🇦', name: 'Marocco' }, { flag: '🇧🇷', name: 'Brasile' }, { flag: '🇦🇪', name: 'Medio Oriente' }
      ],
      card4Title: "Film e serie — VOD",
      card4Tags: ['Cinema internazionale', 'Serie Premium', 'Animazione & Famiglia', "Film d'azione", 'Documentari', 'Adulti (18+)']
    },
    en: {
      subtitle: "Our complete catalog",
      title: "Everything you love,<br />in a single subscription",
      card1Title: "Swiss & European Channels",
      card1Tags: ['General channels', 'News channels', 'Sports channels', 'Thematic channels', 'Cultural channels', 'Entertainment channels', 'Kids channels', 'Documentary channels', 'Regional channels', 'Music channels'],
      card2Title: "Sports channels",
      card2Tags: ['Ice Hockey', 'European Football', 'Champions League', 'Premier League', 'La Liga', 'Serie A', 'Formula 1', 'MotoGP', 'NBA', 'UFC', 'Rugby', 'Live Tennis', 'Winter Sports'],
      card2Plus: "+1,000 sports channels",
      card3Title: "International channels",
      card3Desc: "190+ countries covered",
      countries: [
        { flag: '🇨🇭', name: 'Switzerland' }, { flag: '🇫🇷', name: 'France' }, { flag: '🇩🇪', name: 'Germany' },
        { flag: '🇮🇹', name: 'Italy' }, { flag: '🇬🇧', name: 'United Kingdom' }, { flag: '🇺🇸', name: 'United States' },
        { flag: '🇪🇸', name: 'Spain' }, { flag: '🇵🇹', name: 'Portugal' }, { flag: '🇹🇷', name: 'Turkey' },
        { flag: '🇲🇦', name: 'Morocco' }, { flag: '🇧🇷', name: 'Brazil' }, { flag: '🇦🇪', name: 'Middle East' }
      ],
      card4Title: "Movies and Series — VOD",
      card4Tags: ['International Cinema', 'Premium Series', 'Animation & Family', 'Action Movies', 'Documentaries', 'Adults (18+)']
    }
  };
  const t = loc[lang as keyof typeof loc] || loc.fr;

  return (
    <section id="chaines" className="py-12 md:py-16 bg-gray-50 border-y border-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-10">
          <p className="text-[var(--color-primary)] font-semibold text-sm mb-3 uppercase tracking-widest">{t.subtitle}</p>
          <h2 className="mb-3 text-3xl font-bold tracking-tight sm:text-5xl text-gray-900" dangerouslySetInnerHTML={{ __html: t.title }}></h2>
        </div>

        {/* 2x2 Creative Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Card 1: Chaînes Suisses — Light blue card with Swiss cross accent */}
          <div className="relative bg-gradient-to-br from-blue-50 via-white to-blue-50 rounded-2xl p-8 sm:p-10 border border-blue-100 overflow-hidden group cursor-default transition-all hover:shadow-lg hover:shadow-blue-100/50 min-h-[340px]">
            {/* Swiss cross decoration */}
            <div className="absolute top-6 right-6 h-12 w-12 flex items-center justify-center">
              <div className="relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-red-500 rounded-[3px] flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="white">
                    <rect x="8" y="2" width="4" height="16" rx="1"/>
                    <rect x="2" y="8" width="16" height="4" rx="1"/>
                  </svg>
                </div>
              </div>
            </div>

            <div className="relative z-10">
              <div className="mb-5">
                <h3 className="text-xl font-bold text-gray-900">{t.card1Title}</h3>
              </div>

              <div className="flex flex-wrap gap-2 mt-2">
                {t.card1Tags.map(tag => (
                  <span key={tag} className="px-3.5 py-1.5 rounded-full bg-white border border-blue-100 text-xs font-medium text-gray-700 shadow-sm transition-all hover:border-blue-300 hover:bg-blue-50 hover:text-[var(--color-primary)]">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Decorative circle */}
            <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-blue-100/40 rounded-full"></div>
          </div>

          {/* Card 2: Sports — Dark navy immersive card */}
          <div className="relative bg-[#0a1128] rounded-2xl p-8 sm:p-10 overflow-hidden group cursor-default transition-all hover:shadow-xl hover:shadow-blue-900/20 min-h-[340px]">
            {/* Background glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/15 transition-colors"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl"></div>

            <div className="relative z-10">
              <div className="mb-5">
                <h3 className="text-xl font-bold text-white">{t.card2Title}</h3>
              </div>

              <div className="flex flex-wrap gap-2 mt-2">
                {t.card2Tags.map(tag => (
                  <span key={tag} className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-gray-300 transition-all hover:bg-white/10 hover:border-cyan-500/30 hover:text-cyan-300">
                    {tag}
                  </span>
                ))}
                <span className="px-4 py-1.5 rounded-full bg-cyan-500/15 border border-cyan-500/25 text-xs font-bold text-cyan-400 animate-pulse">
                  {t.card2Plus}
                </span>
              </div>
            </div>
          </div>

          {/* Card 3: International — White card with flag grid */}
          <div className="relative bg-white rounded-2xl p-8 sm:p-10 border border-gray-200 shadow-sm overflow-hidden group cursor-default transition-all hover:shadow-lg min-h-[340px]">
            <div className="relative z-10">
              <div className="mb-5">
                <h3 className="text-xl font-bold text-gray-900">{t.card3Title}</h3>
                <p className="text-xs text-gray-500 font-medium">{t.card3Desc}</p>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 mt-4">
                {t.countries.map(country => (
                  <div key={country.name} className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-gray-50 border border-gray-100 hover:bg-blue-50 hover:border-blue-200 transition-all group/flag cursor-default">
                    <span className="text-lg group-hover/flag:scale-110 transition-transform">{country.flag}</span>
                    <span className="text-xs font-semibold text-gray-700 group-hover/flag:text-[var(--color-primary)] transition-colors truncate">{country.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 4: VOD — Gradient red/dark cinematic card */}
          <div className="relative bg-red-800 bg-gradient-to-br from-red-600 via-red-800 to-red-950 rounded-2xl p-8 sm:p-10 overflow-hidden group cursor-default transition-all hover:shadow-xl hover:shadow-red-600/20 min-h-[340px]">
            {/* Cinematic glow elements */}
            <div className="absolute top-10 right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:bg-white/15 transition-colors"></div>
            <div className="absolute bottom-0 left-10 w-32 h-24 bg-orange-500/20 rounded-full blur-2xl"></div>

            <div className="relative z-10">
              <div className="mb-5">
                <h3 className="text-xl font-bold text-white">{t.card4Title}</h3>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">
                {[
                  { 
                    gradient: 'from-red-500 to-orange-500', 
                    icon: <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M18 4v1h-2V4c0-.55-.45-1-1-1H9c-.55 0-1 .45-1 1v1H6V4c0-.55-.45-1-1-1s-1 .45-1 1v16c0 .55.45 1 1 1s1-.45 1-1v-1h2v1c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-1h2v1c0 .55.45 1 1 1s1-.45 1-1V4c0-.55-.45-1-1-1s-1 .45-1 1zM8 17H6v-2h2v2zm0-4H6v-2h2v2zm0-4H6V7h2v2zm10 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V7h2v2z" /></svg>, 
                    label: t.card4Tags[0] 
                  },
                  { 
                    gradient: 'from-purple-500 to-pink-500', 
                    icon: <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94A5.01 5.01 0 0011 15.9V19H7v2h10v-2h-4v-3.1a5.01 5.01 0 003.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z" /></svg>, 
                    label: t.card4Tags[1] 
                  },
                  { 
                    gradient: 'from-blue-500 to-cyan-400', 
                    icon: <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>, 
                    label: t.card4Tags[2] 
                  },
                  { 
                    gradient: 'from-orange-500 to-yellow-500', 
                    icon: <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M7 2v11h3v9l7-12h-4l4-8z" /></svg>, 
                    label: t.card4Tags[3] 
                  },
                  { 
                    gradient: 'from-gray-500 to-gray-600', 
                    icon: <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zM3 18.5V7c1.1-.35 2.3-.5 3.5-.5 1.34 0 3.13.41 4.5.99v11.5C9.63 18.41 7.84 18 6.5 18c-1.2 0-2.4.15-3.5.5zm18 0c-1.1-.35-2.3-.5-3.5-.5-1.34 0-3.13.41-4.5.99V7.49c1.37-.59 3.16-.99 4.5-.99 1.2 0 2.4.15 3.5.5v11.5z" /></svg>, 
                    label: t.card4Tags[4] 
                  },
                  { 
                    gradient: 'from-pink-600 to-rose-800', 
                    icon: <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm9 14H6V10h12v10zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z"/></svg>, 
                    label: t.card4Tags[5] 
                  }
                ].map(item => (
                  <div key={item.label} className="flex flex-col items-center justify-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-purple-400/30 transition-all text-center group/item cursor-default">
                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center shadow-lg group-hover/item:scale-110 transition-transform`}>
                      {item.icon}
                    </div>
                    <span className="text-[11px] font-semibold text-gray-300 group-hover/item:text-white transition-colors leading-tight">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
