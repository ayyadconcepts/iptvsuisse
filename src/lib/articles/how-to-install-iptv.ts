import { Article, ctaHTML } from './cta';

export const howToInstallIptv: Article = {
  slug: 'le-guide-dinstallation-iptv-complet',
  originalSlug: 'how-to-install-iptv',
  title: "Le guide d'installation IPTV complet (Toutes plateformes)",
  language: 'fr',
  description: "Si vous vous demandez 'how to install IPTV', ce guide vous montre pas à pas comment installer facilement un abonnement IPTV sur Firestick, Smart TV, Android, iOS et Windows en moins de 5 minutes.",
  date: '2026-03-10',
  content: `
    <h2>Introduction à l'installation IPTV</h2>
    <p>Vous avez tapé "<strong>How to install IPTV</strong>" sur Google et vous êtes submergé par des tutoriels techniques compliqués en anglais ? Rassurez-vous, installer l'IPTV aujourd'hui est devenu un jeu d'enfant. Vous n'avez pas besoin d'être un hacker ni de "jailbreaker" vos appareils.</p>
    <p>Ce guide est la référence francophone pour installer un <a href="/#offres" class="text-blue-600 underline font-semibold">abonnement premium (comme GETIPTV SUISSE)</a> sur absolument toutes les plateformes du marché. Si vous cherchez juste à <a href="/ressources/comment-activer-iptv" class="text-blue-600 underline font-semibold">activer un abonnement déjà existant</a>, consultez notre guide d'activation.</p>

    <h2>1. Installer l'IPTV sur Amazon Fire TV Stick (Firestick)</h2>
    <p>Le Firestick d'Amazon est sans doute le meilleur appareil abordable pour le streaming. Cependant, l'application IPTV Smarters Pro n'est pas toujours disponible dans la boutique officielle d'Amazon. Voici la méthode infaillible (le "sideloading") :</p>
    <ol>
      <li><strong>Préparer le Firestick :</strong> Allez dans <em>Paramètres</em> (l'engrenage) > <em>Ma Fire TV</em> > <em>Options pour les développeurs</em>. Cliquez sur <em>Applications de sources inconnues</em> et mettez sur "Activé". (Si vous ne voyez pas les options développeurs, cliquez 7 fois sur la ligne "À propos" pour les faire apparaître).</li>
      <li><strong>Installer Downloader :</strong> Retournez à l'écran d'accueil, allez dans la recherche (la loupe) et tapez <strong>Downloader</strong> (l'application avec l'icône orange). Téléchargez et ouvrez cette application.</li>
      <li><strong>Télécharger l'application IPTV :</strong> Dans Downloader, tapez l'URL directe pour télécharger l'application de votre choix. Par exemple, pour IPTV Smarters Pro, tapez : <code>iptvsmarters.com/smarters.apk</code>. Cliquez sur <em>Go</em>.</li>
      <li><strong>Installer :</strong> Le téléchargement se lance. Une fois terminé, cliquez sur "Installer". Ouvrez l'application et connectez-vous avec vos identifiants Xtream Codes.</li>
    </ol>

    ${ctaHTML('fr')}

    <h2>2. Installer l'IPTV sur Smart TV (Samsung & LG)</h2>
    <p>Sur les télévisions connectées, vous ne pouvez utiliser que les applications disponibles dans la boutique officielle du fabricant.</p>
    <ol>
      <li>Allumez votre télévision et ouvrez le Smart Hub (Samsung) ou le LG Content Store.</li>
      <li>Recherchez une application de lecture IPTV. Nous recommandons vivement <strong>IBO Player</strong>, <strong>Flix IPTV</strong> ou <strong>SET IPTV</strong>. (Pour vous aider à choisir, lisez notre <a href="/ressources/guide-ultime-players-apps-iptv" class="text-blue-600 underline font-semibold">comparatif des players IPTV</a>).</li>
      <li>Installez l'application et lancez-la. Un écran affichera votre adresse MAC. Utilisez cette adresse sur le site web de l'application pour lier votre playlist (le lien M3U) que nous vous avons fourni.</li>
    </ol>

    <h2>3. Installer l'IPTV sur Box Android TV (Xiaomi, Nvidia Shield...)</h2>
    <p>C'est l'écosystème le plus permissif et le plus simple.</p>
    <ol>
      <li>Ouvrez l'application <strong>Google Play Store</strong> directement sur votre téléviseur.</li>
      <li>Recherchez l'application de votre choix. Les deux leaders absolus sont <strong>TiviMate</strong> et <strong>IPTV Smarters Pro</strong>.</li>
      <li>Installez l'application, ouvrez-la, sélectionnez "Connexion API Xtream Codes" et insérez votre Nom d'utilisateur, Mot de passe et URL de portail.</li>
    </ol>

    <h2>4. Installer l'IPTV sur Apple (iPhone, iPad, Apple TV)</h2>
    <p>Apple est très strict sur sa boutique d'applications, mais plusieurs excellentes solutions existent officiellement.</p>
    <ol>
      <li>Ouvrez l'<strong>App Store</strong>.</li>
      <li>Recherchez <strong>Smarters Player Lite</strong> (la version Apple officielle de Smarters) ou <strong>iPlayTV</strong> (payant mais excellent pour Apple TV).</li>
      <li>Téléchargez, lancez, et connectez-vous avec vos identifiants Xtream Codes.</li>
    </ol>

    <h2>5. Installer l'IPTV sur Ordinateur (Windows / Mac)</h2>
    <p>Si vous souhaitez regarder la télévision sur votre ordinateur portable en voyageant, c'est très simple.</p>
    <ul>
      <li><strong>Sur Windows :</strong> Téléchargez le logiciel officiel "IPTV Smarters Pro for Windows" depuis leur site (iptvsmarters.com). L'interface est identique à celle des téléphones.</li>
      <li><strong>Sur Mac :</strong> Vous pouvez également utiliser IPTV Smarters, ou bien utiliser le fameux logiciel <strong>VLC Media Player</strong>. Dans VLC, allez dans <em>Média > Ouvrir un flux réseau</em>, et collez directement votre lien M3U. Toute la liste des chaînes s'affichera dans la playlist de VLC.</li>
    </ul>

    <h2>Foire Aux Questions (FAQ Installation)</h2>
    <div class="faq-section mt-10">
      <h3 class="font-bold mt-6 text-xl">L'installation annule-t-elle la garantie de ma télévision ?</h3>
      <p>Absolument pas. Vous ne modifiez pas le logiciel de votre télévision, vous ne faites qu'installer une application de lecture vidéo, de la même manière que vous installeriez Netflix ou YouTube.</p>

      <h3 class="font-bold mt-6 text-xl">Dois-je utiliser un VPN pendant l'installation ?</h3>
      <p>L'installation des applications (Downloader, IBO Player, etc.) ne nécessite aucun VPN. En revanche, comme expliqué dans notre article <a href="/ressources/est-ce-que-l-iptv-est-legal" class="text-blue-600 underline font-semibold">sur la légalité</a>, l'utilisation d'un VPN pendant le visionnage des chaînes est recommandée pour éviter le bridage (throttling) des opérateurs internet.</p>

      <h3 class="font-bold mt-6 text-xl">Mon Firestick m'empêche d'installer de sources inconnues, que faire ?</h3>
      <p>Depuis les dernières mises à jour Amazon, le menu "Options pour les développeurs" est caché par défaut. Allez dans <em>Paramètres > Ma Fire TV > À propos</em>, puis cliquez 7 fois rapidement sur le nom de votre appareil (ex: "Fire TV Stick 4K"). Un message affichera "Vous êtes maintenant un développeur", et le menu manquant apparaîtra !</p>
    </div>
  `
};
