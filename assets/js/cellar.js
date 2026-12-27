// Ma cave : bocaux en macération, bouteilles et historique.
import { RECIPES } from "./recipes.data.js";
import { state, saveJars, buildSteps, normalizeJar, findRecipe, findRecipeByTitle, exportData, importData } from "./store.js";
import { $, esc, uid, todayISO, addDays, daysBetween, formatDate, plural, downloadFile, showToast, refreshIcons } from "./utils.js";
import { setBadge, showView } from "./nav.js";
import { downloadCalendar } from "./calendar.js";
import { inList, markStarted } from "./lists.js";

const TABS = [
  { id: "macerating", label: "En macération", empty: "Aucun bocal en cours", hint: "Ajoutez une macération ou cliquez sur « Suivre ce bocal » dans une recette." },
  { id: "bottled", label: "En bouteille", empty: "Aucune bouteille en cave", hint: "Un bocal filtré arrive ici, prêt à être noté." },
  { id: "finished", label: "Terminées", empty: "Aucune bouteille terminée", hint: "Vos anciennes cuvées et leurs notes resteront ici." }
];

const CUSTOM = "custom"; // valeur du sélecteur pour une recette personnelle

// État d'affichage, non sauvegardé
let activeTab = "macerating";
let editingId = null;
const openDetails = new Set();

// ==========================================
// CALCULS
// ==========================================
const phaseOf = (jar) => (jar.finishedAt ? "finished" : jar.filteredAt ? "bottled" : "macerating");
const inPhase = (phase) => state.jars.filter((j) => phaseOf(j) === phase);
const targetDate = (jar) => addDays(jar.startDate, jar.days);
const elapsedDays = (jar) => daysBetween(jar.startDate, todayISO());
/** Les longues macérations se retournent une fois par semaine, les autres chaque jour. */
function needsShaking(jar) {
  const last = [jar.startDate, ...jar.shakes].sort().at(-1);
  return daysBetween(last, todayISO()) >= (jar.days >= 30 ? 7 : 1);
}
const shakenToday = (jar) => jar.shakes.includes(todayISO());

/** "50 cl" => 50, "1,5 L" => 150 */
function volumeInCl(volume) {
  const n = parseFloat(volume.replace(",", ".")) || 0;
  return /cl/i.test(volume) ? n : n * 100;
}

const formatVolume = (cl) =>
  cl >= 100 ? `${(cl / 100).toLocaleString("fr-FR", { maximumFractionDigits: 1 })} L` : `${cl} cl`;

/** Tout ce qu'il y a à faire aujourd'hui, le plus important d'abord. */
function todayTasks() {
  const tasks = [];
  for (const jar of inPhase("macerating")) {
    const elapsed = elapsedDays(jar);
    if (elapsed < 0) continue;
    for (const step of jar.steps) {
      if (!step.done && step.day <= elapsed) {
        const late = elapsed - step.day;
        tasks.push({ rank: 0, jar, action: "step", stepId: step.id, label: step.label, late: late ? `${plural(late, "jour")} de retard` : "" });
      }
    }
    if (elapsed >= jar.days) tasks.push({ rank: 1, jar, action: "filter", label: "Filtrer et mettre en bouteille", late: "" });
    else if (needsShaking(jar)) tasks.push({ rank: 2, jar, action: "shake", label: "Secouer le bocal", late: "" });
  }
  return tasks.sort((a, b) => a.rank - b.rank);
}

// ==========================================
// RENDU
// ==========================================
function renderStats(tasks) {
  const macerating = inPhase("macerating");
  const next = macerating.map(targetDate).sort()[0];
  const volume = [...macerating, ...inPhase("bottled")].reduce((sum, j) => sum + volumeInCl(j.volume), 0);
  const tiles = [
    ["flask-conical", "En macération", macerating.length],
    ["list-todo", "À faire aujourd'hui", tasks.length],
    ["calendar-clock", "Prochain filtrage", next ? (next <= todayISO() ? "Maintenant" : formatDate(next)) : "Aucun"],
    ["wine", "Volume en cave", formatVolume(volume)]
  ];
  $("cellar-stats").innerHTML = tiles.map(([icon, label, value]) => `
    <div class="glass-panel rounded-2xl p-4">
      <div class="flex items-center gap-2 text-xs text-rhum-muted"><i data-lucide="${icon}" class="w-4 h-4 text-rhum-copper shrink-0"></i>${label}</div>
      <p class="font-serif text-2xl font-bold text-rhum-cream mt-1.5">${value}</p>
    </div>`).join("");
}

