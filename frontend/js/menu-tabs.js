// Génère dynamiquement les onglets de navigation (accessible et contrôlable au clavier)
(function () {
  "use strict";

  const nav = document.getElementById("menuTabs");
  if (!nav) return;

  // Récupère les catégories depuis l'attribut data-categories (JSON) sinon fallback
  let categories = [];
  const raw = nav.getAttribute("data-categories");
  try {
    if (raw) categories = JSON.parse(raw);
  } catch (e) {
    // fallback: string list séparée par des virgules
    categories = raw ? raw.split(",").map((s) => s.trim()) : [];
  }

  if (!Array.isArray(categories) || categories.length === 0) {
    categories = [
      "Plats",
      "Entrées",
      "Végétarien",
      "Plat du jour",
      "Promotions",
      "Menu Enfants",
      "Desserts",
      "Vins",
      "Cocktails",
      "Boissons chaudes",
      "Sans Alcool",
    ];
  }

  // Crée les boutons et configure l'accessibilité
  categories.forEach((label, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", index === 0 ? "true" : "false");
    btn.id = `tab-${index + 1}`;
    btn.className = "menu-tab";
    btn.textContent = label;

    // Mise en place d'un attribut data pour faciliter la logique côté JS
    btn.dataset.index = String(index);

    // Gestion clic
    btn.addEventListener("click", () => selectTab(index));

    // Gestion clavier (Left/Right/Home/End)
    btn.addEventListener("keydown", (ev) => {
      const key = ev.key;
      if (key === "ArrowRight") {
        ev.preventDefault();
        focusTab((index + 1) % categories.length);
      } else if (key === "ArrowLeft") {
        ev.preventDefault();
        focusTab((index - 1 + categories.length) % categories.length);
      } else if (key === "Home") {
        ev.preventDefault();
        focusTab(0);
      } else if (key === "End") {
        ev.preventDefault();
        focusTab(categories.length - 1);
      } else if (key === "Enter" || key === " ") {
        // Enter ou Espace => sélection
        ev.preventDefault();
        selectTab(index);
      }
    });

    nav.appendChild(btn);
  });

  // Met le focus sur le tab index et met à jour aria-selected
  function selectTab(i) {
    const tabs = Array.from(nav.querySelectorAll('[role="tab"]'));
    tabs.forEach((t, idx) => {
      const sel = idx === i;
      t.setAttribute("aria-selected", sel ? "true" : "false");
      if (sel) t.focus();
    });

    // Déclencher un événement personnalisé pour permettre à d'autres scripts
    // d'écouter le changement d'onglet : detail = { index, label }
    const event = new CustomEvent("menu:tabchange", {
      detail: { index: i, label: categories[i] },
    });
    nav.dispatchEvent(event);
  }

  function focusTab(i) {
    const tabs = Array.from(nav.querySelectorAll('[role="tab"]'));
    const t = tabs[i];
    if (t) t.focus();
  }

  // Émettre événement initial
  const initialEvent = new CustomEvent("menu:ready", {
    detail: { categories },
  });
  nav.dispatchEvent(initialEvent);

  // Sélectionner le premier onglet par défaut après un court délai
  setTimeout(() => {
    selectTab(0);
  }, 100);
})();
