// Aide de kozue.app en français (traduite de es.mjs). Les noms entre « » sont ceux de l’app dans cette langue.
export default {
  nav: 'Aide',
  changes: 'Nouveautés',
  title: 'Aide · Kozue',
  description: 'Comment connecter Kozue à Miniflux, FreshRSS, Inoreader, Feedbin, Nextcloud News, NewsBlur, Tiny Tiny RSS ou Fever, ou l’utiliser sans serveur, et les réponses aux questions fréquentes.',
  h1: 'Aide',
  toc: 'Sur cette page',
  guidesH: 'Connecter votre service',
  guidesIntro: 'Au premier lancement, Kozue vous demande quel service vous utilisez. Pour ajouter un autre compte plus tard : le bouton « Réglages » en haut de la barre latérale, puis « Connexion » → « Ajouter un compte ». Vous pouvez en avoir plusieurs et passer de l’un à l’autre en cliquant sur le logo de Kozue.',
  inService: 'Dans {s}',
  inServer: 'Sur votre serveur',
  inKozue: 'Dans Kozue',
  guides: [
    {
      id: 'local', h: 'Sans serveur',
      p: 'Kozue télécharge lui-même vos flux et garde tout sur votre PC. Aucune inscription nécessaire.',
      kozue: [
        'Choisissez « Sans serveur » et cliquez sur « Commencer sans serveur ».',
        'Ajoutez des sources avec le bouton **+** de la barre latérale : l’adresse du flux ou celle du site suffit, Kozue trouve le flux.',
        'Si vous venez d’un autre lecteur, importez vos abonnements avec « Importer un OPML… ».',
      ],
      note: 'Tout fonctionne, y compris le texte complet. Seule la synchronisation avec d’autres appareils manque : pour cela, utilisez un service.',
    },
    {
      id: 'miniflux', h: 'Miniflux',
      service: [
        'Ouvrez « Paramètres » → « Clés d’API » et créez une nouvelle clé (par exemple nommée Kozue).',
        'Copiez la clé.',
      ],
      kozue: [
        '« Service » : Miniflux.',
        '« URL du serveur » : l’adresse avec laquelle vous ouvrez Miniflux, sans `/v1` (par exemple `https://miniflux.example.com`).',
        '« Clé API » : la clé que vous venez de copier.',
      ],
      note: 'Avec Miniflux, tout fonctionne : texte complet, recherche sur le serveur et synchronisation des étiquettes, liens et filtres entre vos PC.',
    },
    {
      id: 'freshrss', h: 'FreshRSS',
      service: [
        'En tant qu’administrateur, dans « Administration » → « Authentification », autorisez l’accès à l’API.',
        'Dans votre profil, définissez un mot de passe d’API. Il est différent de celui qui sert à vous connecter sur le web.',
      ],
      kozue: [
        '« Service » : API Google Reader.',
        '« URL du serveur » : l’adresse de votre FreshRSS se terminant par `/api/greader.php` (par exemple `https://freshrss.example.com/api/greader.php`). FreshRSS l’affiche dans votre profil.',
        '« Utilisateur ou e-mail » : votre utilisateur FreshRSS. « Mot de passe » : le mot de passe d’API.',
      ],
      note: 'FreshRSS propose aussi une API Fever (voir plus bas), mais avec l’API Google Reader vous pouvez en plus ajouter des sources et des dossiers.',
    },
    {
      id: 'greader', h: 'The Old Reader, BazQux et autres avec l’API Google Reader',
      kozue: [
        '« Service » : API Google Reader.',
        '« URL du serveur » : `https://theoldreader.com` pour The Old Reader ou `https://bazqux.com` pour BazQux.',
        '« Utilisateur ou e-mail » et « Mot de passe » : ceux de votre compte.',
      ],
      note: 'Miniflux a aussi cette API : activez-la dans Miniflux sous « Paramètres » → « Intégrations » → « Google Reader », avec un utilisateur et un mot de passe dédiés, et utilisez l’adresse de votre Miniflux. Mais avec Miniflux, sa connexion propre est meilleure : elle a plus de fonctions.',
    },
    {
      id: 'inoreader', h: 'Inoreader',
      service: [
        'Ouvrez « Préférences » → « Développeur » et créez une app (peu importe le nom, par exemple Kozue).',
        'Copiez son App ID et son App Key.',
        'Si vous vous connectez à Inoreader avec Google ou Apple, définissez d’abord un mot de passe pour votre compte : Kozue se connecte avec e-mail et mot de passe.',
      ],
      kozue: [
        '« Service » : Inoreader. L’« URL du serveur » peut rester vide.',
        '« Utilisateur ou e-mail » et « Mot de passe » : ceux de votre compte Inoreader.',
        '« App ID » et « App Key » : ceux de votre app.',
      ],
    },
    {
      id: 'nextcloud', h: 'Nextcloud News',
      service: [
        'Installez l’app News sur votre Nextcloud si ce n’est pas déjà fait.',
        'Dans « Paramètres personnels » → « Sécurité » → « Appareils & sessions », créez un mot de passe d’application nommé Kozue.',
      ],
      kozue: [
        '« Service » : Nextcloud News.',
        '« URL du serveur » : l’adresse principale de votre Nextcloud (par exemple `https://cloud.example.com`).',
        '« Utilisateur ou e-mail » : votre utilisateur Nextcloud. « Mot de passe » : le mot de passe d’application.',
      ],
    },
    {
      id: 'feedbin', h: 'Feedbin',
      kozue: [
        '« Service » : Feedbin. L’« URL du serveur » peut rester vide.',
        '« Utilisateur ou e-mail » et « Mot de passe » : l’e-mail et le mot de passe de votre compte Feedbin.',
      ],
      note: 'Feedbin propose le texte complet. Ses étiquettes apparaissent dans Kozue comme des dossiers.',
    },
    {
      id: 'newsblur', h: 'NewsBlur',
      kozue: [
        '« Service » : NewsBlur. Laissez l’« URL du serveur » vide, sauf si vous avez votre propre serveur NewsBlur.',
        '« Utilisateur ou e-mail » et « Mot de passe » : ceux de votre compte NewsBlur.',
      ],
      note: 'NewsBlur propose le texte complet.',
    },
    {
      id: 'ttrss', h: 'Tiny Tiny RSS',
      service: [
        'Dans les « Préférences », activez l’accès à l’API et enregistrez.',
      ],
      kozue: [
        '« Service » : Tiny Tiny RSS.',
        '« URL du serveur » : l’adresse avec laquelle vous ouvrez Tiny Tiny RSS (par exemple `https://example.com/tt-rss`).',
        '« Utilisateur ou e-mail » et « Mot de passe » : ceux de votre utilisateur.',
      ],
      note: 'Les dossiers se créent et se rangent dans l’interface web de Tiny Tiny RSS.',
    },
    {
      id: 'fever', h: 'API Fever (FreshRSS, Miniflux, Selfoss)',
      service: [
        'FreshRSS : utilisez le même mot de passe d’API que pour Google Reader (voir FreshRSS).',
        'Miniflux : dans « Paramètres » → « Intégrations » → « Fever », activez-la et définissez un utilisateur et un mot de passe.',
      ],
      kozue: [
        '« Service » : API Fever.',
        '« URL du serveur » : dans FreshRSS, l’adresse se terminant par `/api/fever.php` ; dans Miniflux, par `/fever/`.',
        '« Utilisateur ou e-mail » et « Mot de passe » : ceux de l’API Fever.',
      ],
      note: 'Fever permet seulement de lire et de marquer : les sources s’ajoutent et se suppriment sur le serveur, et on ne peut pas importer d’OPML depuis Kozue. Si votre serveur a une autre API, préférez-la.',
    },
  ],
  troubleH: 'Si la connexion échoue',
  trouble: [
    'Kozue vous dit ce qui s’est passé et quoi faire. Les cas les plus fréquents :',
    '**Mot de passe non valide :** FreshRSS demande le mot de passe d’API, pas celui du web ; pour Nextcloud, mieux vaut un mot de passe d’application (obligatoire avec la validation en deux étapes).',
    '**« Cette adresse n’est pas celle de… » :** vérifiez la fin de l’adresse (`/api/greader.php`, `/api/fever.php`, `/fever/`). Pour Miniflux, sans `/v1`.',
    '**`http://` :** Kozue n’utilise `http://` que dans votre réseau local ou Tailscale. Sur Internet, l’adresse doit être en `https://`.',
    '**Certificat non valide :** expiré, auto-signé ou émis pour un autre nom. Kozue n’envoie pas votre mot de passe dans ces conditions.',
    '**Tailscale ou un VPN :** si votre serveur est sur Tailscale, vérifiez que Tailscale est connecté. Avec un VPN comme NordVPN, ajoutez Kozue et Tailscale à son split tunneling.',
  ],
  youtubeH: "Directs YouTube : la clé de l'API",
  youtube: {
    p: "Kozue peut vous prévenir quand vos chaînes YouTube passent en direct. Il lui faut pour cela une clé de l'API YouTube, gratuite et à vous : Kozue ne lit pas les pages de YouTube, car ses conditions ne le permettent pas. Sans clé, les chaînes YouTube que vous ajoutez à En direct sont des raccourcis vers leur page.",
    steps: [
      "Connectez-vous à la [Google Cloud Console](https://console.cloud.google.com/) avec votre compte Google et créez un projet (par exemple « Kozue »). Aucune carte n'est nécessaire.",
      "Dans « API et services » → « Bibliothèque », cherchez **YouTube Data API v3** et cliquez sur « Activer ».",
      "Dans « API et services » → « Identifiants », cliquez sur « Créer des identifiants » → « Clé API » et copiez la clé.",
      "Conseillé : sur cette clé, « Restrictions relatives aux API » → « Restreindre la clé », et choisissez seulement YouTube Data API v3.",
      "Dans Kozue : « Réglages » → « Lecture » → « Clé de l'API YouTube ». Collez la clé et cliquez sur « Enregistrer la clé ».",
    ],
    note: "Google accorde 10 000 unités par jour et par projet, et Kozue en dépense une pour 50 vidéos consultées : avec 100 chaînes, environ 4 000 par jour. Kozue regarde les 15 dernières vidéos de chaque chaîne ; il peut donc manquer un direct continu commencé il y a des mois. Avec la clé, vous pouvez aussi ajouter des chaînes par leur @nom ; sans elle, utilisez l'ID de la chaîne (sur YouTube, « Partager la chaîne » → « Copier l'ID de la chaîne »). La clé est enregistrée chiffrée sur votre PC et n'est envoyée qu'à Google. Les noms des menus de la console peuvent varier selon la langue.",
  },
  faqH: 'Questions fréquentes',
  faq: [
    ['Kozue est-il gratuit ?', 'Oui. Gratuit dans le Microsoft Store et sur GitHub, sans publicité ni achats intégrés.'],
    ['Ai-je besoin d’un compte ou d’un serveur ?', 'Non. Avec « Sans serveur », Kozue télécharge les flux sur votre PC. Si vous utilisez déjà un service de flux, connectez-le et vous lirez la même chose que sur votre téléphone.'],
    ['Se synchronise-t-il avec mon téléphone ou d’autres PC ?', 'Avec un service, oui : ce que vous avez lu, vos favoris et vos sources sont sur le serveur, donc toute app connectée à ce compte voit la même chose. Sans serveur, tout reste sur ce PC.'],
    ['Quelles données Kozue collecte-t-il ?', 'Aucune. Pas de statistiques ni de télémétrie, et Kozue n’envoie rien de lui-même. Les erreurs sont notées uniquement sur votre PC et ne sont envoyées que si vous cliquez sur « Envoyer sur GitHub… ». Plus de détails dans la [politique de confidentialité]({privacy}).'],
    ['Où sont stockés mes mots de passe ?', 'Sur votre PC, chiffrés par Windows. Ils n’en sortent jamais, pas même dans la sauvegarde des réglages.'],
    ['Comment récupérer mes abonnements d’un autre lecteur ?', 'Exportez un fichier OPML depuis votre ancien lecteur. Dans Kozue, importez-le à la fin de l’assistant, ou plus tard dans « Réglages » → « Données » → « Abonnements (OPML) » → « Importer… ».'],
    ['Fonctionne-t-il hors ligne ?', 'Oui. Avec un service, Kozue garde sur le PC jusqu’à 1000 articles non lus et tous les favoris, et ce que vous marquez hors ligne est envoyé dès le retour du réseau. Sans serveur, tout est déjà sur votre PC.'],
    ['Comment passer Kozue sur un autre PC ?', 'Dans « Réglages » → « Données » → « Réglages de Kozue », cliquez sur « Exporter… », puis sur l’autre PC sur « Importer… ». Les mots de passe ne sont pas dans le fichier : Kozue vous les redemandera. Avec un service, vos sources sont déjà sur le serveur ; sans serveur, exportez-les aussi en OPML.'],
    ['Quelle différence entre la version du Store et celle de GitHub ?', 'C’est le même Kozue. Celle du Store est signée par Microsoft et se met à jour toute seule. Celle de GitHub (l’installateur) se met aussi à jour toute seule depuis la 0.40.0 ; on peut le désactiver dans « Réglages » → « Données » → « Rechercher des mises à jour ». La version portable se contente de signaler qu’il y a une nouvelle version. Les deux peuvent être installées en même temps : chacune garde ses données à part.'],
    ['Windows dit que le programme d’installation n’est pas reconnu. Est-ce sûr ?', 'Le programme d’installation de GitHub n’est pas encore signé, et Windows avertit pour les nouvelles apps non signées. Cliquez sur « Informations complémentaires » → « Exécuter quand même ». Pour éviter l’avertissement, installez Kozue depuis le Microsoft Store.'],
    ['Y a-t-il des raccourcis clavier ?', 'Beaucoup : `j` et `k` pour passer d’un article à l’autre, Espace pour avancer, `m` pour lu ou non lu, `t` pour le texte complet… Appuyez sur `?` dans Kozue pour tous les voir.'],
    ['Puis-je changer la langue ?', 'Oui, dans « Réglages » → « Apparence » → « Langue ». Kozue existe en 13 langues ; « Automatique » utilise celle de Windows.'],
    ['De quoi ai-je besoin pour l’utiliser ?', 'Windows 10 (1809) ou plus récent, 64 bits.'],
    ['J’ai trouvé un bug ou j’ai une idée. Où le signaler ?', 'Sur [GitHub](https://github.com/kozue-app/kozue/issues), ou en écrivant à hello@kozue.app. Si Kozue a rencontré une erreur, « Réglages » → « Diagnostic » → « Envoyer sur GitHub… » prépare le rapport, sans vos adresses ni vos mots de passe, et vous le relisez avant de l’envoyer.'],
  ],
};
