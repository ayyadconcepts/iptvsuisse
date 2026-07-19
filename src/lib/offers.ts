export interface Offer {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  price: number;
  priceLabel: string;
  duration: string;
  badge?: string;
  badgeColor?: 'jaune' | 'rouge';
  popular?: boolean;
  description: string;
  metaTitle: string;
  metaDescription: string;
  features: string[];
  savingsNote?: string;
}

export const offers: Offer[] = [
  {
    id: 'test-1-mois',
    slug: 'abonnement-iptv-1-mois',
    name: 'Test 1 Mois',
    shortName: '1 Mois',
    price: 9,
    priceLabel: '9 CHF',
    duration: '1 mois',
    badge: 'Pour tester',
    badgeColor: 'jaune',
    popular: true,
    description:
      'Testez notre service IPTV pendant 1 mois sans engagement. Accès complet à toutes les chaînes, VOD et séries.',
    metaTitle:
      'Test IPTV 1 Mois en Suisse — Essai Sans Engagement | IPTV Suisse',
    metaDescription:
      'Testez notre abonnement IPTV pendant 1 mois en Suisse à 9 CHF. +22 000 chaînes, Football européen, Cinéma. Aucun engagement. Paiement par Revolut, Neon, Yuh, Zak ou Virement.',
    features: [
      '+22 000 chaînes HD/4K',
      'Chaînes Suisses & Européennes',
      'Football européen & international',
      'Films et séries Premium VOD',
      'Support WhatsApp VIP',
      'Multi-écrans inclus',
      'Mises à jour gratuites',
    ],
  },

  {
    id: '3-mois',
    slug: 'abonnement-iptv-3-mois',
    name: 'Abonnement 3 Mois',
    shortName: '3 Mois',
    price: 12,
    priceLabel: '12 CHF',
    duration: '3 mois',
    savingsNote: 'Économisez 15 CHF',
    description:
      'Abonnement IPTV de 3 mois au meilleur rapport qualité-prix. Profitez de toutes les chaînes, du sport en direct et de la VOD pendant 3 mois complets.',
    metaTitle:
      'Abonnement IPTV 3 Mois en Suisse — 12 CHF | IPTV Suisse',
    metaDescription:
      'Abonnement IPTV 3 mois à 12 CHF en Suisse. Économisez 15 CHF. +22 000 chaînes, sport en direct, VOD complète. Paiement par Revolut, Neon, Yuh, Zak ou Virement.',
    features: [
      '+22 000 chaînes HD/4K',
      'Chaînes Suisses & Européennes',
      'Football européen & international',
      'Films et séries Premium VOD',
      'Support WhatsApp VIP',
      'Multi-écrans inclus',
      'Mises à jour gratuites',
    ],
  },
  {
    id: '6-mois',
    slug: 'abonnement-iptv-6-mois',
    name: 'Abonnement 6 Mois',
    shortName: '6 Mois',
    price: 21,
    priceLabel: '21 CHF',
    duration: '6 mois',
    savingsNote: 'Économisez 33 CHF',
    description:
      'Notre offre la plus populaire. 6 mois d\'accès illimité à toutes les chaînes TV, sport en direct, films et séries. Le meilleur rapport qualité-prix pour votre divertissement.',
    metaTitle:
      'Abonnement IPTV 6 Mois en Suisse — 21 CHF ⭐ Populaire | IPTV Suisse',
    metaDescription:
      'Abonnement IPTV 6 mois à 21 CHF en Suisse. Offre la plus populaire. Économisez 33 CHF. Toutes les chaînes et la VOD. Paiement par Revolut, Neon, Yuh, Zak ou Virement.',
    features: [
      '+22 000 chaînes HD/4K',
      'Chaînes Suisses & Européennes',
      'Football européen & international',
      'Films et séries Premium VOD',
      'Support WhatsApp VIP',
      'Multi-écrans inclus',
      'Mises à jour gratuites',
    ],
  },
  {
    id: '1-an',
    slug: 'abonnement-iptv-1-an',
    name: 'Abonnement 1 An',
    shortName: '1 An',
    price: 37,
    priceLabel: '37 CHF',
    duration: '12 mois',
    badge: 'Meilleur prix',
    badgeColor: 'rouge',
    savingsNote: 'Économisez 71 CHF',
    description:
      'L\'offre annuelle au prix le plus bas par mois. 12 mois d\'accès complet à tout le catalogue IPTV avec les plus grosses économies.',
    metaTitle:
      'Abonnement IPTV 1 An en Suisse — 37 CHF 🔥 Meilleur Prix | IPTV Suisse',
    metaDescription:
      'Abonnement IPTV 1 an à 37 CHF en Suisse. Meilleur prix garanti. Économisez 71 CHF. Toutes les chaînes, sport, VOD. Paiement par Revolut, Neon, Yuh, Zak ou Virement.',
    features: [
      '+22 000 chaînes HD/4K',
      'Chaînes Suisses & Européennes',
      'Football européen & international',
      'Films et séries Premium VOD',
      'Support WhatsApp VIP',
      'Multi-écrans inclus',
      'Mises à jour gratuites',
    ],
  },
];

export function getOfferBySlug(slug: string): Offer | undefined {
  return offers.find((o) => o.slug === slug);
}
