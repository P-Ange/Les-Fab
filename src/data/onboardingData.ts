export type StepPhase = 'fondations' | 'acces' | 'formation';

/**
 * Lien YouTube unique affiché en popup sur le bouton « Voir la vidéo tutoriel » (Étape 03).
 * Formats acceptés : https://www.youtube.com/watch?v=..., https://youtu.be/..., /shorts/ ou /embed/.
 */
export const TELEGRAM_YOUTUBE_URL = '';

export interface FormationModule {
  id: string;
  index: string;
  title: string;
  duration: string;
  summary: string;
  details: string;
  deliverable: string;
}

export interface OnboardingStep {
  id: number;
  code: string;
  phase: StepPhase;
  phaseLabel: string;
  title: string;
  subtitle: string;
  estimatedTime: string;
  description: string;
  extendedExplanation: string;
  keyPoints: string[];
  actionLabel?: string;
  actionType?: 'video' | 'template' | 'link' | 'scroll-notes' | 'checklist';
  actionHint?: string;
  resourceUrl?: string;
  templateText?: string;
  image?: string;
  imageAlt?: string;
}

export interface CirclePresentation {
  id: 'fabs' | 'true-essence' | 'inspyr';
  index: string;
  name: string;
  role: string;
  tagline: string;
  description: string;
  whatYouFind: string[];
}

export interface QuickAccessSubLink {
  label: string;
  url: string;
}

export interface QuickAccessItem {
  id: string;
  category: 'outils' | 'liens';
  title: string;
  subtitle: string;
  description: string;
  extraGuide?: string[];
  subLinks?: QuickAccessSubLink[];
  url: string;
  tag: string;
}

export interface TelegramChapter {
  id: string;
  time: string;
  title: string;
  caption: string;
  screenHeading: string;
  screenSteps: string[];
}

export const MEDIA_ASSETS = {
  heroParfum: '/src/assets/images/hero_olfazeta_noir_1797766130185.jpg',
  circleEssence: '/src/assets/images/olfazeta_trio_editorial_1797766131463.jpg',
  telegramWorkspace: '/src/assets/images/telegram_workspace_luxury_1797765966116.jpg',
  maletteKit: '/src/assets/images/malette_chogan_kit_1797765967751.jpg',
  managerVisio: '/src/assets/images/manager_visio_meeting_1797765966502.jpg',
};

export const CIRCLES: CirclePresentation[] = [
  {
    id: 'fabs',
    index: '01',
    name: 'Les F.A.B.',
    role: 'Votre équipe de proximité · Focus · Audace · Bienveillance',
    tagline: 'L’esprit collectif, l’entraide quotidienne et le suivi humain.',
    description:
      'Les F.A.B. constituent votre premier point d’ancrage dès votre arrivée. Portée par trois valeurs fortes — Focus, Audace et Bienveillance — notre équipe vous accompagne sans filtre pour partager vos premières victoires et avancer avec confiance.',
    whatYouFind: [
      'Entraide directe entre conseillers actifs au quotidien',
      'Retours d’expérience terrain, scripts et conseils sur mesure',
      'Accès privilégié au Drive interne Les F.A.B. et à nos kits visuels',
    ],
  },
  {
    id: 'true-essence',
    index: '02',
    name: 'Cercle True Essence',
    role: 'Votre cercle multi-équipes',
    tagline: 'La force d’un collectif uni autour d’une même vision d’excellence.',
    description:
      'Le Cercle True Essence fédère plusieurs équipes dynamiques dont Les F.A.B. font fièrement partie. Vous y découvrez une énergie inspirante, des témoignages variés, des temps forts communs et des synergies pour élargir vos perspectives.',
    whatYouFind: [
      'Informations et actualités communes à toutes les équipes du cercle',
      'Temps forts, challenges et soirées d’inspiration partagés',
      'Vision globale des réussites et des meilleures pratiques',
    ],
  },
  {
    id: 'inspyr',
    index: '03',
    name: 'Inspyr',
    role: 'Votre écosystème de croissance',
    tagline: 'Les fondations stratégiques, la formation structurée et les outils pro.',
    description:
      'Inspyr regroupe l’ensemble des ressources pédagogiques, de la boutique dédiée, de l’application mobile et des grands rendez-vous officiels. C’est le socle méthodologique qui transforme votre ambition en activité durable.',
    whatYouFind: [
      'Parcours de formation progressif accessible à tout moment',
      'Point Info centralisant les grands Zooms, lancements et annonces',
      'Applications, Skin Advisor, boards et supports professionnels',
    ],
  },
];

