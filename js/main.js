/* =============================================
   main.js — Point d'entrée : initialisation & événements
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* --- Bouton Démarrer (écran d'accueil) --- */
  DOM.actionBtn.addEventListener('click', startGame);

  /* --- Bouton Rejouer (modal Game Over) --- */
  document.getElementById('modal-btn').addEventListener('click', startGame);

  /* --- Initialisation de l'affichage sans démarrer --- */
  renderTopBar();

});
