// Filtre des projets : Tout / Stage / École / Perso

const boutons = document.querySelectorAll('[data-filtre]');
const projets = document.querySelectorAll('[data-categorie]');

// Affiche seulement les projets de la catégorie choisie
function afficher(filtre) {
  projets.forEach(function (projet) {
    const masquer = filtre !== 'tous' && projet.dataset.categorie !== filtre;
    projet.classList.toggle('d-none', masquer);
  });

  // Met en évidence le bouton actif
  boutons.forEach(function (bouton) {
    const actif = bouton.dataset.filtre === filtre;
    bouton.classList.toggle('btn-primary', actif);
    bouton.classList.toggle('btn-outline-primary', !actif);
    bouton.setAttribute('aria-pressed', actif);
  });
}

boutons.forEach(function (bouton) {
  const filtre = bouton.dataset.filtre;

  // Écrit le nombre de projets à côté du nom du bouton
  const nombre = filtre === 'tous'
    ? projets.length
    : document.querySelectorAll('[data-categorie="' + filtre + '"]').length;
  bouton.querySelector('.compteur').textContent = nombre;

  // Aucun projet dans cette catégorie : on cache le bouton (il réapparaît dès qu'un projet est ajouté)
  if (nombre === 0) {
    bouton.classList.add('d-none');
  }

  bouton.addEventListener('click', function () {
    afficher(filtre);
  });
});
