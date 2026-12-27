// Fonctions utilitaires partagées.
const DAY_MS = 86400000;

export const $ = (id) => document.getElementById(id);

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

/** Échappe un texte saisi par l'utilisateur avant insertion en HTML. */
export function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
}

export function refreshIcons() {
  window.lucide?.createIcons();
}

// ---------- Dates : on manipule des chaînes "AAAA-MM-JJ" en heure locale ----------
export function toISO(date) {
  const p = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}`;
}

export function parseISO(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export const todayISO = () => toISO(new Date());

export function addDays(iso, n) {
  const d = parseISO(iso);
  d.setDate(d.getDate() + n);
  return toISO(d);
}

/** Nombre de jours entre deux dates (l'arrondi absorbe les changements d'heure). */
export const daysBetween = (from, to) => Math.round((parseISO(to) - parseISO(from)) / DAY_MS);

export const formatDate = (iso, month = "short") =>
  parseISO(iso).toLocaleDateString("fr-FR", { day: "numeric", month });

export const plural = (n, word) => `${n} ${word}${n > 1 ? "s" : ""}`;

export function downloadFile(filename, content, type) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = Object.assign(document.createElement("a"), { href: url, download: filename });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Notification. `action` = { label, onClick } ajoute un bouton (ex : Annuler). */
export function showToast(message, icon = "check-circle", action = null) {
  const toast = document.createElement("div");
  toast.className = "glass-panel px-4 py-3 rounded-xl shadow-xl flex items-center gap-3 text-sm text-rhum-cream animate-fade-in";
  toast.setAttribute("role", "status");
  toast.innerHTML = `<i data-lucide="${icon}" class="w-4 h-4 text-rhum-gold shrink-0"></i><span class="flex-1">${esc(message)}</span>`;

  if (action) {
    const btn = document.createElement("button");
    btn.className = "text-rhum-gold font-semibold underline underline-offset-4";
    btn.textContent = action.label;
    btn.addEventListener("click", () => { action.onClick(); toast.remove(); });
    toast.append(btn);
  }

  const container = $("toast-container");
  while (container.children.length >= 2) container.firstChild.remove();
  container.append(toast);
  refreshIcons();
  setTimeout(() => toast.remove(), action ? 7000 : 3000);
}
