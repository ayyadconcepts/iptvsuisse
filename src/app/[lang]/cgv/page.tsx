import { Metadata } from 'next';
import Link from 'next/link';

import { getDictionary } from '@/lib/dictionaries';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return {
    title: dict.legalMeta.cgvTitle,
    description: dict.legalMeta.cgvDesc,
    alternates: {
      languages: {
        'fr': '/fr/cgv',
        'de': '/de/cgv',
        'it': '/it/cgv',
        'en': '/en/cgv',
      },
    },
  };
}

const CGV_FR = () => (
  <>
    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Conditions Générales de Vente (CGV)</h1>
    <div className="prose prose-blue max-w-none text-gray-600 space-y-6">
      <p className="text-sm text-gray-500">Dernière mise à jour : {new Date().toLocaleDateString('fr-CH')}</p>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">1. Champ d'application</h2>
        <p>Les présentes Conditions Générales de Vente (ci-après "CGV") s'appliquent à toutes les commandes passées et contrats conclus via le site web IPTV Suisse (ci-après "le Vendeur"). En souscrivant à nos abonnements, le client accepte expressément et sans réserve ces CGV.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">2. Description du Service</h2>
        <p>IPTV Suisse fournit un service d'abonnement numérique (Internet Protocol Television) permettant d'accéder à un catalogue de chaînes de télévision en direct et de contenus vidéo à la demande (VOD) via internet. Le service est fourni "tel quel" sans garantie de disponibilité continue de chaînes spécifiques, le catalogue pouvant évoluer sans préavis.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">3. Prix et Paiement</h2>
        <p>Les prix indiqués sur notre site internet sont exprimés en Francs Suisses (CHF). Nous acceptons les paiements via Twint, Revolut, Neon, Yuh, Zak ou Virement Bancaire. L'activation du service n'intervient qu'après réception intégrale du paiement.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">4. Politique de Remboursement</h2>
        <p>En raison de la nature numérique du service, <strong>aucun remboursement n'est effectué après l'activation de l'abonnement</strong>. Nous recommandons vivement à nos nouveaux clients de profiter de notre offre de "Test 1 Mois" pour vérifier la compatibilité et la qualité de notre service avec leur connexion internet et leur matériel avant de souscrire à un abonnement de longue durée.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">5. Obligations de l'Utilisateur</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>L'abonnement est personnel et ne peut être partagé, revendu ou diffusé publiquement.</li>
          <li>L'utilisation de VPN est tolérée mais non requise.</li>
          <li>Une connexion internet stable (minimum 15 Mbps) est requise de la part du client. Le vendeur ne saurait être tenu responsable des problèmes de qualité liés au fournisseur d'accès internet du client.</li>
        </ul>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">6. Suspension et Résiliation</h2>
        <p>Le Vendeur se réserve le droit de suspendre ou de résilier sans préavis ni remboursement tout compte en cas de violation des présentes CGV, notamment en cas de partage non autorisé du lien M3U ou des identifiants (multi-connexions simultanées non prévues dans l'offre).</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">7. For juridique et Droit applicable</h2>
        <p>Les présentes CGV sont soumises au droit suisse. Tout litige découlant des présentes conditions sera soumis à la juridiction exclusive des tribunaux compétents en Suisse.</p>
      </section>
      <div className="mt-12 pt-8 border-t border-gray-200">
        <Link href="/fr" className="text-[var(--color-primary)] font-medium hover:underline">
          &larr; Retour à l'accueil
        </Link>
      </div>
    </div>
  </>
);

const CGV_DE = () => (
  <>
    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Allgemeine Geschäftsbedingungen (AGB)</h1>
    <div className="prose prose-blue max-w-none text-gray-600 space-y-6">
      <p className="text-sm text-gray-500">Letzte Aktualisierung: {new Date().toLocaleDateString('de-CH')}</p>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">1. Geltungsbereich</h2>
        <p>Diese Allgemeinen Geschäftsbedingungen (im Folgenden "AGB") gelten für alle Bestellungen und Verträge, die über die Website IPTV Suisse (im Folgenden "der Verkäufer") abgeschlossen werden. Durch das Abonnieren unserer Dienste akzeptiert der Kunde diese AGB ausdrücklich und vorbehaltlos.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">2. Dienstleistungsbeschreibung</h2>
        <p>IPTV Suisse bietet einen digitalen Abonnementdienst (Internet Protocol Television) an, der den Zugang zu einem Katalog von Live-TV-Kanälen und Video-on-Demand-Inhalten (VOD) über das Internet ermöglicht. Der Dienst wird "wie besehen" bereitgestellt, ohne Garantie für die kontinuierliche Verfügbarkeit bestimmter Sender; der Katalog kann ohne vorherige Ankündigung geändert werden.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">3. Preise und Zahlung</h2>
        <p>Die auf unserer Website angegebenen Preise verstehen sich in Schweizer Franken (CHF). Wir akzeptieren Zahlungen per Twint, Revolut, Neon, Yuh, Zak oder Banküberweisung. Die Aktivierung des Dienstes erfolgt erst nach vollständigem Zahlungseingang.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">4. Rückerstattungsrichtlinie</h2>
        <p>Aufgrund der digitalen Natur des Dienstes werden nach der Aktivierung des Abonnements <strong>keine Rückerstattungen</strong> gewährt. Wir empfehlen unseren neuen Kunden dringend, unser Angebot "1 Monat Testen" zu nutzen, um die Kompatibilität und Qualität unseres Dienstes mit ihrer Internetverbindung und Hardware zu überprüfen, bevor sie ein langfristiges Abonnement abschließen.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">5. Pflichten des Nutzers</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Das Abonnement ist persönlich und darf nicht geteilt, weiterverkauft oder öffentlich ausgestrahlt werden.</li>
          <li>Die Nutzung eines VPN wird toleriert, ist jedoch nicht erforderlich.</li>
          <li>Eine stabile Internetverbindung (mindestens 15 Mbit/s) ist seitens des Kunden erforderlich. Der Verkäufer haftet nicht für Qualitätsprobleme, die durch den Internetdienstanbieter des Kunden verursacht werden.</li>
        </ul>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">6. Aussetzung und Kündigung</h2>
        <p>Der Verkäufer behält sich das Recht vor, jedes Konto bei einem Verstoß gegen diese AGB ohne vorherige Ankündigung oder Rückerstattung zu sperren oder zu kündigen, insbesondere bei unbefugter Weitergabe des M3U-Links oder der Anmeldedaten (gleichzeitige Mehrfachverbindungen, die nicht im Angebot enthalten sind).</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">7. Gerichtsstand und anwendbares Recht</h2>
        <p>Diese AGB unterliegen dem Schweizer Recht. Für alle Streitigkeiten, die sich aus diesen Bedingungen ergeben, sind ausschliesslich die zuständigen Gerichte in der Schweiz zuständig.</p>
      </section>
      <div className="mt-12 pt-8 border-t border-gray-200">
        <Link href="/de" className="text-[var(--color-primary)] font-medium hover:underline">
          &larr; Zurück zur Startseite
        </Link>
      </div>
    </div>
  </>
);

const CGV_IT = () => (
  <>
    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Condizioni Generali di Vendita (CGV)</h1>
    <div className="prose prose-blue max-w-none text-gray-600 space-y-6">
      <p className="text-sm text-gray-500">Ultimo aggiornamento: {new Date().toLocaleDateString('it-CH')}</p>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">1. Ambito di applicazione</h2>
        <p>Le presenti Condizioni Generali di Vendita (di seguito "CGV") si applicano a tutti gli ordini effettuati e ai contratti stipulati tramite il sito web IPTV Suisse (di seguito "il Venditore"). Sottoscrivendo i nostri abbonamenti, il cliente accetta espressamente e senza riserve le presenti CGV.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">2. Descrizione del Servizio</h2>
        <p>IPTV Suisse fornisce un servizio di abbonamento digitale (Internet Protocol Television) che consente di accedere a un catalogo di canali televisivi in diretta e contenuti video on demand (VOD) via internet. Il servizio viene fornito "così com'è" senza garanzia di disponibilità continua di canali specifici, il catalogo può cambiare senza preavviso.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">3. Prezzi e Pagamento</h2>
        <p>I prezzi indicati sul nostro sito web sono espressi in Franchi Svizzeri (CHF). Accettiamo pagamenti tramite Twint, Revolut, Neon, Yuh, Zak o Bonifico Bancario. L'attivazione del servizio avviene solo dopo l'integrale ricezione del pagamento.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">4. Politica di Rimborso</h2>
        <p>A causa della natura digitale del servizio, <strong>non vengono effettuati rimborsi dopo l'attivazione dell'abbonamento</strong>. Consigliamo vivamente ai nostri nuovi clienti di approfittare della nostra offerta "Test 1 Mese" per verificare la compatibilità e la qualità del nostro servizio con la loro connessione internet e il loro hardware prima di sottoscrivere un abbonamento a lungo termine.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">5. Obblighi dell'Utente</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>L'abbonamento è personale e non può essere condiviso, rivenduto o trasmesso pubblicamente.</li>
          <li>L'uso di una VPN è tollerato ma non richiesto.</li>
          <li>È richiesta una connessione internet stabile (minimo 15 Mbps) da parte del cliente. Il venditore non può essere ritenuto responsabile per problemi di qualità causati dal provider di servizi internet del cliente.</li>
        </ul>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">6. Sospensione e Risoluzione</h2>
        <p>Il Venditore si riserva il diritto di sospendere o risolvere qualsiasi account senza preavviso né rimborso in caso di violazione delle presenti CGV, in particolare in caso di condivisione non autorizzata del link M3U o delle credenziali (connessioni multiple simultanee non previste nell'offerta).</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">7. Foro competente e Diritto applicabile</h2>
        <p>Le presenti CGV sono soggette al diritto svizzero. Qualsiasi controversia derivante dalle presenti condizioni sarà sottoposta alla giurisdizione esclusiva dei tribunali competenti in Svizzera.</p>
      </section>
      <div className="mt-12 pt-8 border-t border-gray-200">
        <Link href="/it" className="text-[var(--color-primary)] font-medium hover:underline">
          &larr; Torna alla home
        </Link>
      </div>
    </div>
  </>
);

const CGV_EN = () => (
  <>
    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Terms and Conditions (T&C)</h1>
    <div className="prose prose-blue max-w-none text-gray-600 space-y-6">
      <p className="text-sm text-gray-500">Last updated: {new Date().toLocaleDateString('en-CH')}</p>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">1. Scope</h2>
        <p>These Terms and Conditions (hereinafter "T&C") apply to all orders placed and contracts concluded via the IPTV Suisse website (hereinafter "the Seller"). By subscribing to our services, the customer expressly and unconditionally accepts these T&C.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">2. Service Description</h2>
        <p>IPTV Suisse provides a digital subscription service (Internet Protocol Television) allowing access to a catalog of live television channels and video-on-demand (VOD) content via the internet. The service is provided "as is" without any guarantee of continuous availability of specific channels, the catalog may evolve without notice.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">3. Prices and Payment</h2>
        <p>The prices indicated on our website are expressed in Swiss Francs (CHF). We accept payments via Twint, Revolut, Neon, Yuh, Zak, or Bank Transfer. Service activation occurs only after full receipt of payment.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">4. Refund Policy</h2>
        <p>Due to the digital nature of the service, <strong>no refunds are issued after the subscription is activated</strong>. We strongly recommend our new customers take advantage of our "1 Month Test" offer to verify the compatibility and quality of our service with their internet connection and hardware before subscribing to a long-term plan.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">5. User Obligations</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>The subscription is personal and cannot be shared, resold, or publicly broadcast.</li>
          <li>The use of a VPN is tolerated but not required.</li>
          <li>A stable internet connection (minimum 15 Mbps) is required from the customer. The seller cannot be held responsible for quality issues caused by the customer's internet service provider.</li>
        </ul>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">6. Suspension and Termination</h2>
        <p>The Seller reserves the right to suspend or terminate any account without notice or refund in the event of a violation of these T&C, in particular in the case of unauthorized sharing of the M3U link or credentials (simultaneous multiple connections not included in the offer).</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">7. Jurisdiction and Applicable Law</h2>
        <p>These T&C are subject to Swiss law. Any dispute arising from these conditions shall be submitted to the exclusive jurisdiction of the competent courts in Switzerland.</p>
      </section>
      <div className="mt-12 pt-8 border-t border-gray-200">
        <Link href="/en" className="text-[var(--color-primary)] font-medium hover:underline">
          &larr; Back to home
        </Link>
      </div>
    </div>
  </>
);

const components = {
  fr: CGV_FR,
  de: CGV_DE,
  it: CGV_IT,
  en: CGV_EN,
};

export default async function CGVPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const Component = components[lang as keyof typeof components] || components.fr;

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100">
        <Component />
      </div>
    </div>
  );
}