export const FORMATION_MODULES: FormationModule[] = [
  {
    id: 'admin',
    index: 'Module 01',
    title: 'Les essentiels administratifs',
    duration: '15 min',
    summary: 'Poser des bases claires et sereines dès le premier jour.',
    details:
      'Découvrez les démarches clés, le cadre légal adapté à votre démarrage, la gestion simple de vos commandes et les premiers repères pour exercer en toute tranquillité. Prenez le temps de noter vos questions pour votre visio J+7/J+10.',
    deliverable: 'Profil vérifié et dossier de démarrage complété',
  },
  {
    id: 'comprendre',
    index: 'Module 02',
    title: 'Je comprends où je mets les pieds',
    duration: '20 min',
    summary: 'Maîtriser le modèle Chogan, l’écosystème Inspyr et la vision.',
    details:
      'Une immersion lucide et inspirante dans le fonctionnement de la marque, le rôle de la recommandation, le plan de progression et l’équilibre entre vente conseil et accompagnement d’équipe.',
    deliverable: 'Objectifs personnels du premier mois posés par écrit',
  },
  {
    id: 'produit',
    index: 'Module 03',
    title: 'Je découvre mon produit',
    duration: '30 min',
    summary: 'S’approprier l’univers olfactif et la qualité des essentiels Chogan.',
    details:
      'Apprenez à parler avec justesse des extraits de parfum à 30%, des gammes soin, bien-être et maison. Familiarisez-vous avec la malette et les familles olfactives pour conseiller chaque client avec élégance.',
    deliverable: 'Top 5 des produits coups de cœur identifiés',
  },
  {
    id: 'premier-euro',
    index: 'Module 04',
    title: 'Je gagne mon 1er euro',
    duration: '25 min',
    summary: 'Passer à l’action avec des méthodes simples et respectueuses.',
    details:
      'Des stratégies concrètes et naturelles pour réaliser vos toutes premières présentations autour de vous, déclencher vos premières commandes et célébrer votre premier chiffre d’affaires sans pression.',
    deliverable: 'Plan d’action immédiat pour les 3 premiers contacts',
  },
  {
    id: 'terrain',
    index: 'Module 05',
    title: 'Je prépare mon terrain',
    duration: '25 min',
    summary: 'Structurer votre organisation, vos réseaux et vos rendez-vous.',
    details:
      'Définissez votre rythme hebdomadaire réaliste, préparez votre liste de contacts qualifiée, organisez vos outils numériques et planifiez vos premières présentations physiques ou en visio.',
    deliverable: 'Agenda des deux prochaines semaines structuré',
  },
];

export const TELEGRAM_CHAPTERS: TelegramChapter[] = [
  {
    id: 'download',
    time: '00:00',
    title: 'Installer Telegram',
    caption: 'Téléchargez l’application officielle sur App Store, Google Play ou ordinateur.',
    screenHeading: 'Étape 1 · Téléchargement',
    screenSteps: [
      'Ouvrez l’App Store (iPhone) ou le Google Play Store (Android).',
      'Recherchez « Telegram » (icône avion en papier blanc sur fond bleu).',
      'Installez puis ouvrez l’application et saisissez votre numéro de téléphone.',
    ],
  },
  {
    id: 'profile',
    time: '00:38',
    title: 'Configurer votre profil',
    caption: 'Ajoutez votre prénom, nom, photo reconnaissable et votre identifiant @pseudo.',
    screenHeading: 'Étape 2 · Identité claire',
    screenSteps: [
      'Allez dans Paramètres > Modifier le profil.',
      'Renseignez votre Prénom et Nom pour être immédiatement reconnu(e) par l’équipe.',
      'Créez un @nom_utilisateur simple et activez les notifications utiles.',
    ],
  },
  {
    id: 'folders',
    time: '01:15',
    title: 'Organiser vos dossiers',
    caption: 'Créez un dossier dédié « Chogan & Fabs » pour séparer pro et personnel.',
    screenHeading: 'Étape 3 · Clarté quotidienne',
    screenSteps: [
      'Dans Paramètres > Dossiers de discussions, créez un dossier « Les F.A.B. / Inspyr ».',
      'Ajoutez-y le Groupe Les F.A.B., Point Info Inspyr et Cercle True Essence.',
      'Épinglez vos groupes prioritaires en haut de la liste.',
    ],
  },
  {
    id: 'notifications',
    time: '01:52',
    title: 'Activer les bonnes alertes',
    caption: 'Ne manquez aucun lancement ni Zoom tout en gardant l’esprit léger.',
    screenHeading: 'Étape 4 · Rester informé(e)',
    screenSteps: [
      'Gardez les notifications actives sur Point Info Inspyr pour les dates de Zoom.',
      'Consultez les messages épinglés dès votre arrivée dans chaque groupe.',
      'Utilisez la loupe de recherche interne pour retrouver un visuel ou un lien.',
    ],
  },
];

