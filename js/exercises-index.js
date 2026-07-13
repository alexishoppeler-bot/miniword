/* ================= INDEX DES EXERCICES (assemblage) ================= */
const exercises = {
  debutant: EXERCISES_DEBUTANT,
  intermediaire: EXERCISES_INTERMEDIAIRE,
  avance: EXERCISES_AVANCE,
  expert: EXERCISES_EXPERT
};

/* Bootstrap initial (déplacé depuis editeur-exercice-v2.js : nécessite que
   `exercises` soit défini, donc doit s'exécuter après l'assemblage ci-dessus). */
selectLevel('debutant');
