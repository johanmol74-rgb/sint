# Sinterklaas surprise – gratis hosting

Statische webapp (`index.html`). Kies één van deze gratis opties:

## Optie 1: Netlify Drop (snelst, 1 minuut)
1. Ga naar https://app.netlify.com/drop
2. Sleep de map `c:\Projecten\sint` in het venster.
3. Je krijgt direct een URL (maak een gratis account aan om hem te behouden; je kunt de naam wijzigen, bv. `sint-voor-emma.netlify.app`).

## Optie 2: GitHub Pages
1. Maak een gratis account op github.com en een nieuwe repo (bv. `sint`).
2. In deze map:
   ```
   git init && git add . && git commit -m "Sint surprise"
   git branch -M main
   git remote add origin https://github.com/<jouwnaam>/sint.git
   git push -u origin main
   ```
3. Repo → Settings → Pages → Branch `main` / root → Save.
4. Na ~1 minuut staat hij op `https://<jouwnaam>.github.io/sint/`.

## Optie 3: Cloudflare Pages
Dashboard → Workers & Pages → Create → Pages → Upload assets → sleep de map erin.

## Tip
Zet de link in een QR-code (bv. via qr-code-generator.com) en leg die bij het cadeau.
