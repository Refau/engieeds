/* eslint-disable */
/*
 * Default content of the subscription funnel steps, written by the import as one page
 * section per step ("Étape | <step>" in Section Metadata). Texts come from the ENGIE tel4
 * funnel configuration (souscription-tel4-contrat.model.json); offers, prices and options
 * are sample data for the prototype.
 * "[formulaire]" marks where the step's interactive part (form, buttons) is shown.
 * Placeholders in Confirmation: {prenom}, {date}.
 */

export const STEP_SECTIONS = [
  {
    etape: 'Énergies',
    html: '<h2>Sélectionnez vos énergies</h2><p>Pour plus de simplicité, réunissez vos deux énergies sous un même contrat.</p>',
  },
  {
    etape: 'Client',
    html: '<h2>Êtes-vous déjà chez ENGIE ?</h2>',
  },
  {
    etape: 'Date',
    html: '<h2>Sélectionnez votre date de début de contrat</h2><p>[formulaire]</p><p>En choisissant cette date de début de contrat(s), je demande que l’exécution de mon contrat commence avant la fin du délai de rétractation et suis informé(e) qu’en cas de rétractation, je serais redevable envers le fournisseur ENGIE de la fourniture d’énergie jusqu’à la communication de ma décision de rétractation.</p><p><strong>Important :</strong> cette date dépend des délais de prise en charge du distributeur d’énergie (ENEDIS pour l’électricité, GRDF pour le gaz).</p>',
  },
  {
    etape: 'Adresse',
    situation: 'Emménagement',
    html: '<h2>Localisez votre nouveau logement</h2><p>Vous emménagez ? Pour l’électricité, le PDL (PRM) est disponible sur votre compteur Linky, en appuyant sur la touche + de votre compteur.</p><p>[formulaire]</p><p>En cliquant sur le bouton “valider”, j’autorise expressément ENGIE à demander, en mon nom et pour mon compte, au gestionnaire de réseau de distribution, et à recevoir de ce dernier, mes données de consommation ainsi que ma puissance souscrite et mon option tarifaire, afin de me proposer des offres électricité et/ou de gaz naturel adaptées à ces informations.</p>',
  },
  {
    etape: 'Adresse',
    situation: 'Changement de fournisseur',
    html: '<h2>Localisez votre logement</h2><p><strong>Souscription plus rapide :</strong> Vous changez de fournisseur ? Le PDL (pour l’électricité) et le PCE (pour le gaz) sont composés de 14 chiffres et se trouvent sur vos factures d’énergie.</p><p>[formulaire]</p><p>En cliquant sur le bouton “valider”, j’autorise expressément ENGIE à demander, en mon nom et pour mon compte, au gestionnaire de réseau de distribution, et à recevoir de ce dernier, mes données de consommation ainsi que ma puissance souscrite et mon option tarifaire, afin de me proposer des offres électricité et/ou de gaz naturel adaptées à ces informations.</p>',
  },
  {
    etape: 'Offre',
    html: '<h2>Nos offres pour vous</h2><p>Prenez quelques instants pour calculer dès maintenant votre budget mensuel en énergie à partir de vos habitudes de consommation. Votre demande de souscription sera traitée encore plus rapidement.</p>',
    offres: true,
    after: '<h3>À retrouver dans toutes nos offres</h3>',
    reassurance: true,
  },
  {
    etape: 'Options',
    html: '<h2>Mes options (facultatif)</h2><p>Les options compatibles avec mon offre !</p>',
    options: true,
    after: '<p>Pour toutes nos offres, le prix des options/services sera intégré dans vos mensualités. Résiliable à tout moment, ces services sont 100% sans engagement de durée !</p>',
  },
  {
    etape: 'Coordonnées',
    html: '<h2>Mes coordonnées personnelles</h2><p>[formulaire]</p><h3>Vos documents et factures</h3><p><strong>Vos factures seront disponibles dans votre Espace Client</strong></p><p>Un e-mail vous prévient du montant et de la date de prélèvement, le jour même de l’édition de votre facture.</p><p>Vous pouvez vous inscrire gratuitement sur la liste d’opposition au démarchage téléphonique, dans le cadre du dispositif Bloctel.</p>',
  },
  {
    etape: 'Relevés',
    html: '<h2>Mes relevés de compteur du logement (facultatif)</h2><p>En renseignant maintenant vos relevés de compteur, vous évitez les éventuels frais de déplacement d’un technicien ENEDIS/GRDF et accélérez la mise en place de votre souscription.</p><h3>Mes relevés de compteur</h3><p>Ces données se trouvent sur votre compteur. Pour un emménagement, saisir les relevés du nouveau logement.</p><p>[formulaire]</p><p>Un conseiller vous recontactera plus tard pour récupérer vos relevés de compteur si nécessaire.</p>',
  },
  {
    etape: 'Paiement',
    html: '<h2>Mes coordonnées bancaires</h2><p><strong>Le prélèvement mensuel : simple et automatique</strong></p><p>Chaque mois : vous réglez un montant identique, par prélèvement automatique, à la même date pendant 11 mois. Le 12e mois : vous recevez votre facture annuelle. Si vous avez moins consommé que prévu, nous vous remboursons la différence. Sinon, vous réglez ce qui reste à payer.</p><p>[formulaire]</p><p>Vos données sont sécurisées. Votre IBAN nous permet de mettre en place le prélèvement automatique. Vous ne serez pas prélevé avant l’activation de votre contrat.</p><p>Un conseiller vous appellera pour calculer précisément votre mensualité et finaliser votre souscription. Un peu plus tard, nous activerons votre contrat et déclencherons votre premier prélèvement.</p>',
  },
  {
    etape: 'Mandat',
    html: '<h2>Mon mandat SEPA</h2><p>J’autorise ENGIE à prélever mon compte en signant cette demande d’autorisation de prélèvement que je transmets à ma banque.</p><p>[formulaire]</p>',
  },
  {
    etape: 'Confirmation',
    situation: 'Emménagement',
    html: '<h2>Merci de nous avoir fait confiance {prenom}</h2><p>Votre contrat commence le {date}</p><p>Nous vous avons envoyé un récapitulatif par mail.</p><p><strong>Important :</strong> si des informations sont nécessaires, vous serez contacté(e) par téléphone par un conseiller ENGIE dans moins de 48 heures pour finaliser votre souscription. Merci de vous rendre disponible.</p><h3>Ma souscription est terminée ! Et maintenant ?</h3><ol><li><strong>Je signe mon contrat</strong><br>Après votre souscription, vous recevrez votre contrat par email sous 24 heures. Si un technicien doit intervenir pour rétablir votre compteur, nous conviendrons ensemble du créneau horaire de son passage.</li><li><strong>Je reçois ma facture de souscription</strong><br>Votre facture de souscription est disponible 72 h après l’activation de votre contrat dans votre Espace Client (10 jours si vous avez opté pour la facture papier). La facture de souscription comprend au maximum 2 mois d’abonnement (gaz et/ou électricité) ainsi que les frais de mise en service.</li><li><strong>J’active mon Espace Client et j’agis avec ENGIE !</strong><br>Connectez-vous dès maintenant à votre Espace Client pour accéder à vos services et conseils personnalisés : consulter et comprendre vos factures, suivi de consommation, ...</li></ol><p><strong><a href="/">Retour au site</a></strong></p>',
  },
  {
    etape: 'Confirmation',
    situation: 'Changement de fournisseur',
    html: '<h2>Merci de nous avoir fait confiance {prenom}</h2><p>Votre contrat commence le {date}</p><p>Nous vous avons envoyé un récapitulatif par mail.</p><p><strong>Important :</strong> si des informations sont nécessaires, vous serez contacté(e) par téléphone par un conseiller ENGIE dans moins de 48 heures pour finaliser votre souscription. Merci de vous rendre disponible.</p><h3>Ma souscription est terminée ! Et maintenant ?</h3><ol><li><strong>Je signe mon contrat</strong><br>Vous recevez votre contrat par e-mail (ou par courrier). Vous le validez par une signature électronique simple et rapide. Important : il peut y avoir un délai allant jusqu’à 30 jours entre le traitement de la demande et l’activation de votre contrat.</li><li><strong>Je reçois ma facture de souscription</strong><br>Vous recevez votre facture de souscription environ 10 jours après la date d’effet. Celle-ci comprend uniquement le paiement en avance de 2 mois d’abonnement maximum, pour chaque énergie souscrite. La résiliation de contrat chez votre ancien fournisseur est automatique, vous n’avez rien à faire.</li><li><strong>J’active mon Espace Client et j’agis avec ENGIE !</strong><br>Connectez-vous dès maintenant à votre Espace Client pour accéder à vos services et conseils personnalisés : consulter et comprendre vos factures, suivi de consommation, ...</li></ol><p><strong><a href="/">Retour au site</a></strong></p>',
  },
];

