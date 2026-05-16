export interface MealItem {
  name: string;
  quantity: string;
  recipeId?: number;
}

export interface MealOption {
  items: MealItem[];
}

export interface DayPlan {
  day: number;
  weekday: string;
  meals: {
    colazione: MealOption[];
    spuntino1: MealOption[];
    pranzo: MealOption[];
    spuntino2: MealOption[];
    cena: MealOption[];
  };
  oilLimit: string;
  sugarLimit?: string;
}

export interface Recipe {
  id: number;
  name: string;
  ingredients: { name: string; quantity: string }[];
  preparation?: string;
}

export interface UserDiet {
  userName: string;
  days: DayPlan[];
  recipes: Recipe[];
  shoppingList?: { category: string; items: { name: string; quantity: string }[] }[];
}

export const diets: Record<string, UserDiet> = {
  daniela: {
    userName: "Daniela Franciosi",
    days: [
      {
        day: 1,
        weekday: "Lunedì",
        meals: {
          colazione: [
            { items: [{ name: "Ricotta vaccina", quantity: "80 g" }] },
            { items: [{ name: "Sgombro al naturale", quantity: "80 g" }] },
            { items: [{ name: "Hummus di ceci", quantity: "85 g" }] },
            { items: [{ name: "Crescenza light", quantity: "70 g" }] },
            { items: [
              { name: "Cioccolato fondente", quantity: "15 g" },
              { name: "Pane di frumento tostato", quantity: "30 g" }
            ]},
            { items: [{ name: "Spezzafame mela e noci", quantity: "90 g", recipeId: 1 }] },
            { items: [{ name: "Gelato alla frutta", quantity: "60 g" }] },
            { items: [{ name: "Frullato di frutta con acqua", quantity: "60 g", recipeId: 2 }] },
            { items: [{ name: "Gallette di riso", quantity: "25 g" }] },
            { items: [{ name: "Corn flakes classici", quantity: "20 g" }] },
            { items: [{ name: "All bran bastoncini", quantity: "30 g" }] },
          ],
          spuntino1: [
            { items: [{ name: "Mele", quantity: "150 g" }] },
            { items: [{ name: "Arachidi in guscio", quantity: "15 g" }] },
            { items: [{ name: "More", quantity: "225 g" }] },
            { items: [{ name: "Macedonia di anguria", quantity: "160 g", recipeId: 3 }] },
          ],
          pranzo: [
            { items: [
              { name: "Carne bianca magra", quantity: "150 g", recipeId: 4 },
              { name: "Biete lessate", quantity: "200 g" },
              { name: "Pane integrale", quantity: "30 g" },
              { name: "Fragole", quantity: "150 g" }
            ]},
            { items: [{ name: "Bresaola", quantity: "145 g" }] },
            { items: [{ name: "Seppie in umido", quantity: "160 g", recipeId: 5 }] },
            { items: [{ name: "Dentice ai ferri", quantity: "150 g", recipeId: 6 }] },
            { items: [{ name: "Insalata di pomodori", quantity: "195 g" }] },
            { items: [{ name: "Purea di zucchine e carote", quantity: "45 g", recipeId: 7 }] },
            { items: [{ name: "Contorno verde dell'orto", quantity: "150 g" }] },
            { items: [{ name: "Pane ai cereali", quantity: "35 g" }] },
            { items: [{ name: "Pane a fette integrale", quantity: "30 g" }] },
            { items: [{ name: "Crostino con farina integrale", quantity: "15 g" }] },
            { items: [{ name: "Mandorle", quantity: "5 g" }] },
            { items: [{ name: "Mirtilli", quantity: "165 g" }] },
            { items: [{ name: "Macedonia di ananas", quantity: "100 g", recipeId: 8 }] },
          ],
          spuntino2: [
            { items: [{ name: "Yogurt p.s. alla frutta", quantity: "125 g" }] },
            { items: [{ name: "Latte intero macch. e zucc.", quantity: "135 g", recipeId: 9 }] },
            { items: [{ name: "Latte scr. e corn flakes int.", quantity: "115 g", recipeId: 10 }] },
            { items: [{ name: "Yogurt scr. ananas e pesca", quantity: "155 g" }] },
          ],
          cena: [
            { items: [
              { name: "Risotto alle zucchine", quantity: "60 g", recipeId: 11 },
              { name: "Indivia belga in insalata", quantity: "100 g", recipeId: 15 }
            ]},
            { items: [{ name: "Pastina in brodo di carne", quantity: "60 g", recipeId: 12 }] },
            { items: [{ name: "Zuppa di lenticchie", quantity: "55 g", recipeId: 13 }] },
            { items: [{ name: "Tortellini p.crudo con sugo", quantity: "60 g", recipeId: 14 }] },
            { items: [{ name: "Erbette lessate", quantity: "100 g", recipeId: 16 }] },
            { items: [{ name: "Purea di zucchine e patate", quantity: "65 g", recipeId: 17 }] },
            { items: [{ name: "Contorno grigliato", quantity: "75 g" }] },
          ],
        },
        oilLimit: "15 g",
      },
      {
        day: 2,
        weekday: "Martedì",
        meals: {
          colazione: [
            { items: [{ name: "Latte di soia", quantity: "150 g" }] },
            { items: [{ name: "Yogurt scr. bianco", quantity: "115 g" }] },
            { items: [{ name: "Yogurt p.s. bianco-f.lattici", quantity: "75 g" }] },
            { items: [{ name: "Succo di mela non zucch.", quantity: "120 g" }] },
            { items: [{ name: "Biscotti d'avena", quantity: "20 g" }] },
            { items: [{ name: "Fette bisc. con orzo e avena", quantity: "15 g" }] },
            { items: [{ name: "Muesli", quantity: "15 g" }] },
            { items: [{ name: "Biscotti secchi", quantity: "15 g" }] },
          ],
          spuntino1: [
            { items: [{ name: "Fragole", quantity: "150 g" }] },
            { items: [{ name: "Arachidi in guscio", quantity: "5 g" }] },
            { items: [{ name: "Mirtilli", quantity: "165 g" }] },
            { items: [{ name: "Macedonia di ananas", quantity: "100 g", recipeId: 1 }] },
          ],
          pranzo: [
            { items: [
              { name: "Caprino fresco", quantity: "100 g" },
              { name: "Insalata di verdure", quantity: "100 g", recipeId: 2 },
              { name: "Pane integrale", quantity: "30 g" }
            ]},
            { items: [{ name: "Sgombro al naturale", quantity: "90 g" }] },
            { items: [{ name: "Hummus di ceci", quantity: "100 g" }] },
            { items: [{ name: "Formaggio magro a fiocchi", quantity: "120 g" }] },
            { items: [{ name: "Cavolfiore lessato", quantity: "100 g", recipeId: 3 }] },
            { items: [{ name: "Purea di zucchine e carote", quantity: "35 g", recipeId: 4 }] },
            { items: [{ name: "Contorno verde dell'orto", quantity: "110 g" }] },
            { items: [{ name: "Pane ai cereali", quantity: "35 g" }] },
            { items: [{ name: "Pane a fette integrale", quantity: "30 g" }] },
            { items: [{ name: "Crostino con farina integrale", quantity: "15 g" }] },
          ],
          spuntino2: [
            { items: [{ name: "Prugne o susine", quantity: "150 g" }] },
            { items: [{ name: "Mandorle", quantity: "10 g" }] },
            { items: [{ name: "More", quantity: "180 g" }] },
            { items: [{ name: "Macedonia di anguria", quantity: "125 g", recipeId: 5 }] },
          ],
          cena: [
            { items: [
              { name: "Orata al forno", quantity: "200 g", recipeId: 6 },
              { name: "Zucchine cotte", quantity: "200 g" },
              { name: "Pane integrale", quantity: "30 g" },
              { name: "Melone", quantity: "150 g" }
            ]},
            { items: [{ name: "Scampi in umido", quantity: "270 g", recipeId: 7 }] },
            { items: [{ name: "Salmone ai ferri e limone", quantity: "180 g", recipeId: 8 }] },
            { items: [{ name: "Uova con zucchine", quantity: "190 g", recipeId: 9 }] },
            { items: [{ name: "Insalata di cicoria", quantity: "225 g" }] },
            { items: [{ name: "Purea di zucchine e patate", quantity: "25 g", recipeId: 10 }] },
            { items: [{ name: "Contorno grigliato", quantity: "30 g" }] },
            { items: [{ name: "Pane a fette bianco", quantity: "25 g" }] },
            { items: [{ name: "Granetti integrali", quantity: "15 g" }] },
            { items: [{ name: "Gallette di riso", quantity: "20 g" }] },
            { items: [{ name: "Pistacchi", quantity: "10 g" }] },
            { items: [{ name: "Lamponi", quantity: "145 g" }] },
            { items: [{ name: "Macedonia estiva", quantity: "75 g", recipeId: 11 }] },
          ],
        },
        oilLimit: "15 g",
      },
      {
        day: 3,
        weekday: "Mercoledì",
        meals: {
          colazione: [
            { items: [{ name: "Ricotta vaccina", quantity: "80 g" }] },
            { items: [{ name: "Spezzafame mela e noci", quantity: "90 g", recipeId: 1 }] },
          ],
          spuntino1: [
            { items: [{ name: "Ciliegie", quantity: "150 g" }] },
            { items: [{ name: "Macedonia di ananas", quantity: "140 g", recipeId: 3 }] },
          ],
          pranzo: [
            { items: [
              { name: "Cous cous ai piselli", quantity: "60 g", recipeId: 4 },
              { name: "Verdure crude miste", quantity: "100 g", recipeId: 8 }
            ]},
          ],
          spuntino2: [
            { items: [{ name: "Yogurt p.s. alla frutta", quantity: "125 g" }] },
          ],
          cena: [
            { items: [
              { name: "Fesa di maiale ai ferri", quantity: "150 g", recipeId: 12 },
              { name: "Funghi champignons in padella", quantity: "200 g", recipeId: 15 },
              { name: "Kiwi", quantity: "150 g" }
            ]},
          ],
        },
        oilLimit: "15 g",
      },
      {
        day: 4,
        weekday: "Giovedì",
        meals: {
          colazione: [
            { items: [{ name: "Latte di soia", quantity: "150 g" }] },
          ],
          spuntino1: [
            { items: [{ name: "Fragole", quantity: "150 g" }] },
          ],
          pranzo: [
            { items: [
              { name: "Mozzarella", quantity: "125 g" },
              { name: "Mele", quantity: "150 g" },
              { name: "Finocchi crudi", quantity: "200 g" }
            ]},
          ],
          spuntino2: [
            { items: [{ name: "Prugne o susine", quantity: "150 g" }] },
          ],
          cena: [
            { items: [
              { name: "Insalata di farro alle verdure", quantity: "60 g", recipeId: 7 },
              { name: "Cicoria lessata", quantity: "200 g" }
            ]},
          ],
        },
        oilLimit: "15 g",
      },
      {
        day: 5,
        weekday: "Venerdì",
        meals: {
          colazione: [
            { items: [{ name: "Ricotta vaccina", quantity: "80 g" }] },
          ],
          spuntino1: [
            { items: [{ name: "Mele", quantity: "150 g" }] },
          ],
          pranzo: [
            { items: [
              { name: "Salmone affumicato", quantity: "100 g" },
              { name: "Verdure crude", quantity: "100 g", recipeId: 5 }
            ]},
          ],
          spuntino2: [
            { items: [{ name: "Yogurt p.s. alla frutta", quantity: "125 g" }] },
          ],
          cena: [
            { items: [
              { name: "Uovo sodo", quantity: "120 g" },
              { name: "Biete lessate", quantity: "200 g" },
              { name: "Kiwi", quantity: "150 g" }
            ]},
          ],
        },
        oilLimit: "15 g",
      },
      {
        day: 6,
        weekday: "Sabato",
        meals: {
          colazione: [
            { items: [{ name: "Porridge al cioccolato", quantity: "100 g", recipeId: 1 }] },
          ],
          spuntino1: [
            { items: [{ name: "Fragole", quantity: "150 g" }] },
          ],
          pranzo: [
            { items: [
              { name: "Petto di tacchino ai ferri", quantity: "150 g" },
              { name: "Carciofi in padella", quantity: "200 g" },
              { name: "Pesche", quantity: "150 g" }
            ]},
          ],
          spuntino2: [
            { items: [{ name: "Mele", quantity: "150 g" }] },
          ],
          cena: [
            { items: [
              { name: "Pizza margherita", quantity: "250 g" }
            ]},
          ],
        },
        oilLimit: "10 g",
      },
      {
        day: 8,
        weekday: "Lunedì",
        meals: {
          colazione: [{ items: [{ name: "Ricotta vaccina", quantity: "80 g" }] }],
          spuntino1: [{ items: [{ name: "Mele", quantity: "150 g" }] }],
          pranzo: [{ items: [{ name: "Prosciutto crudo magro", quantity: "100 g" }, { name: "Cicoria lessata", quantity: "200 g" }] }],
          spuntino2: [{ items: [{ name: "Yogurt p.s. alla frutta", quantity: "125 g" }] }],
          cena: [{ items: [{ name: "Minestrone di verdure bio", quantity: "200 g" }, { name: "Valerianella", quantity: "100 g" }] }],
        },
        oilLimit: "15 g",
      },
      {
        day: 9,
        weekday: "Martedì",
        meals: {
          colazione: [{ items: [{ name: "Latte di soia", quantity: "150 g" }] }],
          spuntino1: [{ items: [{ name: "Fragole", quantity: "150 g" }] }],
          pranzo: [{ items: [{ name: "Formaggio magro a fiocchi", quantity: "100 g" }, { name: "Insalata di pomodori e lattuga", quantity: "150 g" }] }],
          spuntino2: [{ items: [{ name: "Prugne o susine", quantity: "150 g" }] }],
          cena: [{ items: [{ name: "Hamburger di manzo ai ferri", quantity: "150 g" }, { name: "Asparagi olio e limone", quantity: "200 g", recipeId: 7 }] }],
        },
        oilLimit: "15 g",
      },
      {
        day: 10,
        weekday: "Mercoledì",
        meals: {
          colazione: [{ items: [{ name: "Ricotta vaccina", quantity: "80 g" }] }],
          spuntino1: [{ items: [{ name: "Noci", quantity: "20 g" }] }],
          pranzo: [{ items: [{ name: "Affettato di fesa di tacchino", quantity: "Q.B." }, { name: "Verdure crude", quantity: "100 g" }] }],
          spuntino2: [{ items: [{ name: "Yogurt p.s. alla frutta", quantity: "125 g" }] }],
          cena: [{ items: [{ name: "Spaghetti aglio, olio e peperoncino", quantity: "60 g" }, { name: "Zucchine cotte", quantity: "200 g" }] }],
        },
        oilLimit: "15 g",
      },
      {
        day: 11,
        weekday: "Giovedì",
        meals: {
          colazione: [{ items: [{ name: "Latte di soia", quantity: "150 g" }] }],
          spuntino1: [{ items: [{ name: "Fragole", quantity: "150 g" }] }],
          pranzo: [{ items: [{ name: "Tonno sott'olio sgocciolato", quantity: "100 g" }, { name: "Ceci in scatola scolati", quantity: "100 g" }] }],
          spuntino2: [{ items: [{ name: "Prugne o susine", quantity: "150 g" }] }],
          cena: [{ items: [{ name: "Coscia di coniglio ai ferri", quantity: "200 g" }, { name: "Biete lessate", quantity: "200 g" }] }],
        },
        oilLimit: "15 g",
      },
      {
        day: 12,
        weekday: "Venerdì",
        meals: {
          colazione: [{ items: [{ name: "Ricotta vaccina", quantity: "80 g" }] }],
          spuntino1: [{ items: [{ name: "Mele", quantity: "150 g" }] }],
          pranzo: [{ items: [{ name: "Insalata di orzo salmone e avocado", quantity: "80 g", recipeId: 4 }] }],
          spuntino2: [{ items: [{ name: "Yogurt p.s. alla frutta", quantity: "125 g" }] }],
          cena: [{ items: [{ name: "Uova in camicia", quantity: "120 g" }, { name: "Zucchine cotte", quantity: "200 g" }] }],
        },
        oilLimit: "15 g",
      },
      {
        day: 13,
        weekday: "Sabato",
        meals: {
          colazione: [{ items: [{ name: "Porridge con mela uvetta e mandorle", quantity: "100 g", recipeId: 1 }] }],
          spuntino1: [{ items: [{ name: "Fragole", quantity: "150 g" }] }],
          pranzo: [{ items: [{ name: "Sgombro sott'olio", quantity: "100 g" }, { name: "Coppa di ortaggi", quantity: "100 g", recipeId: 4 }] }],
          spuntino2: [{ items: [{ name: "Mele", quantity: "150 g" }] }],
          cena: [{ items: [{ name: "Pizza margherita", quantity: "250 g" }] }],
        },
        oilLimit: "10 g",
      },
      {
        day: 14,
        weekday: "Domenica",
        meals: {
          colazione: [{ items: [{ name: "Ricotta vaccina", quantity: "80 g" }] }],
          spuntino1: [{ items: [{ name: "Fragole", quantity: "150 g" }] }],
          pranzo: [{ items: [{ name: "Ravioli di carne burro e salvia", quantity: "100 g", recipeId: 2 }, { name: "Radicchio ai ferri", quantity: "200 g", recipeId: 6 }] }],
          spuntino2: [{ items: [{ name: "Mele", quantity: "150 g" }] }],
          cena: [{ items: [{ name: "Platessa alla pizzaiola", quantity: "200 g", recipeId: 10 }, { name: "Valerianella", quantity: "100 g" }] }],
        },
        oilLimit: "20 g",
      },
    ],
    recipes: [
      {
        id: 1,
        name: "Spezzafame mela e noci",
        ingredients: [
          { name: "Mele (senza buccia)", quantity: "90 g" },
          { name: "Gherigli di noce", quantity: "Q.B." },
          { name: "Succo di limone", quantity: "Q.B." },
          { name: "Cannella in polvere", quantity: "Q.B." },
        ]
      },
      {
        id: 2,
        name: "Frullato di frutta con acqua",
        ingredients: [
          { name: "Mele (senza buccia)", quantity: "60 g" },
          { name: "Banane", quantity: "35 g" },
          { name: "Pere (senza buccia)", quantity: "30 g" },
          { name: "Kiwi", quantity: "30 g" },
        ]
      },
      {
        id: 3,
        name: "Macedonia di anguria",
        ingredients: [
          { name: "Anguria", quantity: "160 g" },
          { name: "Mele (senza buccia)", quantity: "50 g" },
          { name: "Pere (senza buccia)", quantity: "50 g" },
          { name: "Pesche (senza buccia)", quantity: "50 g" },
          { name: "Succo di limone", quantity: "10 g" },
        ]
      },
      {
        id: 4,
        name: "Carne bianca magra",
        ingredients: [
          { name: "Petto di pollo", quantity: "150 g" },
          { name: "Olio extravergine di oliva", quantity: "(*)" },
        ]
      },
      {
        id: 5,
        name: "Seppie in umido",
        ingredients: [
          { name: "Seppie", quantity: "160 g" },
          { name: "Aglio fresco", quantity: "Q.B." },
          { name: "Vino da cucina", quantity: "15 g" },
          { name: "Pomodori pelati", quantity: "95 g" },
          { name: "Prezzemolo", quantity: "Q.B." },
          { name: "Olio extravergine di oliva", quantity: "(*)" },
        ],
        preparation: "Dopo aver pulito e lavato bene le seppie farle cuocere in abbondante acqua bollente per qualche minuto. Sgocciolarle e asciugarle. Disporre in un tegame uno spicchio di aglio, un un goccio di olio di oliva, le seppie e alcuni cucchiai di acqua. Sale e pepe se permessi. Mescolare bene e dopo 4-5 minuti aggiungere il vino bianco. Farlo evaporare ed unire i pomodori pelati. Lasciar cuocere a fuoco moderato per un'ora circa."
      },
      {
        id: 6,
        name: "Orata al forno",
        ingredients: [
          { name: "Orata", quantity: "200 g" },
          { name: "Olio extravergine di oliva", quantity: "(*)" },
        ],
        preparation: "Pulire e lavare l'orata, dopodiché disporla in una teglia ricoperta con carta da forno e aggiungere un goccio di olio di oliva con due bicchieri di acqua. Infornare e cuocere per circa 30-40 minuti."
      },
      {
        id: 7,
        name: "Scampi in umido",
        ingredients: [
          { name: "Scampi", quantity: "270 g" },
          { name: "Prezzemolo", quantity: "Q.B." },
          { name: "Olio extravergine di oliva", quantity: "(*)" },
        ],
        preparation: "Pulire accuratamente gli scampi, sgusciarli e disporli in una padella antiaderente con un goccio di olio extra vergine di oliva e un pizzico di sale. Lasciarli scottare quindi versare del vino e a cottura ultimata cospargere del prezzemolo tritato. P.S. Non è necessario sgusciare gli scampi, è possibile anche cuocerli con tutto il guscio."
      },
      {
        id: 8,
        name: "Salmone ai ferri e limone",
        ingredients: [
          { name: "Salmone", quantity: "180 g" },
          { name: "Succo di limone", quantity: "10 g" },
        ]
      },
      {
        id: 9,
        name: "Uova con zucchine",
        ingredients: [
          { name: "Uovo intero", quantity: "190 g" },
          { name: "Zucchine verdi", quantity: "95 g" },
          { name: "Parmigiano", quantity: "(*)" },
          { name: "Prezzemolo", quantity: "Q.B." },
        ]
      },
      {
        id: 10,
        name: "Purea di zucchine e patate",
        ingredients: [
          { name: "Zucchine verdi", quantity: "25 g" },
          { name: "Patate", quantity: "15 g" },
          { name: "Olio extravergine di oliva", quantity: "(*)" },
        ],
        preparation: "Cuocere le zucchine e le patate in abbondante acqua calda. A cottura terminata passare il tutto al setaccio e condire con un goccio di olio di oliva."
      },
      {
        id: 12,
        name: "Fesa di maiale ai ferri",
        ingredients: [
          { name: "Fesa di maiale", quantity: "150 g" },
          { name: "Olio extravergine di oliva", quantity: "(*)" }
        ]
      },
      {
        id: 13,
        name: "Coscia di agnello con aromi",
        ingredients: [
          { name: "Coscia di agnello", quantity: "195 g" },
          { name: "Succo di limone", quantity: "10 g" },
          { name: "Timo essiccato", quantity: "Q.B." },
          { name: "Rosmarino", quantity: "Q.B." },
          { name: "Alloro", quantity: "Q.B." },
          { name: "Olio extravergine di oliva", quantity: "(*)" }
        ]
      },
      {
        id: 14,
        name: "Coscia di pollo alla salvia",
        ingredients: [
          { name: "Coscia di pollo", quantity: "160 g" },
          { name: "Burro", quantity: "(*)" },
          { name: "Salvia", quantity: "Q.B." },
          { name: "Vino da cucina", quantity: "15 g" }
        ],
        preparation: "Disporre il pollo in un tegame antiaderente con una noce di burro e una spruzzata di vino bianco secco. Aggiungere alcune foglie di salvia fresca e alcuni cucchiai di acqua. Continuare la cottura a fuoco moderato."
      },
      {
        id: 15,
        name: "Funghi champignons in padella",
        ingredients: [
          { name: "Funghi champignons", quantity: "200 g" },
          { name: "Olio extravergine di oliva", quantity: "(*)" }
        ]
      },
      {
        id: 16,
        name: "Insalata di rucola",
        ingredients: [
          { name: "Rucola", quantity: "200 g" },
          { name: "Olio extravergine di oliva", quantity: "(*)" }
        ]
      },
      {
        id: 17,
        name: "Purea di zucchine e patate (bis)",
        ingredients: [
          { name: "Zucchine verdi", quantity: "150 g" },
          { name: "Patate", quantity: "75 g" },
          { name: "Olio extravergine di oliva", quantity: "(*)" }
        ],
        preparation: "Cuocere le zucchine e le patate in abbondante acqua calda. A cottura terminata passare il tutto al setaccio e condire con un goccio di olio di oliva."
      },
    ],
    shoppingList: [
      {
        category: "Pane e Cereali",
        items: [
          { name: "Fiocchi d'avena", quantity: "25 g" },
          { name: "Pane integrale", quantity: "150 g" },
          { name: "Pasta alimentare", quantity: "60 g" },
          { name: "Riso brillato", quantity: "60 g" }
        ]
      },
      {
        category: "Frutta e Verdura",
        items: [
          { name: "Fragole", quantity: "750 g" },
          { name: "Mele", quantity: "750 g" },
          { name: "Bieta", quantity: "400 g" },
          { name: "Zucchine", quantity: "310 g" }
        ]
      },
      {
        category: "Carne e Pesce",
        items: [
          { name: "Petto di pollo/tacchino", quantity: "300 g" },
          { name: "Orata", quantity: "200 g" },
          { name: "Salmone", quantity: "80 g" }
        ]
      }
    ]
  },
  paolo: {
    userName: "Paolo Monaldi",
    days: [
      {
        day: 1,
        weekday: "Lunedì",
        meals: {
          colazione: [
            { items: [{ name: "Ricotta vaccina", quantity: "80 g" }] },
            { items: [{ name: "Sgombro al naturale", quantity: "80 g" }] },
            { items: [{ name: "Hummus di ceci", quantity: "85 g" }] },
            { items: [{ name: "Crescenza light", quantity: "70 g" }] },
            { items: [
              { name: "Cioccolato fondente", quantity: "20 g" },
              { name: "Pane di frumento tostato", quantity: "40 g" }
            ]},
            { items: [{ name: "Spezzafame mela e noci", quantity: "120 g", recipeId: 1 }] },
            { items: [{ name: "Gelato alla frutta", quantity: "80 g" }] },
            { items: [{ name: "Frullato di frutta con acqua", quantity: "80 g", recipeId: 2 }] },
            { items: [{ name: "Gallette di riso", quantity: "30 g" }] },
            { items: [{ name: "Corn flakes classici", quantity: "30 g" }] },
            { items: [{ name: "All bran bastoncini", quantity: "40 g" }] },
          ],
          spuntino1: [
            { items: [{ name: "Banane", quantity: "150 g" }] },
            { items: [{ name: "Arachidi in guscio", quantity: "15 g" }] },
            { items: [{ name: "More", quantity: "275 g" }] },
            { items: [{ name: "Macedonia estiva", quantity: "150 g", recipeId: 3 }] },
          ],
          pranzo: [
            { items: [
              { name: "Carne bianca magra", quantity: "200 g", recipeId: 4 },
              { name: "Biete lessate", quantity: "200 g" },
              { name: "Pane integrale", quantity: "40 g" },
              { name: "Fragole", quantity: "150 g" }
            ]},
            { items: [{ name: "Bresaola", quantity: "190 g" }] },
            { items: [{ name: "Seppie in umido", quantity: "215 g", recipeId: 5 }] },
            { items: [{ name: "Dentice ai ferri", quantity: "200 g", recipeId: 6 }] },
            { items: [{ name: "Insalata di pomodori", quantity: "195 g" }] },
            { items: [{ name: "Purea di zucchine e carote", quantity: "45 g", recipeId: 7 }] },
            { items: [{ name: "Contorno verde dell'orto", quantity: "150 g" }] },
            { items: [{ name: "Pane ai cereali", quantity: "45 g" }] },
            { items: [{ name: "Pane a fette integrale", quantity: "40 g" }] },
            { items: [{ name: "Crostino con farina integrale", quantity: "25 g" }] },
            { items: [{ name: "Mandorle", quantity: "5 g" }] },
            { items: [{ name: "Mirtilli", quantity: "165 g" }] },
            { items: [{ name: "Macedonia di ananas", quantity: "100 g", recipeId: 8 }] },
          ],
          spuntino2: [
            { items: [{ name: "Parmigiano reggiano", quantity: "50 g" }] },
            { items: [{ name: "Ceci stufati", quantity: "50 g", recipeId: 9 }] },
            { items: [{ name: "Filetto alla crema di basilico", quantity: "80 g", recipeId: 10 }] },
            { items: [{ name: "Coscia di agnello con aromi", quantity: "130 g", recipeId: 11 }] },
          ],
          cena: [
            { items: [
              { name: "Risotto alle zucchine", quantity: "70 g", recipeId: 12 },
              { name: "Indivia belga in insalata", quantity: "100 g", recipeId: 16 }
            ]},
            { items: [{ name: "Pastina in brodo di carne", quantity: "70 g", recipeId: 13 }] },
            { items: [{ name: "Zuppa di lenticchie", quantity: "65 g", recipeId: 14 }] },
            { items: [{ name: "Tortellini p.crudo con sugo", quantity: "70 g", recipeId: 15 }] },
            { items: [{ name: "Erbette lessate", quantity: "100 g", recipeId: 17 }] },
            { items: [{ name: "Purea di zucchine e patate", quantity: "65 g", recipeId: 18 }] },
            { items: [{ name: "Contorno grigliato", quantity: "75 g" }] },
          ],
        },
        oilLimit: "20 g",
      },
      {
        day: 2,
        weekday: "Martedì",
        meals: {
          colazione: [
            { items: [{ name: "Yogurt p.s. bianco", quantity: "125 g" }] },
            { items: [{ name: "Latte parz. scremato", quantity: "115 g" }] },
            { items: [{ name: "Latte scr. e corn flakes int.", quantity: "55 g", recipeId: 1 }] },
            { items: [{ name: "Yogurt scr. alla pesca", quantity: "125 g" }] },
            { items: [{ name: "Biscotti d'avena", quantity: "30 g" }] },
            { items: [{ name: "Fette bisc. con orzo e avena", quantity: "25 g" }] },
            { items: [{ name: "Muesli", quantity: "25 g" }] },
            { items: [{ name: "Biscotti secchi", quantity: "20 g" }] },
          ],
          spuntino1: [
            { items: [{ name: "Mix di frutta secca ed essiccata", quantity: "30 g", recipeId: 2 }] },
            { items: [{ name: "More", quantity: "335 g" }] },
            { items: [{ name: "Macedonia invernale", quantity: "105 g", recipeId: 3 }] },
            { items: [{ name: "Mandarino", quantity: "165 g" }] },
          ],
          pranzo: [
            { items: [
              { name: "Caprino fresco", quantity: "150 g" },
              { name: "Insalata di verdure", quantity: "100 g", recipeId: 4 },
              { name: "Pane integrale", quantity: "40 g" }
            ]},
            { items: [{ name: "Sgombro al naturale", quantity: "135 g" }] },
            { items: [{ name: "Hummus di ceci", quantity: "145 g" }] },
            { items: [{ name: "Formaggio magro a fiocchi", quantity: "175 g" }] },
            { items: [{ name: "Cavolfiore lessato", quantity: "100 g", recipeId: 5 }] },
            { items: [{ name: "Purea di zucchine e carote", quantity: "35 g", recipeId: 6 }] },
            { items: [{ name: "Contorno verde dell'orto", quantity: "110 g" }] },
            { items: [{ name: "Pane ai cereali", quantity: "45 g" }] },
            { items: [{ name: "Pane a fette integrale", quantity: "40 g" }] },
            { items: [{ name: "Crostino con farina integrale", quantity: "25 g" }] },
          ],
          spuntino2: [
            { items: [{ name: "Prugne o susine", quantity: "150 g" }] },
            { items: [{ name: "Arachidi in guscio", quantity: "10 g" }] },
            { items: [{ name: "Lamponi", quantity: "190 g" }] },
            { items: [{ name: "Macedonia di ananas", quantity: "155 g", recipeId: 7 }] },
          ],
          cena: [
            { items: [
              { name: "Orata al forno", quantity: "200 g", recipeId: 8 },
              { name: "Zucchine cotte", quantity: "200 g" },
              { name: "Pane integrale", quantity: "40 g" },
              { name: "Melone", quantity: "150 g" }
            ]},
            { items: [{ name: "Scampi in umido", quantity: "270 g", recipeId: 9 }] },
            { items: [{ name: "Salmone ai ferri e limone", quantity: "180 g", recipeId: 10 }] },
            { items: [{ name: "Uova con zucchine", quantity: "190 g", recipeId: 11 }] },
            { items: [{ name: "Insalata di cicoria", quantity: "225 g" }] },
            { items: [{ name: "Purea di zucchine e patate", quantity: "25 g", recipeId: 12 }] },
            { items: [{ name: "Contorno grigliato", quantity: "30 g" }] },
            { items: [{ name: "Pane a fette bianco", quantity: "35 g" }] },
            { items: [{ name: "Granetti integrali", quantity: "25 g" }] },
            { items: [{ name: "Gallette di riso", quantity: "25 g" }] },
            { items: [{ name: "Pistacchi", quantity: "10 g" }] },
            { items: [{ name: "Mirtilli", quantity: "200 g" }] },
            { items: [{ name: "Macedonia di anguria", quantity: "95 g", recipeId: 13 }] },
          ],
        },
        oilLimit: "15 g",
      },
      {
        day: 4,
        weekday: "Giovedì",
        meals: {
          colazione: [{ items: [{ name: "Yogurt p.s. bianco", quantity: "125 g" }] }],
          spuntino1: [{ items: [{ name: "Mix di frutta secca ed essiccata", quantity: "30 g", recipeId: 2 }] }],
          pranzo: [{ items: [{ name: "Mozzarella", quantity: "125 g" }, { name: "Mele", quantity: "150 g" }, { name: "Finocchi crudi", quantity: "200 g" }] }],
          spuntino2: [{ items: [{ name: "Prugne o susine", quantity: "150 g" }] }],
          cena: [{ items: [{ name: "Insalata di farro alle verdure", quantity: "60 g", recipeId: 9 }, { name: "Cicoria lessata", quantity: "200 g" }] }],
        },
        oilLimit: "15 g",
      },
      {
        day: 5,
        weekday: "Venerdì",
        meals: {
          colazione: [{ items: [{ name: "Ricotta vaccina", quantity: "80 g" }] }],
          spuntino1: [{ items: [{ name: "Banane", quantity: "150 g" }] }],
          pranzo: [{ items: [{ name: "Salmone affumicato", quantity: "150 g" }, { name: "Verdure crude", quantity: "100 g", recipeId: 5 }] }],
          spuntino2: [{ items: [{ name: "Parmigiano", quantity: "50 g" }] }],
          cena: [{ items: [{ name: "Uovo sodo", quantity: "180 g" }, { name: "Biete lessate", quantity: "200 g" }, { name: "Kiwi", quantity: "150 g" }] }],
        },
        oilLimit: "15 g",
      },
      {
        day: 6,
        weekday: "Sabato",
        meals: {
          colazione: [{ items: [{ name: "Porridge al cioccolato", quantity: "150 g", recipeId: 1 }] }],
          spuntino1: [{ items: [{ name: "Fragole", quantity: "150 g" }] }],
          pranzo: [{ items: [{ name: "Petto di tacchino ai ferri", quantity: "200 g" }, { name: "Carciofi in padella", quantity: "200 g" }, { name: "Pesche", quantity: "150 g" }] }],
          spuntino2: [{ items: [{ name: "Mele", quantity: "150 g" }] }],
          cena: [{ items: [{ name: "Pizza margherita", quantity: "250 g" }] }],
        },
        oilLimit: "10 g",
      },
      {
        day: 7,
        weekday: "Domenica",
        meals: {
          colazione: [{ items: [{ name: "Ricotta vaccina", quantity: "80 g" }] }],
          spuntino1: [{ items: [{ name: "Fragole", quantity: "150 g" }] }],
          pranzo: [{ items: [{ name: "Spaghetti alle vongole", quantity: "70 g", recipeId: 2 }, { name: "Melanzane al pomodoro", quantity: "200 g" }] }],
          spuntino2: [{ items: [{ name: "Mele", quantity: "150 g" }] }],
          cena: [{ items: [{ name: "Filetto di manzo ai ferri", quantity: "250 g" }, { name: "Cetrioli", quantity: "200 g" }] }],
        },
        oilLimit: "15 g",
      },
    ],
    recipes: [
      {
        id: 1,
        name: "Latte scr. e corn flakes int.",
        ingredients: [
          { name: "Latte scremato", quantity: "55 g" },
          { name: "Corn flakes integrali", quantity: "10 g" },
        ]
      },
      {
        id: 2,
        name: "Mix di frutta secca ed essiccata",
        ingredients: [
          { name: "Mix di frutta secca", quantity: "30 g" },
        ],
        preparation: "Mix di frutta disidratata e frutta secca in proporzione variabile: uva sultanina, mirtilli rossi americani zuccherati, mandorle, noci, goji."
      },
      {
        id: 8,
        name: "Orata al forno",
        ingredients: [
          { name: "Orata", quantity: "200 g" },
          { name: "Olio extravergine di oliva", quantity: "(*)" },
        ],
        preparation: "Pulire e lavare l'orata, dopodiché disporla in una teglia ricoperta con carta da forno e aggiungere un goccio di olio di oliva con due bicchieri di acqua. Infornare e cuocere per circa 30-40 minuti."
      },
      {
        id: 9,
        name: "Scampi in umido",
        ingredients: [
          { name: "Scampi", quantity: "270 g" },
          { name: "Prezzemolo", quantity: "Q.B." },
          { name: "Olio extravergine di oliva", quantity: "(*)" },
        ],
        preparation: "Pulire accuratamente gli scampi, sgusciarli e disporli in una padella antiaderente con un goccio di olio extra vergine di oliva e un pizzico di sale. Lasciarli scottare quindi versare del vino e a cottura ultimata cospargere del prezzemolo tritato. P.S. Non è necessario sgusciare gli scampi, è possibile anche cuocerli con tutto il guscio."
      },
      {
        id: 10,
        name: "Salmone ai ferri e limone",
        ingredients: [
          { name: "Salmone", quantity: "180 g" },
          { name: "Succo di limone", quantity: "10 g" },
        ]
      },
    ],
    shoppingList: [
      {
        category: "Pane e Cereali",
        items: [
          { name: "Fiocchi d'avena", quantity: "40 g" },
          { name: "Pane integrale", quantity: "280 g" },
          { name: "Pasta alimentare", quantity: "130 g" },
          { name: "Riso brillato", quantity: "70 g" }
        ]
      },
      {
        category: "Frutta e Verdura",
        items: [
          { name: "Banane", quantity: "450 g" },
          { name: "Fragole", quantity: "300 g" },
          { name: "Zucchine", quantity: "200 g" },
          { name: "Carote", quantity: "200 g" }
        ]
      },
      {
        category: "Carne e Pesce",
        items: [
          { name: "Fesa di maiale", quantity: "200 g" },
          { name: "Filetto di manzo", quantity: "250 g" },
          { name: "Scampi", quantity: "270 g" }
        ]
      }
    ]
  }
};
