// Menu sur téléphone et tablette : il s'ouvre toujours sur la liste de toutes les rubriques.
// Par défaut, le thème l'ouvre dans la rubrique de la page en cours (« Démarrer » depuis le
// Glossaire, par exemple), et les autres rubriques ne s'affichent qu'avec la flèche ← : beaucoup
// de lecteurs ne la voient pas. La rubrique en cours reste mise en évidence dans la liste.
document.addEventListener("DOMContentLoaded", function () {
  var tiroir = document.getElementById("__drawer");
  if (!tiroir) return;
  tiroir.addEventListener("change", function () {
    if (!tiroir.checked) return;
    document.querySelectorAll(".md-nav--primary input.md-nav__toggle:checked").forEach(function (niveau) {
      niveau.checked = false;
    });
  });
});
