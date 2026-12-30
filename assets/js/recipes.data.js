// Toutes les recettes. Quantités de base pour 1 L de rhum.
// `milestones` : étapes à faire pendant la macération (jour J+n), ajoutées
// automatiquement au bocal quand la recette est suivie.
export const RECIPES = [
  {
    id: "framboises-cacao",
    title: "Framboises & Cacao",
    badge: "Recette Perso",
    durationCategory: "Rapide",
    durationLabel: "1 semaine",
    defaultDays: 7,
    profile: "Gourmand",
    sweetness: 3, // sur 5
    sweetnessLabel: "Équilibré",
    icon: "cherry",
    shortDesc: "L'acidité vibrante des framboises subtilement arrondie par la profondeur torréfiée du grué de cacao.",
    ingredients: [
      { name: "Rhum blanc agricole (40° à 50°)", qty: 100, unit: "cl" },
      { name: "Framboises fraîches ou surgelées", qty: 280, unit: "g" },
      { name: "Grué de cacao (ou fèves concassées)", qty: 35, unit: "g" },
      { name: "Sirop de sucre de canne (selon goût)", qty: 6, unit: "cl" },
      { name: "Gousse de vanille fendue (optionnel)", qty: 0.5, unit: "gousse" }
    ],
    steps: [
      "Versez les framboises légèrement écrasées dans votre bocal propre (si elles sont surgelées, mettez-les directement sans décongeler).",
      "Ajoutez le grué de cacao et la demi-gousse de vanille fendue.",
      "Recouvrez avec le rhum agricole et le sirop de sucre de canne.",
      "Fermez hermétiquement, secouez délicatement et placez à l'abri de la lumière."
    ],
    tip: "Le grué de cacao infuse vite et peut apporter une amertume chocolatée trop intense au-delà de 8 à 10 jours. Goûtez dès le 5e jour et filtrez au filtre à café pour un rendu limpide.",
    milestones: [
      { day: 5, label: "Goûter : filtrer si le cacao devient amer" }
    ]
  },
  {
    id: "fraise-basilic",
    title: "Fraise & Basilic",
    badge: "Recette Perso",
    durationCategory: "Express",
    durationLabel: "3-5 jours",
    defaultDays: 4,
    profile: "Herbacé / Frais",
    sweetness: 4,
    sweetnessLabel: "Doux",
    icon: "leaf",
    shortDesc: "Un grand classique estival revisité : la rondeur du sirop de fraise réveillée par le basilic frais.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Fraises bien mûres coupées en quartiers", qty: 320, unit: "g" },
      { name: "Feuilles de basilic frais", qty: 12, unit: "feuilles" },
      { name: "Sirop de fraise maison (ou sucre de canne)", qty: 10, unit: "cl" },
      { name: "Trait de jus de citron vert", qty: 1.5, unit: "cl" }
    ],
    steps: [
      "Lavez, équeutez et coupez les fraises en petits quartiers pour accélérer l'extraction.",
      "Placez les fraises dans le bocal avec le sirop et le trait de citron vert (qui fixe la couleur).",
      "Déposez les feuilles de basilic entières (sans les froisser pour éviter de libérer l'amertume de la chlorophylle).",
      "Complétez avec le rhum et mélangez doucement."
    ],
    tip: "Retirez impérativement les feuilles de basilic au bout de 48h ! Au-delà, elles noircissent et donnent un goût herbacé rance. Laissez les fraises 2 à 3 jours de plus si souhaité.",
    milestones: [
      { day: 2, label: "Retirer les feuilles de basilic" }
    ]
  },
  {
    id: "ananas-coco-framboise",
    title: "Ananas Déshydraté, Coco & Framboise",
    badge: "Recette Perso",
    durationCategory: "Rapide",
    durationLabel: "1-2 semaines",
    defaultDays: 10,
    profile: "Fruité",
    sweetness: 3,
    sweetnessLabel: "Sec & Fruité",
    icon: "palmtree",
    shortDesc: "Un voyage tropical sec et précis grâce aux fruits déshydratés qui concentrent les arômes sans diluer l'alcool.",
    ingredients: [
      { name: "Rhum blanc ou ambré léger", qty: 100, unit: "cl" },
      { name: "Ananas déshydraté en dés", qty: 180, unit: "g" },
      { name: "Copeaux de noix de coco séchée", qty: 60, unit: "g" },
      { name: "Framboises lyophilisées ou surgelées", qty: 100, unit: "g" },
      { name: "Sucre de canne liquide", qty: 4, unit: "cl" }
    ],
    steps: [
      "Déposez l'ananas déshydraté et les copeaux de coco (légèrement toastés à sec 2 min à la poêle pour plus de parfum).",
      "Ajoutez les framboises qui vont apporter une belle robe rubis et une touche acidulée.",
      "Versez le rhum et le sucre de canne. Les fruits secs vont absorber une partie du liquide les premiers jours.",
      "Secouez quotidiennement pendant 10 à 14 jours."
    ],
    tip: "Comme les fruits déshydratés ne contiennent pas d'eau, ce rhum reste très franc en degré d'alcool. Filtrez soigneusement à l'aide d'un linge fin ou d'une étamine pour retenir les petits copeaux de coco."
  },
  {
    id: "citron-vert-gingembre-menthe",
    title: "Citron vert – Gingembre – Menthe",
    badge: "Express",
    durationCategory: "Express",
    durationLabel: "2-4 jours",
    defaultDays: 3,
    profile: "Herbacé / Frais",
    sweetness: 2,
    sweetnessLabel: "Plutôt sec",
    icon: "citrus",
    shortDesc: "Façon Mojito corsé : ultra tonique, mordant et désaltérant, prêt en seulement 48 à 96 heures.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Citrons verts bio (zestes sans le blanc + jus d'un)", qty: 3, unit: "citrons" },
      { name: "Gingembre frais râpé ou tranché fin", qty: 45, unit: "g" },
      { name: "Branches de menthe fraîche", qty: 3, unit: "branches" },
      { name: "Sirop de sucre de canne", qty: 6, unit: "cl" }
    ],
    steps: [
      "Prélevez finement les zestes des citrons verts avec un économe en évitant la partie blanche (ziste) très amère.",
      "Épluchez et émincez le gingembre en lamelles très fines.",
      "Ajoutez les branches de menthe entières, le rhum et le sirop de sucre de canne.",
      "Mélangez et laissez infuser au frais ou à température ambiante."
    ],
    tip: "Retirez la menthe dès 24 à 48h pour préserver sa fraîcheur verte. Le gingembre peut rester 3 à 4 jours selon la puissance piquante recherchée.",
    milestones: [
      { day: 2, label: "Retirer la menthe (dernier délai)" }
    ]
  },
  {
    id: "orange-sanguine-romarin",
    title: "Orange sanguine – Romarin",
    badge: "Express",
    durationCategory: "Express",
    durationLabel: "3-5 jours",
    defaultDays: 4,
    profile: "Herbacé / Frais",
    sweetness: 2,
    sweetnessLabel: "Sec & Vif",
    icon: "sun",
    shortDesc: "Un profil résolument sec, méditerranéen et résineux qui casse les codes du rhum arrangé sucré.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Oranges sanguines bio (zestes + moitié du jus)", qty: 3, unit: "oranges" },
      { name: "Brins de romarin frais", qty: 2, unit: "brins" },
      { name: "Miel liquide doux (optionnel)", qty: 3, unit: "c. à soupe" }
    ],
    steps: [
      "Prélevez les zestes des oranges sanguines sans le blanc.",
      "Pressez le jus d'une orange et demie pour apporter une belle couleur ambrée-rosée.",
      "Ajoutez les brins de romarin frais, le miel (facultatif) et recouvrez avec le rhum.",
      "Secouez une fois par jour."
    ],
    tip: "Le romarin est très puissant : goûtez dès le 2e jour et retirez les brins dès que la note résineuse vous convient. Zéro amertume garantie.",
    milestones: [
      { day: 2, label: "Goûter : retirer le romarin si la note résineuse convient" }
    ]
  },
  {
    id: "cafe-orange",
    title: "Café – Écorce d'orange",
    badge: "Express",
    durationCategory: "Express",
    durationLabel: "4-7 jours",
    defaultDays: 5,
    profile: "Épicé / Corsé",
    sweetness: 1,
    sweetnessLabel: "Très sec",
    icon: "coffee",
    shortDesc: "Puissant, sec et complexe : un digestif d'exception aux notes torréfiées et d'agrumes confits.",
    ingredients: [
      { name: "Rhum ambré ou vieux", qty: 100, unit: "cl" },
      { name: "Grains de café arabica légèrement concassés", qty: 45, unit: "g" },
      { name: "Écorce d'orange bio (sans le blanc)", qty: 1, unit: "orange" },
      { name: "Sucre brun (cassonade)", qty: 4, unit: "c. à soupe" }
    ],
    steps: [
      "Concassez grossièrement les grains de café dans un mortier (sans les réduire en poudre).",
      "Prélevez l'écorce d'une belle orange bio.",
      "Placez le café, l'écorce et la cassonade dans le bocal puis versez le rhum ambré.",
      "Laissez infuser en secouant chaque jour pour dissoudre le sucre."
    ],
    tip: "Ne dépassez pas 7 jours avec le café ! Au-delà, les tanins torréfiés apportent une amertume sèche qui masque les arômes d'orange. Filtrez au filtre à papier.",
    milestones: [
      { day: 4, label: "Goûter : le café ne doit pas dépasser 7 jours" }
    ]
  },
  {
    id: "pamplemousse-timut",
    title: "Pamplemousse – Poivre de Timut",
    badge: "Express",
    durationCategory: "Express",
    durationLabel: "3-5 jours",
    defaultDays: 4,
    profile: "Épicé / Corsé",
    sweetness: 2,
    sweetnessLabel: "Sec & Électrique",
    icon: "zap",
    shortDesc: "Le poivre népalais de Timut libère des notes naturelles d'agrumes et un léger picotement électrique en bouche.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Pamplemousse rose bio (zestes + jus)", qty: 1, unit: "pamplemousse" },
      { name: "Baies de poivre de Timut concassées", qty: 1.5, unit: "c. à café" },
      { name: "Sirop d'agave ou sucre de canne", qty: 5, unit: "cl" }
    ],
    steps: [
      "Zestez le pamplemousse très finement et pressez la moitié de sa pulpe.",
      "Écrasez grossièrement les baies de Timut pour libérer leurs huiles essentielles.",
      "Réunissez tous les ingrédients dans le bocal avec le rhum.",
      "Agitez et laissez reposer 3 à 5 jours."
    ],
    tip: "Goûtez dès le 3e jour : le poivre de Timut est très aromatique. Filtrez dès que la sensation légèrement vibrante en fin de bouche est parfaitement équilibrée.",
    milestones: [
      { day: 3, label: "Goûter : filtrer si le Timut est équilibré" }
    ]
  },
  {
    id: "poire-cardamome-vanille",
    title: "Poire – Cardamome – Vanille",
    badge: "Rapide",
    durationCategory: "Rapide",
    durationLabel: "1-2 semaines",
    defaultDays: 10,
    profile: "Épicé / Corsé",
    sweetness: 3,
    sweetnessLabel: "Rond & Épicé",
    icon: "sparkles",
    shortDesc: "Une douceur veloutée d'automne réhaussée par les notes citronnées et camphrées de la cardamome verte.",
    ingredients: [
      { name: "Rhum blanc ou ambré", qty: 100, unit: "cl" },
      { name: "Poires bien mûres (type Conférence) en petits dés", qty: 400, unit: "g" },
      { name: "Gousses de cardamome verte légèrement écrasées", qty: 8, unit: "gousses" },
      { name: "Gousse de vanille fendue", qty: 1, unit: "gousse" },
      { name: "Sucre de canne liquide", qty: 5, unit: "cl" }
    ],
    steps: [
      "Coupez les poires mûres en tout petits dés (conservez la peau si elles sont bio).",
      "Ouvrez légèrement les gousses de cardamome avec le plat d'un couteau.",
      "Fendez la gousse de vanille en deux et grattez les graines dans le bocal.",
      "Ajoutez le rhum et le sucre, puis laissez infuser 1 à 2 semaines."
    ],
    tip: "La cardamome est une épice puissante : si vous préférez un résultat plus subtil, retirez les gousses au bout de 5 à 6 jours et laissez les poires terminer leur infusion.",
    milestones: [
      { day: 5, label: "Goûter : retirer la cardamome pour un résultat subtil" }
    ]
  },
  {
    id: "banane-flambee-tonka",
    title: "Banane flambée – Fève Tonka",
    badge: "Rapide",
    durationCategory: "Rapide",
    durationLabel: "1 semaine",
    defaultDays: 7,
    profile: "Gourmand",
    sweetness: 5,
    sweetnessLabel: "Très gourmand",
    icon: "flame",
    shortDesc: "La caramélisation éclair à la poêle libère les sucres de la banane, sublimée par la fève tonka râpée.",
    ingredients: [
      { name: "Rhum ambré", qty: 100, unit: "cl" },
      { name: "Bananes bien mûres en rondelles", qty: 3, unit: "bananes" },
      { name: "Fève tonka finement râpée", qty: 0.5, unit: "fève" },
      { name: "Sucre roux (pour caraméliser)", qty: 4, unit: "c. à soupe" },
      { name: "Beurre demi-sel (une noisette optionnelle)", qty: 10, unit: "g" }
    ],
    steps: [
      "Faites revenir les rondelles de banane à la poêle avec le sucre roux pendant 3 à 4 minutes jusqu'à ce qu'elles dorent et caramélisent.",
      "Déglacez avec un tout petit peu de rhum (flambez avec précaution si vous le souhaitez) puis laissez tiédir.",
      "Versez dans le bocal, ajoutez la demi-fève tonka râpée et complétez avec le reste du rhum.",
      "Laissez infuser 7 jours en secouant tous les jours."
    ],
    tip: "La cuisson casse les fibres de la banane et accélère l'infusion. Ne mettez jamais plus d'une demi-fève tonka par litre, son parfum d'amande et de vanille est très concentré."
  },
  {
    id: "kiwi-citron-vert-coriandre",
    title: "Kiwi – Citron vert – Coriandre fraîche",
    badge: "Express",
    durationCategory: "Express",
    durationLabel: "5-7 jours",
    defaultDays: 6,
    profile: "Herbacé / Frais",
    sweetness: 3,
    sweetnessLabel: "Acidulé & Vert",
    icon: "sprout",
    shortDesc: "Un arrangement audacieux, acidulé et très végétal, parfait pour surprendre à l'apéritif.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Kiwis bien mûrs coupés en dés", qty: 4, unit: "kiwis" },
      { name: "Citron vert bio (zeste)", qty: 1, unit: "citron" },
      { name: "Brins de coriandre fraîche", qty: 6, unit: "brins" },
      { name: "Sirop de sucre de canne", qty: 7, unit: "cl" }
    ],
    steps: [
      "Épluchez les kiwis et coupez-les en dés réguliers.",
      "Ajoutez le zeste finement prélevé du citron vert et le sirop de sucre de canne.",
      "Déposez la coriandre fraîche lavée et séchée, puis versez le rhum.",
      "Laissez macérer 5 à 7 jours."
    ],
    tip: "La coriandre fraîche diffuse très rapidement : retirez-la obligatoirement au bout de 48 heures pour conserver une note fraîche et citronnée sans amertume.",
    milestones: [
      { day: 2, label: "Retirer la coriandre" }
    ]
  },
  {
    id: "ananas-roti-piment",
    title: "Ananas rôti – Piment oiseau",
    badge: "Rapide",
    durationCategory: "Rapide",
    durationLabel: "10-15 jours",
    defaultDays: 12,
    profile: "Épicé / Corsé",
    sweetness: 3,
    sweetnessLabel: "Fruité & Piquant",
    icon: "flame",
    shortDesc: "L'ananas caramélisé au four rencontre la chaleur franche du piment oiseau (ou d'Espelette).",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Ananas frais (chair en dés)", qty: 450, unit: "g" },
      { name: "Piment oiseau (fendu légèrement)", qty: 1, unit: "piment" },
      { name: "Sucre roux (pour rôtir)", qty: 3, unit: "c. à soupe" },
      { name: "Gousse de vanille (optionnel)", qty: 0.5, unit: "gousse" }
    ],
    steps: [
      "Enrobez les dés d'ananas de sucre roux et passez-les 15 minutes au four à 190°C (ou à la poêle) jusqu'à légère caramélisation.",
      "Laissez tiédir complètement puis mettez l'ananas rôti et son jus dans le bocal.",
      "Ajoutez le piment oiseau et versez le rhum.",
      "Laissez macérer 10 à 15 jours."
    ],
    tip: "Surveillez le piquant chaque jour ! Retirez le piment oiseau dès 24 à 48h si vous voulez une chaleur douce en fin de bouche, avant qu'il ne devienne trop brûlant.",
    milestones: [
      { day: 1, label: "Goûter le piquant" },
      { day: 2, label: "Retirer le piment oiseau" }
    ]
  },
  {
    id: "mangue-passion-poivre-blanc",
    title: "Mangue rôtie – Fruit de la passion – Poivre blanc",
    badge: "Bonus Original",
    durationCategory: "Rapide",
    durationLabel: "1 semaine",
    defaultDays: 7,
    profile: "Fruité",
    sweetness: 4,
    sweetnessLabel: "Exotique & Doux",
    icon: "sun",
    shortDesc: "Une création solaire et veloutée où la mangue rôtie s'équilibre avec l'acidité de la passion et la finesse du poivre blanc.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Mangue mûre coupée en dés", qty: 350, unit: "g" },
      { name: "Fruits de la passion (pulpe)", qty: 4, unit: "fruits" },
      { name: "Grains de poivre blanc concassés", qty: 10, unit: "grains" },
      { name: "Sucre de canne liquide", qty: 5, unit: "cl" }
    ],
    steps: [
      "Poêlez les dés de mangue 3 minutes à feu vif pour attendrir les fibres et révéler les sucres.",
      "Laissez tiédir, puis placez la mangue dans le bocal avec la pulpe et les graines des fruits de la passion.",
      "Ajoutez le poivre blanc légèrement concassé, le sucre et versez le rhum.",
      "Secouez quotidiennement pendant 7 jours."
    ],
    tip: "Filtrez avec un tamis fin pour retirer les pépins de passion et la pulpe de mangue. Servez très frais en apéritif ou sur un glaçon."
  },
  {
    id: "the-noir-fume-peche-citron",
    title: "Thé noir fumé – Pêche – Zeste de citron",
    badge: "Bonus Original",
    durationCategory: "Express",
    durationLabel: "2-3 jours",
    defaultDays: 3,
    profile: "Épicé / Corsé",
    sweetness: 2,
    sweetnessLabel: "Subtil & Fumé",
    icon: "coffee",
    shortDesc: "Inspiré d'un thé glacé gastronomique : le côté boisé du Lapsang Souchong adouci par la pêche juteuse.",
    ingredients: [
      { name: "Rhum blanc ou ambré léger", qty: 100, unit: "cl" },
      { name: "Thé noir fumé (Lapsang Souchong)", qty: 1.5, unit: "c. à soupe" },
      { name: "Pêches jaunes mûres en fines tranches", qty: 2, unit: "pêches" },
      { name: "Zeste de citron jaune bio", qty: 1, unit: "citron" },
      { name: "Sirop de sucre de canne", qty: 4, unit: "cl" }
    ],
    steps: [
      "Déposez les pêches tranchées finement et le zeste de citron dans le bocal.",
      "Ajoutez le thé noir fumé en vrac (ou dans un grand sachet mousseline pour faciliter le retrait).",
      "Versez le rhum et le sirop de sucre de canne.",
      "Laissez infuser 2 à 3 jours maximum."
    ],
    tip: "Le thé diffuse extrêmement vite dans l'alcool ! Retirez les feuilles de thé dès 24 à 36 heures pour éviter l'astringence des tanins, puis laissez la pêche infuser un jour supplémentaire.",
    milestones: [
      { day: 1, label: "Retirer le thé (avant 36 h)" }
    ]
  },
  {
    id: "hibiscus-citron-vert-gingembre",
    title: "Hibiscus (Bissap) – Citron vert – Gingembre",
    badge: "Bonus Original",
    durationCategory: "Express",
    durationLabel: "3-4 jours",
    defaultDays: 3,
    profile: "Fruité",
    sweetness: 3,
    sweetnessLabel: "Floral & Acidulé",
    icon: "flower-2",
    shortDesc: "Une robe rubis spectaculaire et un goût floral évoquant la groseille, dynamisé par le gingembre.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Fleurs d'hibiscus séchées (Bissap)", qty: 25, unit: "g" },
      { name: "Citron vert bio (zeste)", qty: 1, unit: "citron" },
      { name: "Gingembre frais râpé", qty: 25, unit: "g" },
      { name: "Sirop de sucre de canne", qty: 7, unit: "cl" }
    ],
    steps: [
      "Rincez très rapidement les fleurs d'hibiscus séchées à l'eau froide puis égouttez-les.",
      "Mettez-les dans le bocal avec le zeste de citron vert et le gingembre frais râpé.",
      "Versez le rhum blanc et le sirop de sucre de canne.",
      "Secouez et observez la magnifique coloration rubis apparaître dès la première heure."
    ],
    tip: "L'hibiscus colore et acidifie le rhum très vite. Filtrez entre le 3e et le 4e jour maximum pour garder des notes florales rondes et éviter une acidité trop marquée."
  },
  {
    id: "pain-epices-orange-miel",
    title: "Pain d'épices – Orange – Miel",
    badge: "Express",
    durationCategory: "Express",
    durationLabel: "5-7 jours",
    defaultDays: 6,
    profile: "Épicé / Corsé",
    sweetness: 3,
    sweetnessLabel: "Chaud & Miellé",
    icon: "gift",
    shortDesc: "Toutes les épices des fêtes dans un rhum ambré, arrondies par le miel et l'écorce d'orange.",
    ingredients: [
      { name: "Rhum ambré", qty: 100, unit: "cl" },
      { name: "Écorce d'orange bio (sans le blanc)", qty: 1, unit: "orange" },
      { name: "Bâtons de cannelle", qty: 2, unit: "bâtons" },
      { name: "Étoiles de badiane (anis étoilé)", qty: 2, unit: "étoiles" },
      { name: "Clous de girofle", qty: 3, unit: "clous" },
      { name: "Gingembre frais en fines lamelles", qty: 15, unit: "g" },
      { name: "Miel liquide", qty: 4, unit: "c. à soupe" }
    ],
    steps: [
      "Prélevez l'écorce de l'orange à l'économe, sans la partie blanche.",
      "Mettez les épices entières et le gingembre dans le bocal.",
      "Diluez le miel dans un peu de rhum, versez-le, puis complétez avec le reste.",
      "Fermez et secouez une fois par jour pour bien répartir le miel."
    ],
    tip: "Le clou de girofle prend vite le dessus : retirez-le au bout de 48 h, puis la badiane au 4e jour. La cannelle et l'orange peuvent rester jusqu'au filtrage.",
    milestones: [
      { day: 2, label: "Retirer les clous de girofle" },
      { day: 4, label: "Retirer la badiane" }
    ]
  },
  {
    id: "pomme-cannelle-caramel",
    title: "Pomme rôtie – Cannelle – Caramel",
    badge: "Rapide",
    durationCategory: "Rapide",
    durationLabel: "1-2 semaines",
    defaultDays: 10,
    profile: "Gourmand",
    sweetness: 4,
    sweetnessLabel: "Tarte Tatin",
    icon: "apple",
    shortDesc: "L'esprit d'une tarte Tatin : pommes caramélisées, cannelle et une pointe de vanille.",
    ingredients: [
      { name: "Rhum ambré", qty: 100, unit: "cl" },
      { name: "Pommes fermes (type Reinette) en dés", qty: 400, unit: "g" },
      { name: "Sucre roux (pour caraméliser)", qty: 5, unit: "c. à soupe" },
      { name: "Bâton de cannelle", qty: 1, unit: "bâton" },
      { name: "Gousse de vanille fendue", qty: 0.5, unit: "gousse" }
    ],
    steps: [
      "Faites fondre le sucre roux à la poêle jusqu'à obtenir un caramel blond.",
      "Ajoutez les dés de pomme et laissez-les dorer 5 minutes en remuant.",
      "Hors du feu, laissez refroidir complètement avant de mettre en bocal.",
      "Ajoutez la cannelle et la vanille, versez le rhum et secouez chaque jour."
    ],
    tip: "Laissez bien refroidir les pommes avant d'ajouter le rhum. Goûtez au 5e jour et retirez la cannelle si elle masque le fruit.",
    milestones: [
      { day: 5, label: "Goûter : retirer la cannelle si elle domine" }
    ]
  },
  {
    id: "passion-vanille",
    title: "Fruit de la passion – Vanille",
    badge: "Rapide",
    durationCategory: "Rapide",
    durationLabel: "1 semaine",
    defaultDays: 7,
    profile: "Fruité",
    sweetness: 4,
    sweetnessLabel: "Acidulé & Rond",
    icon: "citrus",
    shortDesc: "Le grand classique des îles : l'acidité vive de la passion enveloppée par une vanille généreuse.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Fruits de la passion (pulpe)", qty: 8, unit: "fruits" },
      { name: "Gousse de vanille fendue", qty: 1, unit: "gousse" },
      { name: "Sirop de sucre de canne", qty: 8, unit: "cl" }
    ],
    steps: [
      "Coupez les fruits de la passion et récupérez la pulpe avec les graines.",
      "Fendez la vanille, grattez les graines et ajoutez le tout au bocal.",
      "Versez le sirop puis le rhum.",
      "Secouez chaque jour pendant une semaine."
    ],
    tip: "Filtrez au tamis fin sans écraser les graines, elles donneraient de l'amertume. Goûtez avant d'ajouter du sirop : l'acidité varie beaucoup d'un fruit à l'autre."
  },
  {
    id: "litchi-rose",
    title: "Litchi – Rose",
    badge: "Express",
    durationCategory: "Express",
    durationLabel: "4-6 jours",
    defaultDays: 5,
    profile: "Fruité",
    sweetness: 4,
    sweetnessLabel: "Floral & Doux",
    icon: "flower",
    shortDesc: "Un accord délicat et parfumé, où le litchi juteux répond aux boutons de rose séchés.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Litchis frais pelés et dénoyautés", qty: 350, unit: "g" },
      { name: "Boutons de rose séchés (qualité alimentaire)", qty: 8, unit: "g" },
      { name: "Sirop de sucre de canne", qty: 6, unit: "cl" }
    ],
    steps: [
      "Pelez et dénoyautez les litchis, puis coupez-les en deux.",
      "Glissez les boutons de rose dans un sachet à infusion pour les retirer facilement.",
      "Réunissez le tout dans le bocal avec le sirop et le rhum.",
      "Secouez doucement une fois par jour."
    ],
    tip: "Retirez la rose au bout de 48 h, sinon le rhum prend un goût de savon. Utilisez uniquement des roses vendues pour l'alimentation, jamais celles d'un fleuriste.",
    milestones: [
      { day: 2, label: "Retirer la rose" }
    ]
  },
  {
    id: "figue-noix-miel",
    title: "Figue séchée – Noix – Miel",
    badge: "Rapide",
    durationCategory: "Rapide",
    durationLabel: "2 semaines",
    defaultDays: 14,
    profile: "Gourmand",
    sweetness: 4,
    sweetnessLabel: "Confit & Boisé",
    icon: "nut",
    shortDesc: "Un rhum de fin de repas, rond et boisé, parfait avec un fromage affiné.",
    ingredients: [
      { name: "Rhum ambré ou vieux", qty: 100, unit: "cl" },
      { name: "Figues séchées coupées en quatre", qty: 250, unit: "g" },
      { name: "Cerneaux de noix", qty: 80, unit: "g" },
      { name: "Miel liquide", qty: 3, unit: "c. à soupe" },
      { name: "Bâton de cannelle", qty: 0.5, unit: "bâton" }
    ],
    steps: [
      "Torréfiez les cerneaux de noix 5 minutes à la poêle, à sec.",
      "Coupez les figues en quatre pour exposer leur cœur.",
      "Mettez tous les ingrédients dans le bocal et versez le rhum.",
      "Secouez chaque jour : les figues gonflent et absorbent un peu de liquide."
    ],
    tip: "La peau des noix apporte des tanins : goûtez au 7e jour et retirez-les si l'amertume monte. Contient des fruits à coque, pensez à prévenir vos invités.",
    milestones: [
      { day: 7, label: "Goûter : retirer les noix si l'amertume monte" }
    ]
  },
  {
    id: "myrtille-thym-citron",
    title: "Myrtille – Thym citron",
    badge: "Rapide",
    durationCategory: "Rapide",
    durationLabel: "1 semaine",
    defaultDays: 7,
    profile: "Fruité",
    sweetness: 3,
    sweetnessLabel: "Sauvage & Frais",
    icon: "grape",
    shortDesc: "Une robe violette profonde et un parfum de sous-bois, relevé par la fraîcheur du thym citron.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Myrtilles surgelées", qty: 350, unit: "g" },
      { name: "Brins de thym citron", qty: 4, unit: "brins" },
      { name: "Zeste de citron jaune bio", qty: 0.5, unit: "citron" },
      { name: "Sirop de sucre de canne", qty: 7, unit: "cl" }
    ],
    steps: [
      "Versez les myrtilles encore surgelées dans le bocal et écrasez-en un tiers.",
      "Ajoutez le thym citron et le zeste de citron.",
      "Versez le sirop et le rhum.",
      "Secouez chaque jour, la couleur se fonce rapidement."
    ],
    tip: "Retirez le thym au bout de 48 à 72 h pour rester sur le fruit. Filtrez deux fois, la seconde au filtre à café, pour un rhum bien limpide.",
    milestones: [
      { day: 3, label: "Retirer le thym (dernier délai)" }
    ]
  },
  {
    id: "citronnelle-gingembre-combava",
    title: "Citronnelle – Gingembre – Combava",
    badge: "Express",
    durationCategory: "Express",
    durationLabel: "3-5 jours",
    defaultDays: 4,
    profile: "Herbacé / Frais",
    sweetness: 2,
    sweetnessLabel: "Sec & Tonique",
    icon: "leaf",
    shortDesc: "Un voyage vers la Réunion et l'Asie du Sud-Est : citronné, piquant et très parfumé.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Tiges de citronnelle", qty: 3, unit: "tiges" },
      { name: "Gingembre frais en fines lamelles", qty: 30, unit: "g" },
      { name: "Combava bio (zeste)", qty: 0.5, unit: "combava" },
      { name: "Sirop de sucre de canne", qty: 5, unit: "cl" }
    ],
    steps: [
      "Retirez les feuilles dures de la citronnelle, fendez les tiges et écrasez-les au rouleau.",
      "Émincez finement le gingembre et zestez le combava sans toucher au blanc.",
      "Réunissez le tout dans le bocal, puis versez le sirop et le rhum.",
      "Laissez infuser 3 à 5 jours en secouant une fois par jour."
    ],
    tip: "Le combava est extrêmement puissant : retirez son zeste au bout de 24 h. À défaut, remplacez-le par le zeste d'un citron vert.",
    milestones: [
      { day: 1, label: "Retirer le zeste de combava" }
    ]
  },
  {
    id: "concombre-menthe-citron-vert",
    title: "Concombre – Menthe – Citron vert",
    badge: "Express",
    durationCategory: "Express",
    durationLabel: "2-3 jours",
    defaultDays: 2,
    profile: "Herbacé / Frais",
    sweetness: 2,
    sweetnessLabel: "Sec & Désaltérant",
    icon: "glass-water",
    shortDesc: "Ultra frais et léger, à préparer l'avant-veille d'un apéritif et à allonger d'eau gazeuse.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Concombre bio en fines rondelles", qty: 250, unit: "g" },
      { name: "Branches de menthe fraîche", qty: 3, unit: "branches" },
      { name: "Citron vert bio (zeste)", qty: 1, unit: "citron" },
      { name: "Sirop de sucre de canne", qty: 6, unit: "cl" }
    ],
    steps: [
      "Lavez le concombre, gardez la peau et retirez le cœur s'il est très aqueux.",
      "Ajoutez la menthe entière et le zeste de citron vert.",
      "Versez le sirop et le rhum, puis placez le bocal au réfrigérateur.",
      "Goûtez dès le lendemain et filtrez au bout de 2 à 3 jours."
    ],
    tip: "Retirez la menthe après 24 h. Le concombre rend de l'eau et sa fraîcheur s'estompe vite : gardez ce rhum au réfrigérateur et buvez-le dans les deux semaines.",
    milestones: [
      { day: 1, label: "Retirer la menthe" }
    ]
  },
  {
    id: "clementine-vanille",
    title: "Clémentine – Vanille",
    badge: "Express",
    durationCategory: "Express",
    durationLabel: "5-7 jours",
    defaultDays: 6,
    profile: "Fruité",
    sweetness: 3,
    sweetnessLabel: "Rond & Solaire",
    icon: "citrus",
    shortDesc: "Le parfum des fêtes d'hiver : l'écorce de clémentine adoucie par une belle gousse de vanille.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Clémentines bio (zestes + quartiers)", qty: 5, unit: "clémentines" },
      { name: "Gousse de vanille fendue", qty: 1, unit: "gousse" },
      { name: "Sirop de sucre de canne", qty: 6, unit: "cl" }
    ],
    steps: [
      "Prélevez finement le zeste des clémentines, sans la partie blanche.",
      "Pelez les fruits à vif et séparez les quartiers en retirant les pépins.",
      "Mettez zestes, quartiers et vanille fendue dans le bocal.",
      "Versez le sirop et le rhum, puis secouez une fois par jour."
    ],
    tip: "Retirez les zestes au 4e jour si une amertume apparaît, et laissez les quartiers et la vanille finir l'infusion.",
    milestones: [
      { day: 4, label: "Goûter : retirer les zestes si une amertume apparaît" }
    ]
  },
  {
    id: "goyave-citron-vert",
    title: "Goyave – Citron vert",
    badge: "Rapide",
    durationCategory: "Rapide",
    durationLabel: "1 semaine",
    defaultDays: 7,
    profile: "Fruité",
    sweetness: 4,
    sweetnessLabel: "Tropical & Tendre",
    icon: "palmtree",
    shortDesc: "Une chair rose très parfumée, relevée par le zeste vif du citron vert.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Goyaves bien mûres en dés", qty: 400, unit: "g" },
      { name: "Citron vert bio (zeste)", qty: 1, unit: "citron" },
      { name: "Sirop de sucre de canne", qty: 6, unit: "cl" }
    ],
    steps: [
      "Lavez les goyaves et coupez-les en petits dés, avec la peau.",
      "Ajoutez le zeste de citron vert finement prélevé.",
      "Versez le sirop puis le rhum.",
      "Secouez doucement une fois par jour pendant une semaine."
    ],
    tip: "La goyave se défait et trouble le rhum : filtrez d'abord au tamis, laissez reposer une nuit au frais, puis passez au filtre à café."
  },
  {
    id: "cerise-vanille",
    title: "Cerise – Vanille",
    badge: "Rapide",
    durationCategory: "Rapide",
    durationLabel: "2 semaines",
    defaultDays: 14,
    profile: "Fruité",
    sweetness: 4,
    sweetnessLabel: "Gourmand & Rubis",
    icon: "cherry",
    shortDesc: "Une couleur rubis profonde et un goût de cerise à l'eau-de-vie, tout en rondeur.",
    ingredients: [
      { name: "Rhum blanc ou ambré", qty: 100, unit: "cl" },
      { name: "Cerises dénoyautées (fraîches ou surgelées)", qty: 400, unit: "g" },
      { name: "Gousse de vanille fendue", qty: 0.5, unit: "gousse" },
      { name: "Sirop de sucre de canne", qty: 7, unit: "cl" }
    ],
    steps: [
      "Dénoyautez toutes les cerises et coupez-les en deux.",
      "Ajoutez la demi-gousse de vanille fendue.",
      "Versez le sirop et le rhum.",
      "Secouez tous les deux jours pendant deux semaines."
    ],
    tip: "Retirez bien tous les noyaux avant de commencer : ils contiennent une substance toxique qu'il vaut mieux ne pas laisser infuser. Gardez les cerises égouttées pour un dessert, elles sont fortement alcoolisées."
  },
  {
    id: "coco-vanille-citron-vert",
    title: "Coco toastée – Vanille – Citron vert",
    badge: "Rapide",
    durationCategory: "Rapide",
    durationLabel: "1 semaine",
    defaultDays: 7,
    profile: "Gourmand",
    sweetness: 4,
    sweetnessLabel: "Biscuité & Doux",
    icon: "tree-palm",
    shortDesc: "La coco dorée à la poêle donne une note de biscuit, réveillée par un trait de citron vert.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Copeaux de noix de coco séchée non sucrée", qty: 120, unit: "g" },
      { name: "Gousse de vanille fendue", qty: 1, unit: "gousse" },
      { name: "Citron vert bio (zeste)", qty: 0.5, unit: "citron" },
      { name: "Sirop de sucre de canne", qty: 7, unit: "cl" }
    ],
    steps: [
      "Faites dorer les copeaux de coco 2 à 3 minutes à la poêle, à sec, sans cesser de remuer.",
      "Laissez refroidir, puis versez-les dans le bocal avec la vanille.",
      "Ajoutez le zeste de citron vert, le sirop et le rhum.",
      "Secouez chaque jour pendant une semaine."
    ],
    tip: "Le gras de la coco peut figer en surface. Placez le rhum filtré une nuit au congélateur, retirez la pellicule, puis filtrez à nouveau.",
    milestones: [
      { day: 3, label: "Retirer le zeste de citron vert" }
    ]
  },
  {
    id: "noisette-cafe",
    title: "Noisette torréfiée – Café",
    badge: "Express",
    durationCategory: "Express",
    durationLabel: "5-7 jours",
    defaultDays: 6,
    profile: "Gourmand",
    sweetness: 3,
    sweetnessLabel: "Praliné & Corsé",
    icon: "coffee",
    shortDesc: "Un air de praliné : noisettes grillées, café en grains et sucre brun.",
    ingredients: [
      { name: "Rhum ambré", qty: 100, unit: "cl" },
      { name: "Noisettes entières", qty: 150, unit: "g" },
      { name: "Grains de café arabica entiers", qty: 20, unit: "g" },
      { name: "Sucre brun (cassonade)", qty: 4, unit: "c. à soupe" },
      { name: "Gousse de vanille fendue", qty: 0.5, unit: "gousse" }
    ],
    steps: [
      "Torréfiez les noisettes 10 minutes au four à 170°C, puis frottez-les pour ôter la peau.",
      "Concassez-les grossièrement une fois refroidies.",
      "Ajoutez le café en grains entiers, la vanille et la cassonade.",
      "Versez le rhum et secouez chaque jour pour dissoudre le sucre."
    ],
    tip: "Retirez les grains de café au bout de 3 jours pour que la noisette reste devant. Contient des fruits à coque, pensez à prévenir vos invités.",
    milestones: [
      { day: 3, label: "Retirer les grains de café" }
    ]
  },
  {
    id: "datte-cardamome-oranger",
    title: "Datte – Cardamome – Fleur d'oranger",
    badge: "Rapide",
    durationCategory: "Rapide",
    durationLabel: "1-2 semaines",
    defaultDays: 9,
    profile: "Gourmand",
    sweetness: 5,
    sweetnessLabel: "Oriental & Moelleux",
    icon: "sparkles",
    shortDesc: "La douceur caramélisée de la datte Medjool, parfumée comme une pâtisserie orientale.",
    ingredients: [
      { name: "Rhum ambré", qty: 100, unit: "cl" },
      { name: "Dattes Medjool dénoyautées", qty: 200, unit: "g" },
      { name: "Gousses de cardamome verte écrasées", qty: 5, unit: "gousses" },
      { name: "Eau de fleur d'oranger", qty: 2, unit: "c. à café" }
    ],
    steps: [
      "Dénoyautez les dattes et coupez-les en petits morceaux.",
      "Ouvrez légèrement les gousses de cardamome.",
      "Mettez le tout dans le bocal et versez le rhum.",
      "Secouez chaque jour ; ajoutez l'eau de fleur d'oranger seulement après le filtrage."
    ],
    tip: "Les dattes sucrent déjà beaucoup : ne rajoutez du sirop qu'après avoir goûté. Dosez la fleur d'oranger goutte à goutte, elle couvre vite le reste.",
    milestones: [
      { day: 5, label: "Goûter : retirer la cardamome si elle domine" }
    ]
  },
  {
    id: "cacao-piment-orange",
    title: "Cacao – Piment doux – Orange",
    badge: "Express",
    durationCategory: "Express",
    durationLabel: "5-7 jours",
    defaultDays: 6,
    profile: "Épicé / Corsé",
    sweetness: 2,
    sweetnessLabel: "Intense & Chaleureux",
    icon: "flame",
    shortDesc: "Un chocolat noir à l'orange en version corsée, avec une chaleur légère en fin de bouche.",
    ingredients: [
      { name: "Rhum ambré ou vieux", qty: 100, unit: "cl" },
      { name: "Grué de cacao", qty: 45, unit: "g" },
      { name: "Écorce d'orange bio (sans le blanc)", qty: 1, unit: "orange" },
      { name: "Piment d'Espelette en poudre", qty: 0.5, unit: "c. à café" },
      { name: "Sucre brun (cassonade)", qty: 3, unit: "c. à soupe" }
    ],
    steps: [
      "Toastez le grué de cacao 1 minute à la poêle, à sec.",
      "Prélevez l'écorce de l'orange à l'économe.",
      "Réunissez le cacao, l'écorce, le piment et la cassonade dans le bocal.",
      "Versez le rhum et secouez chaque jour."
    ],
    tip: "Commencez avec peu de piment, on peut en rajouter mais pas en enlever. Passez au filtre à café pour retenir la poudre.",
    milestones: [
      { day: 3, label: "Goûter : ajuster le piment" }
    ]
  },
  {
    id: "chai-vanille",
    title: "Chaï – Vanille",
    badge: "Express",
    durationCategory: "Express",
    durationLabel: "2-4 jours",
    defaultDays: 3,
    profile: "Épicé / Corsé",
    sweetness: 3,
    sweetnessLabel: "Épicé & Enveloppant",
    icon: "coffee",
    shortDesc: "Thé noir, cannelle, cardamome et gingembre : un chaï à déguster au coin du feu.",
    ingredients: [
      { name: "Rhum ambré", qty: 100, unit: "cl" },
      { name: "Thé noir Assam", qty: 1.5, unit: "c. à soupe" },
      { name: "Bâton de cannelle", qty: 1, unit: "bâton" },
      { name: "Gousses de cardamome verte écrasées", qty: 6, unit: "gousses" },
      { name: "Gingembre frais en fines lamelles", qty: 20, unit: "g" },
      { name: "Gousse de vanille fendue", qty: 0.5, unit: "gousse" },
      { name: "Miel liquide", qty: 3, unit: "c. à soupe" }
    ],
    steps: [
      "Mettez le thé dans un sachet à infusion pour le retirer facilement.",
      "Placez le sachet, les épices, le gingembre et la vanille dans le bocal.",
      "Diluez le miel dans un peu de rhum et versez-le.",
      "Complétez avec le reste du rhum et mélangez."
    ],
    tip: "Retirez le thé après 24 h maximum, ses tanins assèchent vite la bouche. Les épices peuvent rester 2 à 3 jours de plus.",
    milestones: [
      { day: 1, label: "Retirer le sachet de thé" }
    ]
  },
  {
    id: "abricot-romarin-miel",
    title: "Abricot sec – Romarin – Miel",
    badge: "Rapide",
    durationCategory: "Rapide",
    durationLabel: "1-2 semaines",
    defaultDays: 9,
    profile: "Herbacé / Frais",
    sweetness: 3,
    sweetnessLabel: "Provençal & Miellé",
    icon: "sun",
    shortDesc: "Un accord de garrigue : l'abricot confit, le miel et la touche résineuse du romarin.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Abricots secs en lamelles", qty: 220, unit: "g" },
      { name: "Brin de romarin frais", qty: 1, unit: "brin" },
      { name: "Miel de lavande ou de thym", qty: 3, unit: "c. à soupe" },
      { name: "Zeste de citron jaune bio", qty: 0.5, unit: "citron" }
    ],
    steps: [
      "Coupez les abricots secs en fines lamelles.",
      "Ajoutez le romarin lavé et bien séché, puis le zeste de citron.",
      "Diluez le miel dans un peu de rhum et versez-le.",
      "Complétez avec le rhum et secouez une fois par jour."
    ],
    tip: "Retirez le romarin au 2e jour, il continue de s'imposer sinon. Choisissez des abricots secs sans sulfites, plus bruns mais bien plus parfumés.",
    milestones: [
      { day: 2, label: "Retirer le romarin" }
    ]
  },
  {
    id: "peche-verveine",
    title: "Pêche – Verveine citronnée",
    badge: "Express",
    durationCategory: "Express",
    durationLabel: "4-6 jours",
    defaultDays: 5,
    profile: "Herbacé / Frais",
    sweetness: 3,
    sweetnessLabel: "Estival & Délicat",
    icon: "leaf",
    shortDesc: "La douceur d'une pêche blanche et le parfum net d'une infusion du soir.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Pêches blanches mûres en fines tranches", qty: 3, unit: "pêches" },
      { name: "Feuilles de verveine citronnée fraîche", qty: 15, unit: "feuilles" },
      { name: "Sirop de sucre de canne", qty: 6, unit: "cl" },
      { name: "Trait de jus de citron", qty: 1, unit: "cl" }
    ],
    steps: [
      "Lavez, dénoyautez et tranchez finement les pêches.",
      "Arrosez-les de jus de citron pour garder leur couleur.",
      "Ajoutez les feuilles de verveine entières, puis le sirop et le rhum.",
      "Mélangez doucement une fois par jour."
    ],
    tip: "Retirez la verveine au bout de 48 h pour éviter un goût de foin. Avec de la verveine séchée, divisez la quantité par deux.",
    milestones: [
      { day: 2, label: "Retirer la verveine" }
    ]
  },
  {
    id: "rhum-raisin",
    title: "Rhum-raisin – Cannelle – Citron",
    badge: "Rapide",
    durationCategory: "Rapide",
    durationLabel: "1-2 semaines",
    defaultDays: 10,
    profile: "Gourmand",
    sweetness: 4,
    sweetnessLabel: "Rond & Nostalgique",
    icon: "grape",
    shortDesc: "Le parfum de glace le plus célèbre, en version à siroter : raisins gorgés de rhum et cannelle.",
    ingredients: [
      { name: "Rhum ambré ou vieux", qty: 100, unit: "cl" },
      { name: "Raisins secs blonds et bruns", qty: 250, unit: "g" },
      { name: "Bâton de cannelle", qty: 1, unit: "bâton" },
      { name: "Zeste de citron jaune bio", qty: 0.5, unit: "citron" },
      { name: "Sucre brun (cassonade)", qty: 2, unit: "c. à soupe" }
    ],
    steps: [
      "Rincez les raisins à l'eau tiède et séchez-les bien.",
      "Mettez-les dans le bocal avec la cannelle, le zeste et la cassonade.",
      "Versez le rhum en laissant de la place : les raisins vont gonfler.",
      "Secouez chaque jour pour dissoudre le sucre."
    ],
    tip: "Retirez le zeste et goûtez la cannelle au 5e jour. Gardez les raisins au frais pour une glace ou un cake, ils sont fortement alcoolisés.",
    milestones: [
      { day: 5, label: "Retirer le zeste, goûter la cannelle" }
    ]
  },
  {
    id: "marron-vanille",
    title: "Marron – Vanille",
    badge: "Rapide",
    durationCategory: "Rapide",
    durationLabel: "2 semaines",
    defaultDays: 14,
    profile: "Gourmand",
    sweetness: 4,
    sweetnessLabel: "Velouté & Hivernal",
    icon: "nut",
    shortDesc: "La douceur d'un marron glacé dans un rhum ambré, à servir en fin de repas.",
    ingredients: [
      { name: "Rhum ambré", qty: 100, unit: "cl" },
      { name: "Marrons cuits (sous vide ou en bocal)", qty: 250, unit: "g" },
      { name: "Gousse de vanille fendue", qty: 1, unit: "gousse" },
      { name: "Sucre brun (cassonade)", qty: 5, unit: "c. à soupe" }
    ],
    steps: [
      "Émiettez grossièrement les marrons cuits.",
      "Faites-les dorer 3 minutes à la poêle avec la cassonade, puis laissez refroidir.",
      "Mettez-les dans le bocal avec la vanille fendue et versez le rhum.",
      "Secouez doucement tous les deux jours."
    ],
    tip: "Les marrons libèrent de l'amidon et troublent le rhum : laissez reposer une nuit au frais après filtrage, puis transvasez sans remuer le dépôt."
  },
  {
    id: "quetsche-cannelle",
    title: "Quetsche – Cannelle",
    badge: "Rapide",
    durationCategory: "Rapide",
    durationLabel: "2 semaines",
    defaultDays: 14,
    profile: "Fruité",
    sweetness: 3,
    sweetnessLabel: "Confituré & Épicé",
    icon: "cherry",
    shortDesc: "Une prune acidulée et charnue, relevée par la cannelle, comme une tarte alsacienne.",
    ingredients: [
      { name: "Rhum blanc ou ambré", qty: 100, unit: "cl" },
      { name: "Quetsches dénoyautées (fraîches ou surgelées)", qty: 400, unit: "g" },
      { name: "Bâton de cannelle", qty: 1, unit: "bâton" },
      { name: "Sucre de canne liquide", qty: 6, unit: "cl" }
    ],
    steps: [
      "Dénoyautez les quetsches et coupez-les en quatre.",
      "Mettez-les dans le bocal avec la cannelle.",
      "Versez le sucre de canne et le rhum.",
      "Secouez tous les deux jours pendant deux semaines."
    ],
    tip: "Retirez tous les noyaux avant de commencer, il ne faut pas les laisser infuser. Ôtez la cannelle au bout d'une semaine si elle couvre le fruit.",
    milestones: [
      { day: 7, label: "Goûter : retirer la cannelle si elle domine" }
    ]
  },
  {
    id: "kumquat-gingembre-confit",
    title: "Kumquat – Gingembre confit",
    badge: "Rapide",
    durationCategory: "Rapide",
    durationLabel: "1-2 semaines",
    defaultDays: 10,
    profile: "Fruité",
    sweetness: 3,
    sweetnessLabel: "Amer & Pétillant",
    icon: "sun",
    shortDesc: "Un petit agrume qui se mange avec la peau, à la fois sucré, acide et légèrement amer.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Kumquats bio en rondelles", qty: 300, unit: "g" },
      { name: "Gingembre confit en petits dés", qty: 60, unit: "g" },
      { name: "Sirop de sucre de canne", qty: 7, unit: "cl" }
    ],
    steps: [
      "Lavez soigneusement les kumquats, la peau reste dans le bocal.",
      "Coupez-les en rondelles et retirez les pépins.",
      "Ajoutez le gingembre confit, le sirop et le rhum.",
      "Secouez une fois par jour."
    ],
    tip: "Les pépins sont la principale source d'amertume, prenez le temps de les enlever. Goûtez dès le 6e jour.",
    milestones: [
      { day: 6, label: "Goûter : filtrer si l'amertume monte" }
    ]
  },
  {
    id: "grenade-citron-vert",
    title: "Grenade – Citron vert",
    badge: "Express",
    durationCategory: "Express",
    durationLabel: "5-7 jours",
    defaultDays: 6,
    profile: "Fruité",
    sweetness: 3,
    sweetnessLabel: "Vif & Rubis",
    icon: "sparkles",
    shortDesc: "Des grains croquants, une robe rouge vif et une acidité franche, très joli à l'apéritif.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Grains de grenade", qty: 300, unit: "g" },
      { name: "Citron vert bio (zeste)", qty: 1, unit: "citron" },
      { name: "Sirop de sucre de canne", qty: 7, unit: "cl" }
    ],
    steps: [
      "Égrenez la grenade en retirant bien les membranes blanches, très amères.",
      "Écrasez légèrement un tiers des grains.",
      "Ajoutez le zeste de citron vert, le sirop et le rhum.",
      "Secouez une fois par jour."
    ],
    tip: "Retirez le zeste de citron vert au bout de 3 jours. N'écrasez pas tous les grains : les pépins broyés donnent des tanins secs.",
    milestones: [
      { day: 3, label: "Retirer le zeste de citron vert" }
    ]
  },
  {
    id: "melon-menthe",
    title: "Melon – Menthe",
    badge: "Express",
    durationCategory: "Express",
    durationLabel: "2-4 jours",
    defaultDays: 3,
    profile: "Herbacé / Frais",
    sweetness: 3,
    sweetnessLabel: "Juteux & Frais",
    icon: "glass-water",
    shortDesc: "L'été en bouteille : un melon bien mûr et un souffle de menthe, à servir glacé.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Melon bien mûr en petits dés", qty: 400, unit: "g" },
      { name: "Branches de menthe fraîche", qty: 3, unit: "branches" },
      { name: "Trait de jus de citron vert", qty: 1.5, unit: "cl" },
      { name: "Sirop de sucre de canne", qty: 4, unit: "cl" }
    ],
    steps: [
      "Retirez la peau et les graines du melon, puis coupez la chair en petits dés.",
      "Ajoutez la menthe entière et le jus de citron vert.",
      "Versez le sirop et le rhum, puis placez le bocal au réfrigérateur.",
      "Goûtez chaque jour et filtrez au bout de 2 à 4 jours."
    ],
    tip: "Retirez la menthe après 24 h. Le melon rend beaucoup d'eau et adoucit le rhum : gardez-le au réfrigérateur et buvez-le dans les deux semaines.",
    milestones: [
      { day: 1, label: "Retirer la menthe" }
    ]
  },
  {
    id: "lavande-citron-miel",
    title: "Lavande – Citron – Miel",
    badge: "Express",
    durationCategory: "Express",
    durationLabel: "2-4 jours",
    defaultDays: 3,
    profile: "Herbacé / Frais",
    sweetness: 3,
    sweetnessLabel: "Provençal & Floral",
    icon: "flower-2",
    shortDesc: "Un rhum floral et lumineux, à allonger de tonic ou de limonade.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Fleurs de lavande séchées (qualité alimentaire)", qty: 1.5, unit: "c. à café" },
      { name: "Citrons jaunes bio (zestes)", qty: 2, unit: "citrons" },
      { name: "Miel de lavande ou d'acacia", qty: 4, unit: "c. à soupe" }
    ],
    steps: [
      "Mettez la lavande dans un sachet à infusion.",
      "Prélevez le zeste des citrons sans la partie blanche.",
      "Diluez le miel dans un peu de rhum et versez-le dans le bocal.",
      "Ajoutez le sachet, les zestes et le reste du rhum, puis mélangez."
    ],
    tip: "Retirez la lavande au bout de 24 h, elle devient vite savonneuse. Utilisez uniquement de la lavande vendue pour l'alimentation.",
    milestones: [
      { day: 1, label: "Retirer le sachet de lavande" }
    ]
  },
  {
    id: "earl-grey-citron-miel",
    title: "Earl Grey – Citron – Miel",
    badge: "Express",
    durationCategory: "Express",
    durationLabel: "2-3 jours",
    defaultDays: 2,
    profile: "Herbacé / Frais",
    sweetness: 2,
    sweetnessLabel: "Sec & Bergamote",
    icon: "leaf",
    shortDesc: "Un thé glacé à la bergamote en version adulte, sec et très élégant.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Thé Earl Grey en vrac", qty: 1.5, unit: "c. à soupe" },
      { name: "Citron jaune bio (zeste)", qty: 1, unit: "citron" },
      { name: "Miel d'acacia", qty: 3, unit: "c. à soupe" }
    ],
    steps: [
      "Mettez le thé dans un sachet à infusion.",
      "Prélevez le zeste du citron et diluez le miel dans un peu de rhum.",
      "Réunissez le tout dans le bocal et complétez avec le rhum.",
      "Goûtez après 12 heures, puis chaque jour."
    ],
    tip: "Retirez le thé après 24 h au plus tard, avant que les tanins ne prennent le dessus. Servez sur glace avec une tranche de citron.",
    milestones: [
      { day: 1, label: "Retirer le sachet de thé" }
    ]
  },
  {
    id: "ananas-curcuma-poivre",
    title: "Ananas – Curcuma – Poivre noir",
    badge: "Rapide",
    durationCategory: "Rapide",
    durationLabel: "1 semaine",
    defaultDays: 7,
    profile: "Épicé / Corsé",
    sweetness: 3,
    sweetnessLabel: "Doré & Terreux",
    icon: "sun",
    shortDesc: "Une couleur or éclatante, un ananas juteux et des épices chaudes en arrière-plan.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Ananas frais (chair en dés)", qty: 400, unit: "g" },
      { name: "Curcuma frais en fines lamelles", qty: 20, unit: "g" },
      { name: "Grains de poivre noir concassés", qty: 10, unit: "grains" },
      { name: "Sirop de sucre de canne", qty: 5, unit: "cl" }
    ],
    steps: [
      "Coupez l'ananas en petits dés en retirant le cœur.",
      "Pelez et émincez le curcuma, avec des gants si possible.",
      "Concassez grossièrement le poivre.",
      "Réunissez le tout dans le bocal, versez le sirop et le rhum, puis secouez chaque jour."
    ],
    tip: "Le curcuma tache les doigts, les plans de travail et les filtres en tissu. Retirez-le au 4e jour pour éviter un goût trop terreux.",
    milestones: [
      { day: 4, label: "Retirer le curcuma" }
    ]
  },
  {
    id: "betterave-orange-gingembre",
    title: "Betterave – Orange – Gingembre",
    badge: "Express",
    durationCategory: "Express",
    durationLabel: "3-5 jours",
    defaultDays: 4,
    profile: "Épicé / Corsé",
    sweetness: 2,
    sweetnessLabel: "Terreux & Surprenant",
    icon: "sprout",
    shortDesc: "La plus audacieuse de la carte : une robe pourpre, une note de terre et un gingembre bien vif.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Betterave crue en fines lamelles", qty: 150, unit: "g" },
      { name: "Écorce d'orange bio (sans le blanc)", qty: 1, unit: "orange" },
      { name: "Gingembre frais en fines lamelles", qty: 30, unit: "g" },
      { name: "Sirop de sucre de canne", qty: 6, unit: "cl" }
    ],
    steps: [
      "Lavez, pelez et tranchez très finement la betterave crue.",
      "Prélevez l'écorce de l'orange à l'économe.",
      "Réunissez betterave, écorce et gingembre dans le bocal.",
      "Versez le sirop et le rhum, puis secouez une fois par jour."
    ],
    tip: "Retirez la betterave au bout de 48 h : la couleur est déjà là et le goût terreux reste discret. Attention, elle tache.",
    milestones: [
      { day: 2, label: "Retirer la betterave" }
    ]
  },
  {
    id: "banane-vanille",
    title: "Banane – Vanille",
    badge: "Rapide",
    durationCategory: "Rapide",
    durationLabel: "1 semaine",
    defaultDays: 7,
    profile: "Gourmand",
    sweetness: 4,
    sweetnessLabel: "Doux & Rond",
    icon: "banana",
    shortDesc: "Le plus simple des grands classiques : des bananes bien mûres, de la vanille et rien d'autre.",
    ingredients: [
      { name: "Rhum blanc ou ambré", qty: 100, unit: "cl" },
      { name: "Bananes bien mûres en rondelles", qty: 3, unit: "bananes" },
      { name: "Gousse de vanille fendue", qty: 1, unit: "gousse" },
      { name: "Sucre de canne liquide", qty: 5, unit: "cl" }
    ],
    steps: [
      "Pelez les bananes et coupez-les en rondelles.",
      "Mettez-les dans le bocal avec la vanille fendue et grattée.",
      "Versez aussitôt le sucre et le rhum : les fruits doivent être entièrement recouverts.",
      "Secouez doucement une fois par jour."
    ],
    tip: "La banane qui dépasse du rhum noircit, vérifiez le niveau les premiers jours. Filtrez sans presser la pulpe pour garder un rhum clair."
  },
  {
    id: "cafe-vanille",
    title: "Café – Vanille",
    badge: "Express",
    durationCategory: "Express",
    durationLabel: "3-5 jours",
    defaultDays: 4,
    profile: "Gourmand",
    sweetness: 3,
    sweetnessLabel: "Torréfié & Doux",
    icon: "coffee",
    shortDesc: "Deux ingrédients du placard pour un digestif façon café gourmand.",
    ingredients: [
      { name: "Rhum ambré", qty: 100, unit: "cl" },
      { name: "Grains de café entiers", qty: 40, unit: "g" },
      { name: "Gousse de vanille fendue", qty: 1, unit: "gousse" },
      { name: "Sucre roux", qty: 5, unit: "c. à soupe" }
    ],
    steps: [
      "Mettez les grains de café entiers dans le bocal, sans les moudre.",
      "Ajoutez la vanille fendue et le sucre roux.",
      "Versez le rhum.",
      "Secouez chaque jour jusqu'à ce que le sucre soit dissous."
    ],
    tip: "Goûtez dès le 3e jour et ne dépassez pas 5 jours, le café devient amer ensuite. La vanille peut rester dans la bouteille.",
    milestones: [
      { day: 3, label: "Goûter : filtrer si le café est assez présent" }
    ]
  },
  {
    id: "caramel-vanille-sel",
    title: "Caramel – Vanille – Fleur de sel",
    badge: "Express",
    durationCategory: "Express",
    durationLabel: "3-5 jours",
    defaultDays: 4,
    profile: "Gourmand",
    sweetness: 5,
    sweetnessLabel: "Très gourmand",
    icon: "candy",
    shortDesc: "Du sucre, une casserole et une pincée de sel : un rhum dessert prêt en quelques jours.",
    ingredients: [
      { name: "Rhum ambré", qty: 100, unit: "cl" },
      { name: "Sucre en poudre", qty: 150, unit: "g" },
      { name: "Eau chaude", qty: 10, unit: "cl" },
      { name: "Gousse de vanille fendue", qty: 1, unit: "gousse" },
      { name: "Fleur de sel", qty: 0.5, unit: "c. à café" }
    ],
    steps: [
      "Faites fondre le sucre à sec dans une casserole jusqu'à obtenir un caramel ambré.",
      "Hors du feu, versez l'eau chaude petit à petit en vous écartant : le caramel projette des éclaboussures brûlantes.",
      "Remuez pour obtenir un sirop lisse, puis laissez refroidir complètement.",
      "Versez le sirop froid, la vanille, le sel et le rhum dans le bocal, puis secouez."
    ],
    tip: "N'ajoutez jamais le rhum dans la casserole chaude, ses vapeurs peuvent s'enflammer. Arrêtez le caramel dès qu'il est ambré, trop foncé il devient amer."
  },
  {
    id: "fruits-rouges-vanille",
    title: "Fruits rouges surgelés – Vanille",
    badge: "Rapide",
    durationCategory: "Rapide",
    durationLabel: "1 semaine",
    defaultDays: 7,
    profile: "Fruité",
    sweetness: 3,
    sweetnessLabel: "Acidulé & Rond",
    icon: "cherry",
    shortDesc: "Un simple sachet de fruits rouges surgelés, et une couleur magnifique dès le premier jour.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Mélange de fruits rouges surgelés", qty: 350, unit: "g" },
      { name: "Gousse de vanille fendue", qty: 0.5, unit: "gousse" },
      { name: "Sucre de canne liquide", qty: 7, unit: "cl" }
    ],
    steps: [
      "Versez les fruits encore surgelés dans le bocal.",
      "Ajoutez la vanille fendue et le sucre de canne.",
      "Recouvrez de rhum.",
      "Secouez doucement une fois par jour."
    ],
    tip: "Si votre mélange contient des cerises, vérifiez qu'elles sont dénoyautées. Filtrez au tamis puis au filtre à café pour retenir les petits grains."
  },
  {
    id: "ananas-vanille",
    title: "Ananas – Vanille",
    badge: "Rapide",
    durationCategory: "Rapide",
    durationLabel: "1-2 semaines",
    defaultDays: 10,
    profile: "Fruité",
    sweetness: 4,
    sweetnessLabel: "Classique & Solaire",
    icon: "palmtree",
    shortDesc: "Le rhum arrangé que tout le monde aime, réalisable toute l'année avec de l'ananas frais ou en boîte.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Ananas frais ou en conserve, égoutté", qty: 400, unit: "g" },
      { name: "Gousse de vanille fendue", qty: 1, unit: "gousse" },
      { name: "Sucre de canne liquide", qty: 5, unit: "cl" }
    ],
    steps: [
      "Coupez l'ananas en petits morceaux ; s'il est en boîte, égouttez-le bien.",
      "Mettez-le dans le bocal avec la vanille fendue.",
      "Versez le sucre de canne et le rhum.",
      "Secouez une fois par jour pendant 10 jours environ."
    ],
    tip: "Avec de l'ananas au sirop, divisez le sucre par deux puis ajustez après filtrage."
  },
  {
    id: "mangue-citron-vert",
    title: "Mangue surgelée – Citron vert",
    badge: "Rapide",
    durationCategory: "Rapide",
    durationLabel: "1 semaine",
    defaultDays: 7,
    profile: "Fruité",
    sweetness: 4,
    sweetnessLabel: "Exotique & Frais",
    icon: "citrus",
    shortDesc: "Des dés de mangue surgelés, déjà mûrs et déjà coupés : la version sans effort.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Dés de mangue surgelés", qty: 400, unit: "g" },
      { name: "Citron vert bio (zeste)", qty: 1, unit: "citron" },
      { name: "Sucre de canne liquide", qty: 5, unit: "cl" }
    ],
    steps: [
      "Versez les dés de mangue encore surgelés dans le bocal.",
      "Ajoutez le zeste de citron vert finement prélevé.",
      "Versez le sucre de canne et le rhum.",
      "Secouez doucement une fois par jour."
    ],
    tip: "Retirez le zeste au bout de 3 jours pour éviter l'amertume. La mangue épaissit un peu le rhum : laissez décanter une nuit au frais avant le second filtrage.",
    milestones: [
      { day: 3, label: "Retirer le zeste de citron vert" }
    ]
  },
  {
    id: "citron-gingembre-miel",
    title: "Citron – Gingembre – Miel",
    badge: "Express",
    durationCategory: "Express",
    durationLabel: "4-6 jours",
    defaultDays: 5,
    profile: "Épicé / Corsé",
    sweetness: 3,
    sweetnessLabel: "Piquant & Réconfortant",
    icon: "sun",
    shortDesc: "Les saveurs d'une boisson chaude d'hiver, à servir pur ou allongé d'eau chaude en grog.",
    ingredients: [
      { name: "Rhum blanc ou ambré", qty: 100, unit: "cl" },
      { name: "Citrons jaunes bio (zestes)", qty: 2, unit: "citrons" },
      { name: "Gingembre frais en fines lamelles", qty: 50, unit: "g" },
      { name: "Miel liquide", qty: 5, unit: "c. à soupe" }
    ],
    steps: [
      "Prélevez le zeste des citrons sans la partie blanche.",
      "Pelez et émincez finement le gingembre.",
      "Diluez le miel dans un peu de rhum.",
      "Réunissez le tout dans le bocal, complétez avec le rhum et secouez chaque jour."
    ],
    tip: "Retirez les zestes au 3e jour et laissez le gingembre jusqu'au piquant voulu.",
    milestones: [
      { day: 3, label: "Retirer les zestes de citron" }
    ]
  },
  {
    id: "poire-gingembre",
    title: "Poire – Gingembre",
    badge: "Rapide",
    durationCategory: "Rapide",
    durationLabel: "1 semaine",
    defaultDays: 7,
    profile: "Épicé / Corsé",
    sweetness: 3,
    sweetnessLabel: "Fondant & Piquant",
    icon: "sparkles",
    shortDesc: "Une poire fondante réveillée par le gingembre, avec des fruits frais ou au sirop.",
    ingredients: [
      { name: "Rhum blanc ou ambré", qty: 100, unit: "cl" },
      { name: "Poires mûres ou au sirop, égouttées, en dés", qty: 400, unit: "g" },
      { name: "Gingembre frais en fines lamelles", qty: 30, unit: "g" },
      { name: "Sucre roux", qty: 3, unit: "c. à soupe" }
    ],
    steps: [
      "Coupez les poires en petits dés.",
      "Pelez et émincez le gingembre.",
      "Mettez le tout dans le bocal avec le sucre roux et versez le rhum.",
      "Secouez chaque jour pour dissoudre le sucre."
    ],
    tip: "Goûtez au 4e jour et retirez le gingembre s'il prend le dessus. Avec des poires au sirop, supprimez le sucre roux et ajustez à la fin.",
    milestones: [
      { day: 4, label: "Goûter : retirer le gingembre s'il domine" }
    ]
  },
  {
    id: "carotte-orange-cannelle",
    title: "Carotte – Orange – Cannelle",
    badge: "Express",
    durationCategory: "Express",
    durationLabel: "4-6 jours",
    defaultDays: 5,
    profile: "Épicé / Corsé",
    sweetness: 3,
    sweetnessLabel: "Carrot cake",
    icon: "carrot",
    shortDesc: "Un clin d'œil au carrot cake, étonnamment doux, avec trois ingrédients à petit prix.",
    ingredients: [
      { name: "Rhum ambré", qty: 100, unit: "cl" },
      { name: "Carottes râpées", qty: 200, unit: "g" },
      { name: "Écorce d'orange (non traitée)", qty: 1, unit: "orange" },
      { name: "Bâton de cannelle", qty: 1, unit: "bâton" },
      { name: "Sucre roux", qty: 4, unit: "c. à soupe" }
    ],
    steps: [
      "Pelez et râpez les carottes fraîches, sans utiliser de carottes déjà assaisonnées.",
      "Prélevez l'écorce de l'orange sans la partie blanche.",
      "Réunissez carottes, écorce, cannelle et sucre dans le bocal.",
      "Versez le rhum et secouez une fois par jour."
    ],
    tip: "Retirez les carottes au bout de 3 jours et pressez-les légèrement dans un linge. L'orange et la cannelle terminent l'infusion.",
    milestones: [
      { day: 3, label: "Retirer les carottes" }
    ]
  },
  {
    id: "pomme-verte-menthe",
    title: "Pomme verte – Menthe",
    badge: "Express",
    durationCategory: "Express",
    durationLabel: "3-4 jours",
    defaultDays: 3,
    profile: "Herbacé / Frais",
    sweetness: 2,
    sweetnessLabel: "Sec & Croquant",
    icon: "apple",
    shortDesc: "Vif et désaltérant, avec une pomme acidulée type Granny Smith et quelques brins de menthe.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Pommes Granny Smith en fines lamelles", qty: 3, unit: "pommes" },
      { name: "Branches de menthe fraîche", qty: 3, unit: "branches" },
      { name: "Jus de citron", qty: 2, unit: "cl" },
      { name: "Sucre de canne liquide", qty: 5, unit: "cl" }
    ],
    steps: [
      "Lavez les pommes, gardez la peau et tranchez-les finement.",
      "Arrosez-les aussitôt de jus de citron pour qu'elles ne brunissent pas.",
      "Ajoutez la menthe entière, le sucre de canne et le rhum.",
      "Mélangez doucement une fois par jour."
    ],
    tip: "Retirez la menthe après 24 h. Servez allongé d'eau gazeuse, avec beaucoup de glace.",
    milestones: [
      { day: 1, label: "Retirer la menthe" }
    ]
  },
  {
    id: "orange-thym",
    title: "Orange – Thym",
    badge: "Express",
    durationCategory: "Express",
    durationLabel: "3-5 jours",
    defaultDays: 4,
    profile: "Herbacé / Frais",
    sweetness: 2,
    sweetnessLabel: "Sec & Méditerranéen",
    icon: "leaf",
    shortDesc: "Une orange de tous les jours et un brin de thym, pour un apéritif sec et parfumé.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Oranges non traitées (zestes)", qty: 2, unit: "oranges" },
      { name: "Brins de thym", qty: 3, unit: "brins" },
      { name: "Miel liquide", qty: 3, unit: "c. à soupe" }
    ],
    steps: [
      "Prélevez le zeste des oranges sans la partie blanche.",
      "Diluez le miel dans un peu de rhum.",
      "Ajoutez les zestes et le thym dans le bocal.",
      "Complétez avec le rhum et secouez une fois par jour."
    ],
    tip: "Retirez le thym au 2e jour. Avec du thym séché, une demi-cuillère à café dans un sachet à infusion suffit.",
    milestones: [
      { day: 2, label: "Retirer le thym" }
    ]
  },
  {
    id: "tisane-verveine-menthe-citron",
    title: "Infusion verveine-menthe – Citron",
    badge: "Express",
    durationCategory: "Express",
    durationLabel: "2-3 jours",
    defaultDays: 2,
    profile: "Herbacé / Frais",
    sweetness: 2,
    sweetnessLabel: "Léger & Apaisé",
    icon: "cup-soda",
    shortDesc: "La recette la plus rapide : quelques sachets de tisane, un citron, et c'est prêt en 48 heures.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Sachets d'infusion verveine-menthe", qty: 5, unit: "sachets" },
      { name: "Citron jaune non traité (zeste)", qty: 1, unit: "citron" },
      { name: "Miel liquide", qty: 3, unit: "c. à soupe" }
    ],
    steps: [
      "Diluez le miel dans un peu de rhum et versez-le dans le bocal.",
      "Ajoutez les sachets entiers, sans l'étiquette ni l'agrafe.",
      "Ajoutez le zeste de citron et le reste du rhum.",
      "Mélangez et goûtez après 12 heures."
    ],
    tip: "Retirez les sachets au bout de 24 h sans les presser, pour éviter l'amertume.",
    milestones: [
      { day: 1, label: "Retirer les sachets d'infusion" }
    ]
  },
  {
    id: "orange-cafe-44",
    title: "Le 44 : Orange – Café",
    badge: "Longue",
    durationCategory: "Longue",
    durationLabel: "44 jours",
    defaultDays: 44,
    profile: "Épicé / Corsé",
    sweetness: 4,
    sweetnessLabel: "Traditionnel & Rond",
    icon: "coffee",
    shortDesc: "La recette de grand-mère à retenir par cœur : 1 orange, 44 grains de café, 44 sucres, 44 jours.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Orange entière non traitée", qty: 1, unit: "orange" },
      { name: "Grains de café entiers", qty: 44, unit: "grains" },
      { name: "Morceaux de sucre roux", qty: 44, unit: "morceaux" }
    ],
    steps: [
      "Lavez et séchez soigneusement l'orange, puis piquez-la de petites entailles au couteau.",
      "Enfoncez un grain de café dans chaque entaille, et mettez le surplus dans le bocal.",
      "Déposez l'orange et le sucre dans un bocal à large ouverture.",
      "Versez le rhum jusqu'à recouvrir entièrement l'orange, puis fermez hermétiquement."
    ],
    tip: "L'orange doit rester immergée du début à la fin : calez-la avec un petit poids en verre si elle flotte. Au bout de 44 jours, filtrez et laissez reposer une semaine de plus.",
    milestones: [
      { day: 22, label: "Goûter à mi-parcours" }
    ]
  },
  {
    id: "ananas-vanille-cannelle-tradition",
    title: "Ananas – Vanille – Cannelle, tradition",
    badge: "Longue",
    durationCategory: "Longue",
    durationLabel: "2-3 mois",
    defaultDays: 75,
    profile: "Fruité",
    sweetness: 4,
    sweetnessLabel: "Rond & Fondu",
    icon: "palmtree",
    shortDesc: "Le rhum arrangé tel qu'on le laisse mûrir à La Réunion : le temps fond le fruit et les épices.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Ananas frais (chair en dés)", qty: 450, unit: "g" },
      { name: "Gousse de vanille fendue", qty: 1, unit: "gousse" },
      { name: "Bâton de cannelle", qty: 1, unit: "bâton" },
      { name: "Sucre de canne liquide", qty: 6, unit: "cl" }
    ],
    steps: [
      "Choisissez un ananas bien mûr, pelez-le et retirez le cœur.",
      "Coupez la chair en dés et mettez-les dans le bocal avec la vanille et la cannelle.",
      "Versez le sucre de canne et le rhum en recouvrant bien les fruits.",
      "Rangez à l'abri de la lumière et retournez le bocal une fois par semaine."
    ],
    tip: "Retirez la cannelle au bout de 2 semaines, elle prendrait le dessus sur la durée. Après filtrage, un mois de repos en bouteille l'améliore encore.",
    milestones: [
      { day: 14, label: "Retirer la cannelle" },
      { day: 45, label: "Goûter et ajuster le sucre" }
    ]
  },
  {
    id: "vanille-pure",
    title: "Vanille, tout simplement",
    badge: "Longue",
    durationCategory: "Longue",
    durationLabel: "3 mois",
    defaultDays: 90,
    profile: "Gourmand",
    sweetness: 3,
    sweetnessLabel: "Pur & Profond",
    icon: "flower-2",
    shortDesc: "Trois ingrédients et de la patience : la vanille livre toute sa profondeur après plusieurs semaines.",
    ingredients: [
      { name: "Rhum ambré", qty: 100, unit: "cl" },
      { name: "Gousse de vanille fendue", qty: 3, unit: "gousses" },
      { name: "Sucre de canne liquide", qty: 4, unit: "cl" }
    ],
    steps: [
      "Fendez les gousses en deux et grattez les graines.",
      "Mettez graines et gousses dans la bouteille.",
      "Ajoutez le sucre de canne puis le rhum.",
      "Rangez à l'abri de la lumière et retournez la bouteille une fois par semaine."
    ],
    tip: "Aucun risque de surinfusion : les gousses peuvent rester dans la bouteille. Complétez avec du rhum au fur et à mesure, elles servent plusieurs fois.",
    milestones: [
      { day: 45, label: "Goûter à mi-parcours" }
    ]
  },
  {
    id: "pruneau-vanille",
    title: "Pruneau – Vanille",
    badge: "Longue",
    durationCategory: "Longue",
    durationLabel: "2 mois",
    defaultDays: 60,
    profile: "Gourmand",
    sweetness: 4,
    sweetnessLabel: "Confit & Velouté",
    icon: "grape",
    shortDesc: "Des pruneaux qui gonflent lentement et donnent un rhum sombre, presque sirupeux.",
    ingredients: [
      { name: "Rhum ambré ou vieux", qty: 100, unit: "cl" },
      { name: "Pruneaux dénoyautés", qty: 300, unit: "g" },
      { name: "Gousse de vanille fendue", qty: 1, unit: "gousse" },
      { name: "Zeste d'orange non traitée", qty: 0.5, unit: "orange" }
    ],
    steps: [
      "Coupez les pruneaux en deux.",
      "Mettez-les dans le bocal avec la vanille fendue et le zeste d'orange.",
      "Versez le rhum en laissant de la place, les pruneaux vont gonfler.",
      "Vérifiez le niveau après une semaine et complétez si les fruits dépassent."
    ],
    tip: "Retirez le zeste d'orange au bout de 10 jours. Les pruneaux sucrent beaucoup, n'ajoutez du sirop qu'après avoir goûté. Servez-les ensuite avec une glace.",
    milestones: [
      { day: 10, label: "Retirer le zeste d'orange" },
      { day: 30, label: "Goûter à mi-parcours" }
    ]
  },
  {
    id: "mendiant-fruits-secs",
    title: "Mendiant : Figue – Raisin – Noisette – Amande",
    badge: "Longue",
    durationCategory: "Longue",
    durationLabel: "3 mois",
    defaultDays: 90,
    profile: "Gourmand",
    sweetness: 4,
    sweetnessLabel: "Riche & Boisé",
    icon: "nut",
    shortDesc: "Tout le plateau de fruits secs dans un bocal, à lancer maintenant pour le printemps.",
    ingredients: [
      { name: "Rhum ambré ou vieux", qty: 100, unit: "cl" },
      { name: "Figues séchées coupées en quatre", qty: 120, unit: "g" },
      { name: "Raisins secs blonds et bruns", qty: 100, unit: "g" },
      { name: "Noisettes entières", qty: 60, unit: "g" },
      { name: "Amandes entières", qty: 60, unit: "g" },
      { name: "Bâton de cannelle", qty: 0.5, unit: "bâton" }
    ],
    steps: [
      "Torréfiez noisettes et amandes 10 minutes au four à 170°C, puis laissez refroidir.",
      "Coupez les figues en quatre.",
      "Réunissez tous les ingrédients dans le bocal.",
      "Versez le rhum, et complétez après une semaine quand les fruits ont gonflé."
    ],
    tip: "Retirez la cannelle au bout de 3 semaines. Contient des fruits à coque, pensez à prévenir vos invités.",
    milestones: [
      { day: 7, label: "Vérifier le niveau et compléter en rhum" },
      { day: 21, label: "Retirer la cannelle" }
    ]
  },
  {
    id: "epices-hiver-longue",
    title: "Épices d'hiver – Orange – Vanille",
    badge: "Longue",
    durationCategory: "Longue",
    durationLabel: "1-2 mois",
    defaultDays: 45,
    profile: "Épicé / Corsé",
    sweetness: 3,
    sweetnessLabel: "Chaud & Fondu",
    icon: "sparkles",
    shortDesc: "Des épices entières dosées léger, que le temps arrondit au lieu de les durcir.",
    ingredients: [
      { name: "Rhum ambré", qty: 100, unit: "cl" },
      { name: "Bâton de cannelle", qty: 1, unit: "bâton" },
      { name: "Étoiles de badiane (anis étoilé)", qty: 1, unit: "étoile" },
      { name: "Clous de girofle", qty: 2, unit: "clous" },
      { name: "Gousse de vanille fendue", qty: 1, unit: "gousse" },
      { name: "Zeste d'orange non traitée", qty: 1, unit: "orange" },
      { name: "Sucre roux", qty: 4, unit: "c. à soupe" }
    ],
    steps: [
      "Prélevez le zeste de l'orange sans la partie blanche.",
      "Mettez les épices entières, la vanille et le zeste dans le bocal.",
      "Ajoutez le sucre roux et versez le rhum.",
      "Secouez les premiers jours pour dissoudre le sucre, puis une fois par semaine."
    ],
    tip: "Le girofle et la badiane sortent au bout d'une semaine, le zeste et la cannelle au bout de deux. La vanille reste seule jusqu'à la fin pour lier l'ensemble.",
    milestones: [
      { day: 7, label: "Retirer le girofle et la badiane" },
      { day: 14, label: "Retirer le zeste et la cannelle" }
    ]
  },
  {
    id: "gingembre-miel-longue",
    title: "Gingembre – Miel",
    badge: "Longue",
    durationCategory: "Longue",
    durationLabel: "1 mois",
    defaultDays: 30,
    profile: "Épicé / Corsé",
    sweetness: 3,
    sweetnessLabel: "Piquant & Miellé",
    icon: "flame",
    shortDesc: "Un mois suffit pour passer d'un gingembre agressif à une chaleur ronde et persistante.",
    ingredients: [
      { name: "Rhum blanc ou ambré", qty: 100, unit: "cl" },
      { name: "Gingembre frais en fines lamelles", qty: 80, unit: "g" },
      { name: "Miel liquide", qty: 6, unit: "c. à soupe" },
      { name: "Zeste de citron jaune non traité", qty: 0.5, unit: "citron" }
    ],
    steps: [
      "Pelez le gingembre et coupez-le en fines lamelles.",
      "Diluez le miel dans un peu de rhum.",
      "Réunissez gingembre, zeste et miel dans le bocal, puis complétez avec le rhum.",
      "Retournez le bocal une fois par semaine."
    ],
    tip: "Retirez le zeste au bout d'une semaine. Un léger voile dû au miel est normal, il se dépose après quelques jours de repos.",
    milestones: [
      { day: 7, label: "Retirer le zeste de citron" },
      { day: 20, label: "Goûter : filtrer si c'est assez piquant" }
    ]
  },
  {
    id: "banane-sechee-cacao",
    title: "Banane séchée – Cacao – Vanille",
    badge: "Longue",
    durationCategory: "Longue",
    durationLabel: "1-2 mois",
    defaultDays: 45,
    profile: "Gourmand",
    sweetness: 5,
    sweetnessLabel: "Pâtissier & Dense",
    icon: "banana",
    shortDesc: "La banane séchée concentre le fruit sans troubler le rhum, avec un fond de cacao.",
    ingredients: [
      { name: "Rhum ambré", qty: 100, unit: "cl" },
      { name: "Bananes séchées en lamelles (non frites)", qty: 200, unit: "g" },
      { name: "Grué de cacao", qty: 25, unit: "g" },
      { name: "Gousse de vanille fendue", qty: 1, unit: "gousse" }
    ],
    steps: [
      "Coupez les bananes séchées en morceaux.",
      "Glissez le grué de cacao dans un sachet à infusion.",
      "Mettez le tout dans le bocal avec la vanille fendue.",
      "Versez le rhum et retournez le bocal une fois par semaine."
    ],
    tip: "Retirez le sachet de cacao au bout de 8 jours pour éviter l'amertume. Évitez les chips de banane frites, leur huile rancit.",
    milestones: [
      { day: 8, label: "Retirer le sachet de cacao" }
    ]
  },
  {
    id: "abricot-amande-vanille",
    title: "Abricot sec – Amande – Vanille",
    badge: "Longue",
    durationCategory: "Longue",
    durationLabel: "2 mois",
    defaultDays: 60,
    profile: "Gourmand",
    sweetness: 4,
    sweetnessLabel: "Frangipane",
    icon: "sun",
    shortDesc: "Un souvenir de tarte à l'abricot, avec l'amande grillée en arrière-plan.",
    ingredients: [
      { name: "Rhum blanc ou ambré", qty: 100, unit: "cl" },
      { name: "Abricots secs moelleux", qty: 220, unit: "g" },
      { name: "Amandes entières", qty: 80, unit: "g" },
      { name: "Gousse de vanille fendue", qty: 1, unit: "gousse" },
      { name: "Miel liquide", qty: 2, unit: "c. à soupe" }
    ],
    steps: [
      "Faites griller les amandes 8 minutes à la poêle, à sec, puis concassez-les.",
      "Coupez les abricots en lamelles.",
      "Mettez le tout dans le bocal avec la vanille et le miel.",
      "Versez le rhum et retournez le bocal une fois par semaine."
    ],
    tip: "Utilisez les amandes douces du commerce, jamais des amandes amères ni les noyaux d'abricot, qui sont toxiques. Contient des fruits à coque.",
    milestones: [
      { day: 30, label: "Goûter à mi-parcours" }
    ]
  },
  {
    id: "pomme-sechee-raisin-cannelle",
    title: "Pomme séchée – Raisin – Cannelle",
    badge: "Longue",
    durationCategory: "Longue",
    durationLabel: "1-2 mois",
    defaultDays: 45,
    profile: "Fruité",
    sweetness: 3,
    sweetnessLabel: "Verger d'automne",
    icon: "apple",
    shortDesc: "Des rondelles de pomme séchée qui rendent un goût de compote au four, tout en douceur.",
    ingredients: [
      { name: "Rhum ambré", qty: 100, unit: "cl" },
      { name: "Pommes séchées en rondelles", qty: 120, unit: "g" },
      { name: "Raisins secs blonds et bruns", qty: 100, unit: "g" },
      { name: "Bâton de cannelle", qty: 1, unit: "bâton" },
      { name: "Sucre roux", qty: 2, unit: "c. à soupe" }
    ],
    steps: [
      "Coupez les rondelles de pomme en morceaux.",
      "Mettez-les dans le bocal avec les raisins, la cannelle et le sucre.",
      "Versez le rhum en laissant de la place, les fruits vont gonfler.",
      "Retournez le bocal une fois par semaine."
    ],
    tip: "Retirez la cannelle au bout de 2 semaines et vérifiez que les fruits sont toujours recouverts.",
    milestones: [
      { day: 7, label: "Vérifier le niveau et compléter en rhum" },
      { day: 14, label: "Retirer la cannelle" }
    ]
  },
  {
    id: "mangue-sechee-passion",
    title: "Mangue séchée – Fruit de la passion",
    badge: "Longue",
    durationCategory: "Longue",
    durationLabel: "1-2 mois",
    defaultDays: 45,
    profile: "Fruité",
    sweetness: 4,
    sweetnessLabel: "Tropical & Concentré",
    icon: "palmtree",
    shortDesc: "La mangue séchée apporte un fruit intense et confit, la passion garde l'ensemble bien vif.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Mangue séchée en lamelles", qty: 180, unit: "g" },
      { name: "Fruits de la passion (pulpe)", qty: 4, unit: "fruits" },
      { name: "Gousse de vanille fendue", qty: 0.5, unit: "gousse" },
      { name: "Sucre de canne liquide", qty: 4, unit: "cl" }
    ],
    steps: [
      "Coupez la mangue séchée en petits morceaux.",
      "Ajoutez la pulpe des fruits de la passion et la vanille fendue.",
      "Versez le sucre de canne et le rhum.",
      "Retournez le bocal une fois par semaine."
    ],
    tip: "Choisissez une mangue séchée sans sucre ajouté si possible. Goûtez au bout de 3 semaines avant de rajouter du sirop.",
    milestones: [
      { day: 21, label: "Goûter et ajuster le sucre" }
    ]
  },
  {
    id: "laurier-orange-miel",
    title: "Laurier – Orange – Miel",
    badge: "Longue",
    durationCategory: "Longue",
    durationLabel: "1 mois",
    defaultDays: 30,
    profile: "Herbacé / Frais",
    sweetness: 3,
    sweetnessLabel: "Sec & Aromatique",
    icon: "leaf",
    shortDesc: "Une feuille de cuisine inattendue dans un rhum : boisé, légèrement camphré et original.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Feuilles de laurier-sauce séchées", qty: 4, unit: "feuilles" },
      { name: "Zeste d'orange non traitée", qty: 1, unit: "orange" },
      { name: "Miel liquide", qty: 4, unit: "c. à soupe" }
    ],
    steps: [
      "Prélevez le zeste de l'orange sans la partie blanche.",
      "Diluez le miel dans un peu de rhum.",
      "Mettez le laurier, le zeste et le miel dans le bocal.",
      "Complétez avec le rhum et retournez le bocal une fois par semaine."
    ],
    tip: "Achetez le laurier au rayon épices : le laurier-rose et le laurier-cerise des jardins sont toxiques. Retirez feuilles et zeste au bout de 10 jours, puis laissez le miel et le rhum se fondre.",
    milestones: [
      { day: 10, label: "Retirer le laurier et le zeste" }
    ]
  },
  {
    id: "fraise-banane-vanille",
    title: "Fraise – Banane – Vanille",
    badge: "Nouveauté",
    durationCategory: "Rapide",
    durationLabel: "1 semaine",
    defaultDays: 7,
    profile: "Gourmand",
    sweetness: 4,
    sweetnessLabel: "Smoothie & Doux",
    icon: "banana",
    shortDesc: "L'accord d'enfance par excellence : la fraise apporte le fruit, la banane le moelleux, la vanille fait le lien.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Fraises fraîches ou surgelées", qty: 250, unit: "g" },
      { name: "Bananes bien mûres en rondelles", qty: 2, unit: "bananes" },
      { name: "Gousse de vanille fendue", qty: 1, unit: "gousse" },
      { name: "Sucre de canne liquide", qty: 5, unit: "cl" }
    ],
    steps: [
      "Équeutez et coupez les fraises en deux ; surgelées, mettez-les directement dans le bocal.",
      "Pelez les bananes, coupez-les en rondelles et ajoutez-les avec la vanille fendue et grattée.",
      "Versez aussitôt le sucre de canne et le rhum, les fruits doivent être entièrement recouverts.",
      "Secouez doucement une fois par jour."
    ],
    tip: "Retirez les fraises au 5e jour si elles sont devenues blanches, elles ont tout donné. La banane trouble le rhum : filtrez sans presser, laissez reposer une nuit au frais, puis filtrez à nouveau.",
    milestones: [
      { day: 5, label: "Retirer les fraises si elles sont blanches" }
    ]
  },
  {
    id: "poire-vanille",
    title: "Poire – Vanille",
    badge: "Nouveauté",
    durationCategory: "Rapide",
    durationLabel: "1-2 semaines",
    defaultDays: 10,
    profile: "Fruité",
    sweetness: 4,
    sweetnessLabel: "Fondant & Rond",
    icon: "sparkles",
    shortDesc: "Une poire bien mûre et une belle gousse de vanille : simple, rond, et facile à refaire toute l'année.",
    ingredients: [
      { name: "Rhum blanc ou ambré", qty: 100, unit: "cl" },
      { name: "Poires bien mûres ou au sirop, en dés", qty: 450, unit: "g" },
      { name: "Gousse de vanille fendue", qty: 1, unit: "gousse" },
      { name: "Sucre de canne liquide", qty: 5, unit: "cl" }
    ],
    steps: [
      "Pelez les poires, retirez le cœur et coupez-les en petits dés.",
      "Mettez-les dans le bocal avec la vanille fendue et grattée.",
      "Versez aussitôt le sucre de canne et le rhum pour que la poire ne brunisse pas.",
      "Secouez doucement une fois par jour."
    ],
    tip: "Choisissez des poires parfumées, type Williams ou Conférence. Avec des poires au sirop, égouttez-les et supprimez le sucre, puis ajustez après filtrage.",
    milestones: [
      { day: 6, label: "Goûter et ajuster le sucre" }
    ]
  },
  {
    id: "banane-kiwi-vanille",
    title: "Banane – Kiwi – Vanille",
    badge: "Nouveauté",
    durationCategory: "Rapide",
    durationLabel: "1 semaine",
    defaultDays: 7,
    profile: "Fruité",
    sweetness: 4,
    sweetnessLabel: "Doux & Acidulé",
    icon: "banana",
    shortDesc: "Le moelleux de la banane réveillé par l'acidité du kiwi, avec la vanille pour arrondir l'ensemble.",
    ingredients: [
      { name: "Rhum blanc agricole", qty: 100, unit: "cl" },
      { name: "Bananes bien mûres en rondelles", qty: 2, unit: "bananes" },
      { name: "Kiwis bien mûrs en rondelles", qty: 3, unit: "kiwis" },
      { name: "Gousse de vanille fendue", qty: 1, unit: "gousse" },
      { name: "Sucre de canne liquide", qty: 6, unit: "cl" }
    ],
    steps: [
      "Pelez les bananes et les kiwis, puis coupez-les en rondelles épaisses pour qu'elles se tiennent.",
      "Mettez les fruits dans le bocal avec la vanille fendue et grattée.",
      "Versez aussitôt le sucre de canne et le rhum, les fruits doivent être entièrement recouverts.",
      "Secouez doucement une fois par jour, sans écraser les fruits."
    ],
    tip: "Goûtez au 4e jour et retirez le kiwi s'il devient trop acide ou amer, la banane et la vanille peuvent continuer. Filtrez sans presser, laissez reposer une nuit au frais, puis filtrez à nouveau : la banane trouble le rhum.",
    milestones: [
      { day: 4, label: "Goûter : retirer le kiwi s'il devient acide ou amer" }
    ]
  }
];
