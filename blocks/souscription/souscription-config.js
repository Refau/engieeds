/*
 * Subscription funnel (prototype) — interface labels only.
 * Step content (titles, texts, images, blocks) is authored in the page: one section per
 * step with Section Metadata "Étape | <step>" (optionally "Situation | Emménagement" or
 * "Situation | Changement de fournisseur"). Offers and options come from the
 * Souscription Offres / Souscription Options blocks of the Offre / Options sections.
 * The prototype calls no service and sends no data anywhere.
 */

export const STEPS = [
  { id: 'projet', label: 'Mon projet' },
  { id: 'offre', label: 'Offre' },
  { id: 'options', label: 'Options' },
  { id: 'coordonnees', label: 'Coordonnées' },
  { id: 'releves', label: 'Relevés' },
  { id: 'paiement', label: 'Paiement' },
  { id: 'mandat', label: 'Mandat' },
  { id: 'confirmation', label: 'Confirmation' },
];

/* title shown when a step has no authored section */
export const FALLBACK_TITLES = {
  energies: 'Sélectionnez vos énergies',
  client: 'Êtes-vous déjà chez ENGIE ?',
  date: 'Sélectionnez votre date de début de contrat',
  adresse: 'Localisez votre logement',
  offre: 'Nos offres pour vous',
  options: 'Mes options (facultatif)',
  coordonnees: 'Mes coordonnées personnelles',
  releves: 'Mes relevés de compteur',
  paiement: 'Mes coordonnées bancaires',
  mandat: 'Mon mandat SEPA',
  confirmation: 'Merci de nous avoir fait confiance {prenom}',
};

