// Metadata translations for articles to ensure SEO works perfectly in all languages

type ArticleMeta = { title: string; description: string };
type ArticleTranslations = Record<string, Record<string, ArticleMeta>>;

export const articleMetaTranslations: ArticleTranslations = {
  'come-funziona-iptv': {
    fr: { title: "Comment fonctionne l'IPTV ?", description: "Découvrez le fonctionnement de l'IPTV, ses avantages et comment en profiter." },
    de: { title: "Wie funktioniert IPTV?", description: "Entdecken Sie, wie IPTV funktioniert, seine Vorteile und wie Sie es nutzen können." },
    it: { title: "Come funziona l'IPTV?", description: "Scopri come funziona l'IPTV, i suoi vantaggi e come sfruttarlo al meglio." },
    en: { title: "How does IPTV work?", description: "Discover how IPTV works, its advantages, and how to enjoy it." }
  },
  'comment-activer-iptv': {
    fr: { title: "Comment activer l'IPTV rapidement", description: "Guide complet pour activer votre abonnement IPTV sur n'importe quel appareil." },
    de: { title: "Wie man IPTV schnell aktiviert", description: "Komplette Anleitung zur Aktivierung Ihres IPTV-Abonnements auf jedem Gerät." },
    it: { title: "Come attivare l'IPTV velocemente", description: "Guida completa per attivare il tuo abbonamento IPTV su qualsiasi dispositivo." },
    en: { title: "How to activate IPTV quickly", description: "Complete guide to activating your IPTV subscription on any device." }
  },
  'how-to-add-iptv-channels-to-dreambox': {
    fr: { title: "Ajouter des chaînes IPTV sur Dreambox", description: "Tutoriel étape par étape pour configurer l'IPTV sur votre décodeur Dreambox." },
    de: { title: "IPTV-Sender auf Dreambox hinzufügen", description: "Schritt-für-Schritt-Anleitung zur Einrichtung von IPTV auf Ihrem Dreambox-Receiver." },
    it: { title: "Aggiungere canali IPTV su Dreambox", description: "Tutorial passo dopo passo per configurare l'IPTV sul tuo decoder Dreambox." },
    en: { title: "How to add IPTV channels to Dreambox", description: "Step-by-step tutorial for setting up IPTV on your Dreambox receiver." }
  },
  'how-to-install-iptv': {
    fr: { title: "Comment installer l'IPTV", description: "Guide d'installation universel pour l'IPTV sur Smart TV, Android, Apple et PC." },
    de: { title: "Wie man IPTV installiert", description: "Universelle Installationsanleitung für IPTV auf Smart TV, Android, Apple und PC." },
    it: { title: "Come installare l'IPTV", description: "Guida universale all'installazione dell'IPTV su Smart TV, Android, Apple e PC." },
    en: { title: "How to install IPTV", description: "Universal installation guide for IPTV on Smart TV, Android, Apple, and PC." }
  },
  'what-is-iptv': {
    fr: { title: "Qu'est-ce que l'IPTV ?", description: "Tout ce qu'il faut savoir sur l'IPTV : définition, légalité, et fonctionnement." },
    de: { title: "Was ist IPTV?", description: "Alles, was Sie über IPTV wissen müssen: Definition, Legalität und Funktionsweise." },
    it: { title: "Cos'è l'IPTV?", description: "Tutto quello che c'è da sapere sull'IPTV: definizione, legalità e funzionamento." },
    en: { title: "What is IPTV?", description: "Everything you need to know about IPTV: definition, legality, and how it works." }
  },
  'comment-avoir-iptv': {
    fr: { title: "Comment avoir l'IPTV chez soi", description: "Les prérequis et le matériel nécessaire pour profiter de l'IPTV à la maison." },
    de: { title: "Wie man IPTV zu Hause bekommt", description: "Die Voraussetzungen und die benötigte Hardware, um IPTV zu Hause zu genießen." },
    it: { title: "Come avere l'IPTV a casa", description: "I requisiti e l'hardware necessari per goderti l'IPTV a casa." },
    en: { title: "How to get IPTV at home", description: "Prerequisites and hardware needed to enjoy IPTV at home." }
  },
  'comment-fonctionne-l-iptv': {
    fr: { title: "Le fonctionnement technique de l'IPTV", description: "Plongée technique dans le monde de l'IPTV et du streaming en direct." },
    de: { title: "Die technische Funktionsweise von IPTV", description: "Ein technischer Einblick in die Welt von IPTV und Live-Streaming." },
    it: { title: "Il funzionamento tecnico dell'IPTV", description: "Un tuffo tecnico nel mondo dell'IPTV e del live streaming." },
    en: { title: "The technical workings of IPTV", description: "A technical dive into the world of IPTV and live streaming." }
  },
  'en-iyi-iptv': {
    fr: { title: "Le meilleur IPTV (Guide)", description: "Comment choisir le meilleur abonnement IPTV en fonction de vos besoins." },
    de: { title: "Das beste IPTV (Leitfaden)", description: "Wie Sie das beste IPTV-Abonnement nach Ihren Bedürfnissen auswählen." },
    it: { title: "La migliore IPTV (Guida)", description: "Come scegliere il miglior abbonamento IPTV in base alle tue esigenze." },
    en: { title: "The Best IPTV (Guide)", description: "How to choose the best IPTV subscription based on your needs." }
  },
  'en-iyi-iptv-app-hangisi': {
    fr: { title: "Quelle est la meilleure application IPTV ?", description: "Comparatif des meilleures applications IPTV pour tous les appareils." },
    de: { title: "Was ist die beste IPTV-App?", description: "Vergleich der besten IPTV-Anwendungen für alle Geräte." },
    it: { title: "Qual è la migliore app IPTV?", description: "Confronto delle migliori applicazioni IPTV per tutti i dispositivi." },
    en: { title: "What is the best IPTV app?", description: "Comparison of the best IPTV applications for all devices." }
  },
  'est-ce-que-l-iptv-est-legal': {
    fr: { title: "L'IPTV est-il légal en Suisse ?", description: "Analyse des lois suisses sur le téléchargement et le streaming IPTV." },
    de: { title: "Ist IPTV in der Schweiz legal?", description: "Analyse der Schweizer Gesetze zu Download und IPTV-Streaming." },
    it: { title: "L'IPTV è legale in Svizzera?", description: "Analisi delle leggi svizzere sul download e lo streaming IPTV." },
    en: { title: "Is IPTV legal in Switzerland?", description: "Analysis of Swiss laws regarding downloading and IPTV streaming." }
  },
  'guide-ultime-players-apps-iptv': {
    fr: { title: "Guide ultime des Players IPTV", description: "Tout savoir sur les players IPTV : VLC, Smarters, TiviMate et plus." },
    de: { title: "Der ultimative IPTV-Player-Guide", description: "Alles, was Sie über IPTV-Player wissen müssen: VLC, Smarters, TiviMate und mehr." },
    it: { title: "La guida definitiva ai Player IPTV", description: "Tutto quello che devi sapere sui player IPTV: VLC, Smarters, TiviMate e altro." },
    en: { title: "The Ultimate Guide to IPTV Players", description: "Everything you need to know about IPTV players: VLC, Smarters, TiviMate, and more." }
  }
};

export function getArticleMeta(slug: string, lang: string): ArticleMeta | null {
  const translations = articleMetaTranslations[slug];
  if (!translations) return null;
  return translations[lang] || translations['fr'];
}
