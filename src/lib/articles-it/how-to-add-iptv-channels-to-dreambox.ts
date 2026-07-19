import { Article, ctaHTML } from './cta';

export const howToAddIptvChannelsToDreambox: Article = {
  slug: 'il-tutorial-enigma2-per-dreambox-in-italiano',
  originalSlug: 'how-to-add-iptv-channels-to-dreambox',
  title: "Il tutorial Enigma2 per Dreambox in Italiano (Guida Completa)",
  language: 'it',
  description: "Se stai cercando 'How to add IPTV channels to Dreambox', scopri il nostro tutorial in italiano per aggiungere e configurare canali IPTV sul tuo ricevitore satellitare Enigma2 (Vu+, Dreambox).",
  date: '2026-03-08',
  content: `
    <h2>Introduzione: Dreambox ed Enigma2, i re del satellite</h2>
    <p>Per molti anni, i ricevitori satellitari basati sul sistema operativo Linux <strong>Enigma2</strong> (come le famose marche Dreambox, Vu+ o Zgemma) sono stati i riferimenti assoluti per la ricezione televisiva. Se oggi cerchi "<em>How to add IPTV channels to Dreambox</em>" su internet, è perché hai capito che queste macchine potentissime non si limitano al satellite: sono fantastiche anche per gestire i flussi IPTV via Internet.</p>
    <p>Questa guida completa ti mostrerà come integrare elegantemente migliaia di canali dal <a href="/#offres" class="text-blue-600 underline font-semibold">tuo abbonamento IPTV</a> direttamente nei "bouquet" (preferiti) nativi del tuo decoder, esattamente come se fossero canali satellitari classici.</p>

    <h2>Prerequisiti prima di iniziare</h2>
    <p>A differenza di una semplice app su una Smart TV, l'integrazione su Dreambox richiede alcune conoscenze informatiche di base. Ecco di cosa hai bisogno:</p>
    <ul>
      <li>Il tuo ricevitore Dreambox / Vu+ acceso e collegato al tuo router internet locale (preferibilmente tramite un cavo Ethernet per una stabilità ottimale).</li>
      <li>Un computer connesso alla stessa rete Wi-Fi/Ethernet.</li>
      <li>Un software client SSH/Telnet gratuito, come <strong>PuTTY</strong> (su Windows) o il Terminale nativo (su Mac).</li>
      <li><strong>Lo script di auto-installazione (comando "wget")</strong>. Questo script ti viene inviato dal tuo fornitore IPTV al momento dell'abbonamento. Si presenta come una lunga riga di codice che inizia con <code>wget -O /etc/enigma2/iptv.sh...</code></li>
    </ul>

    ${ctaHTML('it')}

    <h2>Metodo 1: L'installazione tramite lo script Auto-Installer (Raccomandata)</h2>
    <p>Questo è il metodo più veloce, pulito e comunemente usato dai professionisti. Lo script scaricherà automaticamente l'elenco dei canali e li organizzerà nei bouquet del tuo decoder.</p>

    <h3>Passaggio 1: Trova l'indirizzo IP del tuo Dreambox</h3>
    <p>Vai nel menu del tuo decoder con il telecomando: <em>Menu > Informazioni > Rete</em> (o Menu > Configurazione > Sistema > Rete). Prendi nota dell'indirizzo IP visualizzato (es. 192.168.1.50).</p>

    <h3>Passaggio 2: Connettiti tramite PuTTY</h3>
    <ol>
      <li>Apri il software PuTTY sul tuo computer.</li>
      <li>Nel campo "Host Name (or IP address)", digita l'indirizzo IP del tuo Dreambox (es: 192.168.1.50).</li>
      <li>Spunta il protocollo "Telnet" (porta 23) o "SSH" (porta 22). Clicca su <strong>Open</strong>.</li>
      <li>Si aprirà una finestra nera (console). Alla richiesta di "login as:", digita <code>root</code> e premi Invio. Di default non c'è password, oppure la password è <code>dreambox</code>.</li>
    </ol>

    <h3>Passaggio 3: Esegui lo script di installazione</h3>
    <p>Ora che sei connesso all'interno del "cervello" del tuo Dreambox:</p>
    <ol>
      <li>Fai clic con il tasto destro nella finestra nera di PuTTY per <strong>incollare lo script wget</strong> che hai ricevuto da noi.</li>
      <li>Premi <strong>Invio</strong>.</li>
      <li>Il download inizierà e vedrai scorrere delle righe di testo. L'operazione richiede da 10 secondi a 1 minuto a seconda delle dimensioni dell'abbonamento.</li>
      <li>Una volta completato, la console mostrerà che il tuo Dreambox si riavvierà automaticamente. (Se non si riavvia, digita <code>reboot</code> e premi Invio).</li>
    </ol>
    <p>Congratulazioni! Una volta che la macchina si è riaccesa, premi il pulsante "Preferiti" (Bouquets) sul tuo telecomando. Vedrai apparire nuove cartelle contenenti tutti i tuoi canali IPTV, ordinati per paese, pronti per essere guardati!</p>

    <h2>Metodo 2: L'utilizzo del plugin "XStreamity" o "XCPlugin"</h2>
    <p>Se preferisci avere un'interfaccia dedicata in stile "Netflix" separata dai tuoi canali satellitari, usare un plugin (estensione) è un'ottima idea. Il plugin <strong>XStreamity</strong> è attualmente il migliore per Enigma2.</p>
    <ol>
      <li>Dal menu del tuo Dreambox, vai in <em>Plugins > Scarica plugins (tasto verde) > Extensions</em> e installa <strong>XStreamity</strong>.</li>
      <li>Apri il plugin. Lì devi inserire l'URL del tuo server, il tuo nome utente e la tua password (i famosi codici API Xtream).</li>
      <li>Potrai quindi navigare in una bellissima interfaccia con VOD, locandine di film e la guida TV, proprio come se fossi su un box Android! Per saperne di più sugli altri sistemi, leggi la nostra <a href="/ressources/how-to-install-iptv" class="text-blue-600 underline font-semibold">guida all'installazione multipiattaforma</a>.</li>
    </ol>

    <h2>Domande Frequenti su Enigma2 (FAQ)</h2>
    <div class="faq-section mt-10">
      <h3 class="font-bold mt-6 text-xl">L'IPTV su Dreambox permette di avere l'EPG (Guida TV)?</h3>
      <p>Assolutamente. Se usi il metodo dello script wget, l'EPG di solito non è nativo. Devi installare un plugin aggiuntivo chiamato <strong>EPGImport</strong> e aggiungere l'URL "XMLTV" fornita nel tuo abbonamento. Il decoder scaricherà automaticamente la guida TV ogni mattina.</p>

      <h3 class="font-bold mt-6 text-xl">L'immagine è di qualità migliore su Dreambox rispetto a una Smart TV?</h3>
      <p>I ricevitori Vu+ e Dreambox (specialmente i recenti modelli 4K) hanno processori video (sintonizzatori/decodificatori hardware) estremamente potenti. L'immagine (la nitidezza dei colori, il contrasto) è spesso giudicata molto superiore dai puristi rispetto a un'app integrata in un classico televisore (il famoso "Upscaling" di Enigma2).</p>

      <h3 class="font-bold mt-6 text-xl">Posso registrare un canale IPTV sul disco rigido del mio Dreambox?</h3>
      <p>Sì. Poiché i canali IPTV vengono aggiunti ai tuoi bouquet nativi, la funzione PVR (Registrazione) del tuo telecomando funziona perfettamente. Puoi programmare una registrazione di un canale IPTV sul tuo disco rigido interno nello stesso modo in cui lo faresti per un canale satellitare.</p>
    </div>
  `
};
