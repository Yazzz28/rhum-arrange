# L'Atelier du Rhum Arrangé

Des recettes de rhum arrangé, de 2 jours à 3 mois de macération, et une cave personnelle pour suivre ses bocaux.

En ligne : https://yazzz28.github.io/rhum-arrange/

## Structure

```
index.html                  Structure de la page
assets/css/style.css        Styles et composants
assets/css/tailwind.css     Généré par Tailwind, ne pas modifier
assets/js/
  main.js                   Point d'entrée
  nav.js                    Onglets et pastilles
  recipes.data.js           Données des recettes et étapes de macération
  store.js                  État, localStorage, import / export
  catalog.js                Cartes, recherche, filtres
  lists.js                  Listes « À faire » et favoris
  modal.js                  Fiche recette
  groceries.js              Fusion des ingrédients en articles à acheter
  shopping.js               Liste de courses : copie et partage
  cellar.js                 Cave : bocaux, bouteilles, historique
  calendar.js               Rappels agenda (.ics)
  utils.js                  Dates, échappement HTML, notifications
```

Les modules JS demandent un serveur local :

```
npx serve .
```

Avant une mise en ligne :

```
npm install      # la première fois
npm run build
```

Cela régénère `tailwind.css` avec les classes utilisées et incrémente la version des
fichiers pour contourner le cache. Pour ajouter une recette sans nouvelle classe CSS,
`./bump.sh` suffit. Le thème est dans `tailwind.config.js`.

Les données de la cave restent dans le `localStorage` du navigateur.
