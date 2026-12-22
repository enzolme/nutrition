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
