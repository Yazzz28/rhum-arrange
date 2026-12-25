// Catalogue : cartes de recettes, recherche, filtres et favoris.
import { RECIPES } from "./recipes.data.js";
import { state, saveFavorites } from "./store.js";
import { refreshIcons, showToast } from "./utils.js";
import { openRecipeModal } from "./modal.js";
import { inShopping, toggleShopping } from "./shopping.js";

function renderSweetnessDots(level) {
  let html = '<div class="flex items-center gap-1">';
  for (let i = 1; i <= 5; i++) {
    const filled = i <= level;
    html += `<span class="w-2.5 h-2.5 rounded-full ${filled ? 'bg-gradient-to-tr from-rhum-copper to-rhum-gold' : 'bg-rhum-border'}"></span>`;
  }
  html += '</div>';
  return html;
}

export function renderRecipes() {
  const grid = document.getElementById("recipes-grid");
  const emptyState = document.getElementById("empty-state");
  const countEl = document.getElementById("results-count");
  const resetBtn = document.getElementById("reset-filters-btn");

  const query = state.searchQuery.trim().toLowerCase();

  const filtered = RECIPES.filter(recipe => {
    // Favoris
    if (state.showFavoritesOnly && !state.favorites.includes(recipe.id)) return false;
    // Durée
    if (state.durationFilter !== "Toutes" && recipe.durationCategory !== state.durationFilter) return false;
    // Profil
    if (state.profileFilter !== "Tous" && recipe.profile !== state.profileFilter) return false;
    // Recherche texte
    if (query) {
      const inTitle = recipe.title.toLowerCase().includes(query);
      const inDesc = recipe.shortDesc.toLowerCase().includes(query);
      const inIng = recipe.ingredients.some(i => i.name.toLowerCase().includes(query));
      if (!inTitle && !inDesc && !inIng) return false;
    }
    return true;
  });

  countEl.textContent = filtered.length;

  const hasFilters = query || state.durationFilter !== "Toutes" || state.profileFilter !== "Tous" || state.showFavoritesOnly;
  resetBtn.classList.toggle("hidden", !hasFilters);

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  grid.innerHTML = filtered.map(recipe => {
    const isFav = state.favorites.includes(recipe.id);
    const isExpress = recipe.durationCategory === "Express";
    return `
      <article class="glass-card rounded-2xl p-6 flex flex-col h-full justify-between group animate-fade-in">
        <div>
          <!-- Ligne badges -->
          <div class="flex items-start justify-between gap-2 mb-4">
            <div class="flex flex-wrap gap-2">
              <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold ${isExpress ? 'bg-rhum-amber/20 text-rhum-gold border border-rhum-amber/35' : 'bg-rhum-copper/15 text-rhum-cream/90 border border-rhum-copper/35'}">
                <i data-lucide="clock" class="w-3 h-3"></i>
                ${recipe.durationLabel}
              </span>
              <span class="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] bg-rhum-dark/80 text-rhum-muted border border-rhum-border">
                ${recipe.profile}
              </span>
              ${recipe.badge === "Nouveauté" ? `<span class="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-rhum-gold text-rhum-dark">Nouveau</span>` : ""}
            </div>
            <button 
              data-fav="${recipe.id}"
              aria-label="Ajouter aux favoris"
              class="p-2 rounded-full border transition ${isFav ? 'bg-rhum-copper/20 border-rhum-gold text-rhum-gold' : 'bg-rhum-dark/60 border-rhum-border text-rhum-muted hover:text-rhum-cream hover:border-rhum-gold/60'}"
            >
              <i data-lucide="heart" class="w-4 h-4 ${isFav ? 'fill-current' : ''}"></i>
            </button>
          </div>

          <!-- Titre & icône -->
          <div class="flex items-center gap-3 mb-2.5">
            <div class="w-9 h-9 rounded-xl bg-rhum-copper/15 border border-rhum-copper/25 flex items-center justify-center text-rhum-gold shrink-0">
              <i data-lucide="${recipe.icon}" class="w-4 h-4"></i>
            </div>
            <h3 class="font-serif text-xl font-bold text-rhum-cream leading-snug group-hover:text-rhum-gold transition">
              ${recipe.title}
            </h3>
          </div>

          <!-- Description -->
          <p class="text-sm text-rhum-muted leading-relaxed mb-5">
            ${recipe.shortDesc}
          </p>
        </div>

        <!-- Pied de carte -->
        <div class="space-y-4 pt-4 border-t border-rhum-border/50">
          <div class="flex items-center justify-between text-xs">
            <span class="text-rhum-muted">Douceur : <strong class="text-rhum-cream/90 font-medium">${recipe.sweetnessLabel}</strong></span>
            ${renderSweetnessDots(recipe.sweetness)}
          </div>

          <div class="flex gap-2">
          <button 
            data-open="${recipe.id}"
            class="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-rhum-dark/90 border border-rhum-copper/40 text-sm font-medium text-rhum-cream hover:bg-gradient-to-r hover:from-rhum-copper hover:to-rhum-amber hover:text-rhum-dark hover:border-transparent transition"
          >
            <span>Voir la recette</span>
            <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </button>
          <button type="button" data-shop="${recipe.id}" aria-pressed="${inShopping(recipe.id)}" aria-label="${recipe.title} dans la liste de courses" title="Liste de courses" class="btn-ghost shop-btn">
            <i data-lucide="shopping-basket" class="w-4 h-4"></i>
          </button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  refreshIcons();
}

export function updateFavCountBadge() {
  document.getElementById("fav-count-badge").textContent = state.favorites.length;
}

export function toggleFavorite(id) {
  const idx = state.favorites.indexOf(id);
  if (idx > -1) {
    state.favorites.splice(idx, 1);
    showToast("Recette retirée des favoris", "heart-off");
  } else {
    state.favorites.push(id);
    showToast("Ajoutée à vos favoris !", "heart");
  }
  saveFavorites();
  updateFavCountBadge();
  renderRecipes();
  document.dispatchEvent(new CustomEvent("favorite-changed", { detail: id }));
}

function resetAllFilters() {
  state.searchQuery = "";
  state.durationFilter = "Toutes";
  state.profileFilter = "Tous";
  state.showFavoritesOnly = false;

  document.getElementById("search-input").value = "";
  document.querySelectorAll(".duration-pill").forEach(b => b.classList.toggle("active", b.dataset.duration === "Toutes"));
  document.querySelectorAll(".profile-pill").forEach(b => b.classList.toggle("active", b.dataset.profile === "Tous"));
  document.getElementById("fav-toggle-btn").classList.remove("border-rhum-gold", "bg-rhum-copper/20");

  renderRecipes();
}

function initPills(selector, key, attr) {
  const pills = document.querySelectorAll(selector);
  pills.forEach((btn) => btn.addEventListener("click", () => {
    pills.forEach((b) => b.classList.toggle("active", b === btn));
    state[key] = btn.dataset[attr];
    renderRecipes();
  }));
}

export function initCatalog() {
  document.querySelectorAll("[data-recipe-count]").forEach((el) => { el.textContent = RECIPES.length; });

  document.getElementById("search-input").addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderRecipes();
  });

  initPills(".duration-pill", "durationFilter", "duration");
  initPills(".profile-pill", "profileFilter", "profile");

  document.getElementById("fav-toggle-btn").addEventListener("click", (e) => {
    state.showFavoritesOnly = !state.showFavoritesOnly;
    e.currentTarget.classList.toggle("border-rhum-gold", state.showFavoritesOnly);
    e.currentTarget.classList.toggle("bg-rhum-copper/20", state.showFavoritesOnly);
    renderRecipes();
  });

  document.querySelectorAll("[data-reset-filters]").forEach((b) => b.addEventListener("click", resetAllFilters));

  document.getElementById("recipes-grid").addEventListener("click", (e) => {
    const fav = e.target.closest("[data-fav]");
    if (fav) return toggleFavorite(fav.dataset.fav);
    const shop = e.target.closest("[data-shop]");
    if (shop) return toggleShopping(shop.dataset.shop);
    const open = e.target.closest("[data-open]");
    if (open) openRecipeModal(open.dataset.open);
  });

  updateFavCountBadge();
  renderRecipes();
}
