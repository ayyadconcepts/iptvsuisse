import { Article, ctaHTML } from './cta';

export const howToInstallIptv: Article = {
  slug: 'the-complete-iptv-installation-guide',
  originalSlug: 'how-to-install-iptv',
  title: "The complete IPTV installation guide (All platforms)",
  language: 'en',
  description: "If you're wondering 'how to install IPTV', this step-by-step guide shows you how to easily install an IPTV subscription on Firestick, Smart TV, Android, iOS, and Windows in less than 5 minutes.",
  date: '2026-03-10',
  content: `
    <h2>Introduction to IPTV Installation</h2>
    <p>Have you typed "<strong>How to install IPTV</strong>" into Google and been overwhelmed by complicated technical tutorials in English? Rest assured, installing IPTV today has become a breeze. You don't need to be a hacker or "jailbreak" your devices.</p>
    <p>This guide is the reference for installing a <a href="/#offres" class="text-blue-600 underline font-semibold">premium subscription (like GETIPTV SUISSE)</a> on absolutely all platforms on the market. If you are just looking to <a href="/ressources/comment-activer-iptv" class="text-blue-600 underline font-semibold">activate an already existing subscription</a>, check out our activation guide.</p>

    <h2>1. Install IPTV on Amazon Fire TV Stick (Firestick)</h2>
    <p>The Amazon Firestick is arguably the best affordable streaming device. However, the IPTV Smarters Pro app is not always available in the official Amazon store. Here is the foolproof method ("sideloading"):</p>
    <ol>
      <li><strong>Prepare the Firestick:</strong> Go to <em>Settings</em> (the gear icon) > <em>My Fire TV</em> > <em>Developer Options</em>. Click on <em>Apps from Unknown Sources</em> and turn it to "On". (If you don't see the developer options, click 7 times on the "About" line to make them appear).</li>
      <li><strong>Install Downloader:</strong> Return to the home screen, go to the search (magnifying glass), and type <strong>Downloader</strong> (the app with the orange icon). Download and open this application.</li>
      <li><strong>Download the IPTV App:</strong> In Downloader, type the direct URL to download the app of your choice. For example, for IPTV Smarters Pro, type: <code>iptvsmarters.com/smarters.apk</code>. Click <em>Go</em>.</li>
      <li><strong>Install:</strong> The download will begin. Once finished, click on "Install". Open the app and log in with your Xtream Codes credentials.</li>
    </ol>

    ${ctaHTML('en')}

    <h2>2. Install IPTV on Smart TV (Samsung & LG)</h2>
    <p>On connected televisions, you can only use the applications available in the manufacturer's official store.</p>
    <ol>
      <li>Turn on your television and open the Smart Hub (Samsung) or the LG Content Store.</li>
      <li>Search for an IPTV player application. We highly recommend <strong>IBO Player</strong>, <strong>Flix IPTV</strong>, or <strong>SET IPTV</strong>. (To help you choose, read our <a href="/ressources/guide-ultime-players-apps-iptv" class="text-blue-600 underline font-semibold">comparison of IPTV players</a>).</li>
      <li>Install the app and launch it. A screen will display your MAC address. Use this address on the app's website to link your playlist (the M3U link) that we provided you.</li>
    </ol>

    <h2>3. Install IPTV on Android TV Box (Xiaomi, Nvidia Shield...)</h2>
    <p>This is the most permissive and simplest ecosystem.</p>
    <ol>
      <li>Open the <strong>Google Play Store</strong> application directly on your TV.</li>
      <li>Search for the app of your choice. The two absolute leaders are <strong>TiviMate</strong> and <strong>IPTV Smarters Pro</strong>.</li>
      <li>Install the app, open it, select "Log in with Xtream Codes API", and insert your Username, Password, and Portal URL.</li>
    </ol>

    <h2>4. Install IPTV on Apple (iPhone, iPad, Apple TV)</h2>
    <p>Apple is very strict about its app store, but several excellent official solutions exist.</p>
    <ol>
      <li>Open the <strong>App Store</strong>.</li>
      <li>Search for <strong>Smarters Player Lite</strong> (the official Apple version of Smarters) or <strong>iPlayTV</strong> (paid but excellent for Apple TV).</li>
      <li>Download, launch, and log in with your Xtream Codes credentials.</li>
    </ol>

    <h2>5. Install IPTV on Computer (Windows / Mac)</h2>
    <p>If you want to watch television on your laptop while traveling, it's very simple.</p>
    <ul>
      <li><strong>On Windows:</strong> Download the official "IPTV Smarters Pro for Windows" software from their site (iptvsmarters.com). The interface is identical to that on phones.</li>
      <li><strong>On Mac:</strong> You can also use IPTV Smarters, or use the famous <strong>VLC Media Player</strong> software. In VLC, go to <em>Media > Open Network Stream</em>, and paste your M3U link directly. The entire channel list will appear in the VLC playlist.</li>
    </ul>

    <h2>Frequently Asked Questions (Installation FAQ)</h2>
    <div class="faq-section mt-10">
      <h3 class="font-bold mt-6 text-xl">Does the installation void my television's warranty?</h3>
      <p>Absolutely not. You are not modifying your television's software, you are only installing a video playback application, in the exact same way you would install Netflix or YouTube.</p>

      <h3 class="font-bold mt-6 text-xl">Do I need to use a VPN during installation?</h3>
      <p>Installing apps (Downloader, IBO Player, etc.) requires no VPN. However, as explained in our article <a href="/ressources/est-ce-que-l-iptv-est-legal" class="text-blue-600 underline font-semibold">on legality</a>, using a VPN while watching the channels is recommended to avoid throttling by internet providers.</p>

      <h3 class="font-bold mt-6 text-xl">My Firestick prevents me from installing from unknown sources, what should I do?</h3>
      <p>Since the latest Amazon updates, the "Developer Options" menu is hidden by default. Go to <em>Settings > My Fire TV > About</em>, then quickly click 7 times on the name of your device (e.g., "Fire TV Stick 4K"). A message will display "You are now a developer", and the missing menu will appear!</p>
    </div>
  `
};
