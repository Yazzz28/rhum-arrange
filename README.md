# L'Atelier du Rhum Arrangé

Des recettes de rhum arrangé à infusion rapide, et une cave personnelle pour suivre ses bocaux.

En ligne : https://yazzz28.github.io/rhum-arrange/

## Structure

```
index.html                  Structure de la page
assets/css/style.css        Styles et composants
assets/js/
  main.js                   Point d'entrée
  nav.js                    Onglets et pastilles
  recipes.data.js           Données des recettes et étapes de macération
  store.js                  État, localStorage, import / export
  catalog.js                Cartes, recherche, filtres, favoris
  modal.js                  Fiche recette
  groceries.js              Fusion des ingrédients en articles à acheter
  shopping.js               Liste de courses : copie et partage
  cellar.js                 Cave : bocaux, bouteilles, historique
  calendar.js               Rappels agenda (.ics)
  utils.js                  Dates, échappement HTML, notifications
  tailwind.config.js        Thème Tailwind
```

Site statique, sans étape de build. Les modules JS demandent un serveur local :

```
npx serve .
```

Avant une mise en ligne, `./bump.sh` incrémente la version des fichiers pour contourner le cache.

Les données de la cave restent dans le `localStorage` du navigateur.
