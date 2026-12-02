/*
 * Subscription funnel (prototype) configuration.
 * Texts come from the ENGIE tel4 funnel configuration (souscription-tel4-contrat.model.json).
 * Offers, prices, options and address suggestions are SAMPLE DATA for the prototype:
 * the prototype calls no service and sends no data anywhere.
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

export const TEXTS = {
  demoNotice: 'Prototype de démonstration : aucune donnée n’est transmise à ENGIE ni enregistrée. Offres et prix donnés à titre d’exemple.',
  back: 'Retour',
  validate: 'Valider',
  next: 'Je continue',
  skip: 'Passer cette étape',
  required: 'Ce champ est obligatoire',
  projet: {
    questions: {
      energies: 'Vos énergies',
      situation: 'Votre situation',
      date: 'Date souhaitée',
      adresse: 'Votre adresse',
    },
    energies: {
      title: 'Sélectionnez vos énergies',
      elec: 'Electricité verte<sup>(1)</sup>',
      gaz: 'Gaz naturel',
      info: 'Pour plus de simplicité, réunissez vos deux énergies sous un même contrat.',
      error: 'Merci de sélectionner au moins une énergie',
      answers: { elec: 'Electricité', gaz: 'Gaz', both: 'Gaz et électricité' },
    },
    client: {
      title: 'Êtes-vous déjà chez ENGIE ?',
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
    date: {
      title: 'Sélectionnez votre date de début de contrat',
      info: 'En choisissant cette date de début de contrat(s), je demande que l’exécution de mon contrat commence avant la fin du délai de rétractation et suis informé(e) qu’en cas de rétractation, je serais redevable envers le fournisseur ENGIE de la fourniture d’énergie jusqu’à la communication de ma décision de rétractation.<br>Important : cette date dépend des délais de prise en charge du distributeur d’énergie (ENEDIS pour l’électricité, GRDF pour le gaz).',
      prev: 'Mois précédent',
      next: 'Mois suivant',
      error: 'Merci de sélectionner une date',
    },
    adresse: {
      title: 'Localisez votre nouveau logement',
      titleCHF: 'Localisez votre logement',
      manual: 'Saisir l’adresse manuellement',
      auto: 'Récupérer l’adresse à partir du PDL/PCE',
      infoCHF: '<strong>Souscription plus rapide :</strong> Vous changez de fournisseur ? Le PDL (pour l’électricité) et le PCE (pour le gaz) sont composés de 14 chiffres et se trouvent sur vos factures d’énergie.',
      infoEMDM: 'Vous emménagez ? Pour l’électricité, le PDL (PRM) est disponible sur votre compteur Linky, en appuyant sur la touche + de votre compteur.',
      manualTitle: 'Saisissez l’adresse de votre nouveau logement',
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
      consent: 'En cliquant sur le bouton “valider”, j’autorise expressément ENGIE à demander, en mon nom et pour mon compte, au gestionnaire de réseau de distribution, et à recevoir de ce dernier, mes données de consommation ainsi que ma puissance souscrite et mon option tarifaire, afin de me proposer des offres électricité et/ou de gaz naturel adaptées à ces informations.',
      submit: 'Valider mes informations',
    },
    promo: {
      placeholder: 'Ex. CHE982314',
      apply: 'OK',
      applyLabel: 'Appliquer le code',
      ok: 'Code parrainage appliqué',
      error: 'Code invalide : 3 lettres majuscules suivies de 6 chiffres (ex. CHE982314)',
    },
    ctaError: 'Merci de répondre à toutes les questions',
  },
  offre: {
    title: 'Nos offres pour vous',
    estimation: 'Prenez quelques instants pour calculer dès maintenant votre budget mensuel en énergie à partir de vos habitudes de consommation. Votre demande de souscription sera traitée encore plus rapidement.',
    choose: 'Je choisis cette offre',
    chosen: 'Offre choisie',
    priceNote: 'Mensualité estimée — exemple',
    reassuranceTitle: 'À retrouver dans toutes nos offres',
    reassurance: [
      { icon: 'reassurance-resilier', html: '<strong>La liberté de résilier</strong> quand vous le voulez, sans engagement de durée ni frais de résiliation' },
      { icon: 'reassurance-service-client', html: '<strong>Service client 7/7j par téléphone ou par chat <sup>(4)</sup>,</strong> c’est la garantie d’avoir un conseiller disponible pour répondre à toutes vos questions quand vous le souhaitez' },
      { icon: 'reassurance-electricite-verte', html: '<strong>Des offres d’électricité verte<sup>(1)</sup></strong> certifiées par des garanties d’origine (hydraulique, éolienne et solaire)' },
      { icon: 'reassurance-facture-en-ligne', html: '<strong>Le service Facture en Ligne</strong>. Votre facture est disponible dans votre <strong>Espace Client</strong>. Fini le papier !' },
    ],
  },
  options: {
    title: 'Mes options (facultatif)',
    subtitle: 'Les options compatibles avec mon offre !',
    reassurance: 'Pour toutes nos offres, le prix des options/services sera intégré dans vos mensualités. Résiliable à tout moment, ces services sont 100% sans engagement de durée !',
    add: 'Ajouter',
    added: 'Ajoutée',
  },
  coordonnees: {
    title: 'Mes coordonnées personnelles',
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
    documentsTitle: 'Vos documents et factures',
    felTitle: 'Vos factures seront disponibles dans votre Espace Client',
    felDesc: 'Un e-mail vous prévient du montant et de la date de prélèvement, le jour même de l’édition de votre facture.',
    bloctel: 'Vous pouvez vous inscrire gratuitement sur la liste d’opposition au démarchage téléphonique, dans le cadre du dispositif Bloctel.',
    parrainage: 'J’ai lu et j’accepte le règlement de parrainage ENGIE.',
  },
  releves: {
    title: 'Mes relevés de compteur du logement (facultatif)',
    subtitle: 'En renseignant maintenant vos relevés de compteur, vous évitez les éventuels frais de déplacement d’un technicien ENEDIS/GRDF et accélérez la mise en place de votre souscription.',
    explanation: 'Ces données se trouvent sur votre compteur. Pour un emménagement, saisir les relevés du nouveau logement.',
    entryTitle: 'Mes relevés de compteur',
    elec: 'Index électricité (kWh)',
    gaz: 'Index gaz (m³)',
    contact: 'Un conseiller vous recontactera plus tard pour récupérer vos relevés de compteur si nécessaire',
    numberError: 'Merci de saisir uniquement des chiffres',
  },
  paiement: {
    title: 'Mes coordonnées bancaires',
    argumentTitle: 'Le prélèvement mensuel : simple et automatique',
    argument: 'Chaque mois : vous réglez un montant identique, par prélèvement automatique, à la même date pendant 11 mois. Le 12e mois : vous recevez votre facture annuelle. Si vous avez moins consommé que prévu, nous vous remboursons la différence. Sinon, vous réglez ce qui reste à payer.',
    dayTitle: 'Choisissez la date de vos prélèvements qui vous convient',
    dayInfo: 'Vous serez prélevé à la même date tous les mois',
    dayError: 'Merci de sélectionner une date de prélèvement avant de valider',
    days: [5, 10, 15, 20, 25],
    dayLabel: 'Le {jour} du mois',
    iban: 'IBAN',
    ibanDemo: 'Prototype : la saisie des coordonnées bancaires est désactivée, aucun IBAN n’est collecté.',
    ibanInfo: 'Vos données sont sécurisées. Votre IBAN nous permet de mettre en place le prélèvement automatique. Vous ne serez pas prélevé avant l’activation de votre contrat.',
    mensualite: 'Un conseiller vous appellera pour calculer précisément votre mensualité et finaliser votre souscription. Un peu plus tard, nous activerons votre contrat et déclencherons votre premier prélèvement.',
  },
  mandat: {
    title: 'Mon mandat SEPA',
    text: 'J’autorise ENGIE à prélever mon compte en signant cette demande d’autorisation de prélèvement que je transmets à ma banque.',
    sign: 'Je signe le mandat',
    signed: 'Votre mandat a bien été signé (simulation du prototype : aucun mandat n’est créé).',
    validateText: 'Il ne vous reste plus qu’à cliquer sur Valider pour nous confirmer votre demande de souscription',
    signError: 'Merci de signer le mandat avant de valider',
  },
  confirmation: {
    title: 'Merci de nous avoir fait confiance {prenom}',
    subtitle: 'Votre contrat commence le {date}',
    mail: 'Nous vous avons envoyé un récapitulatif par mail',
    mailDemo: '(prototype : aucun e-mail n’est envoyé)',
    infoTitle: 'Important :',
    info: 'Si des informations sont nécessaires, vous serez contacté(e) par téléphone par un conseiller ENGIE dans moins de 48 heures pour finaliser votre souscription. Merci de vous rendre disponible.',
    stepsTitle: 'Ma souscription est terminée ! Et maintenant ?',
    steps: {
      EMDM: [
        { title: 'Je signe mon contrat', desc: 'Après votre souscription, vous recevrez votre contrat par email sous 24 heures. Si un technicien doit intervenir pour rétablir votre compteur, nous conviendrons ensemble du créneau horaire de son passage.' },
        { title: 'Je reçois ma facture de souscription', desc: 'Votre facture de souscription est disponible 72 h après l’activation de votre contrat dans votre Espace Client (10 jours si vous avez opté pour la facture papier). La facture de souscription comprend au maximum 2 mois d’abonnement (gaz et/ou électricité) ainsi que les frais de mise en service.' },
        { title: 'J’active mon Espace Client et j’agis avec ENGIE !', desc: 'Connectez-vous dès maintenant à votre Espace Client pour accéder à vos services et conseils personnalisés : consulter et comprendre vos factures, suivi de consommation, ...' },
      ],
      CHF: [
        { title: 'Je signe mon contrat', desc: 'Vous recevez votre contrat par e-mail (ou par courrier). Vous le validez par une signature électronique simple et rapide. Important : il peut y avoir un délai allant jusqu’à 30 jours entre le traitement de la demande et l’activation de votre contrat.' },
        { title: 'Je reçois ma facture de souscription', desc: 'Vous recevez votre facture de souscription environ 10 jours après la date d’effet. Celle-ci comprend uniquement le paiement en avance de 2 mois d’abonnement maximum, pour chaque énergie souscrite. La résiliation de contrat chez votre ancien fournisseur est automatique, vous n’avez rien à faire.' },
        { title: 'J’active mon Espace Client et j’agis avec ENGIE !', desc: 'Connectez-vous dès maintenant à votre Espace Client pour accéder à vos services et conseils personnalisés : consulter et comprendre vos factures, suivi de consommation, ...' },
      ],
    },
    home: 'Retour au site',
    restart: 'Recommencer la démonstration',
  },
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

/* SAMPLE offers (names from the ENGIE site, prices are examples) */
export const OFFERS = [
  {
    id: 'elec-ref', energies: ['elec'], name: 'Elec Référence 3 ans', badge: 'Promo', promo: '100€ TTC offerts', desc: 'Votre prix du kWh HTT fixe pendant 3 ans', price: 79,
  },
  {
    id: 'happy-we', energies: ['elec'], name: 'Happy Week-end', badge: 'Nouveauté', promo: '100€ TTC offerts', desc: 'Votre prix du kWh HTT fixe 3 ans avec -30 % les week-ends et jours fériés', price: 74,
  },
  {
    id: 'elec-car', energies: ['elec'], name: 'Elec’Car', desc: 'Rechargez votre véhicule avec -50% sur le prix du kWh la nuit', price: 82,
  },
  {
    id: 'gaz-ref', energies: ['gaz'], name: 'Gaz Référence 3 ans', badge: 'Promo', promo: '100€ TTC offerts', desc: 'Votre prix du kWh HTT fixe pendant 3 ans', price: 96,
  },
  {
    id: 'duo-ref', energies: ['elec', 'gaz'], name: 'Duo Référence 3 ans', badge: 'Promo', promo: '200€ TTC offerts', desc: 'L’électricité verte et le gaz naturel réunis dans un même contrat, prix du kWh HTT fixe 3 ans', price: 168,
  },
];

