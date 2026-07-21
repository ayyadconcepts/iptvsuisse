import type { Offer } from './offers';
import type { FAQItem } from './faq';

export function generateOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'IPTV Suisse',
    url: 'https://getiptv.ch',
    logo: 'https://getiptv.ch/logo.png',
    description:
      'Service d\'abonnement IPTV Premium en Suisse dès 9 CHF. +22 000 chaînes TV, sport en direct, VOD et séries 4K.',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      availableLanguage: ['French', 'German', 'Italian', 'English'],
    },
    areaServed: {
      '@type': 'Country',
      name: 'Switzerland',
    },
  };
}

export function generateProductJsonLd(offer: Offer) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: offer.name,
    description: offer.description,
    image: 'https://getiptv.ch/iptv-suisse-premium.jpg',
    brand: {
      '@type': 'Brand',
      name: 'IPTV Suisse',
    },
    offers: {
      '@type': 'Offer',
      price: offer.price,
      priceCurrency: 'CHF',
      availability: 'https://schema.org/InStock',
      url: 'https://getiptv.ch',
      seller: {
        '@type': 'Organization',
        name: 'IPTV Suisse',
      },
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: {
          '@type': 'MonetaryAmount',
          value: 0,
          currency: 'CHF',
        },
        shippingDestination: {
          '@type': 'DefinedRegion',
          addressCountry: 'CH',
        },
        deliveryTime: {
          '@type': 'ShippingDeliveryTime',
          handlingTime: {
            '@type': 'QuantitativeValue',
            minValue: 0,
            maxValue: 0,
            unitCode: 'd',
          },
          transitTime: {
            '@type': 'QuantitativeValue',
            minValue: 0,
            maxValue: 0,
            unitCode: 'd',
          },
        },
      },
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: 'CH',
        returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted',
      },
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '1842',
    },
  };
}

export function generateFAQJsonLd(faqs: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function generateLocalBusinessJsonLd(
  cityName: string,
  region: string
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: `IPTV Suisse — ${cityName}`,
    description: `Abonnement IPTV Premium à ${cityName}, ${region} dès 9 CHF. Chaînes suisses et internationales en 4K.`,
    areaServed: {
      '@type': 'City',
      name: cityName,
      containedInPlace: {
        '@type': 'Country',
        name: 'Switzerland',
      },
    },
    priceRange: '9 CHF - 88 CHF',
    paymentAccepted: 'Revolut, Neon, Yuh, Zak, Virement Bancaire',
    currenciesAccepted: 'CHF',
  };
}
