import { Article, ctaHTML } from './cta';

export const whatIsIptv: Article = {
  slug: 'cose-liptv-la-guida-definitiva-alla-televisione-via-internet',
  originalSlug: 'what-is-iptv',
  title: "Cos'è l'IPTV? La Guida Definitiva alla Televisione via Internet",
  language: 'it',
  description: "Senti parlare di IPTV ovunque e ti chiedi 'What is IPTV'? Scopri il funzionamento tecnico, i vantaggi, la legalità e come installarlo a casa tua.",
  date: '2026-03-12',
  content: `
    <h2>Introduzione: Cos'è esattamente l'IPTV?</h2>
    <p>La domanda "<strong>Cos'è l'IPTV</strong>" è oggi una delle ricerche più frequenti sui motori di ricerca. IPTV, che sta per <strong>Internet Protocol Television</strong>, è una tecnologia rivoluzionaria che trasforma il modo in cui consumiamo i media.</p>
    <p>A differenza dei metodi di trasmissione tradizionali (antenna, parabola satellitare o cavo), l'IPTV utilizza la rete internet (la tua connessione Wi-Fi o Ethernet) per trasmettere i segnali televisivi. Ciò significa che la tua televisione non dipende più da un segnale terrestre, ma da un flusso di dati internet, proprio come quando navighi su un sito web o guardi un video su YouTube.</p>

    <h2>La storia e l'evoluzione della televisione</h2>
    <p>Per comprendere appieno la portata della rivoluzione IPTV, dobbiamo guardare indietro:</p>
    <ul>
      <li><strong>Gli anni '50 - '90: L'era Analogica e Terrestre.</strong> La televisione richiedeva enormi antenne sui tetti. I canali erano limitati a una manciata e spesso subivano interferenze meteorologiche.</li>
      <li><strong>Gli anni 2000: Il Satellite e il Cavo.</strong> L'arrivo del digitale ha permesso di moltiplicare i canali a centinaia, ma richiedeva la costosa installazione di parabole e decoder proprietari forniti dagli operatori.</li>
      <li><strong>Oggi: L'era dell'IPTV.</strong> Tutto passa attraverso il tuo modem internet. Niente più installazioni fisiche sul tetto. Finché hai una connessione internet di qualità, hai accesso alla televisione di tutto il mondo.</li>
    </ul>

    <h2>Come funziona tecnicamente l'IPTV?</h2>
    <p>La magia dell'IPTV risiede nella sua architettura di rete. Durante una trasmissione classica, i programmi vengono inviati continuamente a tutti allo stesso tempo (Broadcast). Con l'IPTV, si tratta di <strong>streaming su richiesta (Unicast o Multicast)</strong>.</p>
    <p>In concreto, il contenuto rimane memorizzato sui server del tuo provider (come <a href="/">GETIPTV SUISSE</a>). Quando cambi canale o avvii un film, il tuo dispositivo invia una richiesta specifica al server, che a sua volta ti invia pacchetti di dati compressi (generalmente in formato H.264 o HEVC/H.265). La tua applicazione IPTV decodifica poi questi pacchetti per mostrare l'immagine sullo schermo con un ritardo minimo.</p>

    ${ctaHTML('it')}

    <h2>I diversi tipi di servizi IPTV</h2>
    <p>L'IPTV non è una sola cosa. Si divide in tre grandi categorie di servizi:</p>
    <h3>1. Video on Demand (VOD)</h3>
    <p>È il formato più noto grazie a giganti come Netflix, Amazon Prime o Disney+. Il contenuto (film, serie, documentari) è memorizzato su server e puoi avviarlo, metterlo in pausa o mandarlo avanti in qualsiasi momento.</p>
    
    <h3>2. Televisione in differita (Time-shifted Media / Replay)</h3>
    <p>Hai perso il telegiornale delle 20? Nessun problema. Questo sistema permette di rivedere i programmi già trasmessi nelle ultime 24 o 48 ore. È il principio del "Replay".</p>
    
    <h3>3. IPTV in Diretta (Live IPTV)</h3>
    <p>È il cuore del nostro lavoro da GETIPTV SUISSE. Si tratta della trasmissione in tempo reale di canali televisivi classici, partite di calcio in diretta ed eventi mondiali. L'unica differenza con il satellite è il canale di trasmissione: Internet.</p>

    <h2>Vantaggi e Svantaggi dell'IPTV</h2>
    <h3>Gli enormi vantaggi</h3>
    <ul>
      <li><strong>Una scelta illimitata:</strong> Un buon abbonamento IPTV può offrirti oltre 20.000 canali da tutto il mondo e decine di migliaia di film e serie, contro un centinaio di un classico abbonamento via cavo.</li>
      <li><strong>Flessibilità totale:</strong> L'IPTV non è legata a un box fisico. Puoi guardarla sulla tua Smart TV in salotto, continuare sul tuo smartphone in treno e finire sul tablet a letto.</li>
      <li><strong>Il prezzo:</strong> Storicamente, abbonarsi a tutti i pacchetti satellitari (sport, cinema, documentari) costava oltre 100 CHF al mese. L'IPTV riunisce tutto questo per una frazione del prezzo.</li>
    </ul>

    <h3>Gli svantaggi (e come evitarli)</h3>
    <ul>
      <li><strong>Dipendenza da Internet:</strong> Se la tua connessione internet si interrompe, anche la televisione si interrompe. Si raccomanda di avere una connessione in fibra ottica (minimo VDSL) con almeno 20 Mbps per godere del 4K senza interruzioni.</li>
      <li><strong>La scelta del provider:</strong> Il mercato è pieno di fornitori di scarsa qualità i cui server si "saturano" durante le serate delle grandi partite. Ecco perché abbiamo investito massicciamente in server dedicati di fascia alta per garantire una stabilità del 99,9%.</li>
    </ul>

    <h2>L'IPTV è legale?</h2>
    <p>È una domanda ricorrente. La risposta breve è: <strong>La tecnologia è legale al 100%</strong>. Proprio come il protocollo HTTP che ti permette di leggere questo text, il protocollo IPTV è neutrale. È l'uso che ne viene fatto a determinare la legalità.</p>
    <p>In Svizzera, la legge sul diritto d'autore (Articolo 19) ha una particolarità unica in Europa: <strong>lo streaming (il consumo) di opere protette per uso strettamente privato non è penalizzato</strong>. Ciò significa che un consumatore finale svizzero che guarda l'IPTV nel suo salotto non rischia alcuna multa, a differenza dei paesi vicini. (Per saperne di più, consulta il nostro <a href="/ressources/est-ce-que-l-iptv-est-legal">articolo dettagliato sulla legalità dell'IPTV in Svizzera</a>).</p>

    <h2>Domande Frequenti (FAQ)</h2>
    <div class="faq-section mt-10">
      <h3 class="font-bold mt-6 text-xl">Che velocità internet serve per l'IPTV?</h3>
      <p>Per una qualità SD/HD di base, bastano 10 Mbps. Per il Full HD senza compressione, calcola 20 Mbps. Per i canali e film in 4K UHD, si raccomanda una connessione stabile di 50 Mbps.</p>
      
      <h3 class="font-bold mt-6 text-xl">Posso guardare l'IPTV sulla mia vecchia televisione?</h3>
      <p>Sì, anche se la tua televisione non è "Smart". Ti basta comprare un piccolo Box Android (come lo Xiaomi Mi Box), una Apple TV o un Amazon Firestick, collegarlo via HDMI al televisore e connetterlo al tuo Wi-Fi.</p>

      <h3 class="font-bold mt-6 text-xl">È necessario usare una VPN?</h3>
      <p>Anche se non è obbligatorio in Svizzera da un punto di vista legale, l'uso di una VPN può essere molto utile se il tuo fornitore di internet (come Swisscom o Sunrise) pratica la limitazione (throttling) della larghezza di banda durante le serate delle partite. La VPN cripta il tuo traffico e impedisce la limitazione.</p>
    </div>
  `
};
