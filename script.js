let panier = [];
const plats = [
    { nom: "Burger", categorie: "pizza", prix: 10 },
    { nom: "Poulé panné", categorie: "dessert", prix: 6 },
    { nom: "Chawarma", categorie: "pizza", prix: 12 },
    { nom: "Sandiwich", categorie: "dessert", prix: 8 }
];
 
function ajouterAuPanier(nomPlat, prix) {
    panier.push({ plat: nomPlat, prix: prix });
    mettreAJourTotal();
    sauvegarderPanier();
}
 
function mettreAJourTotal() {
    let total = panier.reduce((acc, item) => acc + item.prix, 0);
    document.getElementById("total").textContent = "Total : $" + total.toFixed(2);
}
 
function sauvegarderPanier() {
    localStorage.setItem("panier", JSON.stringify(panier));
}
 
function chargerPanier() {
    const donneesSauvegardees = localStorage.getItem("panier");
    if (donneesSauvegardees) {
        panier = JSON.parse(donneesSauvegardees);
        mettreAJourTotal();
    }
}
chargerPanier();
 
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
 
function filtrerMenu() {
    const categorie = document.getElementById("filtre-categorie").value;
    const prixMax = document.getElementById("filtre-prix").value;
    const menuFiltre = plats.filter(plat =>
        (categorie === "tous" || plat.categorie === categorie) &&
        (!prixMax || plat.prix <= prixMax)
    );
 
    const conteneur = document.getElementById("menu-filtre");
    conteneur.innerHTML = "";
    menuFiltre.forEach(plat => {
        conteneur.innerHTML += `<p>${plat.nom} - $${plat.prix}</p>`;
    });
}
filtrerMenu();
 
function basculerModeNuit() {
    document.body.classList.toggle("mode-nuit");
}
 
function changerLangue(langue) {
    const traductions = {
        en: {
            accueil: "Welcome to Restaurant XYZ",
            menu: "Our Menu",
            contact: "Contact Us"
        },
        fr: {
            accueil: "Bienvenue au Restaurant XYZ",
            menu: "Nos plats",
            contact: "Contactez-nous"
        }
    };
 
 
    document.getElementById("titre-accueil").textContent = traductions[langue].accueil;
    document.getElementById("titre-menu").textContent = traductions[langue].menu;
    document.getElementById("titre-contact").textContent = traductions[langue].contact;
}