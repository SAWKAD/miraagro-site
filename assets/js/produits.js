/*
  CATALOGUE MIRA AGRO
  -------------------
  C'est le seul fichier à modifier pour changer un prix, une promo
  ou ajouter un produit. Chaque produit est un bloc { ... }.

  - categorie   : "Motoculteurs", "Moulins", "Décortiqueuses" ou "Irrigation"
  - prix        : prix actuel, en texte (ex. "650 000")
  - ancienPrix  : prix barré si promo, sinon ""
  - promo       : texte du badge (ex. "-15 %"), sinon ""
  - aLaUne      : true pour l'afficher dans « Nos motoculteurs en promo » sur l'accueil
  - image       : fichier dans assets/images/
  - cadrage     : "contain" (photo entière) ou "cover" (photo qui remplit le cadre)
*/
window.MIRA_PRODUITS = [
  {
    categorie: "Motoculteurs",
    puissance: "7,5 HP",
    nom: "Motoculteur 7,5 HP",
    sousTitre: "L'essentiel pour préparer le sol",
    image: "assets/images/motoculteur-7-5hp.jpg",
    cadrage: "contain",
    capacites: [["Labour", "1 ha / jour"]],
    accessoires: ["Fraise rotative", "Charrue à socle", "Butteuse"],
    prix: "375 000",
    ancienPrix: "",
    promo: "",
    aLaUne: false
  },
  {
    categorie: "Motoculteurs",
    puissance: "7,5 HP",
    nom: "Motoculteur 7,5 HP + semoir",
    sousTitre: "Labour et semis avec la même machine",
    image: "assets/images/motoculteur-7-5hp-semoir.jpg",
    cadrage: "contain",
    capacites: [["Labour", "1 ha / jour"], ["Semis", "1 ha / jour"]],
    accessoires: ["Fraise rotative", "Charrue à socle", "Butteuse", "Semoir"],
    prix: "425 000",
    ancienPrix: "500 000",
    promo: "-15 %",
    aLaUne: true
  },
  {
    categorie: "Motoculteurs",
    puissance: "9 HP",
    nom: "Motoculteur 9 HP diesel",
    sousTitre: "Moteur diesel, deux fois plus de surface",
    image: "assets/images/motoculteur-9hp-diesel.jpg",
    cadrage: "contain",
    capacites: [["Labour", "2 ha / jour"]],
    accessoires: ["Fraise rotative", "Charrue à socle", "Butteuse"],
    prix: "650 000",
    ancienPrix: "750 000",
    promo: "-100 000 F",
    aLaUne: true
  },
  {
    categorie: "Motoculteurs",
    puissance: "9 HP",
    nom: "Motoculteur 9 HP diesel + sarcleur",
    sousTitre: "Moteur diesel, équipé pour l'entretien des cultures",
    image: "assets/images/motoculteur-9hp-diesel-sarcleur.jpg",
    cadrage: "contain",
    capacites: [["Labour", "2 ha / jour"]],
    accessoires: ["Charrue à socle", "Fraise rotative", "Butteuse", "Sarcleur"],
    prix: "825 000",
    ancienPrix: "",
    promo: "",
    aLaUne: false
  },
  {
    categorie: "Motoculteurs",
    puissance: "9 HP",
    nom: "Kit complet motoculteur 9 HP",
    sousTitre: "Tout le travail du champ, plus le transport",
    image: "assets/images/kit-complet-9hp.jpg",
    cadrage: "cover",
    capacites: [["Labour", "2 ha / jour"], ["Semis", "2 ha / jour"], ["Charrette", "1 tonne"]],
    accessoires: ["Fraise rotative", "Charrue à socle", "Butteuse", "Sarcleur", "Semoir", "Charrette"],
    prix: "1 200 000",
    ancienPrix: "1 500 000",
    promo: "-20 %",
    aLaUne: true
  }
];

/* Coordonnées utilisées par les boutons WhatsApp et le formulaire */
window.MIRA_CONTACT = {
  whatsapp: "22676205200",
  telephones: ["76 20 52 00", "64 64 04 44"]
};
