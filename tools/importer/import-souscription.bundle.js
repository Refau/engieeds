/* eslint-disable */
var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-souscription.js
  var import_souscription_exports = {};
  __export(import_souscription_exports, {
    default: () => import_souscription_default
  });

  // blocks/souscription/souscription-config.js
  var STEPS = [
    { id: "projet", label: "Mon projet" },
    { id: "offre", label: "Offre" },
    { id: "options", label: "Options" },
    { id: "coordonnees", label: "Coordonn\xE9es" },
    { id: "releves", label: "Relev\xE9s" },
    { id: "paiement", label: "Paiement" },
    { id: "mandat", label: "Mandat" },
    { id: "confirmation", label: "Confirmation" }
  ];
  var TEXTS = {
    demoNotice: "Prototype de d\xE9monstration : aucune donn\xE9e n\u2019est transmise \xE0 ENGIE ni enregistr\xE9e. Offres et prix donn\xE9s \xE0 titre d\u2019exemple.",
    back: "Retour",
    validate: "Valider",
    next: "Je continue",
    skip: "Passer cette \xE9tape",
    required: "Ce champ est obligatoire",
    projet: {
      questions: {
        energies: "Vos \xE9nergies",
        situation: "Votre situation",
        date: "Date souhait\xE9e",
        adresse: "Votre adresse"
      },
      energies: {
        title: "S\xE9lectionnez vos \xE9nergies",
        elec: "Electricit\xE9 verte<sup>(1)</sup>",
        gaz: "Gaz naturel",
        info: "Pour plus de simplicit\xE9, r\xE9unissez vos deux \xE9nergies sous un m\xEAme contrat.",
        error: "Merci de s\xE9lectionner au moins une \xE9nergie",
        answers: { elec: "Electricit\xE9", gaz: "Gaz", both: "Gaz et \xE9lectricit\xE9" }
      },
      client: {
        title: "\xCAtes-vous d\xE9j\xE0 chez ENGIE ?",
        yes: "Oui, je suis client",
        no: "Pas encore",
        yesInfo: "D\xE9j\xE0 client ? Connectez-vous \xE0 votre Espace Client pour retrouver vos informations et souscrire plus rapidement.",
        yesLink: "Me connecter",
        yesHref: "/souscription/connexion-contrat"
      },
      situation: {
        title: "Que voulez-vous faire ?",
        EMDM: "Emm\xE9nager avec ENGIE",
        CHF: "Changer de fournisseur pour ENGIE",
        error: "Merci de s\xE9lectionner votre situation"
      },
      date: {
        title: "S\xE9lectionnez votre date de d\xE9but de contrat",
        info: "En choisissant cette date de d\xE9but de contrat(s), je demande que l\u2019ex\xE9cution de mon contrat commence avant la fin du d\xE9lai de r\xE9tractation et suis inform\xE9(e) qu\u2019en cas de r\xE9tractation, je serais redevable envers le fournisseur ENGIE de la fourniture d\u2019\xE9nergie jusqu\u2019\xE0 la communication de ma d\xE9cision de r\xE9tractation.<br>Important : cette date d\xE9pend des d\xE9lais de prise en charge du distributeur d\u2019\xE9nergie (ENEDIS pour l\u2019\xE9lectricit\xE9, GRDF pour le gaz).",
        prev: "Mois pr\xE9c\xE9dent",
        next: "Mois suivant",
        error: "Merci de s\xE9lectionner une date"
      },
      adresse: {
        title: "Localisez votre nouveau logement",
        titleCHF: "Localisez votre logement",
        manual: "Saisir l\u2019adresse manuellement",
        auto: "R\xE9cup\xE9rer l\u2019adresse \xE0 partir du PDL/PCE",
        infoCHF: "<strong>Souscription plus rapide :</strong> Vous changez de fournisseur ? Le PDL (pour l\u2019\xE9lectricit\xE9) et le PCE (pour le gaz) sont compos\xE9s de 14 chiffres et se trouvent sur vos factures d\u2019\xE9nergie.",
        infoEMDM: "Vous emm\xE9nagez ? Pour l\u2019\xE9lectricit\xE9, le PDL (PRM) est disponible sur votre compteur Linky, en appuyant sur la touche + de votre compteur.",
        manualTitle: "Saisissez l\u2019adresse de votre nouveau logement",
        addressLabel: "Votre nouvelle adresse",
        addressPlaceholder: "Ex. 4 Rue du Cap, 22240 Pl\xE9venon",
        noResult: "Aucun r\xE9sultat",
        suggestionsHelp: "Suggestions d\u2019exemple (prototype)",
        occupantLabel: "Nom de l\u2019ancien occupant (facultatif)",
        occupantPlaceholder: "Ex. Martin",
        pdlLabel: "Votre num\xE9ro PDL ou PCE (14 chiffres)",
        pdlPlaceholder: "Ex. 12345678901234",
        pdlError: "Le PDL/PCE est compos\xE9 de 14 chiffres",
        addressError: "Merci de saisir une adresse compl\xE8te",
        consent: "En cliquant sur le bouton \u201Cvalider\u201D, j\u2019autorise express\xE9ment ENGIE \xE0 demander, en mon nom et pour mon compte, au gestionnaire de r\xE9seau de distribution, et \xE0 recevoir de ce dernier, mes donn\xE9es de consommation ainsi que ma puissance souscrite et mon option tarifaire, afin de me proposer des offres \xE9lectricit\xE9 et/ou de gaz naturel adapt\xE9es \xE0 ces informations.",
        submit: "Valider mes informations"
      },
      promo: {
        placeholder: "Ex. CHE982314",
        apply: "OK",
        applyLabel: "Appliquer le code",
        ok: "Code parrainage appliqu\xE9",
        error: "Code invalide : 3 lettres majuscules suivies de 6 chiffres (ex. CHE982314)"
      },
      ctaError: "Merci de r\xE9pondre \xE0 toutes les questions"
    },
    offre: {
      title: "Nos offres pour vous",
      estimation: "Prenez quelques instants pour calculer d\xE8s maintenant votre budget mensuel en \xE9nergie \xE0 partir de vos habitudes de consommation. Votre demande de souscription sera trait\xE9e encore plus rapidement.",
      choose: "Je choisis cette offre",
      chosen: "Offre choisie",
      priceNote: "Mensualit\xE9 estim\xE9e \u2014 exemple",
      reassuranceTitle: "\xC0 retrouver dans toutes nos offres",
      reassurance: [
        { icon: "reassurance-resilier", html: "<strong>La libert\xE9 de r\xE9silier</strong> quand vous le voulez, sans engagement de dur\xE9e ni frais de r\xE9siliation" },
        { icon: "reassurance-service-client", html: "<strong>Service client 7/7j par t\xE9l\xE9phone ou par chat <sup>(4)</sup>,</strong> c\u2019est la garantie d\u2019avoir un conseiller disponible pour r\xE9pondre \xE0 toutes vos questions quand vous le souhaitez" },
        { icon: "reassurance-electricite-verte", html: "<strong>Des offres d\u2019\xE9lectricit\xE9 verte<sup>(1)</sup></strong> certifi\xE9es par des garanties d\u2019origine (hydraulique, \xE9olienne et solaire)" },
        { icon: "reassurance-facture-en-ligne", html: "<strong>Le service Facture en Ligne</strong>. Votre facture est disponible dans votre <strong>Espace Client</strong>. Fini le papier !" }
      ]
    },
    options: {
      title: "Mes options (facultatif)",
      subtitle: "Les options compatibles avec mon offre !",
      reassurance: "Pour toutes nos offres, le prix des options/services sera int\xE9gr\xE9 dans vos mensualit\xE9s. R\xE9siliable \xE0 tout moment, ces services sont 100% sans engagement de dur\xE9e !",
      add: "Ajouter",
      added: "Ajout\xE9e"
    },
    coordonnees: {
      title: "Mes coordonn\xE9es personnelles",
      civility: "Civilit\xE9",
      madame: "Madame",
      monsieur: "Monsieur",
      firstName: "Pr\xE9nom",
      lastName: "Nom",
      email: "Adresse e-mail",
      phone: "Num\xE9ro de t\xE9l\xE9phone",
      birthdate: "Date de naissance",
      emailError: "Merci de saisir une adresse e-mail valide",
      phoneError: "Merci de saisir un num\xE9ro de t\xE9l\xE9phone \xE0 10 chiffres",
      rgpdEngie: "Je souhaite recevoir par voie \xE9lectronique des offres commerciales personnalis\xE9es des soci\xE9t\xE9s du Groupe ENGIE pour les solutions autour de l\u2019\xE9nergie, la mobilit\xE9 et l\u2019am\xE9lioration du confort et du quotidien dans mon logement et mon local professionnel.",
      rgpdPartners: "J\u2019accepte de recevoir par voie \xE9lectronique de la part de la soci\xE9t\xE9 ENGIE des offres personnalis\xE9es de ses partenaires intervenant dans les domaines de l\u2019habitat, des services et solutions \xE9nerg\xE9tiques ainsi que de la mobilit\xE9 \xE9lectrique.",
      documentsTitle: "Vos documents et factures",
      felTitle: "Vos factures seront disponibles dans votre Espace Client",
      felDesc: "Un e-mail vous pr\xE9vient du montant et de la date de pr\xE9l\xE8vement, le jour m\xEAme de l\u2019\xE9dition de votre facture.",
      bloctel: "Vous pouvez vous inscrire gratuitement sur la liste d\u2019opposition au d\xE9marchage t\xE9l\xE9phonique, dans le cadre du dispositif Bloctel.",
      parrainage: "J\u2019ai lu et j\u2019accepte le r\xE8glement de parrainage ENGIE."
    },
    releves: {
      title: "Mes relev\xE9s de compteur du logement (facultatif)",
      subtitle: "En renseignant maintenant vos relev\xE9s de compteur, vous \xE9vitez les \xE9ventuels frais de d\xE9placement d\u2019un technicien ENEDIS/GRDF et acc\xE9l\xE9rez la mise en place de votre souscription.",
      explanation: "Ces donn\xE9es se trouvent sur votre compteur. Pour un emm\xE9nagement, saisir les relev\xE9s du nouveau logement.",
      entryTitle: "Mes relev\xE9s de compteur",
      elec: "Index \xE9lectricit\xE9 (kWh)",
      gaz: "Index gaz (m\xB3)",
      contact: "Un conseiller vous recontactera plus tard pour r\xE9cup\xE9rer vos relev\xE9s de compteur si n\xE9cessaire",
      numberError: "Merci de saisir uniquement des chiffres"
    },
    paiement: {
      title: "Mes coordonn\xE9es bancaires",
      argumentTitle: "Le pr\xE9l\xE8vement mensuel : simple et automatique",
      argument: "Chaque mois : vous r\xE9glez un montant identique, par pr\xE9l\xE8vement automatique, \xE0 la m\xEAme date pendant 11 mois. Le 12e mois : vous recevez votre facture annuelle. Si vous avez moins consomm\xE9 que pr\xE9vu, nous vous remboursons la diff\xE9rence. Sinon, vous r\xE9glez ce qui reste \xE0 payer.",
      dayTitle: "Choisissez la date de vos pr\xE9l\xE8vements qui vous convient",
      dayInfo: "Vous serez pr\xE9lev\xE9 \xE0 la m\xEAme date tous les mois",
      dayError: "Merci de s\xE9lectionner une date de pr\xE9l\xE8vement avant de valider",
      days: [5, 10, 15, 20, 25],
      dayLabel: "Le {jour} du mois",
      iban: "IBAN",
      ibanDemo: "Prototype : la saisie des coordonn\xE9es bancaires est d\xE9sactiv\xE9e, aucun IBAN n\u2019est collect\xE9.",
      ibanInfo: "Vos donn\xE9es sont s\xE9curis\xE9es. Votre IBAN nous permet de mettre en place le pr\xE9l\xE8vement automatique. Vous ne serez pas pr\xE9lev\xE9 avant l\u2019activation de votre contrat.",
      mensualite: "Un conseiller vous appellera pour calculer pr\xE9cis\xE9ment votre mensualit\xE9 et finaliser votre souscription. Un peu plus tard, nous activerons votre contrat et d\xE9clencherons votre premier pr\xE9l\xE8vement."
    },
    mandat: {
      title: "Mon mandat SEPA",
      text: "J\u2019autorise ENGIE \xE0 pr\xE9lever mon compte en signant cette demande d\u2019autorisation de pr\xE9l\xE8vement que je transmets \xE0 ma banque.",
      sign: "Je signe le mandat",
      signed: "Votre mandat a bien \xE9t\xE9 sign\xE9 (simulation du prototype : aucun mandat n\u2019est cr\xE9\xE9).",
      validateText: "Il ne vous reste plus qu\u2019\xE0 cliquer sur Valider pour nous confirmer votre demande de souscription",
      signError: "Merci de signer le mandat avant de valider"
    },
    confirmation: {
      title: "Merci de nous avoir fait confiance {prenom}",
      subtitle: "Votre contrat commence le {date}",
      mail: "Nous vous avons envoy\xE9 un r\xE9capitulatif par mail",
      mailDemo: "(prototype : aucun e-mail n\u2019est envoy\xE9)",
      infoTitle: "Important :",
      info: "Si des informations sont n\xE9cessaires, vous serez contact\xE9(e) par t\xE9l\xE9phone par un conseiller ENGIE dans moins de 48 heures pour finaliser votre souscription. Merci de vous rendre disponible.",
      stepsTitle: "Ma souscription est termin\xE9e ! Et maintenant ?",
      steps: {
        EMDM: [
          { title: "Je signe mon contrat", desc: "Apr\xE8s votre souscription, vous recevrez votre contrat par email sous 24 heures. Si un technicien doit intervenir pour r\xE9tablir votre compteur, nous conviendrons ensemble du cr\xE9neau horaire de son passage." },
          { title: "Je re\xE7ois ma facture de souscription", desc: "Votre facture de souscription est disponible 72 h apr\xE8s l\u2019activation de votre contrat dans votre Espace Client (10 jours si vous avez opt\xE9 pour la facture papier). La facture de souscription comprend au maximum 2 mois d\u2019abonnement (gaz et/ou \xE9lectricit\xE9) ainsi que les frais de mise en service." },
          { title: "J\u2019active mon Espace Client et j\u2019agis avec ENGIE !", desc: "Connectez-vous d\xE8s maintenant \xE0 votre Espace Client pour acc\xE9der \xE0 vos services et conseils personnalis\xE9s : consulter et comprendre vos factures, suivi de consommation, ..." }
        ],
        CHF: [
          { title: "Je signe mon contrat", desc: "Vous recevez votre contrat par e-mail (ou par courrier). Vous le validez par une signature \xE9lectronique simple et rapide. Important : il peut y avoir un d\xE9lai allant jusqu\u2019\xE0 30 jours entre le traitement de la demande et l\u2019activation de votre contrat." },
          { title: "Je re\xE7ois ma facture de souscription", desc: "Vous recevez votre facture de souscription environ 10 jours apr\xE8s la date d\u2019effet. Celle-ci comprend uniquement le paiement en avance de 2 mois d\u2019abonnement maximum, pour chaque \xE9nergie souscrite. La r\xE9siliation de contrat chez votre ancien fournisseur est automatique, vous n\u2019avez rien \xE0 faire." },
          { title: "J\u2019active mon Espace Client et j\u2019agis avec ENGIE !", desc: "Connectez-vous d\xE8s maintenant \xE0 votre Espace Client pour acc\xE9der \xE0 vos services et conseils personnalis\xE9s : consulter et comprendre vos factures, suivi de consommation, ..." }
        ]
      },
      home: "Retour au site",
      restart: "Recommencer la d\xE9monstration"
    },
    recap: {
      title: "Ma souscription",
      energies: "\xC9nergies",
      situation: "Situation",
      date: "D\xE9but du contrat",
      adresse: "Adresse",
      offre: "Offre",
      options: "Options",
      total: "Mensualit\xE9 estim\xE9e (exemple)",
      none: "Aucune",
      edit: "Modifier"
    }
  };
  var OFFERS = [
    {
      id: "elec-ref",
      energies: ["elec"],
      name: "Elec R\xE9f\xE9rence 3 ans",
      badge: "Promo",
      promo: "100\u20AC TTC offerts",
      desc: "Votre prix du kWh HTT fixe pendant 3 ans",
      price: 79
    },
    {
      id: "happy-we",
      energies: ["elec"],
      name: "Happy Week-end",
      badge: "Nouveaut\xE9",
      promo: "100\u20AC TTC offerts",
      desc: "Votre prix du kWh HTT fixe 3 ans avec -30 % les week-ends et jours f\xE9ri\xE9s",
      price: 74
    },
    {
      id: "elec-car",
      energies: ["elec"],
      name: "Elec\u2019Car",
      desc: "Rechargez votre v\xE9hicule avec -50% sur le prix du kWh la nuit",
      price: 82
    },
    {
      id: "gaz-ref",
      energies: ["gaz"],
      name: "Gaz R\xE9f\xE9rence 3 ans",
      badge: "Promo",
      promo: "100\u20AC TTC offerts",
      desc: "Votre prix du kWh HTT fixe pendant 3 ans",
      price: 96
    },
    {
      id: "duo-ref",
      energies: ["elec", "gaz"],
      name: "Duo R\xE9f\xE9rence 3 ans",
      badge: "Promo",
      promo: "200\u20AC TTC offerts",
      desc: "L\u2019\xE9lectricit\xE9 verte et le gaz naturel r\xE9unis dans un m\xEAme contrat, prix du kWh HTT fixe 3 ans",
      price: 168
    }
  ];
  var OPTIONS = [
    {
      id: "vert-plus",
      energies: ["elec", "gaz"],
      name: "Elec Vert + & Gaz Vert +",
      desc: "Soutenez les producteurs d\u2019\xE9nergie verte en France",
      price: 3
    },
    {
      id: "assurance",
      energies: ["elec", "gaz"],
      name: "Assurance Facture",
      desc: "Vos factures d\u2019\xE9nergie prises en charge en cas d\u2019impr\xE9vu",
      price: 4.5
    },
    {
      id: "depannage",
      energies: ["elec", "gaz"],
      name: "D\xE9pannage Express",
      desc: "Un professionnel chez vous pour vos pannes d\u2019\xE9lectricit\xE9 ou de gaz",
      price: 6
    },
    {
      id: "ma-conso-plus",
      energies: ["elec"],
      name: "Ma conso+",
      desc: "Un kit \xE0 installer facilement sur votre compteur Linky : vos consommations en temps r\xE9el",
      price: 3.99
    }
  ];
  var SAMPLE_ADDRESSES = [
    "4 Rue du Cap, 22240 Pl\xE9venon",
    "10 Rue de Rivoli, 75004 Paris",
    "25 Avenue Jean Jaur\xE8s, 69007 Lyon",
    "8 Quai des Chartrons, 33000 Bordeaux",
    "3 Place du Capitole, 31000 Toulouse",
    "12 Rue de la R\xE9publique, 13001 Marseille",
    "6 Rue Nationale, 59000 Lille",
    "18 Boulevard Victor Hugo, 44000 Nantes"
  ];
  var AUTHORING = [
    {
      group: "G\xE9n\xE9ral",
      fields: [
        ["Message prototype", "demoNotice"],
        ["Bouton retour", "back"],
        ["Bouton valider", "validate"],
        ["Bouton continuer", "next"],
        ["Bouton passer", "skip"],
        ["Champ obligatoire", "required"],
        ["\xC9tape Offre (barre de progression)", "steps.offre"],
        ["\xC9tape Options (barre de progression)", "steps.options"],
        ["\xC9tape Coordonn\xE9es (barre de progression)", "steps.coordonnees"],
        ["\xC9tape Relev\xE9s (barre de progression)", "steps.releves"],
        ["\xC9tape Paiement (barre de progression)", "steps.paiement"],
        ["\xC9tape Mandat (barre de progression)", "steps.mandat"]
      ]
    },
    {
      group: "\xC9tape : Mon projet",
      fields: [
        ["Question \xE9nergies", "projet.questions.energies"],
        ["Question situation", "projet.questions.situation"],
        ["Question date", "projet.questions.date"],
        ["Question adresse", "projet.questions.adresse"],
        ["Message si incomplet", "projet.ctaError"],
        ["Code parrainage : exemple", "projet.promo.placeholder"],
        ["Code parrainage : bouton", "projet.promo.apply"],
        ["Code parrainage : accept\xE9", "projet.promo.ok"],
        ["Code parrainage : erreur", "projet.promo.error"]
      ]
    },
    {
      group: "Panneau : \xC9nergies",
      fields: [
        ["Titre", "projet.energies.title"],
        ["\xC9lectricit\xE9", "projet.energies.elec"],
        ["Gaz", "projet.energies.gaz"],
        ["Information", "projet.energies.info"],
        ["Erreur", "projet.energies.error"],
        ["R\xE9ponse \xE9lectricit\xE9", "projet.energies.answers.elec"],
        ["R\xE9ponse gaz", "projet.energies.answers.gaz"],
        ["R\xE9ponse \xE9lectricit\xE9 et gaz", "projet.energies.answers.both"]
      ]
    },
    {
      group: "Panneau : Client et situation",
      fields: [
        ["Titre client", "projet.client.title"],
        ["R\xE9ponse oui", "projet.client.yes"],
        ["R\xE9ponse non", "projet.client.no"],
        ["Information d\xE9j\xE0 client", "projet.client.yesInfo"],
        ["Bouton connexion", "projet.client.yesLink"],
        ["Lien connexion", "projet.client.yesHref"],
        ["Titre situation", "projet.situation.title"],
        ["Emm\xE9nagement", "projet.situation.EMDM"],
        ["Changement de fournisseur", "projet.situation.CHF"],
        ["Erreur", "projet.situation.error"]
      ]
    },
    {
      group: "Panneau : Date",
      fields: [
        ["Titre", "projet.date.title"],
        ["Information", "projet.date.info"],
        ["Mois pr\xE9c\xE9dent", "projet.date.prev"],
        ["Mois suivant", "projet.date.next"],
        ["Erreur", "projet.date.error"]
      ]
    },
    {
      group: "Panneau : Adresse",
      fields: [
        ["Titre emm\xE9nagement", "projet.adresse.title"],
        ["Titre changement de fournisseur", "projet.adresse.titleCHF"],
        ["Choix saisie manuelle", "projet.adresse.manual"],
        ["Choix PDL/PCE", "projet.adresse.auto"],
        ["Information emm\xE9nagement", "projet.adresse.infoEMDM"],
        ["Information changement de fournisseur", "projet.adresse.infoCHF"],
        ["Titre saisie", "projet.adresse.manualTitle"],
        ["Libell\xE9 adresse", "projet.adresse.addressLabel"],
        ["Exemple adresse", "projet.adresse.addressPlaceholder"],
        ["Aucun r\xE9sultat", "projet.adresse.noResult"],
        ["Libell\xE9 suggestions", "projet.adresse.suggestionsHelp"],
        ["Libell\xE9 ancien occupant", "projet.adresse.occupantLabel"],
        ["Exemple ancien occupant", "projet.adresse.occupantPlaceholder"],
        ["Libell\xE9 PDL/PCE", "projet.adresse.pdlLabel"],
        ["Exemple PDL/PCE", "projet.adresse.pdlPlaceholder"],
        ["Erreur PDL/PCE", "projet.adresse.pdlError"],
        ["Erreur adresse", "projet.adresse.addressError"],
        ["Consentement", "projet.adresse.consent"],
        ["Bouton", "projet.adresse.submit"]
      ]
    },
    {
      group: "\xC9tape : Offre",
      fields: [
        ["Titre", "offre.title"],
        ["Information", "offre.estimation"],
        ["Bouton choisir", "offre.choose"],
        ["Bouton choisi", "offre.chosen"],
        ["Mention prix", "offre.priceNote"],
        ["Titre r\xE9assurance", "offre.reassuranceTitle"]
      ]
    },
    {
      group: "\xC9tape : Options",
      fields: [
        ["Titre", "options.title"],
        ["Sous-titre", "options.subtitle"],
        ["Information", "options.reassurance"],
        ["Bouton ajouter", "options.add"],
        ["Bouton ajout\xE9e", "options.added"]
      ]
    },
    {
      group: "\xC9tape : Coordonn\xE9es",
      fields: [
        ["Titre", "coordonnees.title"],
        ["Civilit\xE9", "coordonnees.civility"],
        ["Madame", "coordonnees.madame"],
        ["Monsieur", "coordonnees.monsieur"],
        ["Pr\xE9nom", "coordonnees.firstName"],
        ["Nom", "coordonnees.lastName"],
        ["E-mail", "coordonnees.email"],
        ["T\xE9l\xE9phone", "coordonnees.phone"],
        ["Date de naissance", "coordonnees.birthdate"],
        ["Erreur e-mail", "coordonnees.emailError"],
        ["Erreur t\xE9l\xE9phone", "coordonnees.phoneError"],
        ["Consentement ENGIE", "coordonnees.rgpdEngie"],
        ["Consentement partenaires", "coordonnees.rgpdPartners"],
        ["Titre documents", "coordonnees.documentsTitle"],
        ["Titre facture en ligne", "coordonnees.felTitle"],
        ["Texte facture en ligne", "coordonnees.felDesc"],
        ["Mention Bloctel", "coordonnees.bloctel"],
        ["Consentement parrainage", "coordonnees.parrainage"]
      ]
    },
    {
      group: "\xC9tape : Relev\xE9s",
      fields: [
        ["Titre", "releves.title"],
        ["Sous-titre", "releves.subtitle"],
        ["Titre saisie", "releves.entryTitle"],
        ["Explication", "releves.explanation"],
        ["Index \xE9lectricit\xE9", "releves.elec"],
        ["Index gaz", "releves.gaz"],
        ["Information conseiller", "releves.contact"],
        ["Erreur", "releves.numberError"]
      ]
    },
    {
      group: "\xC9tape : Paiement",
      fields: [
        ["Titre", "paiement.title"],
        ["Titre mensualisation", "paiement.argumentTitle"],
        ["Texte mensualisation", "paiement.argument"],
        ["Titre date de pr\xE9l\xE8vement", "paiement.dayTitle"],
        ["Jours de pr\xE9l\xE8vement", "paiement.days"],
        ["Libell\xE9 jour", "paiement.dayLabel"],
        ["Information date", "paiement.dayInfo"],
        ["Erreur date", "paiement.dayError"],
        ["Libell\xE9 IBAN", "paiement.iban"],
        ["Mention prototype IBAN", "paiement.ibanDemo"],
        ["Information IBAN", "paiement.ibanInfo"],
        ["Information mensualit\xE9", "paiement.mensualite"]
      ]
    },
    {
      group: "\xC9tape : Mandat",
      fields: [
        ["Titre", "mandat.title"],
        ["Texte", "mandat.text"],
        ["Bouton signer", "mandat.sign"],
        ["Mandat sign\xE9", "mandat.signed"],
        ["Texte validation", "mandat.validateText"],
        ["Erreur", "mandat.signError"]
      ]
    },
    {
      group: "\xC9tape : Confirmation",
      fields: [
        ["Titre", "confirmation.title"],
        ["Sous-titre", "confirmation.subtitle"],
        ["E-mail envoy\xE9", "confirmation.mail"],
        ["Mention prototype e-mail", "confirmation.mailDemo"],
        ["Titre information", "confirmation.infoTitle"],
        ["Information", "confirmation.info"],
        ["Titre \xE9tapes", "confirmation.stepsTitle"],
        ["Bouton retour au site", "confirmation.home"],
        ["Bouton recommencer", "confirmation.restart"]
      ]
    },
    {
      group: "R\xE9capitulatif",
      fields: [
        ["Titre", "recap.title"],
        ["\xC9nergies", "recap.energies"],
        ["Situation", "recap.situation"],
        ["D\xE9but du contrat", "recap.date"],
        ["Adresse", "recap.adresse"],
        ["Offre", "recap.offre"],
        ["Options", "recap.options"],
        ["Total", "recap.total"],
        ["Aucune option", "recap.none"],
        ["Modifier", "recap.edit"]
      ]
    }
  ];
  var LIST_GROUPS = {
    offres: { group: "Liste : Offres", columns: ["Nom", "\xC9nergies (\xE9lectricit\xE9, gaz)", "Badge", "Avantage", "Description", "Prix mensuel (\u20AC)"] },
    options: { group: "Liste : Options", columns: ["Nom", "\xC9nergies (\xE9lectricit\xE9, gaz)", "Description", "Prix mensuel (\u20AC)"] },
    reassurance: { group: "Liste : R\xE9assurance (\xE9tape Offre)", columns: ["Texte"] },
    etapesEMDM: { group: "Liste : Et maintenant ? (emm\xE9nagement)", columns: ["Titre", "Description"] },
    etapesCHF: { group: "Liste : Et maintenant ? (changement de fournisseur)", columns: ["Titre", "Description"] },
    adresses: { group: "Liste : Adresses d\u2019exemple", columns: ["Adresse"] }
  };

  // tools/importer/parsers/souscription.js
  function picture(document, img) {
    if (!img || !img.getAttribute("src")) return null;
    const pic = document.createElement("picture");
    const out = document.createElement("img");
    out.src = img.getAttribute("src");
    out.alt = img.getAttribute("alt") || "";
    pic.append(out);
    return pic;
  }
  function parse(element, { document }) {
    const cells = [];
    const text = (sel) => {
      const el = element.querySelector(sel);
      return el ? el.textContent.replace(/\s+/g, " ").trim() : "";
    };
    const title = text(".k-projectBox__title");
    if (title) cells.push(["Titre", title]);
    const hook = text(".k-projet__title");
    if (hook) {
      const h2 = document.createElement("h2");
      h2.textContent = hook;
      cells.push(["Accroche", h2]);
    }
    const bg = picture(document, element.querySelector(".k-projet__bgImg"));
    if (bg) cells.push(["Image", bg]);
    const promoLabel = element.querySelector(".k-promoInput .k-input__label");
    if (promoLabel) {
      const label = document.createElement("p");
      label.innerHTML = promoLabel.innerHTML.trim();
      const gift = picture(document, element.querySelector(".k-promoInput__img"));
      const cell = [];
      if (gift) cell.push(gift);
      cell.push(label);
      cells.push(["Parrainage", cell]);
    }
    const cta = text(".k-projectBox__cta");
    if (cta) cells.push(["Bouton", cta]);
    const get = (path) => path.split(".").reduce((o, k) => o ? o[k] : void 0, TEXTS);
    const htmlCell = (html) => {
      const d = document.createElement("div");
      d.innerHTML = html;
      return d;
    };
    const energiesLabel = (list) => list.map((e) => e === "elec" ? "\xE9lectricit\xE9" : "gaz").join(", ");
    AUTHORING.forEach(({ group, fields }) => {
      cells.push([group]);
      fields.forEach(([label, path]) => {
        let value;
        if (path.startsWith("steps.")) value = STEPS.find((st) => st.id === path.slice(6)).label;
        else if (path === "paiement.days") value = TEXTS.paiement.days.join(", ");
        else value = get(path);
        cells.push([label, htmlCell(String(value))]);
      });
    });
    const lists = {
      offres: OFFERS.map((o) => [o.name, energiesLabel(o.energies), o.badge || "", o.promo || "", o.desc, String(o.price)]),
      options: OPTIONS.map((o) => [o.name, energiesLabel(o.energies), o.desc, String(o.price)]),
      reassurance: TEXTS.offre.reassurance.map((r) => [htmlCell(r.html)]),
      etapesEMDM: TEXTS.confirmation.steps.EMDM.map((st) => [st.title, st.desc]),
      etapesCHF: TEXTS.confirmation.steps.CHF.map((st) => [st.title, st.desc]),
      adresses: SAMPLE_ADDRESSES.map((a) => [a])
    };
    Object.entries(LIST_GROUPS).forEach(([key, { group, columns }]) => {
      cells.push([group]);
      cells.push(columns);
      lists[key].forEach((row) => cells.push(row));
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "souscription", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/engie-cleanup.js
  function removeAll(root, selectors) {
    selectors.forEach((sel) => {
      root.querySelectorAll(sel).forEach((el) => el.remove());
    });
  }
  function transform(hookName, element, payload) {
    const document = element.ownerDocument || payload.document;
    if (hookName === "beforeTransform") {
      removeAll(element, [
        "div.c-oldBrowsersBanner",
        "#tc-privacy-wrapper",
        "#privacy-overlay",
        "#surveyContent",
        ".mopinion-survey-content",
        ".mopinion-survey-mask",
        ".c-modal",
        ".c-tooltipBubble",
        "a.c-backToTop"
      ]);
      const backToTop = element.querySelector("#backToTop");
      if (backToTop) {
        [...backToTop.children].forEach((child) => {
          if (child.tagName === "DIV" && (child.querySelector(".headerV5, .c-seoLinks") || child.matches(".headerV5"))) {
            child.remove();
          }
        });
      }
      removeAll(element, [".headerV5", ".c-seoLinks", "#siteFooter"]);
      element.querySelectorAll(".c-stickyBanner").forEach((banner) => {
        const siteContent = element.querySelector("#siteContent");
        let wrapper = banner;
        while (wrapper.parentElement && wrapper.parentElement !== siteContent) {
          wrapper = wrapper.parentElement;
        }
        if (wrapper.parentElement === siteContent && !wrapper.classList.contains("section")) {
          wrapper.remove();
        } else {
          banner.remove();
        }
      });
      removeAll(element, [".c-stickyContact"]);
      removeAll(element, ["#siteContent > div.separator.section", ".c-spacer"]);
      element.querySelectorAll("p.c-contact5Entry__title").forEach((p) => {
        const h2 = document.createElement("h2");
        h2.innerHTML = p.innerHTML;
        p.replaceWith(h2);
      });
      element.querySelectorAll("section.c-tabsOptionsServices").forEach((block) => {
        const h2 = block.querySelector("h2.c-tabsOptionsServices__title");
        if (h2) block.before(h2);
      });
      removeAll(element, ["link", "script", "noscript", "style", "iframe"]);
    }
    if (hookName === "afterTransform") {
      removeAll(element, ["link", "script", "noscript", "style", "iframe", "object", "embed"]);
      element.querySelectorAll('a[href*="execute-api"]').forEach((a) => {
        if (!a.textContent.trim()) a.remove();
      });
      element.querySelectorAll("img").forEach((img) => {
        if (img.getAttribute("width") === "1" && img.getAttribute("height") === "1") img.remove();
      });
      element.querySelectorAll("[data-dimelo], [data-e-interchange-settings], [onclick], [data-tracking]").forEach((el) => {
        ["data-dimelo", "data-e-interchange-settings", "onclick", "data-tracking"].forEach((a) => el.removeAttribute(a));
      });
    }
  }

  // tools/importer/transformers/engie-souscription.js
  function transform2(hookName, element, payload) {
    if (hookName !== "beforeTransform") return;
    const document = element.ownerDocument || payload.document;
    const app = element.querySelector(".k-tel4");
    if (!app) return;
    const promo = app.querySelector(".k-promoBox");
    const projet = app.querySelector(".k-projet");
    const legal = app.querySelector(".k-legalMention");
    let promoOut = null;
    if (promo) {
      promoOut = document.createElement("div");
      promoOut.className = "k-promoBox";
      const badge = promo.querySelector(".k-promoBox__header p");
      const hook = promo.querySelector(".k-promoBox__hook");
      const text = promo.querySelector(".k-promoBox__text p");
      if (badge) {
        const p2 = document.createElement("p");
        const strong = document.createElement("strong");
        strong.textContent = badge.textContent.trim();
        p2.append(strong);
        promoOut.append(p2);
      }
      const p = document.createElement("p");
      if (hook) {
        const strong = document.createElement("strong");
        strong.textContent = hook.textContent.trim();
        p.append(strong, " ");
      }
      if (text) p.insertAdjacentHTML("beforeend", text.innerHTML.trim());
      promoOut.append(p);
    }
    let legalOut = null;
    if (legal) {
      legalOut = document.createElement("div");
      legalOut.className = "k-legalMention";
      const title = legal.querySelector('[class*="btnText"]');
      if (title) {
        const h2 = document.createElement("h2");
        h2.textContent = title.textContent.trim();
        legalOut.append(h2);
      }
      const content = legal.querySelector(".c-wysiwyg");
      if (content) {
        content.querySelectorAll("li").forEach((li) => {
          if (!li.textContent.trim()) li.remove();
        });
        [...content.children].forEach((child) => {
          if (!child.textContent.trim() && !child.querySelector("img")) return;
          legalOut.append(child);
        });
      }
    }
    const site = element.querySelector("#siteContent") || element.querySelector("main") || element;
    site.textContent = "";
    [promoOut, projet, legalOut].filter(Boolean).forEach((el) => site.append(el));
    if (site !== element) element.replaceChildren(site);
    site.querySelectorAll('img[src*="bat.bing.com"], img[width="1"], img[height="1"]').forEach((img) => (img.closest("p") || img).remove());
  }

  // tools/importer/transformers/engie-sections.js
  var MARKER = "data-excat-section-id";
  function findSection(root, section) {
    const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
    for (let i = 0; i < selectors.length; i += 1) {
      const el = selectors[i] && root.querySelector(selectors[i]);
      if (el) return el;
    }
    return null;
  }
  function transform3(hookName, element, payload) {
    const template = payload && payload.template;
    const sections = template && template.sections || [];
    if (sections.length < 2) return;
    const document = element.ownerDocument || payload.document;
    if (hookName === "beforeTransform") {
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const section = sections[i];
        const el = findSection(element, section);
        if (el && (i > 0 || section.style)) {
          const hr = document.createElement("hr");
          if (section.style) hr.setAttribute(MARKER, section.id);
          el.before(hr);
        }
      }
    }
    if (hookName === "afterTransform") {
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const section = sections[i];
        const marker = element.querySelector(`hr[${MARKER}="${section.id}"]`);
        if (section.style) {
          const sectionMetadata = WebImporter.Blocks.createBlock(document, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          if (marker) {
            let next = marker.nextElementSibling;
            while (next && next.tagName !== "HR") next = next.nextElementSibling;
            if (next) next.before(sectionMetadata);
            else marker.parentElement.append(sectionMetadata);
          } else {
            const el = findSection(element, section);
            if (el) el.after(sectionMetadata);
          }
        }
        if (marker) {
          if (i === 0) marker.remove();
          else marker.removeAttribute(MARKER);
        }
      }
    }
  }

  // tools/importer/import-souscription.js
  var PAGE_TEMPLATE = {
    "name": "souscription",
    "urls": [
      "https://particuliers.engie.fr/souscription/souscription-tel4-contrat/projet.html"
    ],
    "representativeUrl": "https://particuliers.engie.fr/souscription/souscription-tel4-contrat/projet.html",
    "description": "ENGIE subscription funnel (tel4): promo box, single-page subscription app (souscription block), legal mentions",
    "urlPattern": "/souscription/souscription-tel4-contrat/*",
    "blocks": [
      {
        "name": "souscription",
        "instances": [
          ".k-projet"
        ]
      }
    ],
    "sections": [
      {
        "id": "rc1",
        "name": "Promo",
        "selector": [
          "#siteContent > .k-promoBox",
          ".k-promoBox"
        ],
        "style": "promo-banner",
        "blocks": [],
        "defaultContent": [
          ".k-promoBox"
        ]
      },
      {
        "id": "rc2",
        "name": "Funnel",
        "selector": [
          "#siteContent > .k-projet",
          ".k-projet"
        ],
        "style": null,
        "blocks": [
          "souscription"
        ],
        "defaultContent": []
      },
      {
        "id": "rc3",
        "name": "Legal mentions",
        "selector": [
          "#siteContent > .k-legalMention",
          ".k-legalMention"
        ],
        "style": "legal",
        "blocks": [],
        "defaultContent": [
          ".k-legalMention"
        ]
      }
    ]
  };
  var parsers = {
    "souscription": parse
  };
  var sectionTransformers = [transform3];
  var fragmentTransformers = [];
  var lateTransformers = [...sectionTransformers, ...fragmentTransformers];
  var correctionTransformers = [];
  var transformers = [transform, transform2, ...lateTransformers, ...correctionTransformers];
  var earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
  var CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));
  function executeTransformers(hookName, element, payload, list = transformers) {
    var _a, _b;
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), { template: ((_b = (_a = payload.params) == null ? void 0 : _a.targets) == null ? void 0 : _b.template) || PAGE_TEMPLATE });
    list.forEach((fn) => {
      try {
        fn(hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
  function findBlocksOnPage(document, template, url) {
    const pageBlocks = [];
    const pageKey = (u) => {
      try {
        const { origin, pathname } = new URL(u);
        return `${origin}${pathname.replace(/\/$/, "")}`;
      } catch (e) {
        return u;
      }
    };
    const key = pageKey(url);
    const claim = (blockDef, selector) => {
      let matches = [];
      try {
        matches = document.querySelectorAll(selector);
      } catch (e) {
        return;
      }
      matches.forEach((element) => {
        if (pageBlocks.some((b) => b.element === element || b.element.contains(element) || element.contains(b.element))) return;
        pageBlocks.push({ name: blockDef.name, selector, element });
      });
    };
    template.blocks.forEach((blockDef) => {
      const entry = Object.entries(blockDef.pageInstances || {}).find(([u]) => pageKey(u) === key);
      (entry ? entry[1] : []).forEach((selector) => claim(blockDef, selector));
    });
    template.blocks.forEach((blockDef) => (blockDef.instances || []).forEach((selector) => claim(blockDef, selector)));
    return pageBlocks;
  }
  function markPageTargets(payload) {
    const { document, params } = payload;
    executeTransformers("beforeTransform", document.body, payload, earlyTransformers);
    const blocks = findBlocksOnPage(document, PAGE_TEMPLATE, params.originalURL).map(({ name, selector, element }, i) => {
      element.setAttribute("data-excat-block", String(i));
      return { name, selector };
    });
    const sections = (PAGE_TEMPLATE.sections || []).map((section, i) => {
      const target = (section.selector || []).map((s) => {
        try {
          return document.querySelector(s);
        } catch (e) {
          return null;
        }
      }).find(Boolean);
      if (!target) return section;
      target.setAttribute("data-excat-section", String(i));
      return __spreadProps(__spreadValues({}, section), { selector: [`[data-excat-section="${i}"]`] });
    });
    params.targets = { blocks, template: __spreadProps(__spreadValues({}, PAGE_TEMPLATE), { sections }) };
  }
  var import_souscription_default = {
    preprocess: (payload) => {
      if (CATALOG) markPageTargets(payload);
    },
    transform: (payload) => {
      const { document, url, params } = payload;
      const main = document.body;
      params.fragments = [];
      if (!params.targets) markPageTargets(payload);
      const pageBlocks = params.targets.blocks.map((block, i) => __spreadProps(__spreadValues({}, block), { element: document.querySelector(`[data-excat-block="${i}"]`) })).filter((block) => block.element);
      executeTransformers("beforeTransform", main, __spreadProps(__spreadValues({}, payload), { pageBlocks }), lateTransformers);
      pageBlocks.forEach((block) => {
        if (!main.contains(block.element)) return;
        const parser = parsers[block.name];
        if (!parser) return;
        try {
          parser(block.element, { document, url, params });
        } catch (e) {
          console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
        }
      });
      executeTransformers("afterTransform", main, payload);
      main.appendChild(document.createElement("hr"));
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      params.fragments.forEach(({ element }) => {
        executeTransformers("afterTransform", element, payload, earlyTransformers);
        WebImporter.rules.transformBackgroundImages(element, document);
        WebImporter.rules.adjustImageUrls(element, url, params.originalURL);
      });
      const rawPath = new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html?$/, "");
      const path = WebImporter.FileUtils.sanitizePath(rawPath === "" ? "/index" : rawPath);
      return [{
        element: main,
        path,
        report: { title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) }
      }, ...params.fragments];
    }
  };
  return __toCommonJS(import_souscription_exports);
})();