export const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    id: 15,
    code: '01',
    phase: 'fondations',
    phaseLabel: 'Fondations',
    title: 'Installer l’application Les F.A.B.',
    subtitle: 'Ajoutez le portail sur votre écran d’accueil dès maintenant.',
    estimatedTime: '1 min',
    description:
      'Pour garder tout votre parcours, vos outils et vos liens à portée de main (même hors ligne), installez le portail sur votre téléphone ou votre ordinateur grâce au bouton « Installer App » tout en haut du site.',
    extendedExplanation:
      'Une fois installée, l’application s’ouvre en plein écran depuis votre écran d’accueil — rapide, claire et toujours disponible sans avoir à retrouver le lien dans vos messages.',
    keyPoints: [
      'Cliquez sur « Installer App » en haut de l’écran (ou sur le bouton ci-dessous).',
      'Sur iPhone / iPad (Safari) : Partager → Sur l’écran d’accueil.',
      'Sur Android (Chrome) : Menu ⋮ → Installer l’application.',
    ],
    actionLabel: 'Installer App',
  },
  {
    id: 1,
    code: '02',
    phase: 'fondations',
    phaseLabel: 'Fondations',
    title: 'Présentation : Les F.A.B., True Essence & Inspyr',
    subtitle: 'Comprendre la force des trois cercles qui vous accompagnent.',
    estimatedTime: '5 min',
    description:
      'Avant de télécharger vos premiers outils, prenez un instant pour découvrir l’architecture humaine et professionnelle dans laquelle vous évoluez. Chaque cercle a un rôle précis et complémentaire.',
    extendedExplanation:
      'Utilisez cet espace pour ajouter votre mot de bienvenue personnalisé, présenter les fondateurs ou référents de l’équipe Les F.A.B., et expliquer comment le lien direct avec le Cercle True Essence et Inspyr permet à chaque nouveau partenaire d’avancer à son rythme tout en profitant d’une dynamique collective.',
    keyPoints: [
      'Les F.A.B. : proximité, entraide immédiate et coaching de terrain.',
      'Cercle True Essence : énergie multi-équipes et synergies communes.',
      'Inspyr : formations structurées, outils numériques et grands rendez-vous.',
    ],
    image: MEDIA_ASSETS.circleEssence,
    imageAlt: 'Trois flacons de parfum minimalistes sur des socles en travertin ivoire',
  },
  {
    id: 2,
    code: '03',
    phase: 'acces',
    phaseLabel: 'Connexion & Accès',
    title: 'Télécharger Telegram',
    subtitle: 'Votre centre névralgique pour les infos, news et le lien humain.',
    estimatedTime: '5 min',
    description:
      'Telegram est la plateforme centrale de notre écosystème. Contrairement aux messageries saturées, elle centralise de manière fluide et ordonnée toutes les actualités, les annonces de lancements et vos échanges quotidiens avec les équipes — en complément direct de vos formations.',
    extendedExplanation:
      'Pourquoi Telegram ? Tout l’historique reste accessible aux nouveaux arrivants (vous ne partez jamais de zéro), les dossiers permettent de trier votre activité professionnelle, les fichiers haute qualité ne sont pas compressés et la recherche instantanée vous fait gagner un temps précieux. Regardez la vidéo capturée d’écran ci-dessous pour configurer votre compte en moins de deux minutes.',
    keyPoints: [
      'Infos et news officielles centralisées sans perte de messages.',
      'Lien direct et vivant avec les équipes Les F.A.B. et True Essence.',
      'Accès rapide aux replays, visuels et annonces en complément des formations.',
    ],
    actionLabel: 'Voir la vidéo capturée d’écran',
    actionType: 'video',
    actionHint: 'Aperçu guidé interactif + emplacement prêt pour votre capture vidéo réelle.',
    image: MEDIA_ASSETS.telegramWorkspace,
    imageAlt: 'Smartphone noir posé sur un bureau en chêne fumé avec un échantillon de parfum',
  },
  {
    id: 3,
    code: '04',
    phase: 'acces',
    phaseLabel: 'Connexion & Accès',
    title: 'Demande d’accès · Groupe Les F.A.B.',
    subtitle: 'Rejoindre votre maison d’équipe sur Telegram.',
    estimatedTime: '2 min',
    description:
      'Une fois Telegram installé et votre profil configuré avec votre vrai prénom, envoyez votre demande pour intégrer le groupe privé Les F.A.B.',
    extendedExplanation:
      'C’est votre espace de proximité pour poser vos questions, partager vos avancées, recevoir les astuces terrain et célébrer les réussites du collectif. Présentez-vous chaleureusement auprès de votre référent dès votre arrivée.',
    keyPoints: [
      'Précisez votre prénom, nom et le nom de votre parrain / marraine.',
      'Pensez à ajouter une photo de profil claire avant d’envoyer la demande.',
      'Présentez-vous en deux phrases dès votre validation dans le groupe.',
    ],
    actionLabel: 'Rejoindre le Groupe',
    actionType: 'link',
    resourceUrl: '',
  },
  {
    id: 4,
    code: '05',
    phase: 'acces',
    phaseLabel: 'Connexion & Accès',
    title: 'Demande d’accès · Point Info (Inspyr)',
    subtitle: 'Toutes les grandes infos, les Zooms et les lancements.',
    estimatedTime: '2 min',
    description:
      'Le canal Point Info Inspyr est votre fil d’actualité officiel. Vous y retrouverez absolument toutes les informations majeures, le planning des Zooms hebdomadaires et les lancements de nouveautés.',
    extendedExplanation:
      'Nous vous recommandons vivement de laisser les notifications actives sur ce canal : le volume de messages y est maîtrisé pour ne partager que l’essentiel. Ajoutez cet espace pour y coller votre lien direct d’invitation Telegram Point Info.',
    keyPoints: [
      'Liens directs des Zooms en direct et alertes replays.',
      'Annonces des nouveaux parfums, éditions limitées et offres Chogan.',
      'Dates clés des événements nationaux et temps forts Inspyr.',
    ],
    actionLabel: 'Rejoindre',
    actionType: 'link',
    actionHint: 'Lien d’invitation personnalisable depuis l’espace de configuration.',
    resourceUrl: '',
  },
  {
    id: 5,
    code: '06',
    phase: 'acces',
    phaseLabel: 'Connexion & Accès',
    title: 'Demande d’accès · Cercle True Essence',
    subtitle: 'Les infos transversales pour toutes les teams du cercle.',
    estimatedTime: '2 min',
    description:
      'Demandez votre intégration au groupe Cercle True Essence afin de rester connecté(e) aux informations partagées par l’ensemble des équipes réunies dans ce cercle dont vous faites désormais partie.',
    extendedExplanation:
      'Cet espace vous offre une vision plus large de la communauté : partage d’expériences inspirantes, challenges inter-équipes et synergies lors des lancements. Pensez à l’épingler dans votre dossier Telegram dédié.',
    keyPoints: [
      'Actualités communes à toutes les équipes du Cercle True Essence.',
      'Inspiration et partages de parcours variés.',
      'Dynamique collective lors des temps forts mensuels.',
    ],
    actionLabel: 'Rejoindre',
    actionType: 'link',
    actionHint: 'Lien d’invitation personnalisable depuis l’espace de configuration.',
    resourceUrl: '',
  },
  {
    id: 6,
    code: '07',
    phase: 'acces',
    phaseLabel: 'Connexion & Accès',
    title: 'Demande d’accès au Drive Les F.A.B.',
    subtitle: 'Ressources, supports internes, visuels et outils prêts à l’emploi.',
    estimatedTime: '3 min',
    description:
      'Demandez l’ouverture pour accéder au Drive Google de l’équipe Les F.A.B. Toute votre boîte à outils interne y est soigneusement classée et régulièrement mise à jour.',
    extendedExplanation:
      'Une fois votre accès validé sur votre adresse Google / Gmail, vous y trouverez des présentations, des listes de parfums actualisées, des visuels pour vos réseaux, des guides clients et vos supports imprimables.',
    keyPoints: [
      'Utilisez une adresse Google / Gmail active pour débloquer l’accès.',
      'Ajoutez le Drive en favori sur votre navigateur et votre téléphone.',
      'Respectez l’organisation des dossiers sans déplacer les fichiers sources.',
    ],
    actionLabel: 'Accéder au Drive',
    actionType: 'link',
    resourceUrl: '',
  },
  {
    id: 7,
    code: '08',
    phase: 'acces',
    phaseLabel: 'Connexion & Accès',
    title: 'Application Inspyr & code sponsor Chogan',
    subtitle: 'Téléchargez l’app Inspyr et récupérez votre code sponsor pour l’activer.',
    estimatedTime: '10 min',
    description:
      'Votre code sponsor Chogan est indispensable pour vous connecter et activer l’application officielle Inspyr. Récupérez d’abord votre identifiant officiel dans votre back-office Chogan, puis téléchargez l’application Inspyr sur votre smartphone pour accéder à vos formations et outils.',
    extendedExplanation:
      'Le code sponsor Chogan vous permet aussi de passer vos commandes, partager votre lien personnel et suivre votre activité. Connectez-vous au back-office Chogan pour vérifier votre code, enregistrez-le dans vos notes, puis connectez-vous à l’application Inspyr (iOS ou Android). En cas de blocage, un message dans le groupe Les F.A.B. vous débloque immédiatement.',
    keyPoints: [
      'Récupérez votre code sponsor officiel dans votre espace personnel Chogan.',
      'Téléchargez l’application Inspyr (iOS & Android) et renseignez ce code pour activer votre accès.',
      'Enregistrez votre code sponsor dans vos notes favorites et partagez-le à votre manager.',
    ],
    actionLabel: 'Télécharger l’application',
    actionType: 'checklist',
    actionHint: 'Cochez l’étape une fois votre code sponsor récupéré et l’app Inspyr activée.',
  },
  {
    id: 8,
    code: '09',
    phase: 'formation',
    phaseLabel: 'Formation & Lancement',
    title: 'Démarrage Formation Inspyr',
    subtitle: 'Les 5 modules fondamentaux pour lancer votre activité avec clarté.',
    estimatedTime: '1h 55 min',
    description:
      'Avancez sereinement à travers les cinq étapes structurantes de la formation Inspyr. Cochez chaque module ci-dessous au fur et à mesure de votre progression pour suivre votre avancement réel.',
    extendedExplanation:
      'Chaque module a été pensé pour vous donner des repères immédiatement applicables sans surcharge d’information. Prenez des notes dans un carnet dédié : elles constitueront une base précieuse pour votre rendez-vous visio avec votre manager à J+7 / J+10.',
    keyPoints: [
      'Les 5 modules se complètent dans l’ordre pour construire des bases solides.',
      'Privilégiez la régularité : un module par jour suffit largement.',
      'Notez vos questions concrètes pour les aborder en visio individuelle.',
    ],
  },
  {
    id: 9,
    code: '10',
    phase: 'formation',
    phaseLabel: 'Formation & Lancement',
    title: 'Zoom de démarrage à voir en replay',
    subtitle: 'L’essentiel pour comprendre la dynamique et poser votre cap.',
    estimatedTime: '45 min',
    description:
      'Visionnez le Zoom de démarrage en replay dès que vous avez un créneau au calme. Cette session pose la vision globale, répond aux questions fréquentes des débuts et partage les clés pour démarrer sereinement.',
    extendedExplanation:
      'Ce bloc est prêt à accueillir le lien direct vers votre replay Zoom (et éventuellement un mot de passe de lecture si besoin). Prenez un verre d’eau, votre carnet et mettez sur pause pour noter les idées qui résonnent le plus avec votre style personnel.',
    keyPoints: [
      'Comprendre les erreurs classiques à éviter lors des 30 premiers jours.',
      'Saisir les leviers simples pour générer vos premiers retours positifs.',
      'Retrouver l’énergie et la méthode des leaders de l’équipe.',
    ],
    actionLabel: 'Ouvrir le lien du replay Zoom',
    actionType: 'link',
    actionHint: 'Ajoutez ici votre URL Zoom replay et le code d’accès éventuel.',
    resourceUrl: '',
  },
  {
    id: 11,
    code: '11',
    phase: 'formation',
    phaseLabel: 'Formation & Lancement',
    title: 'Suite formation',
    subtitle: 'Poursuivez votre montée en compétence étape par étape.',
    estimatedTime: '',
    description:
      'Cochez chaque module au fur et à mesure de votre progression.',
    extendedExplanation: '',
    keyPoints: [],
    actionLabel: '',
    actionType: 'checklist',
  },
  {
    id: 10,
    code: '12',
    phase: 'formation',
    phaseLabel: 'Formation & Lancement',
    title: 'J+7 / J+10 · Visio avec votre manager',
    subtitle: 'Un moment privilégié pour faire le point et tracer votre plan.',
    estimatedTime: '30 à 45 min',
    description:
      'Entre le 7e et le 10e jour après votre arrivée, planifiez une visio individuelle avec votre manager. Ce n’est pas un contrôle : c’est un échange inspirant entièrement dédié à votre intégration et à vos ambitions.',
    extendedExplanation:
      'Ensemble, nous revenons sur vos débuts, vos ressentis, vos idées créatives, vos premiers échanges terrain et nous construisons un plan d’action et une stratégie réaliste parfaitement alignée avec votre emploi du temps et votre personnalité.',
    keyPoints: [
      'Échange bienveillant sur votre intégration et vos premiers débuts.',
      'Partage de vos idées, questions et freins éventuels.',
      'Définition de votre plan, votre stratégie et votre rythme d’accompagnement.',
    ],
    actionLabel: 'Préparer mes notes de visio',
    actionType: 'scroll-notes',
    image: MEDIA_ASSETS.managerVisio,
    imageAlt: 'Ordinateur portable ouvert sur une table en travertin lumineuse avec tasse et carnet',
  },
  {
    id: 12,
    code: '13',
    phase: 'formation',
    phaseLabel: 'Formation & Lancement',
    title: 'Liens Équipe sur Facebook',
    subtitle: 'Les rendez-vous en direct de True Essence et d’Inspyr.',
    estimatedTime: '2 min',
    description:
      'Rejoignez les espaces Facebook dédiés pour suivre les lives d’équipe, participer aux temps forts en direct et retrouver les replays quand vous le souhaitez.',
    extendedExplanation:
      'Les lives True Essence et Inspyr complètent vos formations : partages d’expérience, actualités produit, conseils terrain et énergie collective chaque semaine.',
    keyPoints: [
      'Lives True Essence : dynamique multi-équipes et partages terrain.',
      'Lives Inspyr : lancements officiels, méthodes et grands rendez-vous.',
      'Activez les notifications des groupes pour ne manquer aucun direct.',
    ],
    actionType: 'link',
    actionHint: 'Configurez vos deux liens Facebook depuis Administration → Liens.',
  },
  {
    id: 13,
    code: '14',
    phase: 'formation',
    phaseLabel: 'Formation & Lancement',
    title: 'Application Bloom · Diagnostic olfactif',
    subtitle: 'Exclusivité Les F.A.B. · Révélez la signature olfactive de chaque client en quelques cartes.',
    estimatedTime: '2 min',
    description:
      'En exclusivité pour notre équipe Les F.A.B., Bloom est notre application interactive de diagnostic olfactif dédiée à l’univers Chogan & Olfazeta. Faites passer un questionnaire guidé (complet en 15 cartes ou express en 5 cartes) pour révéler la grande famille olfactive de votre client et lui recommander 3 fragrances sur-mesure concentrées à 30% : une valeur sûre, une découverte et une audace.',
    extendedExplanation:
      'Conçue sur mesure pour nos rendez-vous individuels comme pour nos ateliers, cette exclusivité Les F.A.B. propose le choix d’univers (Pour Elle, Pour Lui, Unisexe ou Tous), un Mode Groupe avec QR Code, un catalogue des parfums intégré, l’historique de vos diagnostics sauvegardés et la génération directe d’une fiche PDF à envoyer par email. Vous pouvez l’installer sur votre écran d’accueil et même activer le mode sombre pour les ambiances tamisées.',
    keyPoints: [
      'Exclusivité réservée à notre équipe Les F.A.B.',
      'Format Complet (15 cartes) ou Express (5 cartes en 1 minute) selon le moment.',
      '3 coups de cœur à 30% d’extrait : valeur sûre, découverte et audace.',
      'Mode Groupe avec QR Code, Catalogue des Parfums et Mode Démo intégré.',
      'Génération de fiche PDF en direct et historique des diagnostics sauvegardés.',
    ],
    actionLabel: 'Ouvrir l’application Bloom',
    actionType: 'link',
    resourceUrl: 'https://olfactif-kiosque.ai.studio/',
  },
  {
    id: 14,
    code: '15',
    phase: 'formation',
    phaseLabel: 'Formation & Lancement',
    title: 'Plateforme de Formation',
    subtitle: 'Work In Progress ;)',
    estimatedTime: '',
    description:
      'Votre future plateforme de formation est en cours de préparation. Vous y retrouverez prochainement l’ensemble de vos parcours, vidéos et ressources structurées.',
    extendedExplanation:
      'En attendant son ouverture officielle, appuyez-vous sur les modules de l’étape 09, la suite formation et les lives d’équipe pour continuer à avancer sereinement.',
    keyPoints: [
      'Plateforme en cours de construction : ouverture annoncée sur Telegram.',
    ],
  },
];