function renderToday(tasks) {
  $("cellar-today").innerHTML = !tasks.length ? "" : `
    <div class="glass-panel rounded-2xl p-5">
      <h3 class="font-serif text-xl text-rhum-cream mb-3">À faire aujourd'hui</h3>
      <ul class="divide-y divide-rhum-border/50">
        ${tasks.map((t) => `
          <li class="flex items-center gap-3 py-2.5" data-jar="${esc(t.jar.id)}">
            <div class="flex-1 min-w-0">
              <p class="text-sm text-rhum-cream">${esc(t.label)}</p>
              <p class="text-xs text-rhum-muted">${esc(t.jar.name)}${t.late ? ` <span class="text-red-300">(${t.late})</span>` : ""}</p>
            </div>
            <button type="button" class="btn-ghost shrink-0" data-action="${t.action}" ${t.stepId ? `data-step="${esc(t.stepId)}"` : ""} aria-label="Fait : ${esc(t.label)}, ${esc(t.jar.name)}">
              <i data-lucide="check" class="w-4 h-4"></i>Fait
            </button>
          </li>`).join("")}
      </ul>
    </div>`;
}

/** Les favoris sont les recettes à avoir toujours en cave : où en est le stock ? */
function renderStaples() {
  const staples = state.favorites.map((id) => {
    const jars = state.jars.filter((j) => j.recipeId === id);
    const bottled = jars.filter((j) => phaseOf(j) === "bottled").length;
    const next = jars.filter((j) => phaseOf(j) === "macerating").map(targetDate).sort()[0];
    return { recipe: findRecipe(id), bottled, next, rank: bottled ? 2 : next ? 1 : 0 };
  }).sort((a, b) => a.rank - b.rank);

  $("cellar-staples").innerHTML = !staples.length ? "" : `
    <div class="glass-panel rounded-2xl p-5">
      <h3 class="font-serif text-xl text-rhum-cream mb-3">Toujours en cave</h3>
      <ul class="divide-y divide-rhum-border/50">
        ${staples.map(({ recipe, bottled, next }) => {
          const status = [
            bottled && `${plural(bottled, "bouteille")} en cave`,
            next && (next <= todayISO() ? "un bocal prêt à filtrer" : `un bocal prêt le ${formatDate(next, "long")}`)
          ].filter(Boolean).join(", ");
          return `
          <li class="flex items-center gap-3 py-2.5">
            <div class="flex-1 min-w-0">
              <p class="text-sm text-rhum-cream">${esc(recipe.title)}</p>
              <p class="text-xs ${bottled ? "text-emerald-300" : next ? "text-rhum-muted" : "text-red-300"}">${status || "Il n'y en a plus"}</p>
            </div>
            ${next ? "" : `<button type="button" class="${bottled ? "btn-ghost" : "btn-primary"} shrink-0" data-restock="${recipe.id}" aria-label="Relancer ${esc(recipe.title)}"><i data-lucide="rotate-ccw" class="w-4 h-4"></i>Relancer</button>`}
          </li>`;
        }).join("")}
      </ul>
    </div>`;
}

function restock(id) {
  const recipe = findRecipe(id);
  // On reprend le volume de la dernière cuvée
  const last = state.jars.filter((j) => j.recipeId === id).sort((a, b) => b.startDate.localeCompare(a.startDate))[0];
  prefillJarForm({ name: recipe.title, days: recipe.defaultDays, volume: last?.volume ?? "70 cl" });
}

