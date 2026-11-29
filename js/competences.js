// Détails d'une compétence : s'affichent dans une fenêtre quand on clique sur la carte

const fenetre = document.getElementById('modalCompetence');

// Quand la fenêtre s'ouvre : on recopie le titre, l'icône et le texte de la carte cliquée
fenetre.addEventListener('show.bs.modal', function (evenement) {
  const carte = evenement.relatedTarget;

  fenetre.querySelector('#modalCompetenceTitre').textContent = carte.querySelector('h3').textContent;
  fenetre.querySelector('#modalCompetenceIcone').innerHTML = carte.querySelector('.icon-box').outerHTML.replace('mb-3', '');
  fenetre.querySelector('#modalCompetenceCorps').innerHTML = carte.querySelector('.infos').innerHTML;

  // Niveau : lu dans data-niveau de la carte (en %). Pas de data-niveau = pas de barre.
  const zoneNiveau = fenetre.querySelector('#modalCompetenceNiveau');
  const niveau = carte.dataset.niveau;
  if (niveau) {
    let nom = 'Avancé';
    if (niveau < 34) nom = 'Débutant';
    else if (niveau < 67) nom = 'Intermédiaire';

    fenetre.querySelector('#modalCompetenceNiveauTexte').textContent = nom + ' · ' + niveau + ' %';
    fenetre.querySelector('#modalCompetenceBarre').style.width = niveau + '%';
    fenetre.querySelector('.progress').setAttribute('aria-valuenow', niveau);
    zoneNiveau.classList.remove('d-none');
  } else {
    zoneNiveau.classList.add('d-none');
  }
});

// Permet d'ouvrir une carte au clavier (touche Entrée ou Espace)
document.querySelectorAll('[data-bs-toggle="modal"]').forEach(function (carte) {
  carte.addEventListener('keydown', function (evenement) {
    if (evenement.key === 'Enter' || evenement.key === ' ') {
      evenement.preventDefault();
      carte.click();
    }
  });
});
