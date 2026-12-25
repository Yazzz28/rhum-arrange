// Transforme les ingrédients des recettes en articles à acheter, et les fusionne.
// Ex : "Citron vert bio (zeste)" et "Trait de jus de citron vert" => Citron vert.
import { RECIPES } from "./recipes.data.js";

export const AISLES = ["Fruits, légumes et herbes", "Surgelés, secs et conserves", "Sucres et miel", "Épices et épicerie", "Rhum"];
const [FRESH, STORED, SUGAR, SPICES, RUM] = AISLES;

/**
 * Règles testées dans l'ordre, la première qui correspond gagne.
 * [motif, article, pluriel, rayon, unité, conversions]
 * - unité "" : on compte des pièces (4 citrons) ; null : on garde l'unité de la recette
 * - conversions : { unité de la recette: quantité équivalente dans l'unité de l'article }
 */
const RULES = [
  [/^eau chaude/, null],
  // Rhum
  [/^rhum blanc/, "Rhum blanc", null, RUM, "cl"],
  [/^rhum ambré/, "Rhum ambré", null, RUM, "cl"],
  // Sucres
  [/^miel/, "Miel liquide", null, SUGAR, "g", { "c. à soupe": 20 }],
  [/sucre roux|sucre brun/, "Sucre roux (cassonade)", null, SUGAR, "g", { "c. à soupe": 15, morceaux: 5 }],
  [/^sirop|^sucre de canne/, "Sirop de sucre de canne", null, SUGAR, "cl"],
  [/^sucre en poudre/, "Sucre en poudre", null, SUGAR, "g"],
  // Agrumes : le jus est converti en fruits
  [/citrons? verts?/, "Citron vert (non traité)", "Citrons verts (non traités)", FRESH, "", { cl: 1 / 3 }],
  [/citronnelle/, "Citronnelle", null, FRESH, ["tige", "tiges"]],
  [/verveine citronnée/, "Verveine citronnée fraîche", null, FRESH, ["feuille", "feuilles"]],
  [/thym citron/, "Thym citron", null, FRESH, ["brin", "brins"]],
  [/citron/, "Citron jaune (non traité)", "Citrons jaunes (non traités)", FRESH, "", { cl: 1 / 4 }],
  [/fleur d'oranger/, "Eau de fleur d'oranger", null, SPICES, null],
  [/oranges? sanguines?/, "Orange sanguine (non traitée)", "Oranges sanguines (non traitées)", FRESH, ""],
  [/orange/, "Orange (non traitée)", "Oranges (non traitées)", FRESH, ""],
  [/clémentine/, "Clémentine (non traitée)", "Clémentines (non traitées)", FRESH, ""],
  [/pamplemousse/, "Pamplemousse rose (non traité)", "Pamplemousses roses (non traités)", FRESH, ""],
  [/combava/, "Combava (non traité)", "Combavas (non traités)", FRESH, ""],
  [/kumquat/, "Kumquats (non traités)", null, FRESH, "g"],
  // Frais et séchés (les séchés d'abord, sinon ils seraient pris pour des frais)
  [/^bananes? séchée/, "Bananes séchées (non frites)", null, STORED, "g"],
  [/^pommes? séchée/, "Pommes séchées", null, STORED, "g"],
  [/^mangues? séchée/, "Mangue séchée", null, STORED, "g"],
  [/^pruneau/, "Pruneaux dénoyautés", null, STORED, "g"],
  [/^amande/, "Amandes entières", null, STORED, "g"],
  [/laurier/, "Laurier-sauce séché", null, SPICES, ["feuille", "feuilles"]],
  [/^banane/, "Banane bien mûre", "Bananes bien mûres", FRESH, ""],
  [/^kiwi/, "Kiwi", "Kiwis", FRESH, ""],
  [/passion/, "Fruit de la passion", "Fruits de la passion", FRESH, ""],
  [/pêches? blanches?/, "Pêche blanche", "Pêches blanches", FRESH, ""],
  [/pêches? jaunes?/, "Pêche jaune", "Pêches jaunes", FRESH, ""],
  [/granny/, "Pomme Granny Smith", "Pommes Granny Smith", FRESH, ""],
  [/^pomme/, "Pommes fermes (type Reinette)", null, FRESH, "g"],
  [/^poire/, "Poires (fraîches ou au sirop)", null, FRESH, "g"],
  [/^fraise/, "Fraises", null, FRESH, "g"],
  [/^litchi/, "Litchis (poids pelé)", null, FRESH, "g"],
  [/^goyave/, "Goyaves", null, FRESH, "g"],
  [/^melon/, "Melon (poids de chair)", null, FRESH, "g"],
  [/grenade/, "Grenade (poids de grains)", null, FRESH, "g"],
  [/^concombre/, "Concombre", null, FRESH, "g"],
  [/^carotte/, "Carottes", null, FRESH, "g"],
  [/^betterave/, "Betterave crue", null, FRESH, "g"],
  [/gingembre confit/, "Gingembre confit", null, STORED, "g"],
  [/gingembre/, "Gingembre frais", null, FRESH, "g"],
  [/curcuma/, "Curcuma frais", null, FRESH, "g"],
  [/sachets d'infusion/, "Infusion verveine-menthe", null, SPICES, ["sachet", "sachets"]],
  [/menthe/, "Menthe fraîche", null, FRESH, ["branche", "branches"]],
  [/basilic/, "Basilic frais", null, FRESH, ["feuille", "feuilles"]],
  [/coriandre/, "Coriandre fraîche", null, FRESH, ["brin", "brins"]],
  [/romarin/, "Romarin frais", null, FRESH, ["brin", "brins"]],
  [/thym/, "Thym", null, FRESH, ["brin", "brins"]],
  // Surgelés, secs, conserves
  [/^ananas déshydraté/, "Ananas déshydraté", null, STORED, "g"],
  [/^ananas/, "Ananas frais ou en boîte (poids net)", null, FRESH, "g"],
  [/mangue/, "Mangue fraîche ou surgelée (poids net)", null, STORED, "g"],
  [/^framboise/, "Framboises surgelées", null, STORED, "g"],
  [/^myrtille/, "Myrtilles surgelées", null, STORED, "g"],
  [/fruits rouges/, "Mélange de fruits rouges surgelés", null, STORED, "g"],
  [/^cerise/, "Cerises dénoyautées surgelées", null, STORED, "g"],
  [/^quetsche/, "Quetsches (fraîches ou surgelées)", null, STORED, "g"],
  [/^abricot/, "Abricots secs", null, STORED, "g"],
  [/^figue/, "Figues séchées", null, STORED, "g"],
  [/^datte/, "Dattes Medjool", null, STORED, "g"],
  [/^raisin/, "Raisins secs", null, STORED, "g"],
  [/^marron/, "Marrons cuits", null, STORED, "g"],
  [/noix de coco/, "Copeaux de noix de coco séchée", null, STORED, "g"],
  [/cerneaux/, "Cerneaux de noix", null, STORED, "g"],
  [/^noisette/, "Noisettes entières", null, STORED, "g"],
  [/^beurre/, "Beurre demi-sel", null, FRESH, "g"],
  // Épices et épicerie
  [/earl grey/, "Thé Earl Grey", null, SPICES, null],
  [/lapsang/, "Thé noir fumé (Lapsang Souchong)", null, SPICES, null],
  [/^thé noir/, "Thé noir (Assam)", null, SPICES, null],
  [/vanille/, "Vanille", null, SPICES, ["gousse", "gousses"]],
  [/cannelle/, "Cannelle", null, SPICES, ["bâton", "bâtons"]],
  [/cardamome/, "Cardamome verte", null, SPICES, ["gousse", "gousses"]],
  [/badiane/, "Badiane (anis étoilé)", null, SPICES, ["étoile", "étoiles"]],
  [/girofle/, "Clous de girofle", null, SPICES, ""],
  [/tonka/, "Fève tonka", "Fèves tonka", SPICES, ""],
  [/piment oiseau/, "Piment oiseau", "Piments oiseau", FRESH, ""],
  [/café/, "Café en grains", null, SPICES, "g", { grains: 0.13 }],
  [/cacao/, "Grué de cacao", null, SPICES, "g"],
  [/poivre blanc/, "Poivre blanc en grains", null, SPICES, ["grain", "grains"]],
  [/poivre noir/, "Poivre noir en grains", null, SPICES, ["grain", "grains"]],
  [/timut/, "Poivre de Timut", null, SPICES, null],
  [/espelette/, "Piment d'Espelette en poudre", null, SPICES, null],
  [/fleur de sel/, "Fleur de sel", null, SPICES, null],
  [/hibiscus/, "Fleurs d'hibiscus séchées (bissap)", null, SPICES, "g"],
  [/lavande/, "Lavande séchée alimentaire", null, SPICES, null],
  [/rose/, "Boutons de rose séchés alimentaires", null, SPICES, "g"]
];

const MEASURES = ["g", "cl", "c. à soupe", "c. à café"];

/** Article correspondant à un ingrédient, ou null s'il n'y a rien à acheter. */
export function toArticle({ name, qty, unit }) {
  const rule = RULES.find(([pattern]) => pattern.test(name.toLowerCase()));
  if (!rule) {
    // Ingrédient inconnu des règles : on enlève les précisions entre parenthèses
    return { label: name.replace(/\s*\(.*?\)/g, ""), plural: null, aisle: SPICES, unit: MEASURES.includes(unit) ? unit : "", qty, known: false };
  }
  const [, label, plural, aisle, target, factors = {}] = rule;
  if (!label) return null;
  const converted = factors[unit];
  return { label, plural, aisle, unit: target === null ? unit : target, qty: converted ? qty * converted : qty, known: true };
}

/** Arrondit toujours vers le haut : mieux vaut un peu trop qu'un manque. */
function roundUp(qty, unit) {
  const step = unit === "g" ? (qty >= 20 ? 5 : 1) : unit.startsWith?.("c. à") ? 0.5 : 1;
  return Math.ceil(qty / step - 1e-6) * step;
}

const number = (n) => n.toLocaleString("fr-FR", { maximumFractionDigits: 2, useGrouping: false });

function formatAmount(qty, unit) {
  if (Array.isArray(unit)) return `${number(qty)} ${qty > 1 ? unit[1] : unit[0]}`;
  if (unit === "cl" && qty >= 100) return `${number(qty / 100)} L`;
  if (unit === "g" && qty >= 1000) return `${number(qty / 1000)} kg`;
  return unit ? `${number(qty)} ${unit}` : number(qty);
}

/**
 * Fusionne les ingrédients de plusieurs recettes.
 * @param {{id: string, volume: number}[]} selection volume de rhum en litres
 * @returns {{aisle: string, items: {key: string, label: string, amount: string}[]}[]}
 */
export function buildGroceries(selection) {
  const merged = new Map();
  for (const { id, volume } of selection) {
    for (const ingredient of RECIPES.find((r) => r.id === id)?.ingredients ?? []) {
      const article = toArticle(ingredient);
      if (!article) continue;
      const key = `${article.label}|${article.unit}`;
      const entry = merged.get(key) ?? { ...article, key, qty: 0 };
      entry.qty += article.qty * volume; // les recettes sont données pour 1 L
      merged.set(key, entry);
    }
  }

  const items = [...merged.values()].map((e) => {
    const qty = roundUp(e.qty, e.unit);
    return { key: e.key, aisle: e.aisle, label: qty > 1 && e.plural ? e.plural : e.label, amount: formatAmount(qty, e.unit) };
  });
  return AISLES
    .map((aisle) => ({ aisle, items: items.filter((i) => i.aisle === aisle).sort((a, b) => a.label.localeCompare(b.label, "fr")) }))
    .filter((group) => group.items.length);
}
