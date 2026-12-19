(function () {
  const ICONS = {
    star: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    coffee: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>`,
    fries: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 10h14l-1.5 10.5a2 2 0 0 1-2 1.5H8.5a2 2 0 0 1-2-1.5Z"/><path d="M7 10V5"/><path d="M10 10V3"/><path d="M13.5 10V4"/><path d="M17 10V6"/></svg>`,
    shake: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2h8l-1 4H9Z"/><path d="M7 6h10l-1.2 14.2a2 2 0 0 1-2 1.8h-3.6a2 2 0 0 1-2-1.8Z"/><path d="M12 2v4"/></svg>`,
    combo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11h18"/><path d="M5 11a7 7 0 0 1 14 0"/><path d="M4 15h16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><line x1="3" y1="20" x2="21" y2="20"/></svg>`,
    drink: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l-1.5 12h-9Z"/><path d="M14 2l-2 6"/><circle cx="17" cy="6" r="2.5"/></svg>`,
    icecream: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 11a5 5 0 0 1 10 0"/><path d="M7 11l5 11 5-11Z"/><path d="M12 6a2.5 2.5 0 0 1 2.5 2.5"/></svg>`,
    dip: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13a8 8 0 0 0 16 0Z"/><path d="M8 9c0-1.5 1.5-2.5 4-2.5S16 7.5 16 9"/></svg>`,
  };

  const state = {
    query: "",
    vegOnly: false,
    activeCategory: "all",
    shortlist: loadShortlist(),
  };

  const els = {
    cafeName: document.getElementById("cafeName"),
    cafeTagline: document.getElementById("cafeTagline"),
    footerCredit: document.getElementById("footerCredit"),
    categoryTabs: document.getElementById("categoryTabs"),
    menuRoot: document.getElementById("menuRoot"),
    searchInput: document.getElementById("searchInput"),
    clearSearch: document.getElementById("clearSearch"),
    vegToggle: document.getElementById("vegToggle"),
    emptyState: document.getElementById("emptyState"),
    shortlistBar: document.getElementById("shortlistBar"),
    shortlistCount: document.getElementById("shortlistCount"),
    shortlistTotal: document.getElementById("shortlistTotal"),
    sheetBackdrop: document.getElementById("sheetBackdrop"),
    sheetList: document.getElementById("sheetList"),
    sheetTotalValue: document.getElementById("sheetTotalValue"),
    closeSheet: document.getElementById("closeSheet"),
    clearListBtn: document.getElementById("clearListBtn"),
    doneListBtn: document.getElementById("doneListBtn"),
  };

  function loadShortlist() {
    try {
      const raw = localStorage.getItem("sproutBrewShortlist");
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveShortlist() {
    try {
      localStorage.setItem("sproutBrewShortlist", JSON.stringify(state.shortlist));
    } catch {
      // ignore storage errors in private mode
    }
  }

  function formatPrice(value) {
    return `${CAFE_INFO.currency}${value}`;
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderTabs() {
    const allTab = `<button class="tab-btn ${state.activeCategory === "all" ? "active" : ""}" data-cat="all" type="button">All Items</button>`;
    const catTabs = MENU_CATEGORIES.map(
      (cat) =>
        `<button class="tab-btn ${state.activeCategory === cat.id ? "active" : ""}" data-cat="${cat.id}" type="button">${escapeHtml(cat.name)}</button>`
    ).join("");
    els.categoryTabs.innerHTML = allTab + catTabs;

    els.categoryTabs.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.dataset.cat;
        state.activeCategory = cat;
        renderTabs();
        renderMenu();
        if (cat !== "all") {
          const target = document.getElementById(`cat-${cat}`);
          if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    });
  }

  function matchesVeg(item) {
    if (!state.vegOnly) return true;
    return item.type === "veg" || item.type === "both";
  }

  function renderItemCard(catId, item) {
    const isSoldOut = item.available === false;
    const dietClass = item.type === "non-veg" ? "non-veg" : "veg";
    const dietLabel = item.type === "non-veg" ? "Non-Veg" : "Veg";
    const badgeHtml = isSoldOut
      ? `<span class="badge sold">Sold Out</span>`
      : item.badge
      ? `<span class="badge ${["Signature", "Combo Deal", "Value Pick"].includes(item.badge) ? "warm" : ""}">${escapeHtml(item.badge)}</span>`
      : "";

    if (item.variants && item.variants.length) {
      const visibleVariants = state.vegOnly && item.type === "both"
        ? item.variants.filter((v) => v.label.toLowerCase().includes("veg"))
        : item.variants;

      const hasAnySaved = visibleVariants.some((v) => state.shortlist[`${catId}::${item.name}::${v.label}`]);
      const variantPills = visibleVariants
        .map((v) => {
          const key = `${catId}::${item.name}::${v.label}`;
          const savedQty = state.shortlist[key]?.qty || 0;
          return `
            <button
              class="variant-pill ${savedQty ? "saved" : ""}"
              type="button"
              data-action="toggle-item"
              data-key="${escapeHtml(key)}"
              data-name="${escapeHtml(item.name)} (${escapeHtml(v.label)})"
              data-price="${v.price}"
              ${isSoldOut ? "disabled" : ""}
              title="Tap to add to your counter note list"
            >
              <span>${escapeHtml(v.label)}</span>
              <strong>${formatPrice(v.price)}</strong>
              ${savedQty ? `<span>· ${savedQty}</span>` : ""}
            </button>
          `;
        })
        .join("");

      return `
        <article class="menu-card ${hasAnySaved ? "saved" : ""} ${isSoldOut ? "sold-out" : ""}">
          <div class="item-left">
            <div class="item-top">
              ${item.type !== "both" ? `<span class="diet-mark ${dietClass}" aria-label="${dietLabel}"></span>` : ""}
              ${badgeHtml}
            </div>
            <h3 class="item-name">${escapeHtml(item.name)}</h3>
            <div class="variant-row">${variantPills}</div>
          </div>
        </article>
      `;
    }

    const key = `${catId}::${item.name}`;
    const savedQty = state.shortlist[key]?.qty || 0;

    return `
      <article class="menu-card ${savedQty ? "saved" : ""} ${isSoldOut ? "sold-out" : ""}">
        <div class="item-left">
          <div class="item-top">
            <span class="diet-mark ${dietClass}" aria-label="${dietLabel}"></span>
            ${badgeHtml}
          </div>
          <h3 class="item-name">${escapeHtml(item.name)}</h3>
        </div>
        <div class="item-right">
          <span class="price-tag">${formatPrice(item.price)}</span>
          ${
            !isSoldOut
              ? `<button
                  class="save-btn ${savedQty ? "saved" : ""}"
                  type="button"
                  data-action="toggle-item"
                  data-key="${escapeHtml(key)}"
                  data-name="${escapeHtml(item.name)}"
                  data-price="${item.price}"
                >
                  ${savedQty ? `Noted (${savedQty})` : "+ Note"}
                </button>`
              : ""
          }
        </div>
      </article>
    `;
  }

  function renderMenu() {
    const q = state.query.trim().toLowerCase();
    let totalVisible = 0;

    const html = MENU_CATEGORIES.filter((cat) => state.activeCategory === "all" || state.activeCategory === cat.id)
      .map((cat) => {
        const items = cat.items.filter((item) => {
          if (!matchesVeg(item)) return false;
          if (!q) return true;
          return (
            item.name.toLowerCase().includes(q) ||
            cat.name.toLowerCase().includes(q) ||
            (item.badge && item.badge.toLowerCase().includes(q))
          );
        });

        if (!items.length) return "";
        totalVisible += items.length;

        const addonHtml = cat.addon
          ? `
            <div class="addon-box">
              <div class="addon-title">${escapeHtml(cat.addon.title)}</div>
              <div class="addon-desc">${escapeHtml(cat.addon.description)}</div>
              <div class="flavour-chips">
                ${cat.addon.flavours.map((f) => `<span class="flavour-chip">${escapeHtml(f)}</span>`).join("")}
              </div>
            </div>
          `
          : "";

        return `
          <section class="menu-section" id="cat-${cat.id}">
            <div class="section-header">
              <div class="section-title-group">
                <span class="section-icon" aria-hidden="true">${ICONS[cat.icon] || ICONS.coffee}</span>
                <div>
                  <h2 class="section-title">${escapeHtml(cat.name)}</h2>
                  <div class="section-subtitle">${escapeHtml(cat.subtitle)}</div>
                </div>
              </div>
              <span class="section-count">${items.length} ${items.length === 1 ? "item" : "items"}</span>
            </div>
            ${addonHtml}
            <div class="menu-grid">
              ${items.map((item) => renderItemCard(cat.id, item)).join("")}
            </div>
          </section>
        `;
      })
      .join("");

    els.menuRoot.innerHTML = html;
    els.emptyState.classList.toggle("visible", totalVisible === 0);

    els.menuRoot.querySelectorAll('[data-action="toggle-item"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.key;
        const name = btn.dataset.name;
        const price = Number(btn.dataset.price);
        if (state.shortlist[key]) {
          state.shortlist[key].qty += 1;
        } else {
          state.shortlist[key] = { name, price, qty: 1 };
        }
        saveShortlist();
        renderMenu();
        updateShortlistBar();
      });
    });
  }

  function getShortlistTotals() {
    const entries = Object.entries(state.shortlist);
    let count = 0;
    let total = 0;
    entries.forEach(([, item]) => {
      count += item.qty;
      total += item.price * item.qty;
    });
    return { entries, count, total };
  }

  function updateShortlistBar() {
    const { count, total } = getShortlistTotals();
    els.shortlistBar.classList.toggle("visible", count > 0);
    els.shortlistCount.textContent = `${count} ${count === 1 ? "item" : "items"} noted`;
    els.shortlistTotal.textContent = `Est. ${formatPrice(total)} · Order at counter`;
  }

  function renderSheet() {
    const { entries, total } = getShortlistTotals();
    els.sheetTotalValue.textContent = formatPrice(total);

    if (!entries.length) {
      els.sheetList.innerHTML = `<div style="text-align:center;color:var(--muted);padding:20px 0;font-size:0.86rem;">Your counter note list is empty.</div>`;
      return;
    }

    els.sheetList.innerHTML = entries
      .map(
        ([key, item]) => `
          <div class="sheet-item">
            <div>
              <div class="sheet-item-name">${escapeHtml(item.name)}</div>
              <div class="sheet-item-price">${formatPrice(item.price)} each · ${formatPrice(item.price * item.qty)}</div>
            </div>
            <div class="qty-controls">
              <button class="qty-btn" type="button" data-qty="dec" data-key="${escapeHtml(key)}" aria-label="Decrease quantity">&minus;</button>
              <span class="qty-num">${item.qty}</span>
              <button class="qty-btn" type="button" data-qty="inc" data-key="${escapeHtml(key)}" aria-label="Increase quantity">+</button>
            </div>
          </div>
        `
      )
      .join("");

    els.sheetList.querySelectorAll("[data-qty]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.key;
        if (!state.shortlist[key]) return;
        if (btn.dataset.qty === "inc") {
          state.shortlist[key].qty += 1;
        } else {
          state.shortlist[key].qty -= 1;
          if (state.shortlist[key].qty <= 0) delete state.shortlist[key];
        }
        saveShortlist();
        renderMenu();
        updateShortlistBar();
        renderSheet();
      });
    });
  }

  function openSheet() {
    renderSheet();
    els.sheetBackdrop.classList.add("open");
  }

  function closeSheet() {
    els.sheetBackdrop.classList.remove("open");
  }

  // Event listeners
  els.searchInput.addEventListener("input", () => {
    state.query = els.searchInput.value;
    els.clearSearch.classList.toggle("visible", state.query.length > 0);
    renderMenu();
  });

  els.clearSearch.addEventListener("click", () => {
    state.query = "";
    els.searchInput.value = "";
    els.clearSearch.classList.remove("visible");
    renderMenu();
    els.searchInput.focus();
  });

  els.vegToggle.addEventListener("click", () => {
    state.vegOnly = !state.vegOnly;
    els.vegToggle.classList.toggle("active", state.vegOnly);
    els.vegToggle.setAttribute("aria-pressed", String(state.vegOnly));
    renderMenu();
  });

  els.shortlistBar.addEventListener("click", openSheet);
  els.shortlistBar.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openSheet();
    }
  });
  els.closeSheet.addEventListener("click", closeSheet);
  els.doneListBtn.addEventListener("click", closeSheet);
  els.sheetBackdrop.addEventListener("click", (e) => {
    if (e.target === els.sheetBackdrop) closeSheet();
  });
  els.clearListBtn.addEventListener("click", () => {
    state.shortlist = {};
    saveShortlist();
    renderMenu();
    updateShortlistBar();
    renderSheet();
    closeSheet();
  });

  // Init
  els.cafeName.textContent = CAFE_INFO.name;
  els.cafeTagline.textContent = CAFE_INFO.tagline;
  els.footerCredit.textContent = CAFE_INFO.credit;
  renderTabs();
  renderMenu();
  updateShortlistBar();
})();
