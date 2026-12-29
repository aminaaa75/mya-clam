const robes = document.querySelectorAll(".carte");

robes.forEach(carte => {

    const image = carte.querySelector(".robe");
    const couleurs = carte.querySelectorAll(".couleur");

    couleurs.forEach(bouton => {

        bouton.addEventListener("click", () => {

            image.style.filter = bouton.dataset.filter;

        });

    });

});

// PANIER

let compteur = 0;

const boutons = document.querySelectorAll(".ajouter");

boutons.forEach(bouton => {

    bouton.addEventListener("click", () => {

        compteur++;

        document.getElementById("compteur").textContent = compteur;

        bouton.textContent = "Ajouté au panier ✓";

        setTimeout(() => {
            bouton.textContent = "Ajouter au panier";
        }, 1500);

    });

});