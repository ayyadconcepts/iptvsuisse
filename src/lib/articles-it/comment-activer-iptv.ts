import { Article, ctaHTML } from './cta';

export const commentActiverIptv: Article = {
  slug: 'come-attivare-liptv-sulla-tua-smart-tv-box-android-o-firestick',
  originalSlug: 'comment-activer-iptv',
  title: "Come attivare l'IPTV sulla tua Smart TV, Box Android o Firestick",
  language: 'it',
  description: "Tutorial completo passo dopo passo. Scopri come attivare e configurare facilmente il tuo abbonamento IPTV su Samsung, LG, Android, Apple TV e Firestick in meno di 5 minuti.",
  date: '2026-03-05',
  content: `
    <h2>Introduzione: L'ultimo passo prima dell'intrattenimento</h2>
    <p>Hai sottoscritto un abbonamento premium e ora ti chiedi <strong>come attivare l'IPTV</strong>? Rassicurati, è la parte più semplice. A differenza di una parabola che deve essere puntata verso un satellite, l'attivazione dell'IPTV avviene al 100% online, senza alcun hardware fisico aggiuntivo se possiedi già una televisione connessa o un box multimediale.</p>
    <p>In questa guida, tratteremo l'attivazione del tuo servizio GETIPTV SUISSE (o qualsiasi altro servizio che utilizzi gli standard M3U / Xtream Codes) sui dispositivi più popolari sul mercato. Se stai invece cercando di scoprire <a href="/ressources/comment-avoir-iptv" class="text-blue-600 underline font-semibold">come ottenere un abbonamento IPTV</a>, leggi il nostro articolo dedicato.</p>

    <h2>Attivare l'IPTV su Smart TV (Samsung Tizen e LG WebOS)</h2>
    <p>Le Smart TV Samsung e LG hanno i loro sistemi operativi (chiusi). Non troverai l'IPTV Smarters Pro ufficiale su questi modelli, ma esistono eccellenti alternative che funzionano con un sistema di attivazione tramite "Indirizzo MAC".</p>
    
    <h3>Tutorial con l'app "IBO Player" (Raccomandato)</h3>
    <p>IBO Player è attualmente una delle app più fluide per Smart TV.</p>
    <ol>
      <li>Accendi la tua televisione, premi il pulsante "Home" e vai allo store delle app (Smart Hub per Samsung, o LG Content Store).</li>
      <li>Usa la funzione di ricerca (la piccola lente d'ingrandimento) e digita <strong>IBO Player</strong>. Installa l'applicazione.</li>
      <li>Apri l'applicazione. Fin dalla prima schermata, vedrai due informazioni cruciali scritte a grandi lettere: il tuo <strong>Device MAC Address</strong> e la tua <strong>Device Key</strong>.</li>
      <li><strong>Metodo 1 (Se sei cliente GETIPTV SUISSE):</strong> Scatta semplicemente una foto allo schermo con il tuo telefono e inviala al nostro supporto tecnico via WhatsApp. Inseriremo il tuo abbonamento da remoto in 30 secondi. Riavvia l'app e apparirà tutto!</li>
      <li><strong>Metodo 2 (Manuale):</strong> Vai sul sito ufficiale di IBO Player dal tuo computer (<em>iboplayer.com/device/login</em>). Inserisci il tuo MAC Address e la Key per accedere. Clicca su "Add Playlist", chiamala "GETIPTV", e incolla il lungo link URL (il link M3U) che ti abbiamo inviato via email. Salva e riavvia la tua TV.</li>
    </ol>
    <p><em>Nota: Applicazioni come IBO Player, SET IPTV o Flix IPTV offrono generalmente 7 giorni di prova gratuita. Passato questo periodo, è necessario acquistare l'app a vita (circa 8 CHF) direttamente sul loro sito web. Questo è indipendente dal tuo abbonamento IPTV.</em></p>

    ${ctaHTML('it')}

    <h2>Attivare l'IPTV su Box Android, Google TV e Amazon Firestick</h2>
    <p>L'ecosistema Android è il re indiscusso dell'IPTV. Le applicazioni sono gratuite, illimitate ed estremamente potenti.</p>

    <h3>Tutorial con l'app gratuita "IPTV Smarters Pro"</h3>
    <p>È l'app più famosa al mondo. Utilizza il sistema di connessione "API Xtream Codes", che è di gran lunga il più stabile e organizzato (categorie perfette, loghi, locandine dei film).</p>
    <ol>
      <li><strong>Su Box Android (Xiaomi, Nvidia Shield...):</strong> Vai sul Google Play Store, cerca "IPTV Smarters Pro" e installala.</li>
      <li><strong>Su Amazon Firestick:</strong> Poiché le app IPTV sono spesso nascoste nello store Amazon, installa prima l'app "Downloader" (disponibile ufficialmente). Apri Downloader, digita "iptvsmarters.com/smarters.apk" e installa l'applicazione.</li>
      <li>Apri IPTV Smarters Pro. Ti verranno proposti diversi metodi di connessione. Scegli <strong>"Log in with Xtream Codes API"</strong> (Accedi con l'API Xtream Codes).</li>
      <li>Vedrai una schermata con 4 campi da compilare. È qui che usi le credenziali ricevute via email dopo il tuo ordine:
        <ul class="mt-2 ml-4">
          <li><strong>Nome connessione (Any Name):</strong> Digita quello che vuoi, ad esempio "GETIPTV".</li>
          <li><strong>Nome utente (Username):</strong> Inserisci la sequenza di numeri/lettere fornita.</li>
          <li><strong>Password:</strong> Inserisci la password fornita.</li>
          <li><strong>URL del portale (Portal URL):</strong> Inserisci l'indirizzo del nostro server (es: http://server-esempio.com:8080).</li>
        </ul>
      </li>
      <li>Clicca sul pulsante "Add User" (Aggiungi utente). L'applicazione scaricherà il contenuto. È pronto!</li>
    </ol>

    <h2>Attivare l'IPTV su Apple (Apple TV, iPhone, iPad)</h2>
    <p>L'ecosistema Apple è più severo, ma ci sono eccellenti applicazioni sull'App Store ufficiale.</p>
    <ol>
      <li>Apri l'App Store dal tuo dispositivo Apple.</li>
      <li>Cerca e installa <strong>"Smarters Player Lite"</strong> (che è la versione ufficiale di Smarters per Apple) o <strong>"GSE Smart IPTV"</strong>.</li>
      <li>Il processo di configurazione è strettamente identico alla versione Android: scegli "Xtream Codes API" e inserisci le tue 4 informazioni (Nome, Utente, Password, URL).</li>
    </ol>

    <h2>Domande Frequenti (FAQ Attivazione)</h2>
    <div class="faq-section mt-10">
      <h3 class="font-bold mt-6 text-xl">L'app mostra "Login Invalid" o "Errore di connessione", cosa devo fare?</h3>
      <p>Nel 99% dei casi, è un errore di digitazione. Controlla scrupolosamente le maiuscole e minuscole del tuo nome utente e della password. Assicurati che non ci siano spazi vuoti alla fine. Se stai usando l'URL del server, non dimenticare "http://" all'inizio e la porta alla fine (es. :8080).</p>

      <h3 class="font-bold mt-6 text-xl">Devo ripetere questa attivazione ogni volta che accendo la mia TV?</h3>
      <p>Assolutamente no! L'attivazione si fa una volta sola. L'applicazione memorizza le tue credenziali. La volta successiva, dovrai solo cliccare sull'icona dell'applicazione e i tuoi canali verranno visualizzati direttamente.</p>

      <h3 class="font-bold mt-6 text-xl">Posso attivare il mio abbonamento su due dispositivi contemporaneamente?</h3>
      <p>Puoi <em>configurare</em> l'applicazione su più dispositivi (TV del salotto, smartphone, TV della camera da letto). Tuttavia, con un abbonamento standard, puoi guardare solo su <strong>uno schermo alla volta</strong>. Se accendi il 2° schermo, il primo si interromperà o mostrerà un errore. Per guardare su 2 schermi simultaneamente, devi sottoscrivere l'opzione "Doppia Connessione".</p>
    </div>
  `
};
