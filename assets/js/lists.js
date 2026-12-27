// Listes personnelles de recettes :
// - "todo"      : à faire, les recettes à essayer
// - "favorites" : favoris, celles à refaire pour en avoir toujours en cave
import { state, saveLists } from "./store.js";

export const inList = (list, id) => state[list].includes(id);

function commit() {
  saveLists();
  document.dispatchEvent(new CustomEvent("lists-changed"));
}

export function toggleList(list, id) {
  state[list] = inList(list, id) ? state[list].filter((x) => x !== id) : [...state[list], id];
  commit();
}

/** Une recette lancée n'est plus "à faire". Renvoie true si elle l'était. */
export function markStarted(id) {
  if (!inList("todo", id)) return false;
  toggleList("todo", id);
  return true;
}

/** Reprise des anciens favoris, du temps où il n'y avait qu'une seule liste. */
export function moveFavoritesToTodo() {
  state.todo = [...new Set([...state.todo, ...state.favorites])];
  state.favorites = [];
  commit();
}
