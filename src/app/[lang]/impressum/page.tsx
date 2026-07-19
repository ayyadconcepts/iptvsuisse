import { Metadata } from 'next';
import Link from 'next/link';

import { getDictionary } from '@/lib/dictionaries';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return {
    title: dict.legalMeta.impressumTitle,
    description: dict.legalMeta.impressumDesc,
    alternates: {
      languages: {
        'fr': '/fr/impressum',
        'de': '/de/impressum',
        'it': '/it/impressum',
        'en': '/en/impressum',
      },
    },
  };
}

const Impressum_FR = () => (
  <>
    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Impressum (Mentions Légales)</h1>
    <div className="prose prose-blue max-w-none text-gray-600 space-y-6">
      <p className="text-sm text-gray-500">Conformément à l'Article 3, alinéa 1, lettre s de la Loi fédérale contre la concurrence déloyale (LCD) suisse.</p>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Éditeur du site</h2>
        <p><strong>IPTV Suisse</strong><br />
        (Service en ligne d'abonnement numérique)</p>
        <p><strong>Contact :</strong><br />
        Email : contact@getiptv.ch<br />
        Support : Via notre numéro WhatsApp indiqué sur le site.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Clause de non-responsabilité (Disclaimer)</h2>
        <p>L'auteur ne garantit pas l'exactitude, la précision, l'actualité, la fiabilité ni l'exhaustivité des informations. Les recours en responsabilité contre l'auteur pour des dommages matériels ou immatériels résultant de l'accès ou de l'utilisation ou de la non-utilisation des informations publiées, de l'utilisation abusive de la connexion ou de défauts techniques sont exclus.</p>
        <p>Toutes les offres sont non contraignantes. L'auteur se réserve expressément le droit de modifier, de compléter ou de supprimer des parties de pages ou l'offre entière sans préavis séparé ou d'en suspendre temporairement ou définitivement la publication.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Responsabilité pour les liens</h2>
        <p>Les références et les liens vers des sites web de tiers échappent à notre responsabilité. Nous déclinons toute responsabilité pour ces sites web. L'accès et l'utilisation de ces sites se font aux risques et périls de l'utilisateur.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Droits d'auteur (Copyright)</h2>
        <p>Les droits d'auteur et tous les autres droits liés aux textes, illustrations, photos ou autres fichiers sur le site web appartiennent exclusivement à IPTV Suisse ou aux détenteurs de droits spécifiquement cités. Le téléchargement et la reproduction des images des chaînes ou des affiches de films sont la propriété de leurs créateurs et distributeurs respectifs, et sont utilisés ici à titre purement indicatif ou illustratif (Fair Use).</p>
      </section>
      <div className="mt-12 pt-8 border-t border-gray-200">
        <Link href="/fr" className="text-[var(--color-primary)] font-medium hover:underline">
          &larr; Retour à l'accueil
        </Link>
      </div>
    </div>
  </>
);

const Impressum_DE = () => (
  <>
    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Impressum</h1>
    <div className="prose prose-blue max-w-none text-gray-600 space-y-6">
      <p className="text-sm text-gray-500">Gemäß Artikel 3 Absatz 1 Buchstabe s des Schweizerischen Bundesgesetzes gegen den unlauteren Wettbewerb (UWG).</p>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Website-Herausgeber</h2>
        <p><strong>IPTV Suisse</strong><br />
        (Online-Service für digitale Abonnements)</p>
        <p><strong>Kontakt:</strong><br />
        E-Mail: contact@getiptv.ch<br />
        Support: Über unsere auf der Website angegebene WhatsApp-Nummer.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Haftungsausschluss (Disclaimer)</h2>
        <p>Der Autor übernimmt keine Gewähr für die Richtigkeit, Genauigkeit, Aktualität, Zuverlässigkeit und Vollständigkeit der Informationen. Haftungsansprüche gegen den Autor wegen Schäden materieller oder immaterieller Art, welche aus dem Zugriff oder der Nutzung bzw. Nichtnutzung der veröffentlichten Informationen, durch Missbrauch der Verbindung oder durch technische Störungen entstanden sind, werden ausgeschlossen.</p>
        <p>Alle Angebote sind unverbindlich. Der Autor behält es sich ausdrücklich vor, Teile der Seiten oder das gesamte Angebot ohne gesonderte Ankündigung zu verändern, zu ergänzen, zu löschen oder die Veröffentlichung zeitweise oder endgültig einzustellen.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Haftung für Links</h2>
        <p>Verweise und Links auf Webseiten Dritter liegen ausserhalb unseres Verantwortungsbereichs. Es wird jegliche Verantwortung für solche Webseiten abgelehnt. Der Zugriff und die Nutzung solcher Webseiten erfolgen auf eigene Gefahr des Nutzers.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Urheberrechte (Copyright)</h2>
        <p>Die Urheber- und alle anderen Rechte an Inhalten, Bildern, Fotos oder anderen Dateien auf der Website gehören ausschliesslich IPTV Suisse oder den speziell genannten Rechtsinhabern. Das Herunterladen und die Vervielfältigung von Senderbildern oder Filmplakaten sind Eigentum ihrer jeweiligen Schöpfer und Vertreiber und werden hier nur zu Informations- oder Illustrationszwecken verwendet (Fair Use).</p>
      </section>
      <div className="mt-12 pt-8 border-t border-gray-200">
        <Link href="/de" className="text-[var(--color-primary)] font-medium hover:underline">
          &larr; Zurück zur Startseite
        </Link>
      </div>
    </div>
  </>
);

const Impressum_IT = () => (
  <>
    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Impressum (Note Legali)</h1>
    <div className="prose prose-blue max-w-none text-gray-600 space-y-6">
      <p className="text-sm text-gray-500">Conformemente all'Articolo 3, capoverso 1, lettera s della Legge federale contro la concorrenza sleale (LCSl) svizzera.</p>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Editore del sito</h2>
        <p><strong>IPTV Suisse</strong><br />
        (Servizio online di abbonamento digitale)</p>
        <p><strong>Contatto:</strong><br />
        Email: contact@getiptv.ch<br />
        Supporto: Tramite il nostro numero WhatsApp indicato sul sito.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Clausola di non responsabilità (Disclaimer)</h2>
        <p>L'autore non garantisce in alcun modo l'esattezza, la precisione, l'attualità, l'affidabilità e la completezza delle informazioni. Sono escluse le pretese di responsabilità contro l'autore per danni materiali o immateriali derivanti dall'accesso o dall'utilizzo o dal mancato utilizzo delle informazioni pubblicate, dall'uso improprio della connessione o da difetti tecnici.</p>
        <p>Tutte le offerte non sono vincolanti. L'autore si riserva espressamente il diritto di modificare, aggiungere o eliminare parti delle pagine o l'intera offerta senza preavviso separato o di sospenderne temporaneamente o definitivamente la pubblicazione.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Responsabilità per i link</h2>
        <p>I riferimenti e i collegamenti a siti web di terzi sono al di fuori della nostra responsabilità. Si declina ogni responsabilità per tali siti web. L'accesso e l'utilizzo di tali siti web avvengono a rischio e pericolo dell'utente.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Diritti d'autore (Copyright)</h2>
        <p>I diritti d'autore e tutti gli altri diritti su testi, illustrazioni, foto o altri file sul sito web appartengono esclusivamente a IPTV Suisse o ai titolari dei diritti specificamente menzionati. Il download e la riproduzione delle immagini dei canali o delle locandine dei film sono di proprietà dei rispettivi creatori e distributori, e sono qui utilizzati a scopo puramente indicativo o illustrativo (Fair Use).</p>
      </section>
      <div className="mt-12 pt-8 border-t border-gray-200">
        <Link href="/it" className="text-[var(--color-primary)] font-medium hover:underline">
          &larr; Torna alla home
        </Link>
      </div>
    </div>
  </>
);

const Impressum_EN = () => (
  <>
    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Impressum (Legal Notice)</h1>
    <div className="prose prose-blue max-w-none text-gray-600 space-y-6">
      <p className="text-sm text-gray-500">In accordance with Article 3, paragraph 1, letter s of the Swiss Federal Act Against Unfair Competition (UCA).</p>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Site Publisher</h2>
        <p><strong>IPTV Suisse</strong><br />
        (Digital subscription online service)</p>
        <p><strong>Contact:</strong><br />
        Email: contact@getiptv.ch<br />
        Support: Via our WhatsApp number indicated on the site.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Disclaimer</h2>
        <p>The author assumes no liability for the correctness, accuracy, timeliness, reliability, and completeness of the information. Liability claims against the author for material or immaterial damages resulting from access to, use or non-use of the published information, from misuse of the connection or from technical faults are excluded.</p>
        <p>All offers are non-binding. The author expressly reserves the right to change, supplement or delete parts of the pages or the entire offer without separate announcement or to cease publication temporarily or permanently.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Liability for Links</h2>
        <p>References and links to third-party websites are outside our area of responsibility. Any responsibility for such websites is rejected. Access and use of such websites are at the user's own risk.</p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Copyrights</h2>
        <p>The copyright and any other rights relating to texts, illustrations, photos, or any other files on the website belong exclusively to IPTV Suisse or the specifically mentioned rights holders. The downloading and reproduction of channel images or movie posters are the property of their respective creators and distributors, and are used here for purely informational or illustrative purposes (Fair Use).</p>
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
  fr: Impressum_FR,
  de: Impressum_DE,
  it: Impressum_IT,
  en: Impressum_EN,
};

export default async function ImpressumPage({ params }: { params: Promise<{ lang: string }> }) {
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
