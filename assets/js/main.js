/* MIRA AGRO — comportements du site (menu, catalogue, formulaire) */
(function () {
  var produits = window.MIRA_PRODUITS || [];
  var contact = window.MIRA_CONTACT || { whatsapp: "22676205200" };

  function lienWhatsApp(message) {
    return "https://wa.me/" + contact.whatsapp + (message ? "?text=" + encodeURIComponent(message) : "");
  }

  function echapper(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var COCHE = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D9731A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  var APPAREIL = '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h3l2-3h6l2 3h3v13H4z"/><circle cx="12" cy="13" r="4"/></svg>';
  var LIEU = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>';
  var BOUCLIER = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>';

  /* Menu mobile */
  var bouton = document.querySelector(".menu__bouton");
  var menu = document.getElementById("menu");
  if (bouton && menu) {
    bouton.addEventListener("click", function () {
      var ouvert = menu.classList.toggle("est-ouvert");
      bouton.setAttribute("aria-expanded", ouvert ? "true" : "false");
    });
  }

  /* Fiche complète (page Équipements) */
  function ficheComplete(p) {
    var promo = p.promo ? '<span class="fiche__promo">PROMO ' + echapper(p.promo) + "</span>" : "";
    var caps = p.capacites.map(function (c) {
      return '<div class="capacites__ligne"><span>' + echapper(c[0]) + "</span><strong>" + echapper(c[1]) + "</strong></div>";
    }).join("");
    var acc = p.accessoires.map(function (a) { return "<li>" + COCHE + echapper(a) + "</li>"; }).join("");
    var ancien = p.ancienPrix ? '<p class="prix__ancien">Prix promo, au lieu de <s>' + echapper(p.ancienPrix) + " FCFA</s></p>" : "";
    var garantie = p.categorie === "Motoculteurs" ? '<p class="garantie">' + BOUCLIER + "Garantie 1 an</p>" : "";
    var article = /^(motopompe|moulin|décortiqueuse|pompe)/i.test(p.nom) ? "la " : "le ";
    var msg = "Bonjour MIRA AGRO, je suis intéressé(e) par " + article + p.nom + (p.prix ? " (" + p.prix + " FCFA" + (p.unite ? " " + p.unite : "") + ")." : ". Quel est le prix ?");
    var photo = p.image
      ? '<img src="' + p.image + '" alt="' + echapper(p.nom) + '" loading="lazy" style="object-fit:' + (p.cadrage || "contain") + '">'
      : '<div class="fiche__sans-photo" role="img" aria-label="Photo à venir : ' + echapper(p.nom) + '">' + APPAREIL + "<span>Photo à venir</span></div>";
    var moteur = p.moteur ? '<p class="fiche__moteur"><strong>Moteur :</strong> ' + echapper(p.moteur) + "</p>" : "";
    var desc = p.description ? '<p class="fiche__desc">' + echapper(p.description) + "</p>" : "";
    var capsBloc = caps ? '<div class="capacites"><p class="etiquette">Capacité</p>' + caps + "</div>" : "";
    return (
      '<article class="fiche">' +
        '<div class="fiche__photo">' +
          photo +
          (p.puissance ? '<span class="fiche__puissance">' + echapper(p.puissance) + "</span>" : "") + promo +
        "</div>" +
        '<div class="fiche__corps">' +
          '<div><h2 class="fiche__nom">' + echapper(p.nom) + '</h2><p class="fiche__sous">' + echapper(p.sousTitre || "") + "</p></div>" +
          desc + moteur + capsBloc +
          (acc ? '<div style="flex-grow:1"><p class="etiquette" style="color:var(--vert-texte)">' + echapper(p.titreListe || "Accessoires inclus") + '</p><ul class="accessoires">' + acc + "</ul></div>" : '<div style="flex-grow:1"></div>') +
          garantie +
          '<div class="prix">' + ancien + (p.prix ? '<p class="prix__actuel">' + echapper(p.prix) + " <small>FCFA" + (p.unite ? " " + echapper(p.unite) : "") + "</small></p>" : '<p class="prix__actuel prix__demande">Prix sur demande</p>') + "</div>" +
          '<div class="boutons">' +
            '<a class="btn btn--whatsapp" href="' + lienWhatsApp(msg) + '" target="_blank" rel="noopener">Commander sur WhatsApp</a>' +
            '<a class="btn btn--contour" href="tel:+' + contact.whatsapp + '">Appeler</a>' +
          "</div>" +
          '<p class="fiche__magasin">' + LIEU + "Magasin : Ouaga, Karpala, non loin du château d'eau. Ouvert du lundi au dimanche, de 8h à 17h30.</p>" +
        "</div>" +
      "</article>"
    );
  }

  /* Fiche courte (accueil) */
  function ficheCourte(p) {
    return (
      '<article class="fiche">' +
        '<div class="fiche__photo" style="height:346px">' +
          '<img src="' + p.image + '" alt="' + echapper(p.nom) + '" loading="lazy" style="object-fit:' + (p.cadrage || "contain") + '">' +
          (p.promo ? '<span class="fiche__promo">' + echapper(p.promo) + "</span>" : "") +
        "</div>" +
        '<div class="fiche__corps">' +
          '<h3 class="fiche__nom">' + echapper(p.nom) + "</h3>" +
          '<p class="fiche__sous" style="flex-grow:1">' + p.accessoires.map(function (a, i) { return echapper(i ? a.charAt(0).toLowerCase() + a.slice(1) : a); }).join(", ") + ". " + echapper(p.capacites[0][0]) + " : " + echapper(p.capacites[0][1]) + ".</p>" +
          '<div class="prix">' +
            (p.ancienPrix ? '<p class="prix__ancien">au lieu de <s>' + echapper(p.ancienPrix) + " FCFA</s></p>" : "") +
            '<p class="prix__actuel" style="font-size:30px">' + echapper(p.prix) + " <small>FCFA" + (p.unite ? " " + echapper(p.unite) : "") + "</small></p>" +
          "</div>" +
          '<a class="btn btn--vert" href="equipements.html">Voir la fiche</a>' +
        "</div>" +
      "</article>"
    );
  }

  var promos = document.getElementById("promos");
  if (promos) {
    promos.innerHTML = produits.filter(function (p) { return p.aLaUne; }).map(ficheCourte).join("");
  }

  /* Catalogue avec filtres */
  var catalogue = document.getElementById("catalogue");
  if (catalogue) {
    var filtres = document.querySelectorAll(".filtre");
    var compteur = document.getElementById("compteur");
    var bientot = document.getElementById("bientot");
    var bientotCat = document.getElementById("bientot-categorie");

    function afficher(cat) {
      var liste = produits.filter(function (p) { return cat === "Tous" || p.categorie === cat; });
      catalogue.innerHTML = liste.map(ficheComplete).join("");
      compteur.textContent = liste.length ? liste.length + (liste.length > 1 ? " équipements" : " équipement") : "";
      bientot.hidden = liste.length > 0;
      bientotCat.textContent = cat.toLowerCase();
      filtres.forEach(function (f) { f.setAttribute("aria-pressed", f.dataset.categorie === cat ? "true" : "false"); });
    }

    filtres.forEach(function (f) {
      f.addEventListener("click", function () {
        afficher(f.dataset.categorie);
        history.replaceState(null, "", f.dataset.categorie === "Tous" ? location.pathname : "#" + encodeURIComponent(f.dataset.categorie));
      });
    });

    var depart = decodeURIComponent(location.hash.slice(1));
    var connues = Array.prototype.map.call(filtres, function (f) { return f.dataset.categorie; });
    afficher(connues.indexOf(depart) >= 0 ? depart : "Tous");
  }

  /* Formulaires : la demande est envoyée sur WhatsApp */
  document.querySelectorAll("form[data-whatsapp]").forEach(function (form) {
    var choix = form.querySelector("select[name=equipement]");
    if (choix && choix.options.length <= 1) {
      produits.forEach(function (p) {
        var o = document.createElement("option");
        o.textContent = p.nom;
        choix.insertBefore(o, choix.lastElementChild);
      });
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var lignes = ["Bonjour MIRA AGRO, voici ma demande :"];
      [["nom", "Nom"], ["telephone", "Téléphone"], ["profil", "Je suis"], ["localite", "Localité"], ["equipement", "Équipement"], ["message", "Message"]].forEach(function (c) {
        var v = (d.get(c[0]) || "").toString().trim();
        if (v) lignes.push(c[1] + " : " + v);
      });
      window.open(lienWhatsApp(lignes.join("\n")), "_blank", "noopener");
    });
  });

  /* Année du pied de page */
  document.querySelectorAll("[data-annee]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
