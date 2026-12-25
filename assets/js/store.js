// État de l'application et persistance (localStorage).
import { RECIPES } from "./recipes.data.js";
import { uid, todayISO, daysBetween } from "./utils.js";

const KEYS = { favorites: "rhum_atelier_favorites", jars: "rhum_atelier_jars", shopping: "rhum_atelier_shopping", owned: "rhum_atelier_owned" };
const ISO = /^\d{4}-\d{2}-\d{2}$/;

export const findRecipe = (id) => RECIPES.find((r) => r.id === id);
export const findRecipeByTitle = (title) =>
  RECIPES.find((r) => r.title.toLowerCase() === title.trim().toLowerCase());

export const buildSteps = (recipe) =>
  (recipe?.milestones ?? []).map((m) => ({ id: uid(), day: m.day, label: m.label, done: false }));

/**
 * Remet un bocal au format courant. Sert à la lecture, à l'import, et à la
 * reprise des bocaux enregistrés avec la première version du site.
 * Renvoie null si le bocal est inexploitable.
 */
export function normalizeJar(raw) {
  const days = Number.parseInt(raw?.days, 10);
  if (!raw || typeof raw.name !== "string" || !raw.name.trim()) return null;
  if (!ISO.test(raw.startDate) || !(days >= 1 && days <= 365)) return null;

  const recipe = findRecipe(raw.recipeId) ?? findRecipeByTitle(raw.name);
  const list = (v) => (Array.isArray(v) ? v : []);
  const date = (v) => (ISO.test(v) ? v : null);
  const rating = (v) => Math.min(5, Math.max(0, Math.round(Number(v)) || 0));

  let steps;
  if (Array.isArray(raw.steps)) {
    steps = raw.steps
      .filter((s) => s && typeof s.label === "string" && Number(s.day) >= 0)
      .map((s) => ({ id: String(s.id ?? uid()), day: Math.round(Number(s.day)), label: s.label, done: !!s.done }));
  } else {
    // Ancien format : les étapes déjà passées ne sont pas signalées en retard.
    const elapsed = daysBetween(raw.startDate, todayISO());
    steps = buildSteps(recipe).map((s) => ({ ...s, done: s.day < elapsed }));
  }

  return {
    id: String(raw.id ?? uid()),
    name: raw.name.trim(),
    recipeId: recipe?.id ?? null,
    startDate: raw.startDate,
    days,
    volume: typeof raw.volume === "string" ? raw.volume : "70 cl",
    note: typeof raw.note === "string" ? raw.note : "",
    steps,
    shakes: list(raw.shakes).filter((d) => ISO.test(d)),
    journal: list(raw.journal)
      .filter((e) => e && typeof e.text === "string" && ISO.test(e.date))
      .map((e) => ({ id: String(e.id ?? uid()), date: e.date, text: e.text })),
    rating: rating(raw.rating),
    filteredAt: date(raw.filteredAt),   // rempli => en bouteille
    finishedAt: date(raw.finishedAt)    // rempli => bouteille terminée
  };
}

function read(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export const state = {
  searchQuery: "",
  durationFilter: "Toutes",
  profileFilter: "Tous",
  showFavoritesOnly: false,
  favorites: read(KEYS.favorites),
  jars: read(KEYS.jars).map(normalizeJar).filter(Boolean),
  // Liste de courses : [{ id, volume }] et articles déjà à la maison
  shopping: read(KEYS.shopping).filter((s) => findRecipe(s?.id) && s.volume > 0),
  owned: read(KEYS.owned),
  activeRecipeId: null,
  selectedVolume: 0.7
};

export const saveFavorites = () => write(KEYS.favorites, state.favorites);
export const saveShopping = () => write(KEYS.shopping, state.shopping) && write(KEYS.owned, state.owned);
export const saveJars = () => write(KEYS.jars, state.jars);

// ---------- Sauvegarde / restauration ----------
export const exportData = () =>
  JSON.stringify({ app: "rhum-arrange", version: 2, jars: state.jars, favorites: state.favorites }, null, 2);

/** Fusionne une sauvegarde : un bocal de même id est remplacé. Renvoie le nombre de bocaux importés. */
export function importData(text) {
  const data = JSON.parse(text);
  if (data?.app !== "rhum-arrange" || !Array.isArray(data.jars)) throw new Error("format");
  const incoming = data.jars.map(normalizeJar).filter(Boolean);
  const ids = new Set(incoming.map((j) => j.id));
  state.jars = [...incoming, ...state.jars.filter((j) => !ids.has(j.id))];
  const favs = (Array.isArray(data.favorites) ? data.favorites : []).filter((id) => findRecipe(id));
  state.favorites = [...new Set([...state.favorites, ...favs])];
  saveJars();
  saveFavorites();
  return incoming.length;
}
