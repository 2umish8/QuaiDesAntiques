// Charge les items depuis data/menu.json, génère des <article> propres et gère le filtrage via menu:tabchange
(function () {
  "use strict";

  const main = document.getElementById("plates");
  if (!main) return;

  const src = main.getAttribute("data-src") || "../data/menu.json";

  async function loadData() {
    try {
      const res = await fetch(src, { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const items = await res.json();
      renderItems(items);
      main.dispatchEvent(
        new CustomEvent("menu:itemsready", { detail: { count: items.length } })
      );
    } catch (err) {
      console.error("Impossible de charger les données du menu :", err);
      // fallback: message utilisateur
      main.innerHTML =
        '<p class="error">Le menu est temporairement indisponible.</p>';
    }
  }

  function createArticle(item) {
    const article = document.createElement("article");
    article.className = "menu-item";
    article.id = item.id || "";
    if (item.category) article.dataset.category = item.category;

    const fig = document.createElement("figure");
    fig.className = "image-container";

    const img = document.createElement("img");
    img.loading = "lazy";
    img.src = item.image || "../images/placeholder.jpg";
    img.alt = item.alt || item.title || "";

    // Gestion d'erreur d'image avec placeholder Lorem Picsum
    img.onerror = function () {
      if (this.src.includes("placeholder.jpg")) {
        // Si même le placeholder local échoue, utiliser Lorem Picsum
        this.src =
          "https://picsum.photos/400/300?random=" +
          Math.floor(Math.random() * 1000);
      } else if (!this.src.includes("picsum.photos")) {
        // Si l'image originale échoue, essayer le placeholder local d'abord
        this.src = "../images/placeholder.jpg";
      }
    };

    fig.appendChild(img);

    const details = document.createElement("div");
    details.className = "item-details";

    const h2 = document.createElement("h2");
    h2.className = "title";
    h2.textContent = item.title || "";
    if (item.id) h2.id = item.id;

    const pDesc = document.createElement("p");
    pDesc.className = "description";
    pDesc.textContent = item.description || "";

    const pPrice = document.createElement("p");
    pPrice.className = "price";
    const dataEl = document.createElement("data");
    dataEl.value = item.price != null ? String(item.price) : "";

    // Utilisation d'Intl.NumberFormat pour un formatage propre des prix
    dataEl.textContent =
      item.price != null
        ? new Intl.NumberFormat("fr-FR", {
            style: "currency",
            currency: "EUR",
          }).format(item.price)
        : "";

    pPrice.appendChild(dataEl);

    details.appendChild(h2);
    details.appendChild(pDesc);
    details.appendChild(pPrice);

    article.appendChild(fig);
    article.appendChild(details);

    return article;
  }

  function renderItems(items) {
    main.innerHTML = "";
    const frag = document.createDocumentFragment();
    items.forEach((item) => frag.appendChild(createArticle(item)));
    main.appendChild(frag);
  }

  function filterByCategory(category) {
    const articles = Array.from(main.querySelectorAll(".menu-item"));
    console.log(
      `Filtrage par catégorie: "${category}", ${articles.length} articles trouvés`
    );

    // Comportement modifié : "Plats" n'affiche que les items de catégorie "Plats"
    if (!category) {
      // Si pas de catégorie, afficher tout
      articles.forEach((a) => {
        a.hidden = false;
        a.setAttribute("aria-hidden", "false");
      });
      return;
    }

    let visibleCount = 0;
    articles.forEach((a) => {
      const cat = a.dataset.category || "";
      const match = cat.toLowerCase() === category.toLowerCase();
      a.hidden = !match;
      a.setAttribute("aria-hidden", String(!match));
      if (match) visibleCount++;
    });

    console.log(
      `${visibleCount} articles visibles pour la catégorie "${category}"`
    );
  }

  // Écoute les changements d'onglet
  const nav = document.getElementById("menuTabs");
  if (nav) {
    nav.addEventListener("menu:tabchange", (e) => {
      const { label } = e.detail || {};
      filterByCategory(label);
    });

    // Écouter quand les onglets sont prêts pour filtrer initialement
    nav.addEventListener("menu:ready", (e) => {
      const { categories } = e.detail || {};
      if (categories && categories.length > 0) {
        // Filtrer par la première catégorie par défaut
        filterByCategory(categories[0]);
      }
    });
  }

  // Écouter quand les items sont chargés pour déclencher le filtrage initial
  main.addEventListener("menu:itemsready", () => {
    // Si les onglets ne sont pas encore prêts, filtrer par "Plats" par défaut
    const activeTab = nav?.querySelector('[aria-selected="true"]');
    if (activeTab) {
      filterByCategory(activeTab.textContent);
    } else {
      filterByCategory("Plats");
    }
  });

  // Chargement initial
  loadData();
})();