function renderTabs() {
  $("cellar-tabs").innerHTML = TABS.map((t) => `
    <button type="button" data-tab="${t.id}" aria-pressed="${t.id === activeTab}"
      class="filter-pill ${t.id === activeTab ? "active" : ""} px-4 py-2 rounded-full text-xs border border-rhum-border text-rhum-cream/90 transition">
      ${t.label} (${inPhase(t.id).length})
    </button>`).join("");
}

function progressBlock(jar) {
  const elapsed = Math.max(0, elapsedDays(jar));
  const pct = Math.min(100, Math.round((elapsed / jar.days) * 100));
  const marks = jar.steps.filter((s) => s.day > 0 && s.day < jar.days).map((s) =>
    `<span class="progress-mark ${s.done ? "is-done" : ""}" style="left:${(s.day / jar.days) * 100}%" title="J+${s.day} : ${esc(s.label)}"></span>`).join("");
  const next = jar.steps.filter((s) => !s.done).sort((a, b) => a.day - b.day)[0];
  return `
    <div class="space-y-2">
      <div class="progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Avancement de la macération">
        <div class="progress-track"><div class="progress-fill ${pct >= 100 ? "is-ready" : ""}" style="width:${pct}%"></div></div>${marks}
      </div>
      <div class="flex flex-wrap justify-between gap-x-4 gap-y-1 text-xs text-rhum-muted">
        <span>Lancé le ${formatDate(jar.startDate)}, jour ${elapsed} sur ${jar.days}</span>
        <span class="text-rhum-cream/90">Filtrage le ${formatDate(targetDate(jar), "long")}</span>
      </div>
      ${next ? `<p class="text-xs text-rhum-gold">Prochaine étape, J+${next.day} (${formatDate(addDays(jar.startDate, next.day))}) : ${esc(next.label)}</p>` : ""}
    </div>`;
}

function ratingBlock(jar) {
  return `
    <div class="flex items-center gap-2">
      <span class="text-xs text-rhum-muted">Ma note</span>
      <div role="group" aria-label="Noter ${esc(jar.name)}">
        ${[1, 2, 3, 4, 5].map((n) => `<button type="button" class="star ${n <= jar.rating ? "is-on" : ""}" data-action="rate" data-value="${n}" aria-label="${n} sur 5" aria-pressed="${n === jar.rating}">★</button>`).join("")}
      </div>
    </div>`;
}

