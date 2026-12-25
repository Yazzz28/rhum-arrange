// Point d'entrée.
import { initCatalog } from "./catalog.js";
import { initModal } from "./modal.js";
import { initCellar } from "./cellar.js";
import { initShopping } from "./shopping.js";
import { initNav } from "./nav.js";
import { refreshIcons } from "./utils.js";

initCatalog();
initModal();
initShopping();
initCellar();
initNav();
refreshIcons();
