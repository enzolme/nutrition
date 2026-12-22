# Suivi nutrition — version autonome

App web à héberger gratuitement sur GitHub Pages, puis à ajouter à l'écran d'accueil.

Fichiers : index.html, manifest.webmanifest, sw.js, icon-192.png, icon-512.png,
apple-touch-icon.png, html5-qrcode.min.js (lecteur de code-barres, licence Apache 2.0).

Données : enregistrées sur l'appareil (localStorage). Pour changer d'appareil,
utiliser « Sauvegarde et export » > Exporter puis Importer.
Produits scannés : base Open Food Facts (openfoodfacts.org).

## Ajouter un aliment depuis Claude (bouton « Coller » du Journal)

Une ligne par aliment. Valeurs pour 100 g ; `g` = poids mangé (facultatif) ; `source` = `etiquette` ou `estimation`.

```
NUTRI|nom=Kebab poulet|g=380|kcal=225|prot=12|gluc=21|sucres=3|lip=10.3|sel=1.3|potassium=240|source=estimation
```

Facultatif : `code` (code-barres, pour que le scan reconnaisse le produit ensuite), `ca`, `mg`, `fe`, `zn`, `vitc`, `vite` (mg), `se`, `i`, `vita`, `vitd`, `b9`, `b12` (µg). Sel en g, potassium en mg.
L'ancien format de sauvegarde JSON est aussi accepté.

## Poids et maintien (bouton balance du Journal)

La pesée du matin est enregistrée dans la journée (`kg`), une journée exclue porte `nc`.
Fenêtre de 42 jours. Tendance = médiane des pentes entre toutes les pesées. Maintien = calories moyennes des jours comptés − pente (kg par jour) × 7 700.
Affiché après 21 jours, 14 pesées et 14 journées d'au moins 2 000 kcal. La journée en cours n'est jamais comptée.

## Pierres de l'onglet Micros

`pierres/*.webp` : une planche de 72 images par nutriment (rotation complète), images créées pour cette app avec Blender.
