// Navigation par onglets. L'onglet actif est dans l'URL (#courses...), donc le
// bouton retour, les favoris du navigateur et le partage de lien fonctionnent.
const VIEWS = ["catalogue", "courses", "tracker", "secrets"];
const scrollPositions = {};
let current = null;

const viewFromURL = () => {
  const id = location.hash.slice(1);
  return VIEWS.includes(id) ? id : VIEWS[0];
};

function render(view) {
  if (current === view) return;
  if (current) scrollPositions[current] = window.scrollY;
  current = view;

  for (const id of VIEWS) document.getElementById(id).hidden = id !== view;
  document.querySelectorAll("#main-nav a").forEach((link) => {
    if (link.hash === `#${view}`) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  // Chaque onglet retrouve la position où on l'avait laissé
  window.scrollTo({ top: scrollPositions[view] ?? 0, behavior: "instant" });
  document.dispatchEvent(new CustomEvent("view-changed", { detail: view }));
}

export function showView(view) {
  if (view !== viewFromURL()) history.pushState(null, "", `#${view}`);
  render(view);
}

/** Pastille de notification sur un onglet (masquée à 0). */
export function setBadge(view, count) {
  const badge = document.querySelector(`#main-nav a[href="#${view}"] .nav-badge`);
  badge.textContent = count;
  badge.hidden = !count;
}

export function initNav() {
  history.scrollRestoration = "manual";
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link || !VIEWS.includes(link.hash.slice(1))) return;
    e.preventDefault();
    const view = link.hash.slice(1);
    // Toucher l'onglet déjà actif ramène en haut
    if (view === current) window.scrollTo({ top: 0, behavior: "smooth" });
    else showView(view);
  });
  window.addEventListener("popstate", () => render(viewFromURL()));
  window.addEventListener("hashchange", () => render(viewFromURL()));
  render(viewFromURL());
}
