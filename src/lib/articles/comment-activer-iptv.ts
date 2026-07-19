import { Article, ctaHTML } from './cta';

export const commentActiverIptv: Article = {
  slug: 'comment-activer-iptv-sur-votre-smart-tv-box-android-ou-firestick',
  originalSlug: 'comment-activer-iptv',
  title: "Comment activer IPTV sur votre Smart TV, Box Android ou Firestick",
  language: 'fr',
  description: "Tutoriel complet étape par étape. Découvrez comment activer et configurer facilement votre abonnement IPTV sur Samsung, LG, Android, Apple TV et Firestick en moins de 5 minutes.",
  date: '2026-03-05',
  content: `
    <h2>Introduction : La dernière étape avant le divertissement</h2>
    <p>Vous avez souscrit à un abonnement premium et vous vous demandez maintenant <strong>comment activer l'IPTV</strong> ? Rassurez-vous, c'est la partie la plus simple. Contrairement à une parabole qu'il faut pointer vers un satellite, l'activation de l'IPTV se fait 100% en ligne, sans aucun matériel physique supplémentaire si vous possédez déjà une télévision connectée ou une box multimédia.</p>
    <p>Dans ce guide, nous allons couvrir l'activation de votre service GETIPTV SUISSE (ou tout autre service utilisant les standards M3U / Xtream Codes) sur les appareils les plus populaires du marché. Si vous cherchez plutôt à savoir <a href="/ressources/comment-avoir-iptv" class="text-blue-600 underline font-semibold">comment vous procurer un abonnement IPTV</a>, lisez notre article dédié.</p>

    <h2>Activer l'IPTV sur Smart TV (Samsung Tizen et LG WebOS)</h2>
    <p>Les Smart TV Samsung et LG possèdent leurs propres systèmes d'exploitation (fermés). Vous ne trouverez pas IPTV Smarters Pro officiel sur ces modèles, mais d'excellentes alternatives existent, fonctionnant avec un système d'activation par "Adresse MAC".</p>
    
    <h3>Tutoriel avec l'application "IBO Player" (Recommandé)</h3>
    <p>IBO Player est actuellement l'une des applications les plus fluides pour Smart TV.</p>
    <ol>
      <li>Allumez votre télévision, appuyez sur le bouton "Home" et rendez-vous dans la boutique d'applications (Smart Hub pour Samsung, ou LG Content Store).</li>
      <li>Utilisez la fonction recherche (la petite loupe) et tapez <strong>IBO Player</strong>. Installez l'application.</li>
      <li>Ouvrez l'application. Dès le premier écran, vous verrez s'afficher deux informations cruciales en gros caractères : votre <strong>Device MAC Address</strong> et votre <strong>Device Key</strong>.</li>
      <li><strong>Méthode 1 (Si vous êtes client GETIPTV SUISSE) :</strong> Prenez simplement l'écran en photo avec votre téléphone et envoyez-la à notre support technique via WhatsApp. Nous injecterons votre abonnement à distance en 30 secondes. Redémarrez l'application, et tout apparaîtra !</li>
      <li><strong>Méthode 2 (Manuelle) :</strong> Allez sur le site officiel d'IBO Player depuis votre ordinateur (<em>iboplayer.com/device/login</em>). Entrez votre MAC Address et Key pour vous connecter. Cliquez sur "Add Playlist", nommez-la "GETIPTV", et collez le grand lien URL (le lien M3U) que nous vous avons envoyé par email. Sauvegardez et redémarrez votre TV.</li>
    </ol>
    <p><em>Note : Les applications comme IBO Player, SET IPTV ou Flix IPTV offrent généralement 7 jours d'essai gratuit. Passé ce délai, il faut acheter l'application à vie (environ 8 CHF) directement sur leur site web. C'est indépendant de votre abonnement IPTV.</em></p>

    ${ctaHTML('fr')}

    <h2>Activer l'IPTV sur Box Android, Google TV et Amazon Firestick</h2>
    <p>L'écosystème Android est le roi incontesté de l'IPTV. Les applications sont gratuites, illimitées et extrêmement puissantes.</p>

    <h3>Tutoriel avec l'application gratuite "IPTV Smarters Pro"</h3>
    <p>C'est l'application la plus célèbre au monde. Elle utilise le système de connexion "API Xtream Codes", qui est de loin le plus stable et le plus organisé (catégories parfaites, logos, affiches de films).</p>
    <ol>
      <li><strong>Sur Box Android (Xiaomi, Nvidia Shield...) :</strong> Allez sur le Google Play Store, cherchez "IPTV Smarters Pro" et installez-la.</li>
      <li><strong>Sur Amazon Firestick :</strong> Les applications IPTV étant souvent cachées sur le store Amazon, installez d'abord l'application "Downloader" (disponible officiellement). Ouvrez Downloader, tapez "iptvsmarters.com/smarters.apk" et installez l'application.</li>
      <li>Ouvrez IPTV Smarters Pro. On vous proposera plusieurs méthodes de connexion. Choisissez <strong>"Connexion avec l'API Xtream Codes"</strong> (Log in with Xtream Codes API).</li>
      <li>Vous verrez un écran avec 4 cases à remplir. C'est là que vous utilisez les identifiants reçus par email après votre commande :
        <ul class="mt-2 ml-4">
          <li><strong>Nom de la connexion (Any Name) :</strong> Tapez ce que vous voulez, par exemple "GETIPTV".</li>
          <li><strong>Nom d'utilisateur (Username) :</strong> Entrez la suite de chiffres/lettres fournie.</li>
          <li><strong>Mot de passe (Password) :</strong> Entrez le mot de passe fourni.</li>
          <li><strong>URL du portail (Portal URL) :</strong> Entrez l'adresse de notre serveur (ex: http://serveur-exemple.com:8080).</li>
        </ul>
      </li>
      <li>Cliquez sur le bouton "Ajouter l'utilisateur" (Add User). L'application va télécharger le contenu. C'est prêt !</li>
    </ol>

    <h2>Activer l'IPTV sur Apple (Apple TV, iPhone, iPad)</h2>
    <p>L'écosystème Apple est plus strict, mais d'excellentes applications existent sur l'App Store officiel.</p>
    <ol>
      <li>Ouvrez l'App Store de votre appareil Apple.</li>
      <li>Recherchez et installez <strong>"Smarters Player Lite"</strong> (qui est la version officielle de Smarters pour Apple) ou <strong>"GSE Smart IPTV"</strong>.</li>
      <li>Le processus de configuration est strictement identique à la version Android : choisissez "Xtream Codes API" et entrez vos 4 informations (Nom, Utilisateur, Mot de passe, URL).</li>
    </ol>

    <h2>Foire Aux Questions (FAQ Activation)</h2>
    <div class="faq-section mt-10">
      <h3 class="font-bold mt-6 text-xl">L'application affiche "Login Invalid" ou "Erreur de connexion", que faire ?</h3>
      <p>Dans 99% des cas, c'est une erreur de frappe. Vérifiez scrupuleusement les majuscules et minuscules de votre nom d'utilisateur et mot de passe. Assurez-vous qu'il n'y a pas d'espace vide à la fin. Si vous utilisez l'URL du serveur, n'oubliez pas le "http://" au début et le port à la fin (ex: :8080).</p>

      <h3 class="font-bold mt-6 text-xl">Dois-je refaire cette activation à chaque fois que j'allume ma TV ?</h3>
      <p>Absolument pas ! L'activation ne se fait qu'une seule fois. L'application garde vos identifiants en mémoire. La prochaine fois, vous n'aurez qu'à cliquer sur l'icône de l'application et vos chaînes s'afficheront directement.</p>

      <h3 class="font-bold mt-6 text-xl">Puis-je activer mon abonnement sur deux appareils en même temps ?</h3>
      <p>Vous pouvez <em>configurer</em> l'application sur plusieurs appareils (TV du salon, smartphone, TV de la chambre). Cependant, avec un abonnement standard, vous ne pouvez regarder que sur <strong>un seul écran à la fois</strong>. Si vous allumez le 2ème écran, le premier va couper ou afficher une erreur. Pour regarder sur 2 écrans simultanément, il faut souscrire à l'option "Connexion double".</p>
    </div>
  `
};
