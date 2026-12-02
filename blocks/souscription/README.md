# Souscription (prototype du tunnel de souscription)

Application d'une seule page : les étapes s'affichent une par une sans changer de page
(Mon projet, Offre, Options, Coordonnées, Relevés, Paiement, Mandat, Confirmation).
Aucune donnée n'est envoyée ni enregistrée.

## Rédaction

1. **Composant Souscription** — le premier panneau uniquement :
   `Titre`, `Accroche`, `Image`, `Parrainage` (image + libellé), `Bouton`.
2. **Une section par panneau / étape**, placée après le composant, avec un bloc
   Section Metadata `Étape | …` :
   `Énergies`, `Client`, `Date`, `Adresse`, `Offre`, `Options`, `Coordonnées`, `Relevés`,
   `Paiement`, `Mandat`, `Confirmation`.
   - Ajoutez `Situation | Emménagement` ou `Situation | Changement de fournisseur` pour une
     variante propre à la situation (ex. Adresse, Confirmation).
   - Le contenu est libre : titres, paragraphes, listes, images, liens, n'importe quel bloc
     (le bandeau de réassurance de l'étape Offre est un bloc Cards Icon).
   - Un paragraphe `[formulaire]` indique où s'affiche la partie interactive de l'étape
     (formulaire, boutons). Sans lui, elle s'affiche après le contenu.
   - Confirmation : `{prenom}` et `{date}` sont remplacés par le prénom et la date de début.
3. **Offres et options** — blocs `Souscription Offres` (section Offre) et
   `Souscription Options` (section Options), une ligne par offre / option
   (voir leurs README). Les cartes s'affichent à l'endroit du bloc.

Les libellés d'interface (boutons, champs, messages d'erreur) sont dans `souscription-config.js`.
Une étape sans section affiche un titre par défaut.
