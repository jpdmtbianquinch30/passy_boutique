# PASSY Boutique

Site statique (HTML, CSS, JavaScript), sans compilation. Ouvrir `index.html` ou le publier tel quel (GitHub Pages, etc.).

## Structure
```
index.html              page unique
site.webmanifest        installation sur téléphone
favicon.ico, favicon-*.png, apple-touch-icon.png   logo PASSY (onglet et résultats de recherche)
passylogo.png           logo complet, fond transparent
passybanner.jpg         bannière de l'accueil
broderiealamain/        photos des complets et robes (homme/, femme/)
produits/               photos des crèmes cheveux
tissus/femme|homme/     photos des tissus (IMG_...jpg) ; min/ = miniatures de la grille
assets/                 polices Inter et Fraunces (auto-hébergées), emblème
css/                    fonts, tokens (thèmes clair/sombre), base, layout, components, animations
js/                     config, data, core, services, ui, app
```

## Modifier le site (un seul endroit par sujet)
- Numéro WhatsApp, e-mail, prix du mètre : `js/config.js`
- Produits, prix, descriptions : `js/data/catalog.js`
- Tissus (nom, style, couleurs, fichier) : `js/data/fabrics.js`
- Couleurs et thèmes : `css/tokens.css`

## Architecture (principes SOLID)
- Responsabilité unique : un fichier = un rôle (panier, messages, thème, filtres, cartes, fiches…).
- Ouvert/fermé : nouveau type de produit = un rédacteur de message (`services/messages.js`) et un rendu de carte (`ui/cards.js`) ; nouvelle action = `router.register(...)` dans `app.js`.
- Inversion de dépendances : `app.js` assemble les services et les injecte dans les vues ; les services ne connaissent pas le DOM.
