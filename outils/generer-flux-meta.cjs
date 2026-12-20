// Génère catalogue-meta.csv à partir de assets/js/produits.js.
// Ce fichier est relu chaque jour par le catalogue Meta (Facebook, Instagram, WhatsApp) :
// un produit ajouté, modifié ou retiré du site l'est aussi dans le catalogue.
//
// Utilisation : node outils/generer-flux-meta.cjs [fichier-de-sortie.csv]
//
// Règles :
//  - un produit sans photo (image: "") ou sans prix (prix: "") n'est pas envoyé,
//    car Meta refuse les articles sans image ou sans prix ;
//  - en promo (ancienPrix rempli), ancienPrix devient le prix barré et prix le prix promo ;
//  - « ref » sert d'identifiant ; s'il manque, il est fabriqué à partir du nom.
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const SITE = "https://miraagro.bf";
const PAGE = SITE + "/equipements.html";
const MAGASIN = "Magasin à Karpala (Ouaga), non loin du château d'eau. WhatsApp : 76 20 52 00.";
const MARQUES = ["Agbon", "Bonland", "Yomi Top"];

const racine = path.resolve(__dirname, "..");
const sortie = path.resolve(process.argv[2] || path.join(racine, "catalogue-meta.csv"));

// Lire produits.js comme le ferait le navigateur
const bac = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(racine, "assets/js/produits.js"), "utf8"), bac);
const produits = bac.window.MIRA_PRODUITS || [];

const montant = (t) => String(t || "").replace(/[^\d]/g, "");
const slug = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().replace(/[^A-Z0-9]+/g, "-").replace(/^-|-$/g, "");
const phrase = (t) => { t = String(t || "").trim(); return t && !/[.!?]$/.test(t) ? t + "." : t; };
const csv = (v) => { v = String(v ?? ""); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };

const colonnes = ["id", "title", "description", "availability", "condition", "price", "sale_price", "link", "image_link", "brand", "product_type"];
const lignes = [colonnes.join(",")];
const ids = new Set();
const ignores = [];

for (const p of produits) {
  const prix = montant(p.prix);
  if (!p.image || !prix) { ignores.push(`${p.nom} (${!p.image ? "pas de photo" : "pas de prix"})`); continue; }

  let id = p.ref || slug(p.nom);
  if (ids.has(id)) throw new Error(`Code produit en double : ${id} (${p.nom})`);
  ids.add(id);

  const ancien = montant(p.ancienPrix);
  const auMetre = /m\b/.test(p.unite || "");
  const titre = p.nom + (auMetre ? " (prix au mètre)" : "");

  const morceaux = [phrase(p.sousTitre)];
  if (p.description) morceaux.push(p.description.trim());
  else if (p.moteur) morceaux.push(phrase("Moteur : " + p.moteur));
  const caps = (p.capacites || []).map(([k, v]) => `${k} : ${v}`).join(" ; ");
  if (caps) morceaux.push(phrase(caps));
  if ((p.accessoires || []).length) morceaux.push(phrase(`${p.titreListe || "Accessoires inclus"} : ${p.accessoires.join(", ")}`));
  if (auMetre) morceaux.push("Prix indiqué pour 1 mètre.");
  if (p.categorie === "Motoculteurs") morceaux.push("Garantie 1 an.");
  morceaux.push(MAGASIN);
  const description = morceaux.filter(Boolean).join(" ").slice(0, 9999);

  const marque = p.marque || MARQUES.find((m) => p.nom.toLowerCase().includes(m.toLowerCase())) || "MIRA AGRO";
  const enPromo = ancien && Number(ancien) > Number(prix);

  lignes.push([
    id, titre, description, "in stock", "new",
    (enPromo ? ancien : prix) + " XOF",
    enPromo ? prix + " XOF" : "",
    PAGE, SITE + "/" + p.image.replace(/^\/+/, ""),
    marque, p.categorie || ""
  ].map(csv).join(","));
}

fs.writeFileSync(sortie, lignes.join("\n") + "\n", "utf8");
console.log(`Flux Meta : ${lignes.length - 1} produits écrits dans ${path.basename(sortie)}`);
if (ignores.length) console.log("Non envoyés à Meta : " + ignores.join(" ; "));
