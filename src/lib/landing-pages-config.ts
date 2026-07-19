export type Locale = 'fr' | 'de' | 'it';

export interface LandingPageConfig {
  slug: string;
  city: string;
  keyword: string;
  language: Locale;
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroSubtitle: string;
  aboutTitle: string;
  aboutText1: string;
  aboutText2: string;
}

export const landingPages: LandingPageConfig[] = [
  {
    slug: 'television-ip',
    city: 'Suisse',
    keyword: 'Télévision IP',
    language: 'fr',
    metaTitle: "Télévision IP en Suisse dès 9 CHF : Le #1 des Abonnements IPTV",
    metaDescription: "Découvrez l'abonnement IPTV Suisse Premium dès 9 CHF. Plus de 22 000 chaînes, VOD 4K, sans aucune coupure. Testez notre service dès maintenant !",
    heroTitle: "Télévision IP : L'Abonnement #1 en Suisse",
    heroSubtitle: "Rejoignez la révolution de la Télévision IP. Une qualité 4K exceptionnelle, une fluidité absolue, le tout sans équipement compliqué.",
    aboutTitle: "Pourquoi choisir notre Télévision IP ?",
    aboutText1: "La Télévision IP (Internet Protocol Television) est la norme de demain. Contrairement aux fournisseurs de câble traditionnels, notre service de Télévision IP vous libère des décodeurs propriétaires coûteux. En utilisant simplement votre connexion internet, vous avez accès à un catalogue mondial de divertissement directement dans votre salon.",
    aboutText2: "Nous avons optimisé notre infrastructure de Télévision IP spécifiquement pour les réseaux suisses (Swisscom, Sunrise, Salt). Résultat : un ping extrêmement bas, zéro buffering pendant les soirs de grands matchs, et une qualité d'image 4K UHD cristalline qui surpasse largement les diffusions par satellite traditionnelles."
  },
  {
    slug: 'iptv-geneve',
    city: 'Genève',
    keyword: 'IPTV Genève',
    language: 'fr',
    metaTitle: "IPTV Genève dès 9 CHF | Meilleur Abonnement IPTV Suisse 4K",
    metaDescription: "Le meilleur fournisseur IPTV Suisse à Genève dès 9 CHF. Profitez des chaînes suisses, françaises et internationales en 4K. Testez immédiatement !",
    heroTitle: "Le Meilleur de l'IPTV à Genève",
    heroSubtitle: "De Meyrin à Eaux-Vives, profitez de la meilleure qualité IPTV sur le réseau genevois. 22 000 chaînes, VOD 4K, et sports en direct.",
    aboutTitle: "L'IPTV de référence pour les Genevois",
    aboutText1: "Genève est une ville internationale, et votre télévision doit l'être tout autant. Avec notre service IPTV optimisé pour Genève, vous avez accès à tous les bouquets francophones, italiens, allemands et internationaux en un seul clic. Fini les abonnements multiples hors de prix.",
    aboutText2: "Grâce à notre infrastructure de serveurs située au plus près du canton de Genève, notre service tire pleinement parti du réseau fibre optique SIG (Services Industriels de Genève). Cela nous permet de garantir une diffusion en très haute définition (4K/UHD) avec une stabilité parfaite, même lors des pics de trafic les soirs de Ligue des Champions."
  },
  {
    slug: 'iptv-lausanne',
    city: 'Lausanne',
    keyword: 'IPTV Lausanne',
    language: 'fr',
    metaTitle: "IPTV Lausanne dès 9 CHF | Abonnement IPTV Suisse Premium",
    metaDescription: "La meilleure offre IPTV Suisse à Lausanne et dans le canton de Vaud dès 9 CHF. Serveurs ultra-rapides, sports, films, 0 coupure. Rejoignez-nous !",
    heroTitle: "L'IPTV Premium pour Lausanne et Vaud",
    heroSubtitle: "Lausannois, profitez d'une expérience télévisuelle sans précédent. Sports en direct, cinéma et chaînes du monde entier en qualité 4K.",
    aboutTitle: "Votre IPTV de confiance dans le canton de Vaud",
    aboutText1: "Que vous habitiez au bord du lac Léman à Lausanne, à Yverdon ou à Montreux, notre service IPTV vous offre la télévision du futur. Nous rassemblons plus de 22 000 chaînes mondiales et un catalogue de VOD massif (Séries, Films, Documentaires) mis à jour quotidiennement.",
    aboutText2: "Nous savons que la stabilité est la priorité absolue. C'est pourquoi notre infrastructure est calibrée pour fonctionner parfaitement avec les débits internet vaudois. Que vous suiviez le Lausanne HC sur la glace ou les grands championnats européens de football, notre technologie Anti-Buffer vous assure une retransmission en temps réel sans la moindre saccade."
  },
  {
    slug: 'iptv-zurich',
    city: 'Zürich',
    keyword: 'IPTV Zürich',
    language: 'de',
    metaTitle: "IPTV Zürich ab 9 CHF | Bestes Schweizer IPTV-Abo Premium",
    metaDescription: "Der beste Schweizer IPTV-Anbieter in Zürich ab 9 CHF. Geniessen Sie internationale Sender und Live-Sport in 4K. Testen Sie jetzt unser Premium Abo!",
    heroTitle: "Das beste IPTV-Erlebnis in Zürich",
    heroSubtitle: "Premium-IPTV für Zürcher. Über 22'000 Sender, Live-Sport und 4K VOD in höchster Stabilität.",
    aboutTitle: "Warum unser IPTV in Zürich wählen?",
    aboutText1: "Zürich ist das wirtschaftliche Zentrum der Schweiz und verlangt nach höchster Qualität. Unser IPTV-Service bietet eine unvergleichliche Auswahl an internationalen, deutschen, italienischen und französischen Sendern. Vergessen Sie teure und unflexible Kabelverträge – alles was Sie brauchen, ist Ihre Internetverbindung.",
    aboutText2: "Dank unserer hochmodernen Server-Infrastruktur, die perfekt auf das Glasfasernetz von EWZ und Swisscom abgestimmt ist, garantieren wir reibungsloses Streaming in 4K/UHD. Verpassen Sie kein einziges Spiel der Champions League oder des ZSC Lions – unser Anti-Buffer-System sorgt für 100% Stabilität."
  },
  {
    slug: 'iptv-basel',
    city: 'Basel',
    keyword: 'IPTV Basel',
    language: 'de',
    metaTitle: "IPTV Basel ab 9 CHF | Schweizer Premium IPTV Abonnement",
    metaDescription: "Top Schweizer IPTV-Abo in Basel ab 9 CHF. Riesige VOD-Bibliothek, Live-Sport und internationale Sender in 4K. Starten Sie Ihren Testmonat heute!",
    heroTitle: "Premium IPTV für Basel",
    heroSubtitle: "Erleben Sie Fernsehen der nächsten Generation in Basel. Alle Sportarten, Serien und Filme in beeindruckender 4K-Qualität.",
    aboutTitle: "Das ultimative IPTV-Erlebnis für Basel",
    aboutText1: "Als Grenzstadt vereint Basel Kulturen aus der Schweiz, Deutschland und Frankreich. Unser IPTV-Abo spiegelt diese Vielfalt wider und bietet Ihnen die grösste Auswahl an europäischen und internationalen Sendern. Schluss mit den Einschränkungen des traditionellen Fernsehens.",
    aboutText2: "Wir legen höchsten Wert auf Zuverlässigkeit. Unsere dedizierten Server gewährleisten eine nahtlose Übertragung ohne lästige Pufferzeiten (Buffering). Ob Fussball-Highlights des FC Basel, internationale Blockbuster oder spannende Dokumentationen – geniessen Sie alles in perfekter Bildqualität."
  },
  {
    slug: 'iptv-bern',
    city: 'Bern',
    keyword: 'IPTV Bern',
    language: 'de',
    metaTitle: "IPTV Bern ab 9 CHF | Nr. 1 für IPTV in der Schweiz",
    metaDescription: "Das stabilste Schweizer IPTV in Bern ab 9 CHF. Über 22.000 Kanäle, Live-Sport und 4K Filme. Sichern Sie sich jetzt Ihr Premium IPTV Abo!",
    heroTitle: "IPTV der Spitzenklasse in Bern",
    heroSubtitle: "Geniessen Sie grenzenloses Entertainment in der Bundesstadt. 22'000 Sender und Anti-Buffer-Garantie.",
    aboutTitle: "Ihr zuverlässiger IPTV-Partner in Bern",
    aboutText1: "In Bern erwartet man Qualität und Zuverlässigkeit. Unser IPTV-Service bringt Ihnen die Welt des Entertainments direkt ins Wohnzimmer. Mit einer massiven Auswahl an VOD-Inhalten und Live-TV aus über 190 Ländern sind Sie stets bestens unterhalten.",
    aboutText2: "Sportfans kommen bei uns voll auf ihre Kosten. Die Spiele des SC Bern oder der BSC Young Boys streamen Sie dank unserer optimierten Serverlandschaft in makelloser HD- und 4K-Qualität, völlig ohne Unterbrechungen."
  },
  {
    slug: 'iptv-ticino',
    city: 'Ticino',
    keyword: 'IPTV Ticino',
    language: 'it',
    metaTitle: "IPTV Ticino da 9 CHF | Il Miglior Abbonamento IPTV in Svizzera",
    metaDescription: "Il miglior fornitore IPTV Svizzero in Ticino e a Lugano da soli 9 CHF. Guarda i canali italiani e internazionali in 4K senza blocchi. Provalo subito!",
    heroTitle: "L'Esperienza IPTV Premium in Ticino",
    heroSubtitle: "Da Lugano a Locarno, goditi la migliore televisione. Oltre 22.000 canali, sport in diretta e VOD in 4K.",
    aboutTitle: "Perché scegliere la nostra IPTV in Ticino?",
    aboutText1: "Il Ticino merita il meglio dell'intrattenimento televisivo. Con il nostro servizio IPTV, hai accesso immediato a tutti i pacchetti italiani (Serie A, Champions League), svizzeri e internazionali. Dimentica i costosi contratti via cavo e la parabola satellitare: ti basta una connessione internet.",
    aboutText2: "La stabilità è il nostro punto di forza. I nostri server sono ottimizzati per le reti svizzere, garantendo uno streaming in 4K/UHD fluido e senza interruzioni (zero buffering). Che tu stia guardando l'Hockey Club Lugano o i grandi eventi internazionali, la qualità visiva sarà sempre impeccabile."
  }
];
