/* ==========================================================================
   VAER Sleepdienst — interactie
   1. Uitklapmenu op mobiel
   2. Schaduw onder de header bij scrollen
   3. Huidig jaartal in de footer
   4. Projecten: filter en vergrote weergave (lightbox)
   5. Offerteformulier opent een kant-en-klare e-mail
   ========================================================================== */

(function () {
  "use strict";

  /* ---------- 1. Uitklapmenu ---------- */

  var menuKnop = document.querySelector(".menu-knop");
  var menu = document.getElementById("hoofdmenu");

  function zetMenu(open) {
    if (!menuKnop || !menu) return;
    menuKnop.setAttribute("aria-expanded", String(open));
    menuKnop.querySelector(".menu-knop__tekst").textContent = open ? "Sluiten" : "Menu";
    menu.classList.toggle("is-open", open);
  }

  if (menuKnop && menu) {
    menuKnop.addEventListener("click", function () {
      zetMenu(menuKnop.getAttribute("aria-expanded") !== "true");
    });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        zetMenu(false);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) {
        zetMenu(false);
        menuKnop.focus();
      }
    });

    window.matchMedia("(min-width: 961px)").addEventListener("change", function (mq) {
      if (mq.matches) zetMenu(false);
    });
  }

  /* ---------- 2. Header-schaduw ---------- */

  var header = document.querySelector(".header");

  function controleerScroll() {
    if (header) header.classList.toggle("is-gescrold", window.scrollY > 8);
  }

  window.addEventListener("scroll", controleerScroll, { passive: true });
  controleerScroll();

  /* ---------- 3. Jaartal ---------- */

  document.querySelectorAll("[data-jaar]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- 4. Projecten: filter en lightbox ---------- */
  // Elke foto in de galerij is een <figure class="fotoraster__item"> met
  // data-categorie="woonboten schepen ...". De filterknoppen hebben
  // data-filter="woonboten" (of "alles").

  var filterKnoppen = document.querySelectorAll("[data-filter]");
  var galerij = document.querySelector("[data-galerij]");

  if (galerij && filterKnoppen.length) {
    filterKnoppen.forEach(function (knop) {
      knop.addEventListener("click", function () {
        var keuze = knop.getAttribute("data-filter");
        filterKnoppen.forEach(function (k) {
          k.setAttribute("aria-pressed", String(k === knop));
        });
        galerij.querySelectorAll(".fotoraster__item").forEach(function (item) {
          var cats = (item.getAttribute("data-categorie") || "").split(" ");
          item.hidden = keuze !== "alles" && cats.indexOf(keuze) === -1;
        });
      });
    });
  }

  var lightbox = document.getElementById("lightbox");

  if (lightbox && typeof lightbox.showModal === "function") {
    var lbBeeld = lightbox.querySelector("img");
    var lbTekst = lightbox.querySelector(".lightbox__tekst");
    var huidige = [];
    var index = 0;

    function toon(i) {
      index = (i + huidige.length) % huidige.length;
      var item = huidige[index];
      var img = item.querySelector("img");
      var onderschrift = item.querySelector("figcaption");
      lbBeeld.src = img.currentSrc || img.src;
      lbBeeld.alt = img.alt;
      lbTekst.textContent = onderschrift ? onderschrift.textContent : img.alt;
    }

    document.querySelectorAll(".fotoraster__knop").forEach(function (knop) {
      knop.addEventListener("click", function () {
        var item = knop.closest(".fotoraster__item");
        var raster = item.parentElement;
        huidige = Array.prototype.filter.call(raster.querySelectorAll(".fotoraster__item"), function (el) {
          return !el.hidden;
        });
        toon(huidige.indexOf(item));
        lightbox.showModal();
      });
    });

    lightbox.querySelector("[data-vorige]").addEventListener("click", function () {
      toon(index - 1);
    });
    lightbox.querySelector("[data-volgende]").addEventListener("click", function () {
      toon(index + 1);
    });
    lightbox.querySelector("[data-sluit]").addEventListener("click", function () {
      lightbox.close();
    });

    lightbox.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") toon(index - 1);
      if (e.key === "ArrowRight") toon(index + 1);
    });

    // Klik naast de foto sluit de lightbox
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) lightbox.close();
    });
  } else {
    // Zonder <dialog>-ondersteuning: de knoppen over de foto's doen niets, dus weg ermee.
    document.querySelectorAll(".fotoraster__knop").forEach(function (knop) {
      knop.remove();
    });
  }

  /* ---------- 5. Offerteformulier ---------- */
  // De site heeft (nog) geen server die formulieren verstuurt. Daarom zet dit
  // script de ingevulde velden in een e-mail, die opent in het e-mailprogramma
  // van de bezoeker. Wil je later een echte verzendknop, gebruik dan een dienst
  // als Formspree of Netlify Forms en verwijder dit blok.

  var formulier = document.getElementById("offerteformulier");

  if (formulier) {
    formulier.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!formulier.reportValidity()) return;

      var data = new FormData(formulier);
      var waarde = function (naam) {
        return (data.get(naam) || "").toString().trim() || "-";
      };

      var onderwerp = "Offerteaanvraag via website: " + waarde("soort");
      var regels = [
        "Naam: " + waarde("naam"),
        "Bedrijf: " + waarde("bedrijf"),
        "Telefoon: " + waarde("telefoon"),
        "E-mail: " + waarde("email"),
        "",
        "Soort transport: " + waarde("soort"),
        "Object: " + waarde("object"),
        "Afmetingen (l x b x diepgang x hoogte): " + waarde("afmetingen"),
        "Van: " + waarde("van"),
        "Naar: " + waarde("naar"),
        "Gewenste datum: " + waarde("datum"),
        "",
        waarde("bericht")
      ];

      window.location.href =
        "mailto:info@vaer.nl" +
        "?subject=" + encodeURIComponent(onderwerp) +
        "&body=" + encodeURIComponent(regels.join("\n"));
    });
  }
})();
