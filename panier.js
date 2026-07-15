let panier = JSON.parse(localStorage.getItem('panier')) || [];
 
// --- Produits disponibles (utilisés par le filtre du menu) ---
const plats = [
    { nom: "Burger", categorie: "pizza", prix: 10 },
    { nom: "Tacos", categorie: "dessert", prix: 6 },
    { nom: "Sandiwich", categorie: "pizza", prix: 12 },
    { nom: "Chawarma", categorie: "dessert", prix: 8 }
];
 
// --- Ajout au panier ---
function ajouterAuPanier(nomPlat, prix) {
    panier.push({ nom: nomPlat, prix: prix });
    localStorage.setItem('panier', JSON.stringify(panier));
    alert('Produit ajouté !');
    afficherPanier();
    mettreAJourTotal();
}
 
// --- Affichage du panier (liste des articles) ---
function afficherPanier() {
    const contenu = document.getElementById('contenu-panier');
    if (!contenu) return;
 
    contenu.innerHTML = '';
 
    if (panier.length === 0) {
        contenu.innerHTML = '<p>Votre panier est vide.</p>';
        return;
    }
 
    panier.forEach((p, i) => {
        const item = document.createElement('div');
        item.classList.add('panier-item');
        item.innerHTML = `<span>${p.nom} - ${p.prix.toFixed(2)} €</span> <button onclick="supprimer(${i})">Supprimer</button>`;
        contenu.appendChild(item);
    });
}
 
// --- Supprimer un élément ---
function supprimer(index) {
    panier.splice(index, 1);
    localStorage.setItem('panier', JSON.stringify(panier));
    afficherPanier();
    mettreAJourTotal();
}
 
// --- Mettre à jour le total ---
function mettreAJourTotal() {
    const totalEl = document.getElementById("total");
    if (totalEl) {
        const total = panier.reduce((acc, item) => acc + item.prix, 0);
        totalEl.textContent = total.toFixed(2) + " €";
    }
}
 
// --- Avis client ---
function soumettreAvis() {
    const commentaire = document.getElementById("commentaire").value;
    const note = document.getElementById("note").value;
 
    if (commentaire) {
        const avisDiv = document.getElementById("avis-client");
        avisDiv.innerHTML += `<p>${"⭐".repeat(note)} : ${commentaire}</p>`;
        document.getElementById("commentaire").value = "";
        document.getElementById("note").value = "5";
    } else {
        alert("Veuillez écrire un commentaire avant de soumettre !");
    }
}
 
// --- Filtres du menu ---
function filtrerMenu() {
    const categorie = document.getElementById("filtre-categorie")?.value || "tous";
    const prixMax = document.getElementById("filtre-prix")?.value || "";
    const menuFiltre = plats.filter(plat =>
        (categorie === "tous" || plat.categorie === categorie) &&
        (!prixMax || plat.prix <= prixMax)
    );
 
    const conteneur = document.getElementById("menu-filtre");
    if (conteneur) {
        conteneur.innerHTML = "";
        menuFiltre.forEach(plat => {
            conteneur.innerHTML += `<p>${plat.nom} - ${plat.prix}€</p>`;
        });
    }
}
filtrerMenu();
 
// --- Mode nuit ---
function basculerModeNuit() {
    document.body.classList.toggle("mode-nuit");
}
 
// --- Changer de langue ---
function changerLangue(langue) {
    const traductions = {
        en: {
            accueil: "Welcome to Restaurant KFC",
            menu: "Our Menu",
            contact: "Contact Us"
        },
        fr: {
            accueil: "Bienvenue au Restaurant KFC",
            menu: "Nos plats",
            contact: "Contactez-nous"
        }
    };
 
    const titreAccueil = document.getElementById("titre-accueil");
    const titreMenu = document.getElementById("titre-menu");
    const titreContact = document.getElementById("titre-contact");
    if (titreAccueil) titreAccueil.textContent = traductions[langue].accueil;
    if (titreMenu) titreMenu.textContent = traductions[langue].menu;
    if (titreContact) titreContact.textContent = traductions[langue].contact;
}
 
// --- Boutons d'ajout panier sur les pages produit ---
document.querySelectorAll('.ajouter-panier').forEach(btn => {
    btn.addEventListener('click', () => {
        const nom = btn.dataset.nom;
        const prix = parseFloat(btn.dataset.prix);
        ajouterAuPanier(nom, prix);
    });
});
 
// --- Initialisation au chargement de la page ---
afficherPanier();
mettreAJourTotal();