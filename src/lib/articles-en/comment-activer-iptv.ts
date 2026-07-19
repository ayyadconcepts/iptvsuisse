import { Article, ctaHTML } from './cta';

export const commentActiverIptv: Article = {
  slug: 'how-to-activate-iptv-on-your-smart-tv-android-box-or-firestick',
  originalSlug: 'comment-activer-iptv',
  title: "How to activate IPTV on your Smart TV, Android Box, or Firestick",
  language: 'en',
  description: "Complete step-by-step tutorial. Discover how to easily activate and configure your IPTV subscription on Samsung, LG, Android, Apple TV, and Firestick in less than 5 minutes.",
  date: '2026-03-05',
  content: `
    <h2>Introduction: The last step before entertainment</h2>
    <p>You have subscribed to a premium subscription and are now wondering <strong>how to activate IPTV</strong>? Rest assured, it's the easiest part. Unlike a satellite dish that needs to be pointed at a satellite, activating IPTV is done 100% online, with no additional physical hardware if you already own a connected television or a media box.</p>
    <p>In this guide, we will cover the activation of your GETIPTV SUISSE service (or any other service using M3U / Xtream Codes standards) on the most popular devices on the market. If you are instead looking for <a href="/ressources/comment-avoir-iptv" class="text-blue-600 underline font-semibold">how to get an IPTV subscription</a>, read our dedicated article.</p>

    <h2>Activate IPTV on Smart TV (Samsung Tizen and LG WebOS)</h2>
    <p>Samsung and LG Smart TVs have their own (closed) operating systems. You will not find the official IPTV Smarters Pro on these models, but excellent alternatives exist, working with an activation system via "MAC Address".</p>
    
    <h3>Tutorial with the "IBO Player" app (Recommended)</h3>
    <p>IBO Player is currently one of the smoothest applications for Smart TVs.</p>
    <ol>
      <li>Turn on your television, press the "Home" button, and go to the app store (Smart Hub for Samsung, or LG Content Store).</li>
      <li>Use the search function (the little magnifying glass) and type <strong>IBO Player</strong>. Install the application.</li>
      <li>Open the application. Right from the first screen, you will see two crucial pieces of information displayed in large letters: your <strong>Device MAC Address</strong> and your <strong>Device Key</strong>.</li>
      <li><strong>Method 1 (If you are a GETIPTV SUISSE customer):</strong> Simply take a photo of the screen with your phone and send it to our technical support via WhatsApp. We will remotely inject your subscription in 30 seconds. Restart the app, and everything will appear!</li>
      <li><strong>Method 2 (Manual):</strong> Go to the official IBO Player website from your computer (<em>iboplayer.com/device/login</em>). Enter your MAC Address and Key to log in. Click on "Add Playlist", name it "GETIPTV", and paste the long URL link (the M3U link) that we sent you by email. Save and restart your TV.</li>
    </ol>
    <p><em>Note: Apps like IBO Player, SET IPTV, or Flix IPTV usually offer a 7-day free trial. After this period, you have to buy the lifetime app (about 8 CHF) directly on their website. This is independent of your IPTV subscription.</em></p>

    ${ctaHTML('en')}

    <h2>Activate IPTV on Android Box, Google TV, and Amazon Firestick</h2>
    <p>The Android ecosystem is the undisputed king of IPTV. The applications are free, unlimited, and extremely powerful.</p>

    <h3>Tutorial with the free app "IPTV Smarters Pro"</h3>
    <p>This is the most famous app in the world. It uses the "Xtream Codes API" connection system, which is by far the most stable and organized (perfect categories, logos, movie posters).</p>
    <ol>
      <li><strong>On Android Box (Xiaomi, Nvidia Shield...):</strong> Go to the Google Play Store, search for "IPTV Smarters Pro" and install it.</li>
      <li><strong>On Amazon Firestick:</strong> Since IPTV apps are often hidden on the Amazon store, first install the "Downloader" app (officially available). Open Downloader, type "iptvsmarters.com/smarters.apk" and install the application.</li>
      <li>Open IPTV Smarters Pro. You will be offered several connection methods. Choose <strong>"Log in with Xtream Codes API"</strong>.</li>
      <li>You will see a screen with 4 fields to fill in. This is where you use the credentials received by email after your order:
        <ul class="mt-2 ml-4">
          <li><strong>Connection Name (Any Name):</strong> Type whatever you want, for example "GETIPTV".</li>
          <li><strong>Username:</strong> Enter the provided sequence of numbers/letters.</li>
          <li><strong>Password:</strong> Enter the provided password.</li>
          <li><strong>Portal URL:</strong> Enter the address of our server (e.g., http://example-server.com:8080).</li>
        </ul>
      </li>
      <li>Click the "Add User" button. The application will download the content. It's ready!</li>
    </ol>

    <h2>Activate IPTV on Apple (Apple TV, iPhone, iPad)</h2>
    <p>The Apple ecosystem is stricter, but excellent applications exist on the official App Store.</p>
    <ol>
      <li>Open the App Store on your Apple device.</li>
      <li>Search for and install <strong>"Smarters Player Lite"</strong> (which is the official version of Smarters for Apple) or <strong>"GSE Smart IPTV"</strong>.</li>
      <li>The setup process is strictly identical to the Android version: choose "Xtream Codes API" and enter your 4 details (Name, User, Password, URL).</li>
    </ol>

    <h2>Frequently Asked Questions (Activation FAQ)</h2>
    <div class="faq-section mt-10">
      <h3 class="font-bold mt-6 text-xl">The app displays "Login Invalid" or "Connection error", what should I do?</h3>
      <p>In 99% of cases, it's a typo. Scrupulously check the upper and lower case of your username and password. Make sure there is no empty space at the end. If you use the server URL, don't forget the "http://" at the beginning and the port at the end (e.g., :8080).</p>

      <h3 class="font-bold mt-6 text-xl">Do I have to redo this activation every time I turn on my TV?</h3>
      <p>Absolutely not! The activation is done only once. The application keeps your credentials in memory. The next time, you will just have to click on the app icon and your channels will be displayed directly.</p>

      <h3 class="font-bold mt-6 text-xl">Can I activate my subscription on two devices at the same time?</h3>
      <p>You can <em>configure</em> the application on multiple devices (living room TV, smartphone, bedroom TV). However, with a standard subscription, you can only watch on <strong>one screen at a time</strong>. If you turn on the 2nd screen, the first one will cut off or display an error. To watch on 2 screens simultaneously, you must subscribe to the "Double Connection" option.</p>
    </div>
  `
};
