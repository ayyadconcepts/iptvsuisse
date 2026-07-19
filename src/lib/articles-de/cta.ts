export const ctaHTML = (lang: string) => {
  const t = { title: "Bereit, den Schritt zu wagen?", desc: "Testen Sie unseren kompletten IPTV-Service Schweiz für 1 Monat für nur 9 CHF. Garantierte 4K-Qualität und 7/7 Support.", btn: "Ich teste für 9 CHF" };

  return `
    <div class="my-12 bg-gradient-to-br from-blue-50 to-white border border-blue-200 rounded-3xl p-10 text-center shadow-lg relative overflow-hidden">
      <div class="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-blue-100 rounded-full opacity-50 blur-2xl"></div>
      <div class="absolute bottom-0 left-0 -mb-4 -ml-4 w-24 h-24 bg-red-100 rounded-full opacity-50 blur-2xl"></div>
      
      <div class="relative z-10">
        <h3 class="text-3xl font-extrabold text-gray-900 mb-4">${t.title}</h3>
        <p class="text-gray-700 mb-8 text-xl max-w-2xl mx-auto">${t.desc}</p>
        <a href="/#offres" class="inline-flex items-center justify-center bg-[#FF0000] text-white font-bold py-4 px-12 rounded-full hover:bg-red-700 transition-transform hover:scale-105 shadow-xl text-lg">
          ${t.btn}
          <svg class="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
        </a>
      </div>
    </div>
  `;
};

export interface Article {
  slug: string;
  originalSlug: string;
  title: string;
  language: 'fr' | 'en' | 'it' | 'de' | 'tr';
  description: string;
  content: string; // HTML content
  date: string;
}
