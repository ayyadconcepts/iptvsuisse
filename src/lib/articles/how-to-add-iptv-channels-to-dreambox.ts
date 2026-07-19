import { Article, ctaHTML } from './cta';

export const howToAddIptvChannelsToDreambox: Article = {
  slug: 'le-tutoriel-enigma2-pour-dreambox-en-francais',
  originalSlug: 'how-to-add-iptv-channels-to-dreambox',
  title: "Le tutoriel Enigma2 pour Dreambox en Français (Guide Complet)",
  language: 'fr',
  description: "Si vous cherchez 'How to add IPTV channels to Dreambox', découvrez notre tutoriel francophone pour ajouter et configurer des chaînes IPTV sur votre récepteur satellite Enigma2 (Vu+, Dreambox).",
  date: '2026-03-08',
  content: `
    <h2>Introduction : Dreambox et Enigma2, les rois du satellite</h2>
    <p>Pendant de nombreuses années, les récepteurs satellites fonctionnant sous le système d'exploitation Linux <strong>Enigma2</strong> (comme les célèbres marques Dreambox, Vu+, ou Zgemma) ont été les références absolues pour capter la télévision. Si vous tapez aujourd'hui "<em>How to add IPTV channels to Dreambox</em>" sur internet, c'est parce que vous avez compris que ces machines surpuissantes ne se limitent pas au satellite : elles sont également fantastiques pour gérer des flux IPTV via Internet.</p>
    <p>Ce guide complet va vous montrer comment intégrer élégamment des milliers de chaînes de <a href="/#offres" class="text-blue-600 underline font-semibold">votre abonnement IPTV</a> directement dans les "bouquets" (favoris) natifs de votre décodeur, exactement comme si c'étaient des chaînes satellites classiques.</p>

    <h2>Les Prérequis avant de commencer</h2>
    <p>Contrairement à une simple application sur Smart TV, l'intégration sur Dreambox demande quelques bases en informatique. Voici ce dont vous avez besoin :</p>
    <ul>
      <li>Votre récepteur Dreambox / Vu+ allumé et connecté à votre routeur internet local (de préférence via un câble Ethernet pour une stabilité optimale).</li>
      <li>Un ordinateur connecté au même réseau Wi-Fi/Ethernet.</li>
      <li>Un logiciel client SSH/Telnet gratuit, comme <strong>PuTTY</strong> (sur Windows) ou le Terminal natif (sur Mac).</li>
      <li><strong>Le script d'installation automatique (commande "wget")</strong>. Ce script vous est envoyé par votre fournisseur IPTV lors de votre abonnement. Il ressemble à une longue ligne de code commençant par <code>wget -O /etc/enigma2/iptv.sh...</code></li>
    </ul>

    ${ctaHTML('fr')}

    <h2>Méthode 1 : L'installation via le script Auto-Installer (Recommandée)</h2>
    <p>C'est la méthode la plus rapide, la plus propre, et la plus couramment utilisée par les professionnels. Le script va télécharger automatiquement la liste des chaînes et les ranger dans les bouquets de votre décodeur.</p>

    <h3>Étape 1 : Trouver l'adresse IP de votre Dreambox</h3>
    <p>Allez dans le menu de votre décodeur avec la télécommande : <em>Menu > Informations > Réseau</em> (ou Menu > Paramètres > Système > Réseau). Notez l'adresse IP affichée (par exemple : 192.168.1.50).</p>

    <h3>Étape 2 : Se connecter via PuTTY</h3>
    <ol>
      <li>Ouvrez le logiciel PuTTY sur votre ordinateur.</li>
      <li>Dans le champ "Host Name (or IP address)", tapez l'adresse IP de votre Dreambox (ex: 192.168.1.50).</li>
      <li>Cochez le protocole "Telnet" (port 23) ou "SSH" (port 22). Cliquez sur <strong>Open</strong>.</li>
      <li>Une fenêtre noire (console) s'ouvre. À la demande du "login as:", tapez <code>root</code> et appuyez sur Entrée. Par défaut, il n'y a pas de mot de passe, ou le mot de passe est <code>dreambox</code>.</li>
    </ol>

    <h3>Étape 3 : Lancer le script d'installation</h3>
    <p>Maintenant que vous êtes connecté à l'intérieur du "cerveau" de votre Dreambox :</p>
    <ol>
      <li>Faites un clic droit dans la fenêtre noire de PuTTY pour <strong>coller le script wget</strong> que vous avez reçu de notre part.</li>
      <li>Appuyez sur <strong>Entrée</strong>.</li>
      <li>Le téléchargement démarre, vous verrez des lignes de texte défiler. L'opération prend entre 10 secondes et 1 minute selon la taille de l'abonnement.</li>
      <li>Une fois terminé, la console affichera que votre Dreambox va redémarrer automatiquement. (Si elle ne redémarre pas, tapez <code>reboot</code> et appuyez sur Entrée).</li>
    </ol>
    <p>Félicitations ! Une fois la machine rallumée, appuyez sur le bouton "Favoris" (Bouquets) de votre télécommande. Vous verrez apparaître de nouveaux dossiers contenant toutes vos chaînes IPTV, classées par pays, prêtes à être regardées !</p>

    <h2>Méthode 2 : L'utilisation du plugin "XStreamity" ou "XCPlugin"</h2>
    <p>Si vous préférez avoir une interface dédiée façon "Netflix" séparée de vos chaînes satellites, utiliser un plugin (extension) est une excellente idée. Le plugin <strong>XStreamity</strong> est actuellement le meilleur pour Enigma2.</p>
    <ol>
      <li>Depuis le menu de votre Dreambox, allez dans <em>Plugins > Télécharger plugins (bouton vert) > Extensions</em> et installez <strong>XStreamity</strong>.</li>
      <li>Ouvrez le plugin. Vous devez y insérer l'URL de votre serveur, votre nom d'utilisateur et votre mot de passe (les fameux codes API Xtream).</li>
      <li>Vous pourrez alors naviguer dans une interface magnifique avec les VOD, les affiches de films et le guide TV, comme si vous étiez sur une box Android ! Pour en savoir plus sur les autres systèmes, lisez notre <a href="/ressources/how-to-install-iptv" class="text-blue-600 underline font-semibold">guide d'installation multi-plateformes</a>.</li>
    </ol>

    <h2>Foire Aux Questions Enigma2 (FAQ)</h2>
    <div class="faq-section mt-10">
      <h3 class="font-bold mt-6 text-xl">L'IPTV sur Dreambox permet-elle d'avoir l'EPG (Guide TV) ?</h3>
      <p>Absolument. Si vous utilisez la méthode du script wget, l'EPG n'est généralement pas natif. Il faut installer un plugin additionnel nommé <strong>EPGImport</strong>, et y ajouter l'URL "XMLTV" fournie dans votre abonnement. Le décodeur téléchargera le guide TV tous les matins automatiquement.</p>

      <h3 class="font-bold mt-6 text-xl">Est-ce que l'image est de meilleure qualité sur Dreambox que sur une Smart TV ?</h3>
      <p>Les récepteurs Vu+ et Dreambox (surtout les modèles 4K récents) possèdent des processeurs vidéo (tuners/décodeurs matériels) extrêmement performants. L'image (le piqué des couleurs, le contraste) est souvent jugée bien supérieure par les puristes (le fameux "Upscaling" d'Enigma2) par rapport à une application intégrée à une télévision classique.</p>

      <h3 class="font-bold mt-6 text-xl">Puis-je enregistrer une chaîne IPTV sur le disque dur de ma Dreambox ?</h3>
      <p>Oui. Comme les chaînes IPTV sont ajoutées dans vos bouquets natifs, la fonction PVR (Enregistrement) de votre télécommande fonctionne parfaitement. Vous pouvez programmer un enregistrement d'une chaîne IPTV sur votre disque dur interne de la même manière que vous le faisiez pour une chaîne satellite.</p>
    </div>
  `
};