function detailsBlock(jar, phase) {
  const steps = [...jar.steps].sort((a, b) => a.day - b.day);
  const editable = phase === "macerating";
  return `
    <details data-details ${openDetails.has(jar.id) ? "open" : ""} class="border-t border-rhum-border/50 pt-3">
      <summary class="flex items-center justify-between text-xs text-rhum-muted hover:text-rhum-cream rounded">
        <span>Étapes (${steps.filter((s) => s.done).length}/${steps.length}) et journal (${jar.journal.length})</span>
        <i data-lucide="chevron-down" class="chevron w-4 h-4"></i>
      </summary>
      <div class="grid sm:grid-cols-2 gap-6 pt-4">
        <div class="space-y-2 min-w-0">
          <h5 class="field-label">Étapes</h5>
          ${steps.map((s) => `
            <div class="flex items-center gap-2 text-sm">
              <label class="flex-1 flex items-center gap-2.5 min-w-0">
                <input type="checkbox" class="check" data-action="step" data-step="${esc(s.id)}" ${s.done ? "checked" : ""} ${editable ? "" : "disabled"} />
                <span class="${s.done ? "line-through text-rhum-muted" : "text-rhum-cream/90"} break-words min-w-0">J+${s.day} : ${esc(s.label)}</span>
              </label>
              ${editable ? `<button type="button" class="icon-btn" data-action="remove-step" data-step="${esc(s.id)}" aria-label="Supprimer l'étape ${esc(s.label)}"><i data-lucide="x" class="w-4 h-4"></i></button>` : ""}
            </div>`).join("") || `<p class="text-xs text-rhum-muted">Aucune étape.</p>`}
          ${editable ? `
            <form data-form="step" class="flex gap-2 pt-1">
              <input name="day" type="number" min="0" max="365" required placeholder="J+" aria-label="Jour de l'étape" class="field" style="width:4.5rem" />
              <input name="label" required maxlength="100" placeholder="Nouvelle étape" aria-label="Description de l'étape" class="field flex-1" />
              <button class="btn-ghost" aria-label="Ajouter l'étape"><i data-lucide="plus" class="w-4 h-4"></i></button>
            </form>` : ""}
        </div>
        <div class="space-y-2 min-w-0">
          <h5 class="field-label">Journal de dégustation</h5>
          ${jar.journal.map((e) => `
            <div class="flex items-start gap-2 text-sm">
              <p class="flex-1 min-w-0 break-words text-rhum-cream/90"><span class="text-xs text-rhum-gold">${formatDate(e.date)}</span> ${esc(e.text)}</p>
              <button type="button" class="icon-btn" data-action="remove-entry" data-entry="${esc(e.id)}" aria-label="Supprimer cette note"><i data-lucide="x" class="w-4 h-4"></i></button>
            </div>`).join("") || `<p class="text-xs text-rhum-muted">Aucune note pour l'instant.</p>`}
          <form data-form="journal" class="flex gap-2 pt-1">
            <input name="text" required maxlength="300" placeholder="Ex: gingembre bien présent" aria-label="Note de dégustation" class="field flex-1" />
            <button class="btn-ghost" aria-label="Ajouter la note"><i data-lucide="plus" class="w-4 h-4"></i></button>
          </form>
        </div>
      </div>
    </details>`;
}

function statusBadge(jar, phase) {
  const badge = (text, ready) => `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${ready
    ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" : "bg-rhum-amber/20 text-rhum-gold border-rhum-amber/35"}">${text}</span>`;
  if (phase === "finished") return badge(`Terminée le ${formatDate(jar.finishedAt)}`);
  if (phase === "bottled") return badge(`En bouteille depuis le ${formatDate(jar.filteredAt)}`, true);
  const elapsed = elapsedDays(jar);
  if (elapsed < 0) return badge(`Démarre dans ${plural(-elapsed, "jour")}`);
  const left = jar.days - elapsed;
  return left > 0 ? badge(`Encore ${plural(left, "jour")}`) : badge("Prêt à filtrer", true);
}

function actionsBlock(jar, phase) {
  const btn = (action, icon, label, cls = "btn-ghost") =>
    `<button type="button" class="${cls}" data-action="${action}"><i data-lucide="${icon}" class="w-4 h-4"></i>${label}</button>`;
  if (phase === "finished") return btn("again", "rotate-ccw", "Refaire") + btn("reopen", "undo-2", "Remettre en cave");
  if (phase === "bottled") return btn("finish", "check", "Bouteille terminée") + btn("again", "rotate-ccw", "Refaire") + btn("unfilter", "undo-2", "Annuler le filtrage");
  const ready = elapsedDays(jar) >= jar.days;
  const shaken = shakenToday(jar);
  return btn("filter", "filter", "Filtrer", ready ? "btn-primary" : "btn-ghost")
    + `<button type="button" class="btn-ghost ${shaken ? "is-on" : ""}" data-action="shake" aria-pressed="${shaken}"><i data-lucide="${shaken ? "check" : "refresh-cw"}" class="w-4 h-4"></i>${shaken ? "Secoué aujourd'hui" : "Secouer"}</button>`
    + (ready ? btn("extend", "plus", "1 jour de plus") : "")
    + btn("calendar", "calendar-plus", "Rappels agenda");
}

function renderJar(jar) {
  const phase = phaseOf(jar);
  return `
    <article class="glass-card jar-card rounded-2xl p-5 space-y-4" data-jar="${esc(jar.id)}">
      <div class="flex items-start justify-between gap-2">
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-2 mb-1.5">
            ${statusBadge(jar, phase)}
            <span class="text-xs text-rhum-muted">${esc(jar.volume)}${jar.shakes.length ? `, secoué ${jar.shakes.length} fois` : ""}</span>
          </div>
          <h4 class="font-serif text-lg font-bold text-rhum-cream break-words">${esc(jar.name)}</h4>
          ${jar.note ? `<p class="text-xs text-rhum-copper mt-0.5 break-words">${esc(jar.note)}</p>` : ""}
        </div>
        <div class="flex shrink-0">
          ${phase === "macerating" ? `<button type="button" class="icon-btn" data-action="edit" aria-label="Modifier ${esc(jar.name)}"><i data-lucide="pencil" class="w-4 h-4"></i></button>` : ""}
          <button type="button" class="icon-btn" data-action="delete" aria-label="Supprimer ${esc(jar.name)}"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
        </div>
      </div>
      ${phase === "macerating" ? progressBlock(jar) : ratingBlock(jar)}
      <div class="flex flex-wrap gap-2">${actionsBlock(jar, phase)}</div>
      ${detailsBlock(jar, phase)}
    </article>`;
}

export function renderCellar() {
  const tasks = todayTasks();
  setBadge("tracker", tasks.length);
  renderStats(tasks);
  renderToday(tasks);
  renderStaples();
  renderTabs();

  const sortKey = { macerating: targetDate, bottled: (j) => j.filteredAt, finished: (j) => j.finishedAt }[activeTab];
  const jars = inPhase(activeTab).sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
  if (activeTab !== "macerating") jars.reverse(); // les plus récentes en premier

  const tab = TABS.find((t) => t.id === activeTab);
  $("tracker-list").innerHTML = jars.map(renderJar).join("") || `
    <div class="glass-panel rounded-2xl p-10 text-center">
      <i data-lucide="wine" class="w-10 h-10 text-rhum-muted/50 mx-auto mb-3"></i>
      <p class="font-serif text-lg text-rhum-cream">${tab.empty}</p>
      <p class="text-sm text-rhum-muted mt-1">${tab.hint}</p>
    </div>`;
  refreshIcons();
}

function commit() {
  if (!saveJars()) showToast("Sauvegarde impossible dans ce navigateur", "alert-triangle");
  renderCellar();
}

// ==========================================
// ACTIONS SUR UN BOCAL
// ==========================================
const actions = {
  shake(jar) {
    const today = todayISO();
    jar.shakes = shakenToday(jar) ? jar.shakes.filter((d) => d !== today) : [...jar.shakes, today];
  },
  step(jar, el) {
    const step = jar.steps.find((s) => s.id === el.dataset.step);
    if (step) step.done = !step.done;
  },
  "remove-step"(jar, el) {
    jar.steps = jar.steps.filter((s) => s.id !== el.dataset.step);
  },
  "remove-entry"(jar, el) {
    jar.journal = jar.journal.filter((e) => e.id !== el.dataset.entry);
  },
  filter(jar) {
    jar.filteredAt = todayISO();
    if (editingId === jar.id) resetForm();
    showToast("Mis en bouteille. Santé !", "wine", { label: "Annuler", onClick: () => { jar.filteredAt = null; commit(); } });
  },
  unfilter(jar) { jar.filteredAt = null; },
  extend(jar) {
    // Repart d'aujourd'hui si la date de filtrage est déjà dépassée
    jar.days = Math.min(365, Math.max(jar.days, elapsedDays(jar)) + 1);
  },
  finish(jar) {
    jar.finishedAt = todayISO();
    const { recipeId } = jar;
    const stillSome = state.jars.some((j) => j.recipeId === recipeId && phaseOf(j) !== "finished");
    if (recipeId && inList("favorites", recipeId) && !stillSome) {
      showToast("C'était la dernière de ce favori", "heart", { label: "Relancer", onClick: () => restock(recipeId) });
    }
  },
  reopen(jar) { jar.finishedAt = null; },
  rate(jar, el) {
    const n = Number(el.dataset.value);
    jar.rating = jar.rating === n ? 0 : n;
  },
  calendar(jar) {
    downloadCalendar(jar);
    showToast("Fichier agenda téléchargé : ouvrez-le pour ajouter les rappels", "calendar-plus");
  },
  edit(jar) {
    editingId = jar.id;
    fillForm(jar);
    $("jar-form-title").textContent = "Modifier le bocal";
    $("jar-submit").textContent = "Enregistrer";
    $("jar-cancel").classList.remove("only-mobile");
    openForm();
  },
  again(jar) { prefillJarForm(jar); },
  delete(jar) {
    const index = state.jars.indexOf(jar);
    state.jars.splice(index, 1);
    if (editingId === jar.id) resetForm();
    showToast("Supprimé de la cave", "trash-2", {
      label: "Annuler",
      onClick: () => { state.jars.splice(index, 0, jar); commit(); }
    });
  }
};

// ==========================================
// FORMULAIRE
// ==========================================
function fillForm({ name, startDate = todayISO(), days, volume, note = "" }) {
  const recipe = findRecipeByTitle(name);
  $("jar-recipe").value = recipe?.id ?? CUSTOM;
  $("jar-name").value = recipe ? "" : name;
  toggleCustomName();
  $("jar-date").value = startDate;
  $("jar-days").value = days;
  const select = $("jar-volume");
  if (![...select.options].some((o) => o.value === volume)) select.add(new Option(volume, volume));
  select.value = volume;
  $("jar-note").value = note;
  updateHint();
}

/** Sur mobile le formulaire est replié : on l'ouvre et on l'amène à l'écran. */
function openForm() {
  $("jar-form-panel").classList.add("is-open");
  $("jar-open").classList.add("hidden");
  $("jar-form-panel").scrollIntoView({ behavior: "smooth", block: "start" });
}

function resetForm() {
  editingId = null;
  $("tracker-form").reset();
  $("jar-date").value = todayISO();
  $("jar-form-title").textContent = "Nouveau bocal";
  $("jar-submit").textContent = "Lancer la macération";
  $("jar-cancel").classList.add("only-mobile");
  $("jar-form-panel").classList.remove("is-open");
  $("jar-open").classList.remove("hidden");
  toggleCustomName();
  updateHint();
}

const selectedRecipe = () => findRecipe($("jar-recipe").value);

/** Affiche le champ de nom libre pour une recette personnelle. */
function toggleCustomName() {
  const custom = $("jar-recipe").value === CUSTOM;
  $("jar-name-row").classList.toggle("hidden", !custom);
  $("jar-name").required = custom;
}

/** Durée conseillée, date de filtrage et étapes, selon la recette choisie. */
function updateHint() {
  const recipe = selectedRecipe();
  const start = $("jar-date").value;
  const days = Number($("jar-days").value);
  const parts = [];
  if (recipe) parts.push(`Durée conseillée : ${recipe.durationLabel}.`);
  if (start && days >= 1) parts.push(`Filtrage prévu le ${formatDate(addDays(start, days), "long")}.`);
  const count = editingId ? 0 : recipe?.milestones?.length ?? 0;
  if (count) parts.push(`${plural(count, "étape")} à suivre en cours de route.`);
  $("jar-hint").textContent = parts.join(" ");
}

function onRecipeChange() {
  toggleCustomName();
  const recipe = selectedRecipe();
  $("jar-days").value = recipe ? recipe.defaultDays : "";
  updateHint();
  if (!recipe && $("jar-recipe").value === CUSTOM) $("jar-name").focus();
}

/** Prépare un nouveau bocal (depuis une fiche recette ou une ancienne cuvée). */
export function prefillJarForm({ name, days, volume, note }) {
  resetForm();
  fillForm({ name, days, volume, note });
  showView("tracker");
  openForm();
  showToast("Formulaire prérempli, il ne reste qu'à lancer", "timer");
}

function submitForm(event) {
  event.preventDefault();
  const recipe = selectedRecipe();
  const values = {
    name: recipe?.title ?? $("jar-name").value.trim(),
    startDate: $("jar-date").value,
    days: Number($("jar-days").value),
    volume: $("jar-volume").value,
    note: $("jar-note").value.trim()
  };
  if (!values.name) return;

  const existing = state.jars.find((j) => j.id === editingId);
  if (existing) {
    // Changer de recette remplace ses étapes ; sinon la progression est conservée
    if (recipe && recipe.id !== existing.recipeId) existing.steps = buildSteps(recipe);
    Object.assign(existing, values, { recipeId: recipe?.id ?? null });
    showToast("Bocal mis à jour");
  } else {
    state.jars.unshift(normalizeJar({ ...values, id: uid(), steps: buildSteps(recipe) }));
    const wasTodo = recipe && markStarted(recipe.id);
    showToast(`« ${values.name} » rejoint la cave${wasTodo ? " et quitte « À faire »" : ""}`, "flask-conical");
  }
  activeTab = "macerating";
  resetForm();
  commit();
}

function submitInline(form, jar) {
  const data = new FormData(form);
  if (form.dataset.form === "step") {
    const label = data.get("label").trim();
    if (!label) return;
    jar.steps.push({ id: uid(), day: Number(data.get("day")), label, done: false });
  } else {
    const text = data.get("text").trim();
    if (!text) return;
    jar.journal.unshift({ id: uid(), date: todayISO(), text });
  }
  commit();
}

// ==========================================
// INITIALISATION
// ==========================================
export function initCellar() {
  const section = $("tracker");
  const jarOf = (el) => state.jars.find((j) => j.id === el.closest("[data-jar]")?.dataset.jar);

  $("jar-recipe").innerHTML = `
    <option value="">Choisir une recette</option>
    ${RECIPES.map((r) => `<option value="${r.id}">${esc(r.title)} (${r.durationLabel})</option>`).join("")}
    <option value="${CUSTOM}">Ma propre recette</option>`;
  $("tracker-form").addEventListener("submit", submitForm);
  $("jar-cancel").addEventListener("click", resetForm);
  $("jar-open").addEventListener("click", openForm);
  $("jar-recipe").addEventListener("change", onRecipeChange);
  $("jar-date").addEventListener("input", updateHint);
  $("jar-days").addEventListener("input", updateHint);

  section.addEventListener("click", (e) => {
    const tab = e.target.closest("[data-tab]");
    if (tab) {
      activeTab = tab.dataset.tab;
      return renderCellar();
    }
    const staple = e.target.closest("[data-restock]");
    if (staple) return restock(staple.dataset.restock);
    const el = e.target.closest("[data-action]");
    const jar = el && jarOf(el);
    if (!jar) return;
    actions[el.dataset.action](jar, el);
    commit();
  });

  section.addEventListener("submit", (e) => {
    const jar = e.target.dataset.form && jarOf(e.target);
    if (!jar) return;
    e.preventDefault();
    submitInline(e.target, jar);
  });

  // Garde les détails ouverts d'un rendu à l'autre ("toggle" ne remonte pas : capture)
  section.addEventListener("toggle", (e) => {
    if (!e.target.matches("[data-details]")) return;
    const id = e.target.closest("[data-jar]")?.dataset.jar;
    if (id) openDetails[e.target.open ? "add" : "delete"](id);
  }, true);

  $("export-btn").addEventListener("click", () =>
    downloadFile(`cave-rhum-${todayISO()}.json`, exportData(), "application/json"));
  $("import-btn").addEventListener("click", () => $("import-file").click());
  $("import-file").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const count = importData(await file.text());
      resetForm();
      document.dispatchEvent(new CustomEvent("lists-changed"));
      showToast(count ? `${plural(count, "bocal").replace("bocals", "bocaux")} importé${count > 1 ? "s" : ""}` : "Aucun bocal dans ce fichier");
    } catch {
      showToast("Ce fichier n'est pas une sauvegarde valide", "alert-triangle");
    }
    e.target.value = "";
  });

  document.addEventListener("lists-changed", renderCellar);

  // Au retour sur l'onglet, si la date a changé, on recalcule les échéances
  let renderedOn = todayISO();
  document.addEventListener("visibilitychange", () => {
    if (document.hidden || renderedOn === todayISO()) return;
    renderedOn = todayISO();
    renderCellar();
  });

  resetForm();
  renderCellar();
}
