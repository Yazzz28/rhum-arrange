// Liste de courses : recettes choisies, articles fusionnés, copie et partage.
import { state, saveShopping, findRecipe } from "./store.js";
import { $, esc, showToast, refreshIcons, plural } from "./utils.js";
import { buildGroceries } from "./groceries.js";

const VOLUMES = [[0.5, "50 cl"], [0.7, "70 cl"], [1, "1 L"], [1.5, "1,5 L"], [2, "2 L"], [3, "3 L"]];
const volumeLabel = (v) => VOLUMES.find(([n]) => n === v)?.[1] ?? `${v} L`;

export const inShopping = (id) => state.shopping.some((s) => s.id === id);

export function toggleShopping(id) {
  if (inShopping(id)) {
    state.shopping = state.shopping.filter((s) => s.id !== id);
  } else {
    state.shopping.push({ id, volume: state.selectedVolume });
  }
  commit();
}

function commit() {
  if (!state.shopping.length) state.owned = [];
  if (!saveShopping()) showToast("Sauvegarde impossible dans ce navigateur", "alert-triangle");
  renderShopping();
}

/** Texte brut, lisible dans n'importe quelle application de notes. */
function asText() {
  const recipes = state.shopping.map((s) => `${findRecipe(s.id).title} (${volumeLabel(s.volume)})`);
  const groups = buildGroceries(state.shopping)
    .map((g) => ({ ...g, items: g.items.filter((i) => !state.owned.includes(i.key)) }))
    .filter((g) => g.items.length)
    .map((g) => [g.aisle.toUpperCase(), ...g.items.map((i) => `- ${i.label} : ${i.amount}`)].join("\n"));
  return ["Courses rhum arrangé", `Pour : ${recipes.join(", ")}`, ...groups].join("\n\n");
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Navigateurs qui refusent l'API presse-papiers
    const area = Object.assign(document.createElement("textarea"), { value: text });
    area.style.cssText = "position:fixed;opacity:0";
    document.body.append(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
}

async function copyList() {
  const ok = await copyText(asText());
  showToast(ok ? "Liste copiée, il ne reste qu'à la coller" : "Copie impossible dans ce navigateur", ok ? "clipboard-check" : "alert-triangle");
}

async function shareList() {
  try {
    await navigator.share({ title: "Courses rhum arrangé", text: asText() });
  } catch (error) {
    if (error.name !== "AbortError") copyList(); // partage refusé : on copie à la place
  }
}

function syncButtons() {
  document.querySelectorAll("[data-shop]").forEach((b) => b.setAttribute("aria-pressed", inShopping(b.dataset.shop)));
  if (state.activeRecipeId) updateModalShopButton();
  const count = state.shopping.length;
  $("shopping-bar").classList.toggle("is-visible", count > 0);
  document.body.classList.toggle("has-shopping-bar", count > 0);
  $("shopping-bar-label").textContent = `${plural(count, "recette")}, voir la liste`;
}

export function updateModalShopButton() {
  const active = inShopping(state.activeRecipeId);
  $("modal-shop-btn").setAttribute("aria-pressed", active);
  $("modal-shop-btn").querySelector("span").textContent = active ? "Retirer des courses" : "Ajouter aux courses";
}

export function renderShopping() {
  syncButtons();
  const empty = !state.shopping.length;
  $("shopping-empty").classList.toggle("hidden", !empty);
  $("shopping-content").classList.toggle("hidden", empty);
  if (empty) return;

  $("shopping-recipes").innerHTML = state.shopping.map(({ id, volume }) => {
    const title = esc(findRecipe(id).title);
    return `
      <li class="flex items-center gap-2 py-2" data-id="${id}">
        <span class="flex-1 min-w-0 text-sm text-rhum-cream">${title}</span>
        <select class="field shrink-0" style="width:5.75rem" data-volume aria-label="Volume pour ${title}">
          ${VOLUMES.map(([n, label]) => `<option value="${n}" ${n === volume ? "selected" : ""}>${label}</option>`).join("")}
        </select>
        <button type="button" class="icon-btn" data-remove aria-label="Retirer ${title}"><i data-lucide="x" class="w-4 h-4"></i></button>
      </li>`;
  }).join("");

  const groups = buildGroceries(state.shopping);
  const all = groups.flatMap((g) => g.items);
  const left = all.filter((i) => !state.owned.includes(i.key)).length;
  $("shopping-count").textContent = left ? `${plural(left, "article")} à acheter` : "Vous avez déjà tout";
  $("shopping-copy").disabled = $("shopping-share").disabled = !left;

  $("shopping-items").innerHTML = groups.map((g) => `
    <div class="shopping-group">
      <h4 class="field-label">${g.aisle}</h4>
      <ul>
        ${g.items.map((i) => {
          const owned = state.owned.includes(i.key);
          return `
          <li>
            <label class="flex items-center gap-3 py-2 text-sm cursor-pointer">
              <input type="checkbox" class="check" data-key="${esc(i.key)}" ${owned ? "checked" : ""} />
              <span class="flex-1 min-w-0 ${owned ? "line-through text-rhum-muted" : "text-rhum-cream"}">${esc(i.label)}</span>
              <span class="whitespace-nowrap font-semibold ${owned ? "line-through text-rhum-muted" : "text-rhum-gold"}">${i.amount}</span>
            </label>
          </li>`;
        }).join("")}
      </ul>
    </div>`).join("");
  refreshIcons();
}

export function initShopping() {
  // Le menu de partage natif (Samsung Notes, Keep, messages...) n'existe pas partout
  $("shopping-share").classList.toggle("hidden", !navigator.share);

  $("shopping-copy").addEventListener("click", copyList);
  $("shopping-share").addEventListener("click", shareList);
  $("shopping-clear").addEventListener("click", () => {
    const backup = [state.shopping, state.owned];
    state.shopping = [];
    commit();
    showToast("Liste vidée", "trash-2", { label: "Annuler", onClick: () => { [state.shopping, state.owned] = backup; commit(); } });
  });

  $("shopping-recipes").addEventListener("change", (e) => {
    if (!e.target.matches("[data-volume]")) return;
    state.shopping.find((s) => s.id === e.target.closest("[data-id]").dataset.id).volume = Number(e.target.value);
    commit();
  });
  $("shopping-recipes").addEventListener("click", (e) => {
    if (e.target.closest("[data-remove]")) toggleShopping(e.target.closest("[data-id]").dataset.id);
  });
  $("shopping-items").addEventListener("change", (e) => {
    const { key } = e.target.dataset;
    state.owned = e.target.checked ? [...state.owned, key] : state.owned.filter((k) => k !== key);
    commit();
    [...document.querySelectorAll("[data-key]")].find((el) => el.dataset.key === key)?.focus({ preventScroll: true });
  });

  // Le raccourci flottant s'efface quand la liste est à l'écran
  new IntersectionObserver(([entry]) => $("shopping-bar").classList.toggle("is-away", entry.isIntersecting))
    .observe($("courses"));

  renderShopping();
}
