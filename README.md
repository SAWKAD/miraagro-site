# Site web MIRA AGRO

Site statique (HTML, CSS, JavaScript), sans base de données : il peut être hébergé gratuitement sur Netlify ou GitHub Pages.

## Contenu du dossier

| Fichier | Rôle |
|---|---|
| `index.html` | Accueil |
| `equipements.html` | Catalogue avec filtres par catégorie |
| `services.html` | Services et atelier technique |
| `a-propos.html` | Histoire, mission, valeurs |
| `contact.html` | Coordonnées, plan, formulaire, FAQ |
| `assets/js/produits.js` | **Liste des produits, prix et promos** |
| `assets/js/main.js` | Menu mobile, catalogue, formulaire WhatsApp |
| `assets/css/style.css` | Couleurs et mise en page |
| `assets/images/` | Logo et photos |

## Modifier un prix ou ajouter un produit

Tout se passe dans `assets/js/produits.js`. Chaque produit est un bloc `{ ... }` :
changer `prix`, `ancienPrix` ou `promo`, ou copier un bloc pour ajouter un produit.
Pour un moulin, une décortiqueuse ou un système d'irrigation, mettre
`categorie: "Moulins"` (ou `"Décortiqueuses"`, `"Irrigation"`) : la fiche apparaît
automatiquement dans le bon filtre, et l'encadré « Bientôt disponible » disparaît.

`aLaUne: true` affiche le produit dans « Nos motoculteurs en promo » sur l'accueil.

## Formulaire de contact

Le formulaire n'a pas besoin de serveur : il ouvre WhatsApp avec la demande
déjà rédigée, adressée au 76 20 52 00. Pour changer ce numéro : `whatsapp`
dans `assets/js/produits.js`, et les liens `wa.me/22676205200` dans les pages.

## Mettre en ligne

**Netlify, le plus simple :** créer un compte gratuit, ouvrir https://app.netlify.com/drop
et glisser le dossier `miraagro-site` dans la page. Le site est en ligne en une minute.

**Avec GitHub (recommandé pour les mises à jour quotidiennes) :** placer ce dossier
dans un dépôt GitHub, puis le relier à Netlify (« Add new site » → « Import from Git »).
Chaque modification envoyée sur GitHub met le site à jour automatiquement.

**Nom de domaine :** acheter `miraagro.bf` auprès d'un bureau d'enregistrement
des domaines .bf, puis l'ajouter dans Netlify (« Domain settings »). Netlify
indique les réglages DNS à saisir chez le bureau d'enregistrement.

## Reste à compléter

- Zones et conditions de livraison (page Services, FAQ)
- Facilités de paiement (page Services, FAQ)
- Pièces détachées (page Services)
- Numéro du service technique (page Services)
- Point exact sur la carte : la carte pointe sur la fiche Google « MIRA ELEVAGE » (même adresse) ; remplacer par la fiche MIRA AGRO une fois créée
- Fiches moulins, décortiqueuses, irrigation
