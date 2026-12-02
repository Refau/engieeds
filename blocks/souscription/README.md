# Souscription (prototype du tunnel de souscription)

Application d'une seule page : 8 étapes (Mon projet, Offre, Options, Coordonnées, Relevés,
Paiement, Mandat, Confirmation). Aucune donnée n'est envoyée ni enregistrée.

## Contenu modifiable (tableau du composant)

1. **Premier panneau** — lignes `libellé | valeur` sans groupe :
   `Titre`, `Accroche`, `Image`, `Parrainage` (image + libellé), `Bouton`.
2. **Groupes de textes** — une ligne d'une seule cellule ouvre un groupe
   (`Général`, `Étape : Mon projet`, `Panneau : Énergies`, `Panneau : Client et situation`,
   `Panneau : Date`, `Panneau : Adresse`, `Étape : Offre`, `Étape : Options`,
   `Étape : Coordonnées`, `Étape : Relevés`, `Étape : Paiement`, `Étape : Mandat`,
   `Étape : Confirmation`, `Récapitulatif`). Les lignes suivantes sont `libellé | texte`.
   Modifiez uniquement la colonne de droite ; le gras, l'italique et les exposants sont conservés.
3. **Listes** — une ligne par élément, colonnes dans l'ordre de la ligne d'en-tête :
   - `Liste : Offres` : Nom | Énergies (électricité, gaz) | Badge | Avantage | Description | Prix mensuel (€)
   - `Liste : Options` : Nom | Énergies (électricité, gaz) | Description | Prix mensuel (€)
   - `Liste : Réassurance (étape Offre)` : Texte
   - `Liste : Et maintenant ? (emménagement)` / `(changement de fournisseur)` : Titre | Description
   - `Liste : Adresses d’exemple` : Adresse

Ajoutez ou supprimez des lignes dans une liste pour ajouter ou retirer des offres, options, etc.
Une ligne ou un groupe absent reprend la valeur par défaut (`souscription-config.js`).
Les jours de prélèvement s'écrivent séparés par des virgules (`5, 10, 15, 20, 25`).