/* SAMPLE options */
export const OPTIONS = [
  {
    id: 'vert-plus', energies: ['elec', 'gaz'], name: 'Elec Vert + & Gaz Vert +', desc: 'Soutenez les producteurs d’énergie verte en France', price: 3,
  },
  {
    id: 'assurance', energies: ['elec', 'gaz'], name: 'Assurance Facture', desc: 'Vos factures d’énergie prises en charge en cas d’imprévu', price: 4.5,
  },
  {
    id: 'depannage', energies: ['elec', 'gaz'], name: 'Dépannage Express', desc: 'Un professionnel chez vous pour vos pannes d’électricité ou de gaz', price: 6,
  },
  {
    id: 'ma-conso-plus', energies: ['elec'], name: 'Ma conso+', desc: 'Un kit à installer facilement sur votre compteur Linky : vos consommations en temps réel', price: 3.99,
  },
];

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

/*
 * Authoring model: every text above can be overridden from the block table.
 * A one-cell row is a group header (e.g. "Étape : Offre"); the rows below it are
 * "label | value". List groups (Offres, Options, ...) use one row per item.
 * The import writes all groups with the default values, so authors see every field.
 */
export const AUTHORING = [
  {
    group: 'Général',
    fields: [
      ['Message prototype', 'demoNotice'], ['Bouton retour', 'back'], ['Bouton valider', 'validate'],
      ['Bouton continuer', 'next'], ['Bouton passer', 'skip'], ['Champ obligatoire', 'required'],
      ['Étape Offre (barre de progression)', 'steps.offre'], ['Étape Options (barre de progression)', 'steps.options'],
      ['Étape Coordonnées (barre de progression)', 'steps.coordonnees'], ['Étape Relevés (barre de progression)', 'steps.releves'],
      ['Étape Paiement (barre de progression)', 'steps.paiement'], ['Étape Mandat (barre de progression)', 'steps.mandat'],
    ],
  },
  {
    group: 'Étape : Mon projet',
    fields: [
      ['Question énergies', 'projet.questions.energies'], ['Question situation', 'projet.questions.situation'],
      ['Question date', 'projet.questions.date'], ['Question adresse', 'projet.questions.adresse'],
      ['Message si incomplet', 'projet.ctaError'],
      ['Code parrainage : exemple', 'projet.promo.placeholder'], ['Code parrainage : bouton', 'projet.promo.apply'],
      ['Code parrainage : accepté', 'projet.promo.ok'], ['Code parrainage : erreur', 'projet.promo.error'],
    ],
  },
  {
    group: 'Panneau : Énergies',
    fields: [
      ['Titre', 'projet.energies.title'], ['Électricité', 'projet.energies.elec'], ['Gaz', 'projet.energies.gaz'],
      ['Information', 'projet.energies.info'], ['Erreur', 'projet.energies.error'],
      ['Réponse électricité', 'projet.energies.answers.elec'], ['Réponse gaz', 'projet.energies.answers.gaz'],
      ['Réponse électricité et gaz', 'projet.energies.answers.both'],
    ],
  },
  {
    group: 'Panneau : Client et situation',
    fields: [
      ['Titre client', 'projet.client.title'], ['Réponse oui', 'projet.client.yes'], ['Réponse non', 'projet.client.no'],
      ['Information déjà client', 'projet.client.yesInfo'], ['Bouton connexion', 'projet.client.yesLink'],
      ['Lien connexion', 'projet.client.yesHref'], ['Titre situation', 'projet.situation.title'],
      ['Emménagement', 'projet.situation.EMDM'], ['Changement de fournisseur', 'projet.situation.CHF'],
      ['Erreur', 'projet.situation.error'],
    ],
  },
  {
    group: 'Panneau : Date',
    fields: [
      ['Titre', 'projet.date.title'], ['Information', 'projet.date.info'], ['Mois précédent', 'projet.date.prev'],
      ['Mois suivant', 'projet.date.next'], ['Erreur', 'projet.date.error'],
    ],
  },
  {
    group: 'Panneau : Adresse',
    fields: [
      ['Titre emménagement', 'projet.adresse.title'], ['Titre changement de fournisseur', 'projet.adresse.titleCHF'],
      ['Choix saisie manuelle', 'projet.adresse.manual'], ['Choix PDL/PCE', 'projet.adresse.auto'],
      ['Information emménagement', 'projet.adresse.infoEMDM'], ['Information changement de fournisseur', 'projet.adresse.infoCHF'],
      ['Titre saisie', 'projet.adresse.manualTitle'], ['Libellé adresse', 'projet.adresse.addressLabel'],
      ['Exemple adresse', 'projet.adresse.addressPlaceholder'], ['Aucun résultat', 'projet.adresse.noResult'],
      ['Libellé suggestions', 'projet.adresse.suggestionsHelp'], ['Libellé ancien occupant', 'projet.adresse.occupantLabel'],
      ['Exemple ancien occupant', 'projet.adresse.occupantPlaceholder'], ['Libellé PDL/PCE', 'projet.adresse.pdlLabel'],
      ['Exemple PDL/PCE', 'projet.adresse.pdlPlaceholder'], ['Erreur PDL/PCE', 'projet.adresse.pdlError'],
      ['Erreur adresse', 'projet.adresse.addressError'], ['Consentement', 'projet.adresse.consent'],
      ['Bouton', 'projet.adresse.submit'],
    ],
  },
  {
    group: 'Étape : Offre',
    fields: [
      ['Titre', 'offre.title'], ['Information', 'offre.estimation'], ['Bouton choisir', 'offre.choose'],
      ['Bouton choisi', 'offre.chosen'], ['Mention prix', 'offre.priceNote'], ['Titre réassurance', 'offre.reassuranceTitle'],
    ],
  },
  {
    group: 'Étape : Options',
    fields: [
      ['Titre', 'options.title'], ['Sous-titre', 'options.subtitle'], ['Information', 'options.reassurance'],
      ['Bouton ajouter', 'options.add'], ['Bouton ajoutée', 'options.added'],
    ],
  },
  {
    group: 'Étape : Coordonnées',
    fields: [
      ['Titre', 'coordonnees.title'], ['Civilité', 'coordonnees.civility'], ['Madame', 'coordonnees.madame'],
      ['Monsieur', 'coordonnees.monsieur'], ['Prénom', 'coordonnees.firstName'], ['Nom', 'coordonnees.lastName'],
      ['E-mail', 'coordonnees.email'], ['Téléphone', 'coordonnees.phone'], ['Date de naissance', 'coordonnees.birthdate'],
      ['Erreur e-mail', 'coordonnees.emailError'], ['Erreur téléphone', 'coordonnees.phoneError'],
      ['Consentement ENGIE', 'coordonnees.rgpdEngie'], ['Consentement partenaires', 'coordonnees.rgpdPartners'],
      ['Titre documents', 'coordonnees.documentsTitle'], ['Titre facture en ligne', 'coordonnees.felTitle'],
      ['Texte facture en ligne', 'coordonnees.felDesc'], ['Mention Bloctel', 'coordonnees.bloctel'],
      ['Consentement parrainage', 'coordonnees.parrainage'],
    ],
  },
  {
    group: 'Étape : Relevés',
    fields: [
      ['Titre', 'releves.title'], ['Sous-titre', 'releves.subtitle'], ['Titre saisie', 'releves.entryTitle'],
      ['Explication', 'releves.explanation'], ['Index électricité', 'releves.elec'], ['Index gaz', 'releves.gaz'],
      ['Information conseiller', 'releves.contact'], ['Erreur', 'releves.numberError'],
    ],
  },
  {
    group: 'Étape : Paiement',
    fields: [
      ['Titre', 'paiement.title'], ['Titre mensualisation', 'paiement.argumentTitle'], ['Texte mensualisation', 'paiement.argument'],
      ['Titre date de prélèvement', 'paiement.dayTitle'], ['Jours de prélèvement', 'paiement.days'],
      ['Libellé jour', 'paiement.dayLabel'], ['Information date', 'paiement.dayInfo'], ['Erreur date', 'paiement.dayError'],
      ['Libellé IBAN', 'paiement.iban'], ['Mention prototype IBAN', 'paiement.ibanDemo'], ['Information IBAN', 'paiement.ibanInfo'],
      ['Information mensualité', 'paiement.mensualite'],
    ],
  },
  {
    group: 'Étape : Mandat',
    fields: [
      ['Titre', 'mandat.title'], ['Texte', 'mandat.text'], ['Bouton signer', 'mandat.sign'], ['Mandat signé', 'mandat.signed'],
      ['Texte validation', 'mandat.validateText'], ['Erreur', 'mandat.signError'],
    ],
  },
  {
    group: 'Étape : Confirmation',
    fields: [
      ['Titre', 'confirmation.title'], ['Sous-titre', 'confirmation.subtitle'], ['E-mail envoyé', 'confirmation.mail'],
      ['Mention prototype e-mail', 'confirmation.mailDemo'], ['Titre information', 'confirmation.infoTitle'],
      ['Information', 'confirmation.info'], ['Titre étapes', 'confirmation.stepsTitle'], ['Bouton retour au site', 'confirmation.home'],
      ['Bouton recommencer', 'confirmation.restart'],
    ],
  },
  {
    group: 'Récapitulatif',
    fields: [
      ['Titre', 'recap.title'], ['Énergies', 'recap.energies'], ['Situation', 'recap.situation'], ['Début du contrat', 'recap.date'],
      ['Adresse', 'recap.adresse'], ['Offre', 'recap.offre'], ['Options', 'recap.options'], ['Total', 'recap.total'],
      ['Aucune option', 'recap.none'], ['Modifier', 'recap.edit'],
    ],
  },
];

/* list groups: one row per item, cells in the order of `columns` */
export const LIST_GROUPS = {
  offres: { group: 'Liste : Offres', columns: ['Nom', 'Énergies (électricité, gaz)', 'Badge', 'Avantage', 'Description', 'Prix mensuel (€)'] },
  options: { group: 'Liste : Options', columns: ['Nom', 'Énergies (électricité, gaz)', 'Description', 'Prix mensuel (€)'] },
  reassurance: { group: 'Liste : Réassurance (étape Offre)', columns: ['Texte'] },
  etapesEMDM: { group: 'Liste : Et maintenant ? (emménagement)', columns: ['Titre', 'Description'] },
  etapesCHF: { group: 'Liste : Et maintenant ? (changement de fournisseur)', columns: ['Titre', 'Description'] },
  adresses: { group: 'Liste : Adresses d’exemple', columns: ['Adresse'] },
};
