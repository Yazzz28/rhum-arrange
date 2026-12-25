// Fiche recette détaillée.
import { RECIPES } from "./recipes.data.js";
import { state } from "./store.js";
import { refreshIcons } from "./utils.js";
import { toggleFavorite } from "./catalog.js";
import { toggleShopping, updateModalShopButton } from "./shopping.js";
import { prefillJarForm } from "./cellar.js";

const VOLUME_LABELS = { 0.5: "50 cl", 0.7: "70 cl", 1: "1 L" };

function formatQuantity(baseQty, volumeFactor, unit) {
  let value = baseQty * volumeFactor;
  // Au-delà de 10 pièces, une décimale n'a pas de sens (31 grains, pas 30,8)
  if (value >= 10 && !["g", "cl"].includes(unit)) value = Math.round(value);
  if (Number.isInteger(value)) return value;
  // Arrondi propre à 1 décimale
  const rounded = Math.round(value * 10) / 10;
  return rounded.toString().replace(".", ",");
}

export function openRecipeModal(id) {
  const recipe = RECIPES.find(r => r.id === id);
  if (!recipe) return;

  state.activeRecipeId = id;
  const modal = document.getElementById("recipe-modal");

  // Badges
  const isExpress = recipe.durationCategory === "Express";
  document.getElementById("modal-badges").innerHTML = `
    <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold ${isExpress ? 'bg-rhum-amber/20 text-rhum-gold border border-rhum-amber/35' : 'bg-rhum-copper/15 text-rhum-cream border border-rhum-copper/35'}">
      <i data-lucide="clock" class="w-3 h-3"></i>
      ${recipe.durationLabel}
    </span>
    <span class="px-2.5 py-1 rounded-full text-[11px] bg-rhum-dark text-rhum-muted border border-rhum-border">${recipe.profile}</span>
    <span class="px-2.5 py-1 rounded-full text-[11px] bg-rhum-copper/10 text-rhum-gold border border-rhum-copper/25">${recipe.badge}</span>
  `;

  document.getElementById("modal-title").textContent = recipe.title;
  document.getElementById("modal-description").textContent = recipe.shortDesc;
  document.getElementById("modal-sweetness-label").textContent = recipe.sweetnessLabel;
  document.getElementById("modal-tip").textContent = recipe.tip;

  // Barre de douceur
  const bar = document.getElementById("modal-sweetness-bar");
  bar.innerHTML = Array.from({ length: 5 }, (_, i) => {
    const active = i < recipe.sweetness;
    return `<div class="flex-1 rounded-full ${active ? 'bg-gradient-to-r from-rhum-copper to-rhum-gold' : 'bg-rhum-border/70'}"></div>`;
  }).join("");

  // Étapes
  document.getElementById("modal-steps").innerHTML = recipe.steps.map((step, i) => `
    <li class="flex gap-3">
      <span class="w-6 h-6 rounded-full bg-rhum-copper/20 border border-rhum-copper/40 text-rhum-gold text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5">${i + 1}</span>
      <span class="leading-relaxed">${step}</span>
    </li>
  `).join("");

  renderModalIngredients(recipe);
  updateModalFavButton(id);
  updateModalShopButton();

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.style.overflow = "hidden";
  refreshIcons();
}

function renderModalIngredients(recipe) {
  const list = document.getElementById("modal-ingredients");
  list.innerHTML = recipe.ingredients.map(item => `
    <li class="flex items-start justify-between gap-2 pb-2 border-b border-rhum-border/40 last:border-0">
      <span class="text-rhum-cream/90">${item.name}</span>
      <span class="font-semibold text-rhum-gold whitespace-nowrap">
        ${formatQuantity(item.qty, state.selectedVolume, item.unit)} ${item.unit}
      </span>
    </li>
  `).join("");
}

function updateModalFavButton(id) {
  const btn = document.getElementById("modal-fav-btn");
  const isFav = state.favorites.includes(id);
  btn.innerHTML = `
    <i data-lucide="heart" class="w-4 h-4 ${isFav ? 'fill-current text-rhum-gold' : ''}"></i>
    <span>${isFav ? 'Retirer des favoris' : 'Ajouter à mes favoris'}</span>
  `;
  refreshIcons();
}

function closeRecipeModal() {
  const modal = document.getElementById("recipe-modal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.style.overflow = "";
  state.activeRecipeId = null;
}

export function initModal() {
  document.querySelectorAll(".vol-btn").forEach((btn, _, all) => btn.addEventListener("click", () => {
    all.forEach((b) => {
      const on = b === btn;
      ["active", "bg-rhum-copper", "text-rhum-dark", "font-semibold"].forEach((c) => b.classList.toggle(c, on));
      b.classList.toggle("text-rhum-muted", !on);
    });
    state.selectedVolume = parseFloat(btn.dataset.vol);
    const recipe = RECIPES.find((r) => r.id === state.activeRecipeId);
    if (recipe) renderModalIngredients(recipe);
  }));

  document.getElementById("modal-fav-btn").addEventListener("click", () => toggleFavorite(state.activeRecipeId));
  document.getElementById("modal-shop-btn").addEventListener("click", () => toggleShopping(state.activeRecipeId));
  document.addEventListener("favorite-changed", (e) => {
    if (state.activeRecipeId === e.detail) updateModalFavButton(e.detail);
  });

  document.getElementById("modal-track-btn").addEventListener("click", () => {
    const recipe = RECIPES.find((r) => r.id === state.activeRecipeId);
    closeRecipeModal();
    prefillJarForm({ name: recipe.title, days: recipe.defaultDays, volume: VOLUME_LABELS[state.selectedVolume] });
  });

  document.addEventListener("view-changed", () => { if (state.activeRecipeId) closeRecipeModal(); });
  document.getElementById("modal-close-btn").addEventListener("click", closeRecipeModal);
  document.getElementById("modal-backdrop").addEventListener("click", closeRecipeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.activeRecipeId) closeRecipeModal();
  });
}
