export interface FAQItem {
  question: string;
  answer: string;
}

export const generalFAQ: Record<string, FAQItem[]> = {
  fr: [
    {
      question: 'C\'est quoi l\'IPTV et comment ça fonctionne ?',
      answer: 'L\'IPTV (Internet Protocol Television) est une technologie qui permet de regarder la télévision via votre connexion Internet, sans antenne parabolique ni câble. Le signal arrive directement sur votre appareil (Smart TV, téléphone, PC, TV Box) via votre connexion Wi-Fi ou Fibre. Avec IPTV Suisse, vous accédez à plus de 22 000 chaînes en direct, 118 000 films et 44 000 séries — tout ça pour une fraction du prix du câble traditionnel.',
    },
    {
      question: 'Comment avoir les codes IPTV et activer mon abonnement ?',
      answer: 'C\'est très simple : choisissez votre formule sur notre site, cliquez sur "Commander", effectuez le paiement sécurisé (Revolut, Neon, Yuh, Zak ou Virement), et vous recevez vos codes (URL du serveur, nom d\'utilisateur et mot de passe) directement sur WhatsApp en moins de 5 minutes. Ces codes vous permettent de vous connecter depuis n\'importe quel appareil.',
    },
    {
      question: 'Comment installer IPTV sur Smart TV, Android Box ou Apple TV ?',
      answer: 'Sur Android Box, Google TV ou Fire Stick, téléchargez IPTV Smarters Pro via le Play Store. Sur Apple TV ou iOS, cherchez IPTV Smarters Pro ou iPlayTV dans l\'App Store. Sur Samsung Smart TV ou LG, cherchez IBO Player ou Smart IPTV. Une fois l\'appli installée, entrez les codes reçus par WhatsApp et toutes les chaînes se chargent automatiquement. L\'installation prend moins de 5 minutes.',
    },
    {
      question: 'Quelle est la meilleure application pour l\'IPTV ?',
      answer: 'Nous recommandons IPTV Smarters Pro — c\'est l\'application la plus stable et la plus complète. Elle est disponible sur Android, iOS, Smart TV Samsung/LG, Fire Stick et PC. Elle offre un guide des programmes (EPG), la gestion des favoris et un lecteur vidéo performant. Sur iPhone/Apple TV, iPlayTV est également excellente.',
    },
    {
      question: 'Comment fonctionne IPTV Smarters Pro et comment le configurer ?',
      answer: 'Après avoir installé IPTV Smarters Pro, ouvrez l\'appli et sélectionnez "Ajouter un utilisateur". Choisissez "Connexion avec Xtream Codes API" (la méthode la plus rapide), puis entrez le serveur, le nom d\'utilisateur et le mot de passe qu\'on vous envoie sur WhatsApp. L\'appli synchronise automatiquement toutes les chaînes et la VOD en 1 à 3 minutes. C\'est prêt !',
    },
    {
      question: 'Comment regarder l\'IPTV sur PC ou Mac ?',
      answer: 'Sur PC ou Mac, vous avez deux options : l\'application IPTV Smarters Pro pour Windows/Mac, ou VLC Media Player (gratuit, ouvrez-le puis allez dans Média → Ouvrir un flux réseau et collez l\'URL M3U reçue par WhatsApp). Branchez un câble HDMI à votre TV pour profiter des chaînes sur grand écran.',
    },
    {
      question: 'Où acheter son abonnement IPTV en Suisse et comment payer ?',
      answer: 'Vous pouvez commander directement sur notre site. Le paiement se fait en CHF de manière sécurisée (Revolut, Neon, Yuh, Zak ou virement bancaire). Après le paiement, vos accès sont envoyés sur WhatsApp en moins de 5 minutes.',
    },
    {
      question: 'Pourquoi mon IPTV bloque tout le temps et comment résoudre ce problème ?',
      answer: 'Les blocages sont généralement liés à la connexion Internet. Vérifiez que votre débit est d\'au moins 8 Mbps pour le HD (20 Mbps pour le 4K). Privilégiez un câble Ethernet ou un signal Wi-Fi fort. Avec IPTV Suisse, nos serveurs premium réduisent les coupures à zéro. Si un problème persiste, contactez notre support WhatsApp 7j/7.',
    },
    {
      question: 'Le test gratuit de 24h est-il vraiment sans engagement ?',
      answer: 'Oui, le test gratuit de 24 heures est 100% sans engagement et sans aucune obligation d\'achat (pas de carte de crédit requise). Vous testez toutes les chaînes, la VOD et les séries pendant 24h. Si le service vous convient, vous choisissez l\'abonnement qui vous plaît. Sinon, l\'accès expire tout simplement.',
    },
    {
      question: 'Sur combien d\'appareils puis-je utiliser mon abonnement IPTV ?',
      answer: 'Par défaut, l\'abonnement standard permet de se connecter sur un appareil à la fois. Vous pouvez installer l\'application sur plusieurs appareils (TV du salon, tablette, smartphone), mais le visionnage simultané sur deux écrans nécessite une option multi-écrans.',
    },
    {
      question: 'Comment faire un abonnement IPTV et combien ça coûte ?',
      answer: 'Choisissez votre formule sur la page d\'accueil, cliquez sur "Commander", finalisez le paiement, et recevez vos codes en 5 minutes. Nos abonnements annuels sont les plus avantageux financièrement.',
    },
  ],
  en: [
    {
      question: 'What is IPTV and how does it work?',
      answer: 'IPTV (Internet Protocol Television) is a technology that lets you watch television via your Internet connection, without a satellite dish or cable. The signal arrives directly on your device (Smart TV, phone, PC, TV Box) via your Wi-Fi or Fiber connection. With IPTV Switzerland, you get access to over 22,000 live channels, 118,000 movies, and 44,000 series — all for a fraction of the cost of traditional cable.',
    },
    {
      question: 'How to get IPTV codes and activate my subscription?',
      answer: 'It\'s very simple: choose your plan on our website, click "Order", make the secure payment (Revolut, Neon, Yuh, Zak or Bank Transfer), and you will receive your codes (Server URL, username, and password) directly on WhatsApp in less than 5 minutes. These codes allow you to log in from any device.',
    },
    {
      question: 'How to install IPTV on Smart TV, Android Box, or Apple TV?',
      answer: 'On Android Box, Google TV, or Fire Stick, download IPTV Smarters Pro from the Play Store. On Apple TV or iOS, search for IPTV Smarters Pro or iPlayTV in the App Store. On Samsung Smart TV or LG, search for IBO Player or Smart IPTV. Once installed, enter the codes received via WhatsApp and all channels will load automatically. Installation takes less than 5 minutes.',
    },
    {
      question: 'What is the best app for IPTV?',
      answer: 'We recommend IPTV Smarters Pro — it\'s the most stable and complete application. It\'s available on Android, iOS, Samsung/LG Smart TVs, Fire Stick, and PC. It offers an electronic program guide (EPG), favorites management, and a high-performance video player. On iPhone/Apple TV, iPlayTV is also excellent.',
    },
    {
      question: 'How does IPTV Smarters Pro work and how to configure it?',
      answer: 'After installing IPTV Smarters Pro, open the app and select "Add user". Choose "Login with Xtream Codes API" (the fastest method), then enter the server, username, and password sent to you on WhatsApp. The app automatically syncs all channels and VOD within 1 to 3 minutes. You\'re ready!',
    },
    {
      question: 'How to watch IPTV on PC or Mac?',
      answer: 'On PC or Mac, you have two options: the IPTV Smarters Pro app for Windows/Mac, or VLC Media Player (free, open it then go to Media → Open Network Stream and paste the M3U URL received via WhatsApp). Connect an HDMI cable to your TV to enjoy channels on the big screen.',
    },
    {
      question: 'Where to buy an IPTV subscription in Switzerland and how to pay?',
      answer: 'You can order directly on our site. Payment is securely processed in CHF (Revolut, Neon, Yuh, Zak, or bank transfer). After payment, your access details are sent via WhatsApp in less than 5 minutes.',
    },
    {
      question: 'Why does my IPTV freeze all the time and how to resolve this?',
      answer: 'Freezes are usually related to the Internet connection. Check that your speed is at least 8 Mbps for HD (20 Mbps for 4K). Prefer an Ethernet cable or a strong Wi-Fi signal. With IPTV Switzerland, our premium servers reduce interruptions to zero. If a problem persists, contact our 7/7 WhatsApp support.',
    },
    {
      question: 'Is the 24h free trial really without commitment?',
      answer: 'Yes, the 24-hour free trial is 100% without commitment and no purchase obligation (no credit card required). You can test all channels, VOD, and series for 24 hours. If the service suits you, you can choose the subscription you like. Otherwise, the access simply expires.',
    },
    {
      question: 'On how many devices can I use my IPTV subscription?',
      answer: 'By default, the standard subscription allows connection on one device at a time. You can install the application on multiple devices (living room TV, tablet, smartphone), but simultaneous viewing on two screens requires a multi-screen option.',
    },
    {
      question: 'How to get an IPTV subscription and how much does it cost?',
      answer: 'Choose your plan on the homepage, click "Order", finalize the payment, and receive your codes in 5 minutes. Our annual subscriptions are the most cost-effective.',
    },
  ],
  de: [
    {
      question: 'Was ist IPTV und wie funktioniert es?',
      answer: 'IPTV (Internet Protocol Television) ist eine Technologie, mit der Sie Fernsehen über Ihre Internetverbindung ansehen können, ohne Satellitenschüssel oder Kabel. Das Signal gelangt über Ihre Wi-Fi- oder Glasfaserverbindung direkt auf Ihr Gerät (Smart TV, Telefon, PC, TV-Box). Mit IPTV Schweiz haben Sie Zugriff auf über 22.000 Live-Kanäle, 118.000 Filme und 44.000 Serien — und das zu einem Bruchteil der Kosten für herkömmliches Kabelfernsehen.',
    },
    {
      question: 'Wie erhalte ich IPTV-Codes und aktiviere mein Abonnement?',
      answer: 'Es ist ganz einfach: Wählen Sie Ihr Paket auf unserer Website aus, klicken Sie auf "Bestellen", tätigen Sie die sichere Zahlung (Revolut, Neon, Yuh, Zak oder Banküberweisung) und Sie erhalten Ihre Codes (Server-URL, Benutzername und Passwort) in weniger als 5 Minuten direkt über WhatsApp. Mit diesen Codes können Sie sich von jedem Gerät aus anmelden.',
    },
    {
      question: 'Wie installiere ich IPTV auf Smart TV, Android Box oder Apple TV?',
      answer: 'Laden Sie auf Android Box, Google TV oder Fire Stick IPTV Smarters Pro aus dem Play Store herunter. Suchen Sie auf Apple TV oder iOS im App Store nach IPTV Smarters Pro oder iPlayTV. Suchen Sie auf Samsung Smart TV oder LG nach IBO Player oder Smart IPTV. Geben Sie nach der Installation die über WhatsApp erhaltenen Codes ein und alle Kanäle werden automatisch geladen. Die Installation dauert weniger als 5 Minuten.',
    },
    {
      question: 'Was ist die beste App für IPTV?',
      answer: 'Wir empfehlen IPTV Smarters Pro — es ist die stabilste und umfassendste Anwendung. Sie ist auf Android, iOS, Samsung/LG Smart TVs, Fire Stick und PC verfügbar. Sie bietet einen Programmführer (EPG), Favoritenverwaltung und einen leistungsstarken Videoplayer. Auf iPhone/Apple TV ist iPlayTV ebenfalls ausgezeichnet.',
    },
    {
      question: 'Wie funktioniert IPTV Smarters Pro und wie wird es konfiguriert?',
      answer: 'Öffnen Sie nach der Installation von IPTV Smarters Pro die App und wählen Sie "Benutzer hinzufügen". Wählen Sie "Mit Xtream Codes API anmelden" (die schnellste Methode) und geben Sie dann den Server, den Benutzernamen und das Passwort ein, die Ihnen über WhatsApp gesendet wurden. Die App synchronisiert automatisch alle Kanäle und VOD in 1 bis 3 Minuten. Fertig!',
    },
    {
      question: 'Wie schaue ich IPTV auf PC oder Mac?',
      answer: 'Auf dem PC oder Mac haben Sie zwei Optionen: die IPTV Smarters Pro App für Windows/Mac oder den VLC Media Player (kostenlos, öffnen Sie ihn, gehen Sie zu Medien → Netzwerkstream öffnen und fügen Sie die über WhatsApp erhaltene M3U-URL ein). Schließen Sie ein HDMI-Kabel an Ihren Fernseher an, um Kanäle auf dem großen Bildschirm zu genießen.',
    },
    {
      question: 'Wo kann ich ein IPTV-Abonnement in der Schweiz kaufen und wie bezahle ich?',
      answer: 'Sie können direkt auf unserer Website bestellen. Die Zahlung erfolgt sicher in CHF (Revolut, Neon, Yuh, Zak oder Banküberweisung). Nach der Zahlung werden Ihre Zugangsdaten in weniger als 5 Minuten per WhatsApp gesendet.',
    },
    {
      question: 'Warum friert mein IPTV ständig ein und wie löse ich dieses Problem?',
      answer: 'Einfrieren hängt in der Regel mit der Internetverbindung zusammen. Überprüfen Sie, ob Ihre Geschwindigkeit mindestens 8 Mbit/s für HD (20 Mbit/s für 4K) beträgt. Bevorzugen Sie ein Ethernet-Kabel oder ein starkes WLAN-Signal. Mit IPTV Schweiz reduzieren unsere Premium-Server Unterbrechungen auf null. Wenn ein Problem weiterhin besteht, kontaktieren Sie unseren 7/7 WhatsApp-Support.',
    },
    {
      question: 'Ist die 24-Stunden-Testversion wirklich ohne Verpflichtung?',
      answer: 'Ja, die 24-Stunden-Testversion ist zu 100% unverbindlich und ohne Kaufverpflichtung (keine Kreditkarte erforderlich). Sie können alle Kanäle, VOD und Serien 24 Stunden lang testen. Wenn Ihnen der Service zusagt, können Sie das gewünschte Abonnement wählen. Andernfalls läuft der Zugang einfach ab.',
    },
    {
      question: 'Auf wie vielen Geräten kann ich mein IPTV-Abonnement nutzen?',
      answer: 'Standardmäßig ermöglicht das Standardabonnement die Verbindung auf einem Gerät gleichzeitig. Sie können die Anwendung auf mehreren Geräten installieren (Wohnzimmerfernseher, Tablet, Smartphone), aber die gleichzeitige Anzeige auf zwei Bildschirmen erfordert eine Multi-Screen-Option.',
    },
    {
      question: 'Wie erhalte ich ein IPTV-Abonnement und wie viel kostet es?',
      answer: 'Wählen Sie Ihr Paket auf der Startseite, klicken Sie auf "Bestellen", schließen Sie die Zahlung ab und erhalten Sie Ihre Codes in 5 Minuten. Unsere Jahresabonnements sind am kostengünstigsten.',
    },
  ],
  it: [
    {
      question: 'Cos\'è l\'IPTV e come funziona?',
      answer: 'L\'IPTV (Internet Protocol Television) è una tecnologia che ti consente di guardare la televisione tramite la tua connessione Internet, senza parabola o cavo. Il segnale arriva direttamente sul tuo dispositivo (Smart TV, telefono, PC, TV Box) tramite la tua connessione Wi-Fi o Fibra. Con IPTV Svizzera, hai accesso a oltre 22.000 canali in diretta, 118.000 film e 44.000 serie — il tutto a una frazione del costo della TV via cavo tradizionale.',
    },
    {
      question: 'Come ottenere i codici IPTV e attivare il mio abbonamento?',
      answer: 'È molto semplice: scegli il tuo piano sul nostro sito web, clicca su "Ordina", effettua il pagamento sicuro (Revolut, Neon, Yuh, Zak o Bonifico Bancario) e riceverai i tuoi codici (URL del server, nome utente e password) direttamente su WhatsApp in meno di 5 minuti. Questi codici ti consentono di accedere da qualsiasi dispositivo.',
    },
    {
      question: 'Come installare l\'IPTV su Smart TV, Android Box o Apple TV?',
      answer: 'Su Android Box, Google TV o Fire Stick, scarica IPTV Smarters Pro dal Play Store. Su Apple TV o iOS, cerca IPTV Smarters Pro o iPlayTV nell\'App Store. Su Samsung Smart TV o LG, cerca IBO Player o Smart IPTV. Una volta installato, inserisci i codici ricevuti tramite WhatsApp e tutti i canali verranno caricati automaticamente. L\'installazione richiede meno di 5 minuti.',
    },
    {
      question: 'Qual è la migliore app per l\'IPTV?',
      answer: 'Consigliamo IPTV Smarters Pro: è l\'applicazione più stabile e completa. È disponibile su Android, iOS, Smart TV Samsung/LG, Fire Stick e PC. Offre una guida ai programmi (EPG), la gestione dei preferiti e un potente riproduttore video. Su iPhone/Apple TV, anche iPlayTV è eccellente.',
    },
    {
      question: 'Come funziona IPTV Smarters Pro e come configurarlo?',
      answer: 'Dopo aver installato IPTV Smarters Pro, apri l\'app e seleziona "Aggiungi utente". Scegli "Accedi con l\'API Xtream Codes" (il metodo più veloce), quindi inserisci il server, il nome utente e la password che ti sono stati inviati su WhatsApp. L\'app sincronizza automaticamente tutti i canali e il VOD in 1-3 minuti. Pronto!',
    },
    {
      question: 'Come guardare l\'IPTV su PC o Mac?',
      answer: 'Su PC o Mac, hai due opzioni: l\'app IPTV Smarters Pro per Windows/Mac o VLC Media Player (gratuito, aprilo, vai su Media → Apri flusso di rete e incolla l\'URL M3U ricevuto tramite WhatsApp). Collega un cavo HDMI alla tua TV per goderti i canali sul grande schermo.',
    },
    {
      question: 'Dove acquistare un abbonamento IPTV in Svizzera e come pagare?',
      answer: 'Puoi ordinare direttamente sul nostro sito. Il pagamento viene elaborato in modo sicuro in CHF (Revolut, Neon, Yuh, Zak o bonifico bancario). Dopo il pagamento, i tuoi dati di accesso vengono inviati tramite WhatsApp in meno di 5 minuti.',
    },
    {
      question: 'Perché la mia IPTV si blocca continuamente e come risolvere?',
      answer: 'I blocchi sono generalmente legati alla connessione Internet. Verifica che la tua velocità sia di almeno 8 Mbps per l\'HD (20 Mbps per il 4K). Preferisci un cavo Ethernet o un forte segnale Wi-Fi. Con IPTV Svizzera, i nostri server premium riducono le interruzioni a zero. Se il problema persiste, contatta il nostro supporto WhatsApp 7/7.',
    },
    {
      question: 'La prova gratuita di 24 ore è davvero senza impegno?',
      answer: 'Sì, la prova gratuita di 24 ore è al 100% senza impegno e senza obbligo di acquisto (nessuna carta di credito richiesta). Puoi testare tutti i canali, i VOD e le serie per 24 ore. Se il servizio ti soddisfa, puoi scegliere l\'abbonamento che preferisci. Altrimenti, l\'accesso scade semplicemente.',
    },
    {
      question: 'Su quanti dispositivi posso utilizzare il mio abbonamento IPTV?',
      answer: 'Per impostazione predefinita, l\'abbonamento standard consente la connessione su un dispositivo alla volta. È possibile installare l\'applicazione su più dispositivi (TV del soggiorno, tablet, smartphone), ma la visione simultanea su due schermi richiede un\'opzione multischermo.',
    },
    {
      question: 'Come ottenere un abbonamento IPTV e quanto costa?',
      answer: 'Scegli il tuo piano sulla homepage, clicca su "Ordina", finalizza il pagamento e ricevi i tuoi codici in 5 minuti. I nostri abbonamenti annuali sono i più convenienti.',
    },
  ],
};

