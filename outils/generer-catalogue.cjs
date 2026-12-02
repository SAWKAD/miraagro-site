// Génère catalogue-mira-agro.pdf à partir de catalogue.html (et donc de assets/js/produits.js).
// Utilisation : node outils/generer-catalogue.cjs [fichier-de-sortie.pdf]
const http = require("http");
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const racine = path.resolve(__dirname, "..");
const sortie = path.resolve(process.argv[2] || path.join(racine, "catalogue-mira-agro.pdf"));
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml" };

const serveur = http.createServer((req, res) => {
  const fichier = path.join(racine, decodeURIComponent(req.url.split("?")[0]));
  if (!fichier.startsWith(racine) || !fs.existsSync(fichier) || fs.statSync(fichier).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": types[path.extname(fichier)] || "application/octet-stream" });
  fs.createReadStream(fichier).pipe(res);
});

serveur.listen(0, "127.0.0.1", async () => {
  const port = serveur.address().port;
  const navigateur = await chromium.launch();
  try {
    const page = await navigateur.newPage();
    const erreurs = [];
    page.on("pageerror", (e) => erreurs.push(e.message));
    await page.goto(`http://127.0.0.1:${port}/catalogue.html`, { waitUntil: "networkidle" });
    await page.waitForFunction(() => window.CATALOGUE_PRET === true, null, { timeout: 60000 });
    if (erreurs.length) throw new Error("Erreur dans catalogue.html : " + erreurs.join(" | "));
    const nbPages = await page.locator("section.page").count();
    await page.pdf({ path: sortie, format: "A4", printBackground: true, preferCSSPageSize: true });
    console.log(`Catalogue généré : ${sortie} (${nbPages} pages)`);
  } finally {
    await navigateur.close();
    serveur.close();
  }
});
