import { Article, ctaHTML } from './cta';

export const howToAddIptvChannelsToDreambox: Article = {
  slug: 'das-enigma2-tutorial-fur-dreambox-auf-deutsch',
  originalSlug: 'how-to-add-iptv-channels-to-dreambox',
  title: "Das Enigma2-Tutorial für Dreambox auf Deutsch (Kompletter Leitfaden)",
  language: 'de',
  description: "Wenn Sie nach 'How to add IPTV channels to Dreambox' suchen, entdecken Sie unser deutschsprachiges Tutorial zum Hinzufügen und Konfigurieren von IPTV-Kanälen auf Ihrem Enigma2-Satellitenreceiver (Vu+, Dreambox).",
  date: '2026-03-08',
  content: `
    <h2>Einführung: Dreambox und Enigma2, die Könige des Satelliten</h2>
    <p>Viele Jahre lang waren Satellitenreceiver, die mit dem Linux-Betriebssystem <strong>Enigma2</strong> laufen (wie die berühmten Marken Dreambox, Vu+ oder Zgemma), die absolute Referenz für den Fernsehempfang. Wenn Sie heute im Internet nach "<em>How to add IPTV channels to Dreambox</em>" suchen, dann deshalb, weil Sie verstanden haben, dass diese leistungsstarken Maschinen sich nicht auf Satelliten beschränken: Sie eignen sich auch hervorragend für die Verwaltung von IPTV-Streams über das Internet.</p>
    <p>Dieser umfassende Leitfaden zeigt Ihnen, wie Sie Tausende von Sendern aus <a href="/#offres" class="text-blue-600 underline font-semibold">Ihrem IPTV-Abonnement</a> elegant direkt in die nativen "Bouquets" (Favoriten) Ihres Receivers integrieren, genau so, als wären es herkömmliche Satellitensender.</p>

    <h2>Voraussetzungen, bevor Sie beginnen</h2>
    <p>Im Gegensatz zu einer einfachen App auf einem Smart TV erfordert die Integration in die Dreambox einige grundlegende Computerkenntnisse. Folgendes benötigen Sie:</p>
    <ul>
      <li>Ihren Dreambox / Vu+-Receiver, eingeschaltet und mit Ihrem lokalen Internetrouter verbunden (vorzugsweise über ein Ethernet-Kabel für optimale Stabilität).</li>
      <li>Einen Computer, der mit demselben Wi-Fi-/Ethernet-Netzwerk verbunden ist.</li>
      <li>Eine kostenlose SSH/Telnet-Client-Software wie <strong>PuTTY</strong> (unter Windows) oder das native Terminal (auf einem Mac).</li>
      <li><strong>Das Auto-Installer-Skript ("wget"-Befehl)</strong>. Dieses Skript wird Ihnen von Ihrem IPTV-Anbieter zugesandt, wenn Sie ein Abonnement abschließen. Es sieht aus wie eine lange Codezeile, die mit <code>wget -O /etc/enigma2/iptv.sh...</code> beginnt.</li>
    </ul>

    ${ctaHTML('de')}

    <h2>Methode 1: Installation über das Auto-Installer-Skript (Empfohlen)</h2>
    <p>Dies ist die schnellste, sauberste und am häufigsten von Profis verwendete Methode. Das Skript lädt automatisch die Senderliste herunter und sortiert sie in die Bouquets Ihres Receivers.</p>

    <h3>Schritt 1: Finden Sie die IP-Adresse Ihrer Dreambox</h3>
    <p>Gehen Sie mit der Fernbedienung in das Menü Ihres Receivers: <em>Menü > Informationen > Netzwerk</em> (oder Menü > Einstellungen > System > Netzwerk). Notieren Sie sich die angezeigte IP-Adresse (z. B. 192.168.1.50).</p>

    <h3>Schritt 2: Mit PuTTY verbinden</h3>
    <ol>
      <li>Öffnen Sie die PuTTY-Software auf Ihrem Computer.</li>
      <li>Geben Sie in das Feld "Host Name (or IP address)" die IP-Adresse Ihrer Dreambox ein (z. B. 192.168.1.50).</li>
      <li>Aktivieren Sie das Protokoll "Telnet" (Port 23) oder "SSH" (Port 22). Klicken Sie auf <strong>Open</strong>.</li>
      <li>Ein schwarzes Fenster (Konsole) öffnet sich. Wenn Sie nach "login as:" gefragt werden, tippen Sie <code>root</code> und drücken Sie die Eingabetaste. Standardmäßig gibt es kein Passwort, oder das Passwort lautet <code>dreambox</code>.</li>
    </ol>

    <h3>Schritt 3: Führen Sie das Installationsskript aus</h3>
    <p>Jetzt, da Sie mit dem "Gehirn" Ihrer Dreambox verbunden sind:</p>
    <ol>
      <li>Klicken Sie mit der rechten Maustaste in das schwarze PuTTY-Fenster, um das <strong>wget-Skript</strong>, das Sie von uns erhalten haben, einzufügen.</li>
      <li>Drücken Sie die <strong>Eingabetaste</strong>.</li>
      <li>Der Download beginnt und Sie sehen Textzeilen durchlaufen. Der Vorgang dauert je nach Größe des Abonnements zwischen 10 Sekunden und 1 Minute.</li>
      <li>Sobald Sie fertig sind, wird auf der Konsole angezeigt, dass Ihre Dreambox automatisch neu gestartet wird. (Wenn sie nicht neu startet, geben Sie <code>reboot</code> ein und drücken Sie die Eingabetaste).</li>
    </ol>
    <p>Herzlichen Glückwunsch! Wenn die Maschine wieder eingeschaltet ist, drücken Sie die Taste "Favoriten" (Bouquets) auf Ihrer Fernbedienung. Sie werden neue Ordner sehen, die alle Ihre IPTV-Sender enthalten, sortiert nach Land, bereit zum Anschauen!</p>

    <h2>Methode 2: Verwenden des "XStreamity"- oder "XCPlugin"-Plugins</h2>
    <p>Wenn Sie lieber eine dedizierte Benutzeroberfläche im "Netflix"-Stil haben möchten, die von Ihren Satellitensendern getrennt ist, ist die Verwendung eines Plugins (Erweiterung) eine hervorragende Idee. Das <strong>XStreamity</strong>-Plugin ist derzeit das beste für Enigma2.</p>
    <ol>
      <li>Gehen Sie im Menü Ihrer Dreambox auf <em>Plugins > Plugins herunterladen (grüne Taste) > Extensions</em> und installieren Sie <strong>XStreamity</strong>.</li>
      <li>Öffnen Sie das Plugin. Dort müssen Sie Ihre Server-URL, Ihren Benutzernamen und Ihr Passwort eingeben (die berühmten Xtream API-Codes).</li>
      <li>Sie können dann durch eine schöne Benutzeroberfläche mit VODs, Filmcovern und dem TV-Guide navigieren, als wären Sie auf einer Android-Box! Um mehr über die anderen Systeme zu erfahren, lesen Sie unseren <a href="/ressources/how-to-install-iptv" class="text-blue-600 underline font-semibold">plattformübergreifenden Installationsleitfaden</a>.</li>
    </ol>

    <h2>Enigma2 Häufig gestellte Fragen (FAQ)</h2>
    <div class="faq-section mt-10">
      <h3 class="font-bold mt-6 text-xl">Ist der EPG (TV-Guide) bei IPTV auf Dreambox verfügbar?</h3>
      <p>Absolut. Wenn Sie die wget-Skriptmethode verwenden, ist der EPG normalerweise nicht nativ. Sie müssen ein zusätzliches Plugin namens <strong>EPGImport</strong> installieren und die in Ihrem Abonnement angegebene "XMLTV"-URL hinzufügen. Der Receiver lädt den TV-Guide dann jeden Morgen automatisch herunter.</p>

      <h3 class="font-bold mt-6 text-xl">Ist die Bildqualität auf der Dreambox besser als auf einem Smart TV?</h3>
      <p>Vu+- und Dreambox-Receiver (insbesondere aktuelle 4K-Modelle) verfügen über extrem leistungsstarke Videoprozessoren (Hardware-Tuner/-Decoder). Das Bild (Farbgebung, Kontrast) wird von Puristen im Vergleich zu einer in einen klassischen Fernseher integrierten App oft als weitaus überlegen beurteilt (das berühmte Enigma2-"Upscaling").</p>

      <h3 class="font-bold mt-6 text-xl">Kann ich einen IPTV-Sender auf der Festplatte meiner Dreambox aufnehmen?</h3>
      <p>Ja. Da die IPTV-Sender zu Ihren nativen Bouquets hinzugefügt werden, funktioniert die PVR-Funktion (Aufnahme) Ihrer Fernbedienung perfekt. Sie können die Aufnahme eines IPTV-Senders auf Ihrer internen Festplatte auf die gleiche Weise programmieren, wie Sie es bei einem Satellitensender tun würden.</p>
    </div>
  `
};