export const productFAQ: Record<string, FAQItem[]> = {
  fr: [
    ...generalFAQ.fr.slice(0, 4),
    {
      question: 'Mon abonnement est-il activé immédiatement après le paiement ?',
      answer: 'Oui, votre abonnement est activé dans les 5 minutes suivant la confirmation de votre paiement. Vous recevez vos identifiants directement sur WhatsApp.',
    },
    ...generalFAQ.fr.slice(4),
  ],
  en: [
    ...generalFAQ.en.slice(0, 4),
    {
      question: 'Is my subscription activated immediately after payment?',
      answer: 'Yes, your subscription is activated within 5 minutes following your payment confirmation. You will receive your credentials directly on WhatsApp.',
    },
    ...generalFAQ.en.slice(4),
  ],
  de: [
    ...generalFAQ.de.slice(0, 4),
    {
      question: 'Wird mein Abonnement sofort nach der Zahlung aktiviert?',
      answer: 'Ja, Ihr Abonnement wird innerhalb von 5 Minuten nach Ihrer Zahlungsbestätigung aktiviert. Sie erhalten Ihre Zugangsdaten direkt über WhatsApp.',
    },
    ...generalFAQ.de.slice(4),
  ],
  it: [
    ...generalFAQ.it.slice(0, 4),
    {
      question: 'Il mio abbonamento viene attivato immediatamente dopo il pagamento?',
      answer: 'Sì, il tuo abbonamento viene attivato entro 5 minuti dalla conferma del pagamento. Riceverai le tue credenziali direttamente su WhatsApp.',
    },
    ...generalFAQ.it.slice(4),
  ],
};
