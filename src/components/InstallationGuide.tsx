'use client';

import React, { useState } from 'react';
import { getWhatsAppUrl } from '@/lib/whatsapp';

type TabKey = 'smarttv' | 'android' | 'iphone' | 'pc';

interface Step {
  title: string;
  description: string;
}

const tabs: { key: TabKey; icon: React.ReactNode }[] = [
  {
    key: 'smarttv',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    key: 'android',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    key: 'iphone',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    key: 'pc',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
];

const dict: Record<string, any> = {
  fr: {
    badge: 'En moins de 5 minutes',
    title: 'Installation Simple et Rapide',
    subtitle: 'Pas besoin de technicien, l\'installation se fait en 5 minutes sur l\'appareil de votre choix.',
    whatsappHelpTitle: 'Besoin d\'aide pour l\'installation ?',
    whatsappHelpDesc: 'Contactez-nous sur WhatsApp, notre support vous guide pas à pas.',
    whatsappHelpBtn: 'Assistance WhatsApp',
    tabLabels: { smarttv: 'Smart TV', android: 'Android / Google TV', iphone: 'Apple TV / iOS', pc: 'Ordinateur' },
    stepsData: {
      smarttv: {
        heading: 'Installer IPTV sur Samsung et LG Smart TV',
        steps: [
          { title: 'Téléchargez IPTV Smarters Pro ou IBO Player', description: 'Sur Samsung Smart TV, accédez à l\'App Store et recherchez « IPTV Smarters ». Sur LG, utilisez le LG Content Store et recherchez « IBO Player » ou « Smart IPTV ».' },
          { title: 'Ouvrez l\'application et sélectionnez « Ajouter un utilisateur »', description: 'Selon ce qu\'on vous envoie, vous avez deux options : les codes Xtream (utilisateur + mot de passe) ou l\'URL M3U. Dites-nous votre appareil et on vous enverra la méthode la plus simple.' },
          { title: 'Entrez les informations d\'identification reçues sur WhatsApp', description: 'Une fois votre commande finalisée, nous vous envoyons vos accès complets. Vous les entrez dans l\'application et vous validez — ça prend 30 secondes.' },
          { title: 'Commencez à regarder en 4K Ultra HD', description: 'C\'est bon, tout est prêt ! Allez sur les chaînes, choisissez une catégorie et regardez. Le catalogue complet avec guide EPG se charge automatiquement.' },
        ],
      },
      android: {
        heading: 'Installer IPTV sur Android Box, Google TV et Fire Stick',
        steps: [
          { title: 'Activez l\'installation depuis des sources inconnues', description: 'Sur Android Box ou Google TV, allez dans Paramètres → Sécurité et activez « Sources inconnues ». Sur Fire Stick, allez dans Options du développeur.' },
          { title: 'Installez IPTV Smarters Pro', description: 'Téléchargez l\'app IPTV Smarters Pro. C\'est la meilleure application Android pour profiter de toutes nos chaînes sans aucun bug.' },
          { title: 'Configurez avec les identifiants reçus', description: 'Choisissez « Connexion avec Xtream Codes API ». Entrez le serveur, l\'utilisateur et le mot de passe que nous vous avons envoyés.' },
          { title: 'C\'est prêt — profitez de la TV !', description: 'L\'application synchronise automatiquement toutes les chaînes et le catalogue VOD. Fire Stick et Android Box fonctionnent parfaitement en 4K.' },
        ],
      },
      iphone: {
        heading: 'Installer IPTV sur Apple TV, iPhone et iPad',
        steps: [
          { title: 'Téléchargez IPTV Smarters Pro ou iPlayTV', description: 'Ouvrez l\'App Store sur votre Apple TV ou iPad et cherchez « IPTV Smarters Pro » (gratuit) ou « iPlayTV ». Les deux sont optimisés pour l\'écosystème Apple.' },
          { title: 'Accédez aux paramètres de l\'application', description: 'Dans l\'application, choisissez l\'option d\'ajout via Xtream Codes ou lien M3U.' },
          { title: 'Saisissez vos accès', description: 'Copiez-collez les informations que nous vous avons envoyées par WhatsApp (Serveur, Utilisateur, Mot de passe).' },
          { title: 'Profitez de vos programmes', description: 'L\'intégration avec Apple TV est parfaite pour regarder vos films en 4K HDR sur votre grand écran.' },
        ],
      },
      pc: {
        heading: 'Installer IPTV sur PC et Mac',
        steps: [
          { title: 'Téléchargez VLC ou un lecteur IPTV dédié', description: 'Pour commencer rapidement, téléchargez VLC Media Player (gratuit et open-source).' },
          { title: 'Ouvrez la liste M3U', description: 'Ouvrez VLC, cliquez sur « Média » → « Ouvrir un flux réseau » et collez l\'URL de la liste M3U que nous vous avons fournie.' },
          { title: 'Accès aux chaînes', description: 'Toutes vos chaînes apparaissent dans la liste de lecture de VLC, prêtes à être visionnées sur votre écran d\'ordinateur.' },
        ],
      },
    }
  },
  en: {
    badge: 'In less than 5 minutes',
    title: 'Fast and Simple Installation',
    subtitle: 'No technician needed, installation takes 5 minutes on the device of your choice.',
    whatsappHelpTitle: 'Need help with installation?',
    whatsappHelpDesc: 'Contact us on WhatsApp, our support will guide you step by step.',
    whatsappHelpBtn: 'WhatsApp Support',
    tabLabels: { smarttv: 'Smart TV', android: 'Android / Google TV', iphone: 'Apple TV / iOS', pc: 'Computer' },
    stepsData: {
      smarttv: {
        heading: 'Install IPTV on Samsung and LG Smart TV',
        steps: [
          { title: 'Download IPTV Smarters Pro or IBO Player', description: 'On Samsung Smart TV, go to the App Store and search for "IPTV Smarters". On LG, use the LG Content Store and search for "IBO Player" or "Smart IPTV".' },
          { title: 'Open the application and select "Add a user"', description: 'Depending on what we send you, you have two options: Xtream codes (user + password) or M3U URL. Tell us your device and we will send you the easiest method.' },
          { title: 'Enter the credentials received on WhatsApp', description: 'Once your order is finalized, we send you your full access details. You enter them into the application and validate — it takes 30 seconds.' },
          { title: 'Start watching in 4K Ultra HD', description: 'That\'s it, everything is ready! Go to the channels, choose a category and watch. The complete catalog with EPG guide loads automatically.' },
        ],
      },
      android: {
        heading: 'Install IPTV on Android Box, Google TV and Fire Stick',
        steps: [
          { title: 'Enable installation from unknown sources', description: 'On Android Box or Google TV, go to Settings → Security and enable "Unknown sources". On Fire Stick, go to Developer Options.' },
          { title: 'Install IPTV Smarters Pro', description: 'Download the IPTV Smarters Pro app. It is the best Android application to enjoy all our channels without any bugs.' },
          { title: 'Configure with received credentials', description: 'Choose "Login with Xtream Codes API". Enter the server, username and password we sent you.' },
          { title: 'It\'s ready — enjoy TV!', description: 'The application automatically synchronizes all channels and the VOD catalog. Fire Stick and Android Box work perfectly in 4K.' },
        ],
      },
      iphone: {
        heading: 'Install IPTV on Apple TV, iPhone and iPad',
        steps: [
          { title: 'Download IPTV Smarters Pro or iPlayTV', description: 'Open the App Store on your Apple TV or iPad and search for "IPTV Smarters Pro" (free) or "iPlayTV". Both are optimized for the Apple ecosystem.' },
          { title: 'Access the application settings', description: 'In the application, choose the option to add via Xtream Codes or M3U link.' },
          { title: 'Enter your access details', description: 'Copy and paste the information we sent you via WhatsApp (Server, Username, Password).' },
          { title: 'Enjoy your programs', description: 'Integration with Apple TV is perfect for watching your movies in 4K HDR on your big screen.' },
        ],
      },
      pc: {
        heading: 'Install IPTV on PC and Mac',
        steps: [
          { title: 'Download VLC or a dedicated IPTV player', description: 'To start quickly, download VLC Media Player (free and open-source).' },
          { title: 'Open the M3U list', description: 'Open VLC, click on "Media" → "Open Network Stream" and paste the M3U list URL we provided.' },
          { title: 'Access channels', description: 'All your channels appear in the VLC playlist, ready to be viewed on your computer screen.' },
        ],
      },
    }
  },
  de: {
    badge: 'In weniger als 5 Minuten',
    title: 'Einfache und schnelle Installation',
    subtitle: 'Kein Techniker erforderlich, die Installation dauert 5 Minuten auf dem Gerät Ihrer Wahl.',
    whatsappHelpTitle: 'Benötigen Sie Hilfe bei der Installation?',
    whatsappHelpDesc: 'Kontaktieren Sie uns über WhatsApp, unser Support führt Sie Schritt für Schritt.',
    whatsappHelpBtn: 'WhatsApp-Support',
    tabLabels: { smarttv: 'Smart TV', android: 'Android / Google TV', iphone: 'Apple TV / iOS', pc: 'Computer' },
    stepsData: {
      smarttv: {
        heading: 'IPTV auf Samsung und LG Smart TV installieren',
        steps: [
          { title: 'Laden Sie IPTV Smarters Pro oder IBO Player herunter', description: 'Gehen Sie auf dem Samsung Smart TV in den App Store und suchen Sie nach "IPTV Smarters". Verwenden Sie bei LG den LG Content Store und suchen Sie nach "IBO Player" oder "Smart IPTV".' },
          { title: 'Öffnen Sie die Anwendung und wählen Sie "Benutzer hinzufügen"', description: 'Je nachdem, was wir Ihnen senden, haben Sie zwei Möglichkeiten: Xtream-Codes (Benutzer + Passwort) oder M3U-URL. Teilen Sie uns Ihr Gerät mit und wir senden Ihnen die einfachste Methode.' },
          { title: 'Geben Sie die über WhatsApp erhaltenen Anmeldedaten ein', description: 'Sobald Ihre Bestellung abgeschlossen ist, senden wir Ihnen Ihre vollständigen Zugangsdaten. Sie geben diese in die Anwendung ein und bestätigen — das dauert 30 Sekunden.' },
          { title: 'Beginnen Sie mit dem Ansehen in 4K Ultra HD', description: 'Das war\'s, alles ist bereit! Gehen Sie zu den Kanälen, wählen Sie eine Kategorie und schauen Sie. Der vollständige Katalog mit EPG-Anleitung wird automatisch geladen.' },
        ],
      },
      android: {
        heading: 'IPTV auf Android Box, Google TV und Fire Stick installieren',
        steps: [
          { title: 'Aktivieren Sie die Installation aus unbekannten Quellen', description: 'Gehen Sie bei Android Box oder Google TV zu Einstellungen → Sicherheit und aktivieren Sie "Unbekannte Quellen". Gehen Sie bei Fire Stick zu Entwickleroptionen.' },
          { title: 'Installieren Sie IPTV Smarters Pro', description: 'Laden Sie die App IPTV Smarters Pro herunter. Dies ist die beste Android-Anwendung, um alle unsere Kanäle fehlerfrei zu genießen.' },
          { title: 'Konfigurieren Sie mit den erhaltenen Anmeldedaten', description: 'Wählen Sie "Mit Xtream Codes API anmelden". Geben Sie den Server, den Benutzernamen und das Passwort ein, die wir Ihnen gesendet haben.' },
          { title: 'Es ist bereit — viel Spaß beim Fernsehen!', description: 'Die Anwendung synchronisiert automatisch alle Kanäle und den VOD-Katalog. Fire Stick und Android Box funktionieren perfekt in 4K.' },
        ],
      },
      iphone: {
        heading: 'IPTV auf Apple TV, iPhone und iPad installieren',
        steps: [
          { title: 'Laden Sie IPTV Smarters Pro oder iPlayTV herunter', description: 'Öffnen Sie den App Store auf Ihrem Apple TV oder iPad und suchen Sie nach "IPTV Smarters Pro" (kostenlos) oder "iPlayTV". Beide sind für das Apple-Ökosystem optimiert.' },
          { title: 'Greifen Sie auf die Anwendungseinstellungen zu', description: 'Wählen Sie in der Anwendung die Option zum Hinzufügen über Xtream-Codes oder den M3U-Link.' },
          { title: 'Geben Sie Ihre Zugangsdaten ein', description: 'Kopieren Sie die Informationen, die wir Ihnen über WhatsApp gesendet haben, und fügen Sie sie ein (Server, Benutzername, Passwort).' },
          { title: 'Genießen Sie Ihre Programme', description: 'Die Integration mit Apple TV ist perfekt, um Ihre Filme in 4K HDR auf Ihrem großen Bildschirm anzusehen.' },
        ],
      },
      pc: {
        heading: 'IPTV auf PC und Mac installieren',
        steps: [
          { title: 'Laden Sie VLC oder einen dedizierten IPTV-Player herunter', description: 'Laden Sie für einen schnellen Start den VLC Media Player (kostenlos und Open-Source) herunter.' },
          { title: 'Öffnen Sie die M3U-Liste', description: 'Öffnen Sie VLC, klicken Sie auf "Medien" → "Netzwerkstream öffnen" und fügen Sie die von uns bereitgestellte URL der M3U-Liste ein.' },
          { title: 'Zugriff auf Kanäle', description: 'Alle Ihre Kanäle erscheinen in der VLC-Wiedergabeliste, bereit, auf Ihrem Computerbildschirm angesehen zu werden.' },
        ],
      },
    }
  },
  it: {
    badge: 'In meno di 5 minuti',
    title: 'Installazione Semplice e Veloce',
    subtitle: 'Nessun tecnico necessario, l\'installazione richiede 5 minuti sul dispositivo che preferisci.',
    whatsappHelpTitle: 'Hai bisogno di aiuto per l\'installazione?',
    whatsappHelpDesc: 'Contattaci su WhatsApp, il nostro supporto ti guiderà passo dopo passo.',
    whatsappHelpBtn: 'Supporto WhatsApp',
    tabLabels: { smarttv: 'Smart TV', android: 'Android / Google TV', iphone: 'Apple TV / iOS', pc: 'Computer' },
    stepsData: {
      smarttv: {
        heading: 'Installa IPTV su Smart TV Samsung e LG',
        steps: [
          { title: 'Scarica IPTV Smarters Pro o IBO Player', description: 'Su Smart TV Samsung, vai su App Store e cerca "IPTV Smarters". Su LG, usa l\'LG Content Store e cerca "IBO Player" o "Smart IPTV".' },
          { title: 'Apri l\'applicazione e seleziona "Aggiungi un utente"', description: 'A seconda di ciò che ti inviamo, hai due opzioni: codici Xtream (utente + password) o URL M3U. Dicci il tuo dispositivo e ti invieremo il metodo più semplice.' },
          { title: 'Inserisci le credenziali ricevute su WhatsApp', description: 'Una volta finalizzato l\'ordine, ti invieremo i dettagli di accesso completi. Li inserisci nell\'applicazione e convalidi — ci vogliono 30 secondi.' },
          { title: 'Inizia a guardare in 4K Ultra HD', description: 'Fatto, è tutto pronto! Vai ai canali, scegli una categoria e guarda. L\'intero catalogo con guida EPG si carica automaticamente.' },
        ],
      },
      android: {
        heading: 'Installa IPTV su Android Box, Google TV e Fire Stick',
        steps: [
          { title: 'Abilita l\'installazione da fonti sconosciute', description: 'Su Android Box o Google TV, vai su Impostazioni → Sicurezza e abilita "Fonti sconosciute". Su Fire Stick, vai a Opzioni Sviluppatore.' },
          { title: 'Installa IPTV Smarters Pro', description: 'Scarica l\'app IPTV Smarters Pro. È la migliore applicazione Android per godere di tutti i nostri canali senza alcun bug.' },
          { title: 'Configura con le credenziali ricevute', description: 'Scegli "Accedi con Xtream Codes API". Inserisci il server, il nome utente e la password che ti abbiamo inviato.' },
          { title: 'È pronto — goditi la TV!', description: 'L\'applicazione sincronizza automaticamente tutti i canali e il catalogo VOD. Fire Stick e Android Box funzionano perfettamente in 4K.' },
        ],
      },
      iphone: {
        heading: 'Installa IPTV su Apple TV, iPhone e iPad',
        steps: [
          { title: 'Scarica IPTV Smarters Pro o iPlayTV', description: 'Apri l\'App Store sul tuo Apple TV o iPad e cerca "IPTV Smarters Pro" (gratuito) o "iPlayTV". Entrambi sono ottimizzati per l\'ecosistema Apple.' },
          { title: 'Accedi alle impostazioni dell\'applicazione', description: 'Nell\'applicazione, scegli l\'opzione per aggiungere tramite codici Xtream o link M3U.' },
          { title: 'Inserisci i tuoi dati di accesso', description: 'Copia e incolla le informazioni che ti abbiamo inviato tramite WhatsApp (Server, Nome utente, Password).' },
          { title: 'Goditi i tuoi programmi', description: 'L\'integrazione con Apple TV è perfetta per guardare i tuoi film in 4K HDR sul tuo grande schermo.' },
        ],
      },
      pc: {
        heading: 'Installa IPTV su PC e Mac',
        steps: [
          { title: 'Scarica VLC o un lettore IPTV dedicato', description: 'Per iniziare rapidamente, scarica VLC Media Player (gratuito e open-source).' },
          { title: 'Apri l\'elenco M3U', description: 'Apri VLC, fai clic su "Media" → "Apri flusso di rete" e incolla l\'URL dell\'elenco M3U che abbiamo fornito.' },
          { title: 'Accesso ai canali', description: 'Tutti i tuoi canali appaiono nella playlist di VLC, pronti per essere visualizzati sullo schermo del tuo computer.' },
        ],
      },
    }
  }
};

export default function InstallationGuide({ lang = 'fr' }: { lang?: string }) {
  const [activeTab, setActiveTab] = useState<TabKey>('smarttv');
  
  const t = dict[lang] || dict['fr'];
  const currentData = t.stepsData[activeTab];

  return (
    <section id="installation" className="py-12 md:py-16 bg-gray-50 border-t border-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-10">
          <p className="text-[var(--color-primary)] font-semibold text-sm mb-3 uppercase tracking-widest">{t.badge}</p>
          <h2 className="mb-3 text-3xl font-bold tracking-tight sm:text-4xl text-gray-900">
            {t.title}
          </h2>
          <p className="text-gray-600 text-base sm:text-lg">
            {t.subtitle}
          </p>
        </div>

        {/* Tabs + Content */}
        <div className="mx-auto max-w-4xl">
          {/* Tab bar */}
          <div className="flex overflow-x-auto border-b border-gray-200 scrollbar-hide no-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold transition-all border-b-2 -mb-px whitespace-nowrap shrink-0 sm:flex-none cursor-pointer relative z-10 ${
                  activeTab === tab.key
                    ? 'border-[var(--color-primary)] text-[var(--color-primary)]'
                    : 'border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300'
                }`}
              >
                {tab.icon}
                <span className="hidden sm:inline">{t.tabLabels[tab.key]}</span>
                <span className="sm:hidden">{t.tabLabels[tab.key].split(' / ')[0].split(' ')[0]}</span>
              </button>
            ))}
          </div>

          {/* Content area */}
          <div className="bg-white border border-gray-200 border-t-0 rounded-b-2xl p-6 sm:p-10 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-10">{currentData.heading}</h3>

            {/* Steps */}
            <div className="space-y-8">
              {currentData.steps.map((step: Step, idx: number) => (
                <div key={idx} className="flex gap-5">
                  {/* Number circle */}
                  <div className="shrink-0 flex items-start">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-[var(--color-primary)] text-sm font-bold">
                      {idx + 1}
                    </div>
                  </div>
                  {/* Text */}
                  <div className="pt-1">
                    <h4 className="text-base font-bold text-gray-900 mb-2">{step.title}</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* WhatsApp help banner */}
          <div className="mt-8 w-full rounded-2xl bg-[#0044cc] bg-gradient-to-r from-[#0055ff] to-[#0044cc] p-6 md:py-8 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
            <div className="absolute right-0 top-0 w-1/2 h-full bg-white/10 skew-x-12 transform translate-x-1/4"></div>
            <div className="z-10 text-left">
              <h3 className="text-white text-xl md:text-2xl font-bold mb-1">
                {t.whatsappHelpTitle}
              </h3>
              <p className="text-blue-50 text-sm md:text-base font-medium">
                {t.whatsappHelpDesc}
              </p>
            </div>
            <a
              href={getWhatsAppUrl('Aide Installation', '', lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-white whitespace-nowrap z-10 px-8 py-3 inline-block text-center font-bold text-[#0055ff] shrink-0 bg-white rounded-full hover:bg-gray-100 transition-colors"
            >
              {t.whatsappHelpBtn}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