export const QUICK_ACCESS_ITEMS: QuickAccessItem[] = [
  // Outils & équipement
  {
    id: 'imprimante',
    category: 'outils',
    title: 'Imprimante',
    subtitle: 'Édition autonome des listes & catalogues',
    description:
      'Modèle recommandé économique à réservoir d’encre pour imprimer régulièrement vos listes des parfums, grilles et fiches conseil sans faire exploser le coût des cartouches.',
    tag: 'Impression',
    url: '',
  },
  {
    id: 'tpe',
    category: 'outils',
    title: 'TPE (Terminal de paiement)',
    subtitle: 'Encaisser par carte en rendez-vous',
    description:
      'Un lecteur de carte mobile compact et sans abonnement fixe vous permet de finaliser vos ventes en démonstration, salons ou ateliers en toute fluidité.',
    tag: 'Encaissement',
    url: '',
  },
  {
    id: 'nfc',
    category: 'outils',
    title: 'Carte NFC',
    subtitle: 'Partage instantané sans contact',
    description:
      'Partagez votre fiche contact, votre boutique et vos réseaux sociaux en un simple geste sur le téléphone de vos interlocuteurs pour un effet mémorable.',
    tag: 'Digital',
    url: '',
  },
  {
    id: 'carte-visite',
    category: 'outils',
    title: 'Carte de visite',
    subtitle: 'Laisser une empreinte élégante',
    description:
      'Indispensable lors de vos rencontres physiques. Optez pour un rendu sobre noir mat et or champagne avec votre téléphone et un QR code vers votre vitrine.',
    tag: 'Print',
    url: '',
  },
  {
    id: 'site-web',
    category: 'outils',
    title: 'Site internet',
    subtitle: 'Votre vitrine professionnelle en ligne',
    description:
      'Présentez votre activité, vos produits favoris et un formulaire de contact clair sur une adresse dédiée inspirant confiance à vos futurs clients.',
    tag: 'Web',
    url: '',
  },
  {
    id: 'flyer',
    category: 'outils',
    title: 'Flyers',
    subtitle: 'Supports événementiels et invitations',
    description:
      'Idéals pour annoncer un atelier découverte, une porte ouverte ou une vente privée dans les commerces partenaires et autour de vous.',
    tag: 'Print',
    url: '',
  },
  {
    id: 'rollup',
    category: 'outils',
    title: 'Roll-up',
    subtitle: 'Habillage de stand et visibilité',
    description:
      'Un kakémono vertical élégant pour structurer votre espace lors des salons, marchés de créateurs, événements associatifs ou réunions d’équipe.',
    tag: 'Événement',
    url: '',
  },

  // Liens & ressources Inspyr (exact 8 requested items)
  {
    id: 'coach-recrutement',
    category: 'liens',
    title: 'Coach recrutement',
    subtitle: 'Accompagnement au développement d’équipe',
    description:
      'Un outil interactif conçu pour vous aider à structurer vos échanges avec des personnes intéressées par l’opportunité, répondre avec justesse et préparer vos suivis.',
    tag: 'Développement',
    url: '',
  },
  {
    id: 'docs-inspyr',
    category: 'liens',
    title: 'Documents Inspyr',
    subtitle: 'Bibliothèque officielle à jour',
    description:
      'Centralise les guides pratiques, supports PDF officiels, présentations d’activité et documents clés vérifiés par l’écosystème Inspyr.',
    tag: 'Ressources',
    url: '',
  },
  {
    id: 'boards',
    category: 'liens',
    title: 'Les boards',
    subtitle: 'Textes, scripts et réponses prêtes à adapter',
    description:
      'Accédez rapidement à des modèles de messages, idées de publications et séquences de suivi organisés par thème pour gagner du temps au quotidien tout en gardant votre ton personnel.',
    tag: 'Productivité',
    url: '',
    subLinks: [
      { label: 'Board Inspyr', url: 'https://app.boards.com/boards/bnHhI.gCh0ll' },
      { label: "Board Méthode d'inscription", url: 'https://boards.com/a/bnHhI.bhW5FU?lang=fr' },
      { label: 'Board infos pour prospects', url: 'https://boards.com/a/bnHhI.zhlU5p?lang=fr' },
      { label: 'Board témoignages pour prospect', url: 'https://boards.com/a/hwm5E0.uTtRke?lang=fr' },
      { label: 'Board La magie du parfum', url: 'https://boards.com/a/0o9rTR.2rlGEz?lang=fr' },
      { label: 'Board urne', url: 'https://boards.com/a/pWtIbC.XbZ7Kv' },
      { label: 'Board kits de démarrage', url: 'https://boards.com/a/hwm5E0.94lCwa?lang=fr' },
      { label: 'Board immersion script', url: 'https://boards.com/a/7f00nI.m99NHT' },
      { label: 'Board summer 1200€', url: 'https://boards.com/a/0o9rTR.nItzuG' },
      { label: 'Board indispensables produits menagers', url: 'https://boards.com/a/0o9rTR.0DmfwS?lang=fr' },
      { label: 'Board Audrey méthode 1000 euros', url: 'https://boards.com/a/bnHhI.K7StsB' },
      { label: 'Board inscription', url: 'https://boards.com/a/bnHhI.bhW5FU?lang=fr' },
      { label: 'Board huiles hydratantes', url: 'https://boards.com/a/4TRd2d.IntLfe' },
      { label: 'Board encre peel off', url: 'https://boards.com/a/4TRd2d.SwbmwP' },
      { label: 'Board Vapo de sac', url: 'https://boards.com/a/4TRd2d.fV60PA' },
      { label: 'Board des catalogues officiels', url: 'https://boards.com/a/jZyjT.M0F0R1' },
      { label: 'Board Process recrutement', url: 'https://boards.com/a/bnHhI.3GUcZU?lang=fr' },
    ],
  },
  {
    id: 'sites-associations',
    category: 'liens',
    title: 'Sites exemples associations',
    subtitle: 'Inspirations pour projets associatifs',
    description:
      'Découvrez des exemples concrets de sites et dispositifs mis en place pour collaborer avec des associations (financement de projets, ventes groupées et partenariats locaux).',
    tag: 'Partenariats',
    url: '',
  },
  {
    id: 'boutique-inspyr',
    category: 'liens',
    title: 'Boutique Inspyr',
    subtitle: 'Goodies, supports et accessoires',
    description:
      'La boutique officielle pour commander des accessoires aux couleurs de l’équipe, des supports complémentaires et des idées cadeaux pour valoriser vos événements.',
    tag: 'Boutique',
    url: '',
  },
  {
    id: 'skin-advisor',
    category: 'liens',
    title: 'Skin Advisor',
    subtitle: 'Diagnostic peau & conseils personnalisés',
    description:
      'Un outil intelligent d’accompagnement beauté permettant de guider chaque client vers une routine soin parfaitement adaptée à ses besoins cutanés.',
    extraGuide: [
      'Où le trouver : connectez-vous à votre espace ou application Inspyr, puis ouvrez la rubrique « Outils beauté / Skin Advisor ».',
      'Comment l’utiliser : lancez le questionnaire rapide avec votre client (en direct ou par lien partagé) en renseignant son type de peau, sa sensibilité et ses objectifs.',
      'Après le résultat : présentez la routine conseillée en expliquant le rôle de chaque soin, puis proposez un suivi personnalisé à J+15.',
    ],
    tag: 'Outil beauté',
    url: '',
  },
  {
    id: 'formation-parfum',
    category: 'liens',
    title: 'Formation Parfum',
    subtitle: 'Maîtriser l’art du conseil olfactif',
    description:
      'Approfondissez les familles olfactives (boisée, florale, orientale, fraîche), la pyramide notes de tête/cœur/fond et l’art de faire découvrir la malette avec élégance.',
    tag: 'Expertise',
    url: '',
  },
  {
    id: 'site-opportunite',
    category: 'liens',
    title: 'Site l’opportunité Inspyr',
    subtitle: 'Présenter l’aventure en toute clarté',
    description:
      'Le site vitrine officiel à partager avec vos prospects curieux de découvrir la vision, le cadre de travail flexible et les perspectives offertes par Inspyr et Chogan.',
    tag: 'Opportunité',
    url: '',
  },
];

export const PRINT_CHECKLIST_ITEMS = [
  'Je passe ma première commande',
  'Je sais chercher mes ventes',
  'Je comprends le programme ambassadeur',
  'Je programme mes actions',
  'Je peux développer une équipe',
];
