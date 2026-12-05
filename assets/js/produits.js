/*
  CATALOGUE MIRA AGRO
  -------------------
  C'est le seul fichier à modifier pour changer un prix, une promo
  ou ajouter un produit. Chaque produit est un bloc { ... }.

  - categorie   : "Motoculteurs", "Moulins", "Décortiqueuses" ou "Irrigation"
  - prix        : prix actuel, en texte (ex. "650 000") ; "" affiche « Prix sur demande »
  - ancienPrix  : prix barré si promo, sinon ""
  - promo       : texte du badge (ex. "-15 %"), sinon ""
  - aLaUne      : true pour l'afficher dans « Nos motoculteurs en promo » sur l'accueil
  - image       : fichier dans assets/images/
  - cadrage     : "contain" (photo entière) ou "cover" (photo qui remplit le cadre)
                  image: "" affiche l'emplacement « Photo à venir »
  - moteur      : type de moteur (ex. "Diesel"), facultatif
  - description : 2 à 3 phrases de présentation, facultatif
  - capacites   : [] si inconnues (le bloc « Capacité » est alors masqué)
  - titreListe  : titre de la liste « accessoires » (par défaut « Accessoires inclus »)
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
    moteur: "Diesel",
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
    moteur: "Diesel",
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
    moteur: "Diesel",
    sousTitre: "Tout le travail du champ, plus le transport",
    image: "assets/images/kit-complet-9hp.jpg",
    cadrage: "cover",
    capacites: [["Labour", "2 ha / jour"], ["Semis", "2 ha / jour"], ["Charrette", "1 tonne"]],
    accessoires: ["Fraise rotative", "Charrue à socle", "Butteuse", "Sarcleur", "Semoir", "Charrette"],
    prix: "1 200 000",
    ancienPrix: "1 500 000",
    promo: "-20 %",
    aLaUne: true
  },
  {
    categorie: "Motoculteurs",
    puissance: "15 HP",
    nom: "Motoculteur Agbon 15 HP Diesel",
    sousTitre: "Labour, semis et transport avec une seule machine",
    description: "Un motoculteur diesel puissant, livré avec sa charrette, sa fraise rotative, sa charrue à disque et son semoir. Il prépare le sol, sème et transporte vos récoltes avec une seule machine. Idéal pour gagner du temps à chaque saison.",
    moteur: "Diesel",
    image: "",
    cadrage: "contain",
    capacites: [],
    accessoires: ["Charrette", "Fraise rotative", "Charrue à disque", "Semoir"],
    prix: "1 950 000",
    ancienPrix: "",
    promo: "",
    aLaUne: false
  },
  {
    categorie: "Motoculteurs",
    puissance: "18 HP",
    nom: "Motoculteur Bonland 18 HP Diesel",
    sousTitre: "Le plus puissant de notre gamme",
    description: "Avec 18 HP en diesel, c'est le motoculteur le plus puissant de notre gamme, pour les travaux du sol les plus durs. Ses deux charrues, à disque et à soc, sa fraise rotative et son semoir s'adaptent à différents types de sols. Un choix solide pour les grandes surfaces et les groupements.",
    moteur: "Diesel",
    image: "",
    cadrage: "contain",
    capacites: [],
    accessoires: ["Charrue à disque", "Fraise rotative", "Charrue à soc", "Semoir"],
    prix: "1 850 000",
    ancienPrix: "",
    promo: "",
    aLaUne: false
  },
  {
    categorie: "Motoculteurs",
    puissance: "14 HP",
    nom: "Motoculteur Thaïlandais 14 HP Diesel",
    sousTitre: "Équipé de roues cages pour les sols humides",
    description: "Un motoculteur diesel robuste, équipé de roues en fer (roues cages) qui avancent bien dans les sols humides et les rizières. Livré avec charrue à soc, râteau, charrette et semoir : il laboure, prépare le sol, sème et transporte. Parfait pour la riziculture et les bas-fonds.",
    moteur: "Diesel",
    image: "",
    cadrage: "contain",
    capacites: [],
    accessoires: ["Charrue à soc", "Râteau", "Roues en fer (roues cages)", "Charrette", "Semoir"],
    prix: "2 200 000",
    ancienPrix: "",
    promo: "",
    aLaUne: false
  },
  {
    categorie: "Irrigation",
    puissance: "Ø 80 mm",
    nom: "Motopompe Agbon 80 mm",
    sousTitre: "Pompage puissant pour l'irrigation et la saison sèche",
    description: "Une motopompe robuste qui pompe jusqu'à 42 000 litres d'eau par heure depuis un puits, un forage, une rivière ou un barrage. Elle aspire jusqu'à 7 m de profondeur et envoie l'eau jusqu'à 25 m de hauteur. Idéale pour irriguer vos champs et produire en saison sèche.",
    moteur: "AP170, 4,2 kW (environ 5,7 ch)",
    image: "assets/images/motopompe-agbon-80mm.jpg",
    cadrage: "cover",
    capacites: [["Débit", "42 m³/h (42 000 L/h)"], ["Entrée / sortie", "80 mm (3 pouces)"], ["Hauteur de refoulement", "25 m"], ["Profondeur d'aspiration", "7 m"], ["Poids", "25 kg"]],
    accessoires: ["2 raccords de tuyau", "Crépine d'aspiration", "Colliers de serrage", "Pieds anti-vibrations"],
    prix: "95 000",
    ancienPrix: "",
    promo: "",
    aLaUne: false
  },
  {
    categorie: "Irrigation",
    puissance: "Ø 50 mm",
    nom: "Motopompe Agbon 50 mm",
    sousTitre: "Compacte, idéale pour les jardins et les petites parcelles",
    description: "Une motopompe compacte et légère qui pompe jusqu'à 24 000 litres d'eau par heure depuis un puits, un forage ou une retenue d'eau. Elle aspire jusqu'à 7 m de profondeur et envoie l'eau jusqu'à 30 m de hauteur. Parfaite pour le maraîchage et l'arrosage en saison sèche.",
    moteur: "AP170, 4,2 kW (environ 5,7 ch)",
    image: "assets/images/motopompe-agbon-50mm.jpg",
    cadrage: "cover",
    capacites: [["Débit", "24 m³/h (24 000 L/h)"], ["Entrée / sortie", "50 mm (2 pouces)"], ["Hauteur de refoulement", "30 m"], ["Profondeur d'aspiration", "7 m"], ["Poids", "22 kg"]],
    accessoires: ["2 raccords de tuyau", "Crépine d'aspiration", "Collier de serrage", "Pieds anti-vibrations"],
    prix: "90 000",
    ancienPrix: "",
    promo: "",
    aLaUne: false
  },
  {
    categorie: "Irrigation",
    puissance: "Ø 80 mm",
    nom: "Motopompe Yomi Top 80 mm",
    sousTitre: "Grand débit pour les grandes surfaces",
    description: "Une motopompe essence à grand débit qui pompe jusqu'à 1 000 litres d'eau par minute, soit 60 000 litres par heure. Elle aspire jusqu'à 8 m de profondeur et envoie l'eau jusqu'à 28 m de hauteur. Idéale pour irriguer de grandes parcelles et remplir rapidement les bassins.",
    moteur: "Essence",
    image: "assets/images/motopompe-yomi-top-80mm.jpg",
    cadrage: "cover",
    capacites: [["Débit", "1 000 L/min (60 m³/h)"], ["Entrée / sortie", "80 mm (3 pouces)"], ["Hauteur de refoulement", "28 m"], ["Profondeur d'aspiration", "8 m"]],
    accessoires: ["2 raccords de tuyau", "Crépine d'aspiration", "Collier de serrage", "Kit de montage"],
    prix: "80 000",
    ancienPrix: "",
    promo: "",
    aLaUne: false
  },
  {
    categorie: "Irrigation",
    puissance: "Ø 50 mm",
    nom: "Motopompe Yomi Top 50 mm",
    sousTitre: "Légère et économique, avec une forte pression",
    description: "Une motopompe essence légère qui pompe jusqu'à 600 litres d'eau par minute, soit 36 000 litres par heure. Elle aspire jusqu'à 8 m de profondeur et envoie l'eau jusqu'à 32 m de hauteur. Idéale pour le maraîchage, l'arrosage et les petites parcelles.",
    moteur: "Essence",
    image: "assets/images/motopompe-yomi-top-50mm.jpg",
    cadrage: "cover",
    capacites: [["Débit", "600 L/min (36 m³/h)"], ["Entrée / sortie", "50 mm (2 pouces)"], ["Hauteur de refoulement", "32 m"], ["Profondeur d'aspiration", "8 m"]],
    accessoires: ["2 raccords de tuyau", "Crépine d'aspiration", "Collier de serrage", "Kit de montage"],
    prix: "75 000",
    ancienPrix: "",
    promo: "",
    aLaUne: false
  },
  {
    categorie: "Irrigation",
    puissance: "Kit 100 m",
    nom: "Kit asperseur 100 m",
    sousTitre: "Tout le nécessaire pour arroser de grandes surfaces",
    description: "Un kit d'irrigation complet, prêt à installer : la motopompe Yomi Top 80 mm aspire l'eau et le canon d'arrosage la projette sur un cercle de 100 m de diamètre. Idéal pour irriguer rapidement de grandes parcelles en saison sèche, sans installation compliquée.",
    moteur: "Essence",
    image: "",
    cadrage: "cover",
    capacites: [["Diamètre d'arrosage", "100 m"], ["Débit de la pompe", "60 m³/h"]],
    titreListe: "Contenu du kit",
    accessoires: ["Canon d'irrigation", "Motopompe Yomi Top 80 mm", "Tuyau 80 mm × 50 m", "Tuyau d'aspiration 50 m + crépine"],
    prix: "260 000",
    ancienPrix: "",
    promo: "",
    aLaUne: false
  },
  {
    categorie: "Irrigation",
    puissance: "Kit 50 m",
    nom: "Kit asperseur 50 m",
    sousTitre: "Un kit complet pour les parcelles moyennes",
    description: "Un kit d'irrigation complet, prêt à installer : la motopompe Yomi Top 80 mm aspire l'eau et le canon d'arrosage la projette sur un cercle de 50 m de diamètre. Idéal pour arroser facilement vos parcelles moyennes et vos cultures maraîchères en saison sèche.",
    moteur: "Essence",
    image: "",
    cadrage: "cover",
    capacites: [["Diamètre d'arrosage", "50 m"], ["Débit de la pompe", "60 m³/h"]],
    titreListe: "Contenu du kit",
    accessoires: ["Canon d'irrigation", "Motopompe Yomi Top 80 mm", "Tuyau 80 mm × 50 m", "Tuyau d'aspiration 5 m"],
    prix: "175 000",
    ancienPrix: "",
    promo: "",
    aLaUne: false
  },
  {
    categorie: "Irrigation",
    puissance: "Kit 40 m",
    nom: "Kit asperseur 40 m",
    sousTitre: "Le kit d'arrosage pour le maraîchage et les petites parcelles",
    description: "Un kit d'irrigation complet et économique : la motopompe Yomi Top 50 mm aspire l'eau et le canon d'arrosage la projette sur un cercle de 40 m de diamètre. Idéal pour le maraîchage, les jardins et les petites parcelles en saison sèche.",
    moteur: "Essence",
    image: "",
    cadrage: "cover",
    capacites: [["Diamètre d'arrosage", "40 m"], ["Débit de la pompe", "36 m³/h"]],
    titreListe: "Contenu du kit",
    accessoires: ["Canon d'irrigation", "Motopompe Yomi Top 50 mm", "Tuyau 50 mm × 50 m", "Tuyau d'aspiration 5 m"],
    prix: "155 000",
    ancienPrix: "",
    promo: "",
    aLaUne: false
  },
  {
    categorie: "Irrigation",
    puissance: "Ø 100 m",
    nom: "Canon d'irrigation 100 m",
    sousTitre: "Arrosage sur un cercle de 100 m de diamètre",
    description: "Un canon d'irrigation puissant qui arrose un cercle de 100 m de diamètre. Branché sur une motopompe de 80 mm, il couvre rapidement de grandes parcelles. Vendu seul : idéal si vous avez déjà votre motopompe et vos tuyaux.",
    moteur: "",
    image: "",
    cadrage: "contain",
    capacites: [["Diamètre d'arrosage", "100 m"], ["Motopompe conseillée", "Yomi Top 80 mm"]],
    accessoires: [],
    prix: "155 000",
    ancienPrix: "",
    promo: "",
    aLaUne: false
  },
  {
    categorie: "Irrigation",
    puissance: "Ø 50 m",
    nom: "Canon d'irrigation 50 m",
    sousTitre: "Arrosage sur un cercle de 50 m de diamètre",
    description: "Un canon d'irrigation qui arrose un cercle de 50 m de diamètre, pour les parcelles moyennes et le maraîchage. Branché sur une motopompe de 80 mm. Vendu seul : idéal si vous avez déjà votre motopompe et vos tuyaux.",
    moteur: "",
    image: "",
    cadrage: "contain",
    capacites: [["Diamètre d'arrosage", "50 m"], ["Motopompe conseillée", "Yomi Top 80 mm"]],
    accessoires: [],
    prix: "75 000",
    ancienPrix: "",
    promo: "",
    aLaUne: false
  },
  {
    categorie: "Irrigation",
    puissance: "Ø 40 m",
    nom: "Canon d'irrigation 40 m",
    sousTitre: "Arrosage sur un cercle de 40 m de diamètre",
    description: "Un canon d'irrigation compact qui arrose un cercle de 40 m de diamètre, parfait pour les jardins et les petites parcelles. Branché sur une motopompe de 50 mm. Vendu seul : idéal si vous avez déjà votre motopompe et vos tuyaux.",
    moteur: "",
    image: "",
    cadrage: "contain",
    capacites: [["Diamètre d'arrosage", "40 m"], ["Motopompe conseillée", "Yomi Top 50 mm"]],
    accessoires: [],
    prix: "55 000",
    ancienPrix: "",
    promo: "",
    aLaUne: false
  }
];

/* Coordonnées utilisées par les boutons WhatsApp et le formulaire */
window.MIRA_CONTACT = {
  whatsapp: "22676205200",
  telephones: ["76 20 52 00", "64 64 04 44"]
};