export const TEXTS = {
  demoNotice: 'Prototype de démonstration : aucune donnée n’est transmise à ENGIE ni enregistrée. Offres et prix donnés à titre d’exemple.',
  back: 'Retour',
  validate: 'Valider',
  next: 'Je continue',
  skip: 'Passer cette étape',
  required: 'Ce champ est obligatoire',
  questions: {
    energies: 'Vos énergies', situation: 'Votre situation', date: 'Date souhaitée', adresse: 'Votre adresse',
  },
  ctaError: 'Merci de répondre à toutes les questions',
  energies: {
    elec: 'Electricité verte<sup>(1)</sup>',
    gaz: 'Gaz naturel',
    error: 'Merci de sélectionner au moins une énergie',
    answers: { elec: 'Electricité', gaz: 'Gaz', both: 'Gaz et électricité' },
  },
  client: {
    yes: 'Oui, je suis client',
    no: 'Pas encore',
    yesInfo: 'Déjà client ? Connectez-vous à votre Espace Client pour retrouver vos informations et souscrire plus rapidement.',
    yesLink: 'Me connecter',
    yesHref: '/souscription/connexion-contrat',
  },
  situation: {
    title: 'Que voulez-vous faire ?',
    EMDM: 'Emménager avec ENGIE',
    CHF: 'Changer de fournisseur pour ENGIE',
    error: 'Merci de sélectionner votre situation',
  },
  date: { prev: 'Mois précédent', next: 'Mois suivant', error: 'Merci de sélectionner une date' },
  adresse: {
    manual: 'Saisir l’adresse manuellement',
    auto: 'Récupérer l’adresse à partir du PDL/PCE',
    addressLabel: 'Votre nouvelle adresse',
    addressPlaceholder: 'Ex. 4 Rue du Cap, 22240 Plévenon',
    noResult: 'Aucun résultat',
    suggestionsHelp: 'Suggestions d’exemple (prototype)',
    occupantLabel: 'Nom de l’ancien occupant (facultatif)',
    occupantPlaceholder: 'Ex. Martin',
    pdlLabel: 'Votre numéro PDL ou PCE (14 chiffres)',
    pdlPlaceholder: 'Ex. 12345678901234',
    pdlError: 'Le PDL/PCE est composé de 14 chiffres',
    addressError: 'Merci de saisir une adresse complète',
    submit: 'Valider mes informations',
  },
  promo: {
    placeholder: 'Ex. CHE982314',
    apply: 'OK',
    applyLabel: 'Appliquer le code',
    ok: 'Code parrainage appliqué',
    error: 'Code invalide : 3 lettres majuscules suivies de 6 chiffres (ex. CHE982314)',
  },
  offre: {
    choose: 'Je choisis cette offre',
    chosen: 'Offre choisie',
    priceNote: 'Mensualité estimée — exemple',
    none: 'Aucune offre disponible pour ces énergies.',
  },
  options: { add: 'Ajouter', added: 'Ajoutée' },
  coordonnees: {
    civility: 'Civilité',
    madame: 'Madame',
    monsieur: 'Monsieur',
    firstName: 'Prénom',
    lastName: 'Nom',
    email: 'Adresse e-mail',
    phone: 'Numéro de téléphone',
    birthdate: 'Date de naissance',
    emailError: 'Merci de saisir une adresse e-mail valide',
    phoneError: 'Merci de saisir un numéro de téléphone à 10 chiffres',
    rgpdEngie: 'Je souhaite recevoir par voie électronique des offres commerciales personnalisées des sociétés du Groupe ENGIE pour les solutions autour de l’énergie, la mobilité et l’amélioration du confort et du quotidien dans mon logement et mon local professionnel.',
    rgpdPartners: 'J’accepte de recevoir par voie électronique de la part de la société ENGIE des offres personnalisées de ses partenaires intervenant dans les domaines de l’habitat, des services et solutions énergétiques ainsi que de la mobilité électrique.',
    parrainage: 'J’ai lu et j’accepte le règlement de parrainage ENGIE.',
  },
  releves: { elec: 'Index électricité (kWh)', gaz: 'Index gaz (m³)', numberError: 'Merci de saisir uniquement des chiffres' },
  paiement: {
    dayTitle: 'Choisissez la date de vos prélèvements qui vous convient',
    dayInfo: 'Vous serez prélevé à la même date tous les mois',
    dayError: 'Merci de sélectionner une date de prélèvement avant de valider',
    days: [5, 10, 15, 20, 25],
    dayLabel: 'Le {jour} du mois',
    iban: 'IBAN',
    ibanDemo: 'Prototype : la saisie des coordonnées bancaires est désactivée, aucun IBAN n’est collecté.',
  },
  mandat: {
    sign: 'Je signe le mandat',
    signed: 'Votre mandat a bien été signé (simulation du prototype : aucun mandat n’est créé).',
    validateText: 'Il ne vous reste plus qu’à cliquer sur Valider pour nous confirmer votre demande de souscription',
    signError: 'Merci de signer le mandat avant de valider',
  },
  confirmation: { restart: 'Recommencer la démonstration', mailDemo: 'Prototype : aucun e-mail n’est envoyé.' },
  recap: {
    title: 'Ma souscription',
    energies: 'Énergies',
    situation: 'Situation',
    date: 'Début du contrat',
    adresse: 'Adresse',
    offre: 'Offre',
    options: 'Options',
    total: 'Mensualité estimée (exemple)',
    none: 'Aucune',
    edit: 'Modifier',
  },
};

/* SAMPLE address suggestions (no address service is called) */
export const SAMPLE_ADDRESSES = [
  '4 Rue du Cap, 22240 Plévenon',
  '10 Rue de Rivoli, 75004 Paris',
  '25 Avenue Jean Jaurès, 69007 Lyon',
  '8 Quai des Chartrons, 33000 Bordeaux',
  '3 Place du Capitole, 31000 Toulouse',
  '12 Rue de la République, 13001 Marseille',
  '6 Rue Nationale, 59000 Lille',
  '18 Boulevard Victor Hugo, 44000 Nantes',
];
