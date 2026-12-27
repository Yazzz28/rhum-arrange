// Catalogue : cartes de recettes, recherche et filtres.
import { RECIPES } from "./recipes.data.js";
import { state, favoritesNeedSorting, setListsReady } from "./store.js";
import { refreshIcons, showToast, plural } from "./utils.js";
import { openRecipeModal } from "./modal.js";
import { inShopping, toggleShopping } from "./shopping.js";
import { inList, toggleList, moveFavoritesToTodo } from "./lists.js";

const PAGE_SIZE = 18;
let visibleCount = PAGE_SIZE;

/** Nouveau filtre ou nouvelle recherche : on repart du début de la liste. */
function refilter() {
  visibleCount = PAGE_SIZE;
  renderRecipes();
}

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
  const moreBtn = document.getElementById("more-btn");
  const resetBtn = document.getElementById("reset-filters-btn");

  const query = state.searchQuery.trim().toLowerCase();

  const filtered = RECIPES.filter(recipe => {
    // À faire ou favoris
    if (state.listFilter !== "all" && !inList(state.listFilter, recipe.id)) return false;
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

  const hasFilters = query || state.durationFilter !== "Toutes" || state.profileFilter !== "Tous" || state.listFilter !== "all";
  resetBtn.classList.toggle("hidden", !hasFilters);

  if (filtered.length === 0) {
    grid.innerHTML = "";
    document.getElementById("empty-hint").textContent = EMPTY_HINTS[state.listFilter];
    emptyState.classList.remove("hidden");
    moreBtn.classList.add("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  const more = filtered.length - visibleCount;
  moreBtn.classList.toggle("hidden", more <= 0);
  moreBtn.textContent = `Afficher ${Math.min(more, PAGE_SIZE)} recettes de plus`;

  grid.innerHTML = filtered.slice(0, visibleCount).map(recipe => {
    const isTodo = inList("todo", recipe.id);
    const isFav = inList("favorites", recipe.id);
    const isExpress = recipe.durationCategory === "Express";
    return `
      <article class="glass-card recipe-card rounded-2xl">
        <div class="hidden sm:flex w-10 h-10 rounded-xl bg-rhum-copper/15 border border-rhum-copper/25 items-center justify-center text-rhum-gold">
          <i data-lucide="${recipe.icon}" class="w-5 h-5"></i>
        </div>
        <div class="min-w-0">
          <h3 class="font-serif text-base sm:text-xl font-bold text-rhum-cream leading-snug">
            <button type="button" data-open="${recipe.id}" class="card-link text-left">${recipe.title}</button>
          </h3>
          <p class="flex flex-wrap items-center gap-x-2 gap-y-1 mt-1 text-xs text-rhum-muted">
            <span class="${isExpress ? "text-rhum-gold font-semibold" : "text-rhum-cream/90"}">${recipe.durationLabel}</span>
            <span>${recipe.profile}</span>
            ${recipe.badge === "Nouveauté" ? `<span class="px-2 py-0.5 rounded-full font-semibold bg-rhum-gold text-rhum-dark">Nouveau</span>` : ""}
          </p>
        </div>
        <div class="card-actions">
          <button type="button" data-shop="${recipe.id}" aria-pressed="${inShopping(recipe.id)}" aria-label="${recipe.title} : liste de courses" class="icon-btn toggle-btn">
            <i data-lucide="shopping-basket" class="w-5 h-5"></i>
          </button>
          <button type="button" data-toggle="todo" data-id="${recipe.id}" aria-pressed="${isTodo}" aria-label="${recipe.title} : à faire" title="À faire" class="icon-btn toggle-btn">
            <i data-lucide="bookmark" class="w-5 h-5 ${isTodo ? "fill-current" : ""}"></i>
          </button>
          <button type="button" data-toggle="favorites" data-id="${recipe.id}" aria-pressed="${isFav}" aria-label="${recipe.title} : favori, toujours en cave" title="Toujours en cave" class="icon-btn toggle-btn">
            <i data-lucide="heart" class="w-5 h-5 ${isFav ? "fill-current" : ""}"></i>
          </button>
        </div>
        <div class="card-details">
          <p class="text-sm text-rhum-muted leading-relaxed">${recipe.shortDesc}</p>
          <div class="flex items-center justify-between text-xs mt-4 pt-3 border-t border-rhum-border/50">
            <span class="text-rhum-muted">Douceur : <strong class="text-rhum-cream/90 font-medium">${recipe.sweetnessLabel}</strong></span>
            ${renderSweetnessDots(recipe.sweetness)}
          </div>
        </div>
      </article>
    `;
  }).join("");

  refreshIcons();
}

function renderLists() {
  for (const list of ["todo", "favorites"]) {
    document.querySelector(`[data-list-count="${list}"]`).textContent = state[list].length;
  }
  const sorting = favoritesNeedSorting();
  document.getElementById("sort-favorites").classList.toggle("hidden", !sorting);
  if (sorting) {
    document.getElementById("sort-favorites-count").textContent = plural(state.favorites.length, "recette");
  }
}

const EMPTY_HINTS = {
  all: "Essayez de modifier vos filtres ou votre terme de recherche.",
  todo: "Touchez le marque-page d'une recette que vous voulez essayer.",
  favorites: "Mettez un cœur aux recettes que vous voulez toujours avoir en cave."
};

function resetAllFilters() {
  state.searchQuery = "";
  state.durationFilter = "Toutes";
  state.profileFilter = "Tous";
  state.listFilter = "all";

  document.getElementById("search-input").value = "";
  document.querySelectorAll(".duration-pill").forEach(b => b.classList.toggle("active", b.dataset.duration === "Toutes"));
  document.querySelectorAll(".profile-pill").forEach(b => b.classList.toggle("active", b.dataset.profile === "Tous"));
  document.querySelectorAll(".list-pill").forEach(b => b.classList.toggle("active", b.dataset.list === "all"));

  refilter();
}

function initPills(selector, key, attr) {
  const pills = document.querySelectorAll(selector);
  pills.forEach((btn) => btn.addEventListener("click", () => {
    pills.forEach((b) => b.classList.toggle("active", b === btn));
    state[key] = btn.dataset[attr];
    refilter();
  }));
}

export function initCatalog() {
  document.querySelectorAll("[data-recipe-count]").forEach((el) => { el.textContent = RECIPES.length; });

  document.getElementById("search-input").addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    refilter();
  });

  initPills(".duration-pill", "durationFilter", "duration");
  initPills(".profile-pill", "profileFilter", "profile");

  initPills(".list-pill", "listFilter", "list");

  document.querySelectorAll("[data-reset-filters]").forEach((b) => b.addEventListener("click", resetAllFilters));

  document.getElementById("recipes-grid").addEventListener("click", (e) => {
    const toggle = e.target.closest("[data-toggle]");
    if (toggle) return toggleList(toggle.dataset.toggle, toggle.dataset.id);
    const shop = e.target.closest("[data-shop]");
    if (shop) return toggleShopping(shop.dataset.shop);
    const open = e.target.closest("[data-open]");
    if (open) openRecipeModal(open.dataset.open);
  });

  // Anciens favoris : on demande une seule fois s'il faut les passer dans "À faire"
  if (!state.favorites.length) setListsReady();
  document.getElementById("sort-favorites").addEventListener("click", (e) => {
    const choice = e.target.closest("[data-sort]")?.dataset.sort;
    if (!choice) return;
    setListsReady();
    if (choice === "move") {
      moveFavoritesToTodo();
      showToast("Vos recettes sont dans « À faire »", "bookmark");
    } else renderLists();
  });
  document.addEventListener("lists-changed", () => { renderLists(); renderRecipes(); });

  renderLists();
  document.getElementById("more-btn").addEventListener("click", () => {
    const next = visibleCount;
    visibleCount += PAGE_SIZE;
    renderRecipes();
    document.querySelectorAll("#recipes-grid .card-link")[next]?.focus({ preventScroll: true });
  });

  renderRecipes();
}
