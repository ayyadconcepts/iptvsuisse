import { Article, ctaHTML } from './cta';

export const howToInstallIptv: Article = {
  slug: 'der-komplette-iptv-installationsleitfaden',
  originalSlug: 'how-to-install-iptv',
  title: "Der komplette IPTV-Installationsleitfaden (Alle Plattformen)",
  language: 'de',
  description: "Wenn Sie sich fragen, 'how to install IPTV', zeigt Ihnen diese Schritt-für-Schritt-Anleitung, wie Sie ganz einfach ein IPTV-Abonnement auf Firestick, Smart TV, Android, iOS und Windows in weniger als 5 Minuten installieren.",
  date: '2026-03-10',
  content: `
    <h2>Einführung in die IPTV-Installation</h2>
    <p>Sie haben bei Google "<strong>How to install IPTV</strong>" eingegeben und werden mit komplizierten technischen Tutorials auf Englisch überflutet? Keine Sorge, die Installation von IPTV ist heute ein Kinderspiel geworden. Sie müssen kein Hacker sein oder Ihre Geräte "jailbreaken".</p>
    <p>Dieser Leitfaden ist die deutschsprachige Referenz für die Installation eines <a href="/#offres" class="text-blue-600 underline font-semibold">Premium-Abonnements (wie GETIPTV SUISSE)</a> auf absolut allen Plattformen auf dem Markt. Wenn Sie nur ein <a href="/ressources/comment-activer-iptv" class="text-blue-600 underline font-semibold">bereits bestehendes Abonnement aktivieren</a> möchten, lesen Sie unseren Aktivierungsleitfaden.</p>

    <h2>1. IPTV auf Amazon Fire TV Stick (Firestick) installieren</h2>
    <p>Der Amazon Firestick ist zweifellos das beste erschwingliche Gerät für Streaming. Die App IPTV Smarters Pro ist jedoch im offiziellen Amazon-Store nicht immer verfügbar. Hier ist die todsichere Methode ("Sideloading"):</p>
    <ol>
      <li><strong>Bereiten Sie den Firestick vor:</strong> Gehen Sie zu <em>Einstellungen</em> (das Zahnrad) > <em>Mein Fire TV</em> > <em>Entwickleroptionen</em>. Klicken Sie auf <em>Apps unbekannter Herkunft installieren</em> und schalten Sie es auf "Ein". (Wenn Sie die Entwickleroptionen nicht sehen, klicken Sie 7 Mal auf die Zeile "Info", um sie anzuzeigen).</li>
      <li><strong>Downloader installieren:</strong> Kehren Sie zum Startbildschirm zurück, gehen Sie zur Suche (die Lupe) und geben Sie <strong>Downloader</strong> ein (die App mit dem orangefarbenen Symbol). Laden Sie diese App herunter und öffnen Sie sie.</li>
      <li><strong>Laden Sie die IPTV-App herunter:</strong> Geben Sie in Downloader die direkte URL ein, um die App Ihrer Wahl herunterzuladen. Geben Sie beispielsweise für IPTV Smarters Pro ein: <code>iptvsmarters.com/smarters.apk</code>. Klicken Sie auf <em>Go</em>.</li>
      <li><strong>Installieren:</strong> Der Download beginnt. Klicken Sie nach Abschluss auf "Installieren". Öffnen Sie die App und melden Sie sich mit Ihren Xtream Codes-Anmeldedaten an.</li>
    </ol>

    ${ctaHTML('de')}

    <h2>2. IPTV auf Smart TV (Samsung & LG) installieren</h2>
    <p>Auf vernetzten Fernsehern können Sie nur die Apps verwenden, die im offiziellen Store des Herstellers verfügbar sind.</p>
    <ol>
      <li>Schalten Sie Ihren Fernseher ein und öffnen Sie den Smart Hub (Samsung) oder den LG Content Store.</li>
      <li>Suchen Sie nach einer IPTV-Player-App. Wir empfehlen dringend <strong>IBO Player</strong>, <strong>Flix IPTV</strong> oder <strong>SET IPTV</strong>. (Um Ihnen bei der Auswahl zu helfen, lesen Sie unseren <a href="/ressources/guide-ultime-players-apps-iptv" class="text-blue-600 underline font-semibold">Vergleich von IPTV-Playern</a>).</li>
      <li>Installieren Sie die App und starten Sie sie. Auf einem Bildschirm wird Ihre MAC-Adresse angezeigt. Verwenden Sie diese Adresse auf der Website der App, um Ihre Playlist (den M3U-Link) zu verknüpfen, die wir Ihnen zur Verfügung gestellt haben.</li>
    </ol>

    <h2>3. IPTV auf Android TV Box (Xiaomi, Nvidia Shield...) installieren</h2>
    <p>Dies ist das freizügigste und einfachste Ökosystem.</p>
    <ol>
      <li>Öffnen Sie die App <strong>Google Play Store</strong> direkt auf Ihrem Fernseher.</li>
      <li>Suchen Sie nach der App Ihrer Wahl. Die beiden absoluten Marktführer sind <strong>TiviMate</strong> und <strong>IPTV Smarters Pro</strong>.</li>
      <li>Installieren Sie die App, öffnen Sie sie, wählen Sie "Mit Xtream Codes API anmelden" und geben Sie Ihren Benutzernamen, Ihr Passwort und Ihre Portal-URL ein.</li>
    </ol>

    <h2>4. IPTV auf Apple (iPhone, iPad, Apple TV) installieren</h2>
    <p>Apple ist sehr streng in seinem App Store, aber es gibt mehrere hervorragende offizielle Lösungen.</p>
    <ol>
      <li>Öffnen Sie den <strong>App Store</strong>.</li>
      <li>Suchen Sie nach <strong>Smarters Player Lite</strong> (der offiziellen Apple-Version von Smarters) oder <strong>iPlayTV</strong> (kostenpflichtig, aber hervorragend für Apple TV).</li>
      <li>Laden Sie herunter, starten Sie und melden Sie sich mit Ihren Xtream Codes-Anmeldedaten an.</li>
    </ol>

    <h2>5. IPTV auf Computer (Windows / Mac) installieren</h2>
    <p>Wenn Sie auf Reisen auf Ihrem Laptop fernsehen möchten, ist dies sehr einfach.</p>
    <ul>
      <li><strong>Unter Windows:</strong> Laden Sie die offizielle Software "IPTV Smarters Pro for Windows" von deren Website (iptvsmarters.com) herunter. Die Benutzeroberfläche ist identisch mit der von Mobiltelefonen.</li>
      <li><strong>Auf dem Mac:</strong> Sie können auch IPTV Smarters oder die berühmte <strong>VLC Media Player</strong>-Software verwenden. Gehen Sie in VLC zu <em>Medien > Netzwerkstream öffnen</em> und fügen Sie direkt Ihren M3U-Link ein. Die gesamte Senderliste wird in der VLC-Wiedergabeliste angezeigt.</li>
    </ul>

    <h2>Häufig gestellte Fragen (Installations-FAQ)</h2>
    <div class="faq-section mt-10">
      <h3 class="font-bold mt-6 text-xl">Erlixt durch die Installation die Garantie für meinen Fernseher?</h3>
      <p>Absolut nicht. Sie verändern die Software Ihres Fernsehers nicht, Sie installieren lediglich eine Videoplayer-App, genauso wie Sie Netflix oder YouTube installieren würden.</p>

      <h3 class="font-bold mt-6 text-xl">Sollte ich während der Installation ein VPN verwenden?</h3>
      <p>Die Installation von Apps (Downloader, IBO Player usw.) erfordert kein VPN. Wie in unserem Artikel <a href="/ressources/est-ce-que-l-iptv-est-legal" class="text-blue-600 underline font-semibold">über die Legalität</a> erläutert, wird jedoch die Verwendung eines VPNs beim Fernsehen der Sender empfohlen, um die Drosselung (Throttling) durch Internetanbieter zu vermeiden.</p>

      <h3 class="font-bold mt-6 text-xl">Mein Firestick verhindert, dass ich unbekannte Quellen installiere, was tun?</h3>
      <p>Seit den letzten Amazon-Updates ist das Menü "Entwickleroptionen" standardmäßig ausgeblendet. Gehen Sie zu <em>Einstellungen > Mein Fire TV > Info</em> und klicken Sie dann 7 Mal schnell hintereinander auf den Namen Ihres Geräts (z.B. "Fire TV Stick 4K"). Es erscheint die Meldung "Sie sind jetzt Entwickler" und das fehlende Menü wird angezeigt!</p>
    </div>
  `
};
