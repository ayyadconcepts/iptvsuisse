import { Article, ctaHTML } from './cta';

export const whatIsIptv: Article = {
  slug: 'what-is-iptv-the-ultimate-guide-to-internet-television',
  originalSlug: 'what-is-iptv',
  title: "What is IPTV? The Ultimate Guide to Internet Television",
  language: 'en',
  description: "You hear about IPTV everywhere and wonder 'What is IPTV'? Discover the technical workings, benefits, legality, and how to install it at home.",
  date: '2026-03-12',
  content: `
    <h2>Introduction: What exactly is IPTV?</h2>
    <p>The question "<strong>What is IPTV</strong>" is one of the most frequent search engine queries today. IPTV, which stands for <strong>Internet Protocol Television</strong>, is a revolutionary technology that transforms the way we consume media.</p>
    <p>Unlike traditional broadcasting methods (antenna, satellite dish, or cable), IPTV uses the internet network (your Wi-Fi or Ethernet connection) to transmit television signals. This means your television is no longer dependent on a terrestrial signal, but on an internet data stream, exactly like when you browse a website or watch a video on YouTube.</p>

    <h2>The History and Evolution of Television</h2>
    <p>To fully understand the magnitude of the IPTV revolution, we must look back:</p>
    <ul>
      <li><strong>The 50s - 90s: The Analog and Terrestrial Era.</strong> Television required massive antennas on roofs. Channels were limited to a handful and often suffered from weather interference.</li>
      <li><strong>The 2000s: Satellite and Cable.</strong> The arrival of digital TV allowed channels to multiply into the hundreds, but required the costly installation of satellite dishes and proprietary decoders provided by operators.</li>
      <li><strong>Today: The IPTV Era.</strong> Everything goes through your internet box. No more physical installations on the roof. As long as you have a quality internet connection, you have access to worldwide television.</li>
    </ul>

    <h2>How does IPTV work technically?</h2>
    <p>The magic of IPTV lies in its network architecture. In a classic broadcast, programs are continuously sent to everyone at the same time (Broadcast). With IPTV, it's <strong>on-demand streaming (Unicast or Multicast)</strong>.</p>
    <p>In practice, the content remains stored on your provider's servers (like <a href="/">GETIPTV SUISSE</a>). When you switch to a channel or start a movie, your device sends a specific request to the server, which in return sends you compressed data packets (usually in H.264 or HEVC/H.265 format). Your IPTV application then decodes these packets to display the image on your screen with minimal delay.</p>

    ${ctaHTML('en')}

    <h2>The Different Types of IPTV Services</h2>
    <p>IPTV is not just one thing. It is divided into three main categories of services:</p>
    <h3>1. Video on Demand (VOD)</h3>
    <p>This is the most well-known format thanks to giants like Netflix, Amazon Prime, or Disney+. The content (movies, series, documentaries) is stored on servers and you can start, pause, or fast-forward it at any time.</p>
    
    <h3>2. Catch-up Television (Time-shifted Media / Replay)</h3>
    <p>Missed the 8 PM news? No problem. This system allows you to watch programs that have already been broadcast in the last 24 to 48 hours. This is the principle of "Replay".</p>
    
    <h3>3. Live IPTV</h3>
    <p>This is the core of our business at GETIPTV SUISSE. It involves the real-time transmission of classic television channels, live football matches, and global events. The only difference with satellite is the transmission channel: the Internet.</p>

    <h2>Pros and Cons of IPTV</h2>
    <h3>The Huge Advantages</h3>
    <ul>
      <li><strong>Unlimited Choice:</strong> A good IPTV subscription can offer you over 20,000 channels from around the world and tens of thousands of movies and series, compared to about a hundred with a classic cable subscription.</li>
      <li><strong>Total Flexibility:</strong> IPTV is not tied to a physical box. You can watch on your Smart TV in the living room, continue on your smartphone on the train, and finish on your tablet in bed.</li>
      <li><strong>The Price:</strong> Historically, subscribing to all satellite packages (sport, movies, documentaries) cost more than 100 CHF per month. IPTV brings all this together for a fraction of the price.</li>
    </ul>

    <h3>The Disadvantages (and how to avoid them)</h3>
    <ul>
      <li><strong>Dependence on Internet:</strong> If your internet connection drops, the television drops. It is recommended to have a fiber optic connection (minimum VDSL) with at least 20 Mbps to enjoy 4K without interruptions.</li>
      <li><strong>Choosing the Provider:</strong> The market is full of low-quality providers whose servers "saturate" on big match nights. That's why we have invested massively in high-end dedicated servers to guarantee 99.9% stability.</li>
    </ul>

    <h2>Is IPTV legal?</h2>
    <p>This is a recurring question. The short answer is: <strong>The technology is 100% legal</strong>. Just like the HTTP protocol that allows you to read this text, the IPTV protocol is neutral. It's how it's used that determines legality.</p>
    <p>In Switzerland, the Copyright Act (Article 19) has a unique feature in Europe: <strong>the streaming (consumption) of protected works for strictly private use is not penalized</strong>. This means a Swiss end-user watching IPTV in their living room risks no fine, unlike in neighboring countries. (To learn more, check our <a href="/ressources/est-ce-que-l-iptv-est-legal">detailed article on the legality of IPTV in Switzerland</a>).</p>

    <h2>Frequently Asked Questions (FAQ)</h2>
    <div class="faq-section mt-10">
      <h3 class="font-bold mt-6 text-xl">What internet speed is needed for IPTV?</h3>
      <p>For basic SD/HD quality, 10 Mbps is enough. For uncompressed Full HD, count on 20 Mbps. For 4K UHD channels and movies, a stable connection of 50 Mbps is recommended.</p>
      
      <h3 class="font-bold mt-6 text-xl">Can I watch IPTV on my old television?</h3>
      <p>Yes, even if your television is not "Smart". You just need to buy a small Android Box (like the Xiaomi Mi Box), an Apple TV, or an Amazon Firestick, plug it into your TV via HDMI, and connect it to your Wi-Fi.</p>

      <h3 class="font-bold mt-6 text-xl">Should I use a VPN?</h3>
      <p>Although not mandatory in Switzerland from a legal standpoint, using a VPN can be very useful if your internet service provider (like Swisscom or Sunrise) practices bandwidth throttling on match nights. The VPN encrypts your traffic and prevents throttling.</p>
    </div>
  `
};
