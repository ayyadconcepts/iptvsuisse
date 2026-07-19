import { Metadata } from 'next';
import Link from 'next/link';

import { getDictionary } from '@/lib/dictionaries';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return {
    title: dict.legalMeta.privacyTitle,
    description: dict.legalMeta.privacyDesc,
    alternates: {
      languages: {
        'fr': '/fr/privacy',
        'de': '/de/privacy',
        'it': '/it/privacy',
        'en': '/en/privacy',
      },
    },
  };
}

const Privacy_FR = () => (
  <>
    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Politique de Confidentialité</h1>
    <div className="prose prose-blue max-w-none text-gray-600 space-y-6">
      <p className="text-sm text-gray-500">Dernière mise à jour : {new Date().toLocaleDateString('fr-CH')}</p>
      <p>IPTV Suisse accorde une importance primordiale à la protection de votre vie privée. La présente politique de confidentialité explique quelles données nous collectons, comment nous les utilisons et quels sont vos droits, conformément à la nouvelle Loi fédérale sur la protection des données (nLPD) en Suisse.</p>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">1. Données collectées</h2>
        <p>Dans le cadre de la fourniture de nos services IPTV, nous collectons un minimum de données :</p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Données de communication :</strong> Votre numéro de téléphone ou identifiant WhatsApp lors de votre prise de contact pour une commande ou un support technique.</li>
          <li><strong>Données techniques :</strong> Votre adresse IP (nécessaire à la diffusion du flux vidéo), le type d'appareil et l'application utilisée (MAC address si vous utilisez des applications spécifiques comme Smart IPTV ou Set IPTV).</li>
          <li><strong>Données de transaction :</strong> Preuves de paiement bancaire ou applications mobiles (Twint, Revolut, Neon, etc.). Nous ne stockons <strong>aucune donnée de carte de crédit</strong> sur nos serveurs.</li>
        </ul>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">2. Utilisation des données</h2>
        <p>Les données collectées sont utilisées exclusivement dans les buts suivants :</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>L'activation, la gestion et le renouvellement de votre abonnement IPTV.</li>
          <li>La fourniture d'un support technique rapide via WhatsApp ou e-mail.</li>
          <li>La prévention des fraudes et des abus (ex: partage illicite de l'abonnement sur plusieurs IP simultanément).</li>
        </ul>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">3. Partage des données</h2>
        <p><strong>Nous ne vendons, ne louons ni ne partageons vos données personnelles à des tiers à des fins de marketing.</strong> Vos données techniques (IP, MAC) sont uniquement traitées par nos serveurs de streaming sécurisés dans le but strict d'acheminer le contenu vidéo vers votre domicile.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">4. Sécurité des données</h2>
        <p>Nous utilisons des mesures de sécurité techniques et organisationnelles appropriées (cryptage SSL, serveurs sécurisés, accès restreint) pour protéger vos données personnelles contre l'accès non autorisé, la perte ou l'altération.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">5. Vos droits (nLPD)</h2>
        <p>Conformément à la législation suisse sur la protection des données, vous disposez des droits suivants concernant vos données personnelles :</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Droit d'accès et d'information.</li>
          <li>Droit de rectification (correction de données erronées).</li>
          <li>Droit à l'effacement ("droit à l'oubli"), dans la mesure où aucune obligation légale de conservation ne s'y oppose.</li>
        </ul>
        <p>Pour exercer ces droits, veuillez nous contacter via le formulaire de contact du site ou notre support WhatsApp.</p>
      </section>
      <div className="mt-12 pt-8 border-t border-gray-200">
        <Link href="/fr" className="text-[var(--color-primary)] font-medium hover:underline">
          &larr; Retour à l'accueil
        </Link>
      </div>
    </div>
  </>
);

const Privacy_DE = () => (
  <>
    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Datenschutzerklärung</h1>
    <div className="prose prose-blue max-w-none text-gray-600 space-y-6">
      <p className="text-sm text-gray-500">Letzte Aktualisierung: {new Date().toLocaleDateString('de-CH')}</p>
      <p>IPTV Suisse legt größten Wert auf den Schutz Ihrer Privatsphäre. Diese Datenschutzerklärung erläutert, welche Daten wir sammeln, wie wir sie verwenden und welche Rechte Sie gemäß dem neuen Bundesgesetz über den Datenschutz (revDSG) in der Schweiz haben.</p>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">1. Erhobene Daten</h2>
        <p>Im Rahmen der Bereitstellung unserer IPTV-Dienste erheben wir ein Minimum an Daten:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Kommunikationsdaten:</strong> Ihre Telefonnummer oder WhatsApp-ID bei der Kontaktaufnahme für eine Bestellung oder technischen Support.</li>
          <li><strong>Technische Daten:</strong> Ihre IP-Adresse (notwendig für die Übertragung des Videostreams), der Gerätetyp und die verwendete Anwendung (MAC-Adresse, wenn Sie spezifische Anwendungen wie Smart IPTV oder Set IPTV nutzen).</li>
          <li><strong>Transaktionsdaten:</strong> Zahlungsnachweise von Banken oder mobilen Apps (Twint, Revolut, Neon usw.). Wir speichern <strong>keine Kreditkartendaten</strong> auf unseren Servern.</li>
        </ul>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">2. Datennutzung</h2>
        <p>Die erhobenen Daten werden ausschließlich für folgende Zwecke verwendet:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Aktivierung, Verwaltung und Erneuerung Ihres IPTV-Abonnements.</li>
          <li>Bereitstellung von schnellem technischen Support über WhatsApp oder E-Mail.</li>
          <li>Verhinderung von Betrug und Missbrauch (z.B. illegales Teilen des Abonnements auf mehreren IP-Adressen gleichzeitig).</li>
        </ul>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">3. Datenweitergabe</h2>
        <p><strong>Wir verkaufen, vermieten oder geben Ihre personenbezogenen Daten nicht für Marketingzwecke an Dritte weiter.</strong> Ihre technischen Daten (IP, MAC) werden ausschließlich von unseren sicheren Streaming-Servern verarbeitet, um den Videoinhalt zu Ihnen nach Hause zu übertragen.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">4. Datensicherheit</h2>
        <p>Wir setzen angemessene technische und organisatorische Sicherheitsmaßnahmen ein (SSL-Verschlüsselung, sichere Server, beschränkter Zugang), um Ihre personenbezogenen Daten vor unbefugtem Zugriff, Verlust oder Veränderung zu schützen.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">5. Ihre Rechte (revDSG)</h2>
        <p>Gemäß dem Schweizer Datenschutzrecht haben Sie die folgenden Rechte bezüglich Ihrer personenbezogenen Daten:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Recht auf Auskunft und Information.</li>
          <li>Recht auf Berichtigung (Korrektur unrichtiger Daten).</li>
          <li>Recht auf Löschung ("Recht auf Vergessenwerden"), sofern keine gesetzlichen Aufbewahrungspflichten entgegenstehen.</li>
        </ul>
        <p>Um diese Rechte auszuüben, kontaktieren Sie uns bitte über das Kontaktformular auf der Website oder unseren WhatsApp-Support.</p>
      </section>
      <div className="mt-12 pt-8 border-t border-gray-200">
        <Link href="/de" className="text-[var(--color-primary)] font-medium hover:underline">
          &larr; Zurück zur Startseite
        </Link>
      </div>
    </div>
  </>
);

const Privacy_IT = () => (
  <>
    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Informativa sulla Privacy</h1>
    <div className="prose prose-blue max-w-none text-gray-600 space-y-6">
      <p className="text-sm text-gray-500">Ultimo aggiornamento: {new Date().toLocaleDateString('it-CH')}</p>
      <p>IPTV Suisse attribuisce la massima importanza alla protezione della tua privacy. Questa informativa sulla privacy spiega quali dati raccogliamo, come li utilizziamo e quali sono i tuoi diritti, in conformità con la nuova Legge federale sulla protezione dei dati (nLPD) in Svizzera.</p>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">1. Dati raccolti</h2>
        <p>Nell'ambito della fornitura dei nostri servizi IPTV, raccogliamo un minimo di dati:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Dati di comunicazione:</strong> Il tuo numero di telefono o ID WhatsApp quando ci contatti per un ordine o supporto tecnico.</li>
          <li><strong>Dati tecnici:</strong> Il tuo indirizzo IP (necessario per trasmettere il flusso video), il tipo di dispositivo e l'applicazione utilizzata (indirizzo MAC se utilizzi applicazioni specifiche come Smart IPTV o Set IPTV).</li>
          <li><strong>Dati di transazione:</strong> Prova di pagamento bancario o applicazioni mobili (Twint, Revolut, Neon, ecc.). Non memorizziamo <strong>alcun dato della carta di credito</strong> sui nostri server.</li>
        </ul>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">2. Utilizzo dei dati</h2>
        <p>I dati raccolti vengono utilizzati esclusivamente per i seguenti scopi:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>L'attivazione, la gestione e il rinnovo del tuo abbonamento IPTV.</li>
          <li>La fornitura di un rapido supporto tecnico tramite WhatsApp o e-mail.</li>
          <li>La prevenzione di frodi e abusi (es. condivisione illegale dell'abbonamento su più IP contemporaneamente).</li>
        </ul>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">3. Condivisione dei dati</h2>
        <p><strong>Non vendiamo, affittiamo o condividiamo i tuoi dati personali con terze parti per scopi di marketing.</strong> I tuoi dati tecnici (IP, MAC) sono elaborati esclusivamente dai nostri server di streaming sicuri al solo scopo di trasmettere il contenuto video a casa tua.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">4. Sicurezza dei dati</h2>
        <p>Utilizziamo misure di sicurezza tecniche e organizzative appropriate (crittografia SSL, server sicuri, accesso limitato) per proteggere i tuoi dati personali da accessi non autorizzati, perdite o alterazioni.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">5. I tuoi diritti (nLPD)</h2>
        <p>In conformità con la legislazione svizzera sulla protezione dei dati, hai i seguenti diritti riguardo ai tuoi dati personali:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Diritto di accesso e informazione.</li>
          <li>Diritto di rettifica (correzione di dati errati).</li>
          <li>Diritto alla cancellazione ("diritto all'oblio"), a condizione che non vi siano obblighi legali di conservazione contrari.</li>
        </ul>
        <p>Per esercitare questi diritti, ti preghiamo di contattarci tramite il modulo di contatto sul sito o il nostro supporto WhatsApp.</p>
      </section>
      <div className="mt-12 pt-8 border-t border-gray-200">
        <Link href="/it" className="text-[var(--color-primary)] font-medium hover:underline">
          &larr; Torna alla home
        </Link>
      </div>
    </div>
  </>
);

const Privacy_EN = () => (
  <>
    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
    <div className="prose prose-blue max-w-none text-gray-600 space-y-6">
      <p className="text-sm text-gray-500">Last updated: {new Date().toLocaleDateString('en-CH')}</p>
      <p>IPTV Suisse attaches paramount importance to the protection of your privacy. This privacy policy explains what data we collect, how we use it, and what your rights are, in accordance with the new Federal Act on Data Protection (nFADP) in Switzerland.</p>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">1. Data Collected</h2>
        <p>In providing our IPTV services, we collect a minimum of data:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Communication data:</strong> Your phone number or WhatsApp ID when you contact us for an order or technical support.</li>
          <li><strong>Technical data:</strong> Your IP address (necessary to broadcast the video stream), the type of device and the application used (MAC address if you use specific applications like Smart IPTV or Set IPTV).</li>
          <li><strong>Transaction data:</strong> Proof of bank payment or mobile applications (Twint, Revolut, Neon, etc.). We do not store <strong>any credit card data</strong> on our servers.</li>
        </ul>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">2. Data Use</h2>
        <p>The collected data is used exclusively for the following purposes:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>The activation, management, and renewal of your IPTV subscription.</li>
          <li>Providing fast technical support via WhatsApp or email.</li>
          <li>Preventing fraud and abuse (e.g., illegal sharing of the subscription across multiple IPs simultaneously).</li>
        </ul>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">3. Data Sharing</h2>
        <p><strong>We do not sell, rent, or share your personal data with third parties for marketing purposes.</strong> Your technical data (IP, MAC) is processed exclusively by our secure streaming servers for the strict purpose of routing video content to your home.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">4. Data Security</h2>
        <p>We use appropriate technical and organizational security measures (SSL encryption, secure servers, restricted access) to protect your personal data from unauthorized access, loss, or alteration.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">5. Your Rights (nFADP)</h2>
        <p>In accordance with Swiss data protection legislation, you have the following rights regarding your personal data:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Right of access and information.</li>
          <li>Right of rectification (correction of incorrect data).</li>
          <li>Right to erasure ("right to be forgotten"), provided no legal retention obligations prevent it.</li>
        </ul>
        <p>To exercise these rights, please contact us via the contact form on the site or our WhatsApp support.</p>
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
  fr: Privacy_FR,
  de: Privacy_DE,
  it: Privacy_IT,
  en: Privacy_EN,
};

export default async function PrivacyPage({ params }: { params: Promise<{ lang: string }> }) {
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