/* Souscription Offres block: Nom | Énergies | Prix (€/mois) | Badge | Description */
export const OFFERS = [
  ['Elec Référence 3 ans', 'électricité', '79', 'Promo', '<p>Votre prix du kWh HTT fixe pendant 3 ans</p><p><strong>100€ TTC offerts</strong></p>'],
  ['Happy Week-end', 'électricité', '74', 'Nouveauté', '<p>Votre prix du kWh HTT fixe 3 ans avec -30 % les week-ends et jours fériés</p><p><strong>100€ TTC offerts</strong></p>'],
  ['Elec’Car', 'électricité', '82', '', '<p>Rechargez votre véhicule avec -50% sur le prix du kWh la nuit</p>'],
  ['Gaz Référence 3 ans', 'gaz', '96', 'Promo', '<p>Votre prix du kWh HTT fixe pendant 3 ans</p><p><strong>100€ TTC offerts</strong></p>'],
  ['Duo Référence 3 ans', 'électricité, gaz', '168', 'Promo', '<p>L’électricité verte et le gaz naturel réunis dans un même contrat, prix du kWh HTT fixe 3 ans</p><p><strong>200€ TTC offerts</strong></p>'],
];

/* Souscription Options block: Nom | Énergies | Prix (€/mois) | Description */
export const OPTIONS = [
  ['Elec Vert + & Gaz Vert +', 'électricité, gaz', '3', '<p>Soutenez les producteurs d’énergie verte en France</p>'],
  ['Assurance Facture', 'électricité, gaz', '4,50', '<p>Vos factures d’énergie prises en charge en cas d’imprévu</p>'],
  ['Dépannage Express', 'électricité, gaz', '6', '<p>Un professionnel chez vous pour vos pannes d’électricité ou de gaz</p>'],
  ['Ma conso+', 'électricité', '3,99', '<p>Un kit à installer facilement sur votre compteur Linky : vos consommations en temps réel</p>'],
];

/* reassurance band (Cards Icon block): image | text */
const TELV4 = 'https://particuliers.engie.fr/content/dam/images/bf/TELV4/';
export const REASSURANCE = [
  [`${TELV4}resilier-demenagement.svg`, '<p><strong>La liberté de résilier</strong> quand vous le voulez, sans engagement de durée ni frais de résiliation</p>'],
  [`${TELV4}service-client.svg`, '<p><strong>Service client 7/7j par téléphone ou par chat<sup>(4)</sup>,</strong> c’est la garantie d’avoir un conseiller disponible pour répondre à toutes vos questions quand vous le souhaitez</p>'],
  [`${TELV4}electricite-verte.svg`, '<p><strong>Des offres d’électricité verte<sup>(1)</sup></strong> certifiées par des garanties d’origine (hydraulique, éolienne et solaire)</p>'],
  [`${TELV4}facture-en-ligne.svg`, '<p><strong>Le service Facture en Ligne</strong>. Votre facture est disponible dans votre <strong>Espace Client</strong>. Fini le papier !</p>'],
];
