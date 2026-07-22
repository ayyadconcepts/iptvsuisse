const WHATSAPP_USERNAME =
  process.env.NEXT_PUBLIC_WHATSAPP_USERNAME || 'GETIPTVCH';

export function getWhatsAppUrl(offerName: string, price: string, lang: string = 'fr'): string {
  // Translate known French offer names to avoid mixed-language messages
  const offerTranslations: Record<string, Record<string, string>> = {
    'Test 1 Mois': { fr: 'Test 1 Mois', de: '1-Monats-Test', it: 'Test 1 Mese', en: '1-Month Test' },
    'Abonnement Test 1 Mois': { fr: 'Abonnement Test 1 Mois', de: '1-Monats-Testabo', it: 'Abbonamento Test 1 Mese', en: '1-Month Test Subscription' },
    'Abonnement 3 Mois': { fr: 'Abonnement 3 Mois', de: '3-Monats-Abo', it: 'Abbonamento 3 Mesi', en: '3-Month Subscription' },
    'Abonnement 6 Mois': { fr: 'Abonnement 6 Mois', de: '6-Monats-Abo', it: 'Abbonamento 6 Mesi', en: '6-Month Subscription' },
    'Abonnement 1 An': { fr: 'Abonnement 1 An', de: '1-Jahres-Abo', it: 'Abbonamento 1 Anno', en: '1-Year Subscription' },
    'Test Gratuit 24h': { fr: 'Test Gratuit 24h', de: '24h Gratis-Test', it: 'Test Gratuito 24h', en: '24h Free Trial' },
    'Aide Installation': { fr: 'Aide Installation', de: 'Installationshilfe', it: 'Assistenza Installazione', en: 'Installation Help' }
  };

  const translatedOfferName = offerTranslations[offerName]?.[lang] || offerName;

  const loc = {
    fr: `Bonjour, je souhaite commander l'abonnement ${translatedOfferName} (${price}). Merci.`,
    de: `Guten Tag, ich möchte das Abonnement ${translatedOfferName} (${price}) bestellen. Danke.`,
    it: `Buongiorno, vorrei ordinare l'abbonamento ${translatedOfferName} (${price}). Grazie.`,
    en: `Hello, I would like to order the ${translatedOfferName} (${price}) subscription. Thank you.`
  };
  const message = loc[lang as keyof typeof loc] || loc.fr;
  return `https://wa.me/${WHATSAPP_USERNAME}?text=${encodeURIComponent(message)}`;
}

export function getWhatsAppContactUrl(lang: string = 'fr'): string {
  const loc = {
    fr: `Bonjour, je souhaite en savoir plus sur vos abonnements IPTV. Merci.`,
    de: `Guten Tag, ich möchte mehr über Ihre IPTV-Abonnements erfahren. Danke.`,
    it: `Buongiorno, vorrei saperne di più sui vostri abbonamenti IPTV. Grazie.`,
    en: `Hello, I would like to know more about your IPTV subscriptions. Thank you.`
  };
  const message = loc[lang as keyof typeof loc] || loc.fr;
  return `https://wa.me/${WHATSAPP_USERNAME}?text=${encodeURIComponent(message)}`;
}
