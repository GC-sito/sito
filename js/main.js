// ==========================================
// GESTIONE ANIMAZIONI (Solo prima visita)
// ==========================================
(function () {
  const hasPlayed = sessionStorage.getItem("homePlayed");
  if (hasPlayed) {
      // Se l'utente ha già visto l'animazione, aggiungiamo la classe subito
      document.body.classList.add("no-animations", "hero-hidden");
  } else {
      // Altrimenti, segniamo che l'ha vista ora
      sessionStorage.setItem("homePlayed", "true");
  }
})();

// ==========================================
// FOOTER: Anno automatico
// ==========================================
(function () {
  const yearSpan = document.getElementById("current-year");
  if (yearSpan) {
      yearSpan.textContent = new Date().getFullYear();
  }
})();