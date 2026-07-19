import { Article, ctaHTML } from './cta';

export const howToAddIptvChannelsToDreambox: Article = {
  slug: 'the-enigma2-tutorial-for-dreambox-in-english',
  originalSlug: 'how-to-add-iptv-channels-to-dreambox',
  title: "The Enigma2 tutorial for Dreambox in English (Complete Guide)",
  language: 'en',
  description: "If you are looking for 'How to add IPTV channels to Dreambox', discover our English tutorial to add and configure IPTV channels on your Enigma2 satellite receiver (Vu+, Dreambox).",
  date: '2026-03-08',
  content: `
    <h2>Introduction: Dreambox and Enigma2, the kings of satellite</h2>
    <p>For many years, satellite receivers running on the <strong>Enigma2</strong> Linux operating system (like the famous Dreambox, Vu+, or Zgemma brands) have been the absolute benchmarks for TV reception. If you are typing "<em>How to add IPTV channels to Dreambox</em>" on the internet today, it's because you have understood that these super-powerful machines are not limited to satellite: they are also fantastic for handling IPTV streams via the Internet.</p>
    <p>This comprehensive guide will show you how to elegantly integrate thousands of channels from <a href="/#offres" class="text-blue-600 underline font-semibold">your IPTV subscription</a> directly into your decoder's native "bouquets" (favorites), exactly as if they were classic satellite channels.</p>

    <h2>Prerequisites before you begin</h2>
    <p>Unlike a simple app on a Smart TV, integration on a Dreambox requires some basic computer knowledge. Here is what you need:</p>
    <ul>
      <li>Your Dreambox / Vu+ receiver turned on and connected to your local internet router (preferably via an Ethernet cable for optimal stability).</li>
      <li>A computer connected to the same Wi-Fi/Ethernet network.</li>
      <li>A free SSH/Telnet client software, like <strong>PuTTY</strong> (on Windows) or the native Terminal (on Mac).</li>
      <li><strong>The auto-installer script ("wget" command)</strong>. This script is sent to you by your IPTV provider when you subscribe. It looks like a long line of code starting with <code>wget -O /etc/enigma2/iptv.sh...</code></li>
    </ul>

    ${ctaHTML('en')}

    <h2>Method 1: Installation via the Auto-Installer script (Recommended)</h2>
    <p>This is the fastest, cleanest, and most commonly used method by professionals. The script will automatically download the channel list and arrange them in your decoder's bouquets.</p>

    <h3>Step 1: Find the IP address of your Dreambox</h3>
    <p>Go into your decoder's menu with the remote control: <em>Menu > Information > Network</em> (or Menu > Setup > System > Network). Write down the IP address displayed (e.g., 192.168.1.50).</p>

    <h3>Step 2: Connect via PuTTY</h3>
    <ol>
      <li>Open the PuTTY software on your computer.</li>
      <li>In the "Host Name (or IP address)" field, type your Dreambox's IP address (e.g., 192.168.1.50).</li>
      <li>Check the "Telnet" (port 23) or "SSH" (port 22) protocol. Click <strong>Open</strong>.</li>
      <li>A black window (console) will open. When asked "login as:", type <code>root</code> and press Enter. By default, there is no password, or the password is <code>dreambox</code>.</li>
    </ol>

    <h3>Step 3: Run the installation script</h3>
    <p>Now that you are connected inside the "brain" of your Dreambox:</p>
    <ol>
      <li>Right-click in the black PuTTY window to <strong>paste the wget script</strong> you received from us.</li>
      <li>Press <strong>Enter</strong>.</li>
      <li>The download will start, and you will see lines of text scroll by. The operation takes between 10 seconds and 1 minute depending on the size of the subscription.</li>
      <li>Once completed, the console will display that your Dreambox will restart automatically. (If it does not restart, type <code>reboot</code> and press Enter).</li>
    </ol>
    <p>Congratulations! Once the machine has turned back on, press the "Favorites" (Bouquets) button on your remote control. You will see new folders appear containing all your IPTV channels, sorted by country, ready to be watched!</p>

    <h2>Method 2: Using the "XStreamity" or "XCPlugin" plugin</h2>
    <p>If you prefer to have a dedicated "Netflix" style interface separate from your satellite channels, using a plugin (extension) is an excellent idea. The <strong>XStreamity</strong> plugin is currently the best for Enigma2.</p>
    <ol>
      <li>From your Dreambox menu, go to <em>Plugins > Download plugins (green button) > Extensions</em> and install <strong>XStreamity</strong>.</li>
      <li>Open the plugin. There, you must insert your server URL, your username, and your password (the famous Xtream API codes).</li>
      <li>You will then be able to navigate a beautiful interface with VODs, movie posters, and the TV guide, just as if you were on an Android box! To learn more about the other systems, read our <a href="/ressources/how-to-install-iptv" class="text-blue-600 underline font-semibold">multi-platform installation guide</a>.</li>
    </ol>

    <h2>Enigma2 Frequently Asked Questions (FAQ)</h2>
    <div class="faq-section mt-10">
      <h3 class="font-bold mt-6 text-xl">Does IPTV on Dreambox allow you to have the EPG (TV Guide)?</h3>
      <p>Absolutely. If you use the wget script method, the EPG is usually not native. You must install an additional plugin named <strong>EPGImport</strong>, and add the "XMLTV" URL provided in your subscription to it. The decoder will then automatically download the TV guide every morning.</p>

      <h3 class="font-bold mt-6 text-xl">Is the picture quality better on Dreambox than on a Smart TV?</h3>
      <p>Vu+ and Dreambox receivers (especially recent 4K models) have extremely powerful video processors (hardware tuners/decoders). The picture (color sharpness, contrast) is often judged to be far superior by purists compared to an app integrated into a classic television (the famous Enigma2 "Upscaling").</p>

      <h3 class="font-bold mt-6 text-xl">Can I record an IPTV channel on my Dreambox's hard drive?</h3>
      <p>Yes. Because the IPTV channels are added to your native bouquets, your remote control's PVR (Recording) function works perfectly. You can program a recording of an IPTV channel onto your internal hard drive in the exact same way you would for a satellite channel.</p>
    </div>
  `
};
