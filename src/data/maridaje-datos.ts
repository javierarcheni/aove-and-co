import type { Lang } from "../i18n/config";

/**
 * Síntesis propia a partir de dos fuentes internas cruzadas:
 * la matriz de tablas (docs/guia-maridaje.md, ~120 cruces plato × perfil)
 * y sus notas narrativas por categoría (docs/alimentacion.md, §12.1–12.11).
 * No es un volcado de ninguna: se consolidan platos equivalentes, se
 * reordenan por lógica de peso/gusto/preparación y se añade el porqué.
 * Cuando tabla y narrativa matizan distinto, manda la cautela de la
 * preparación (p. ej. nada de amargos altos en una plancha sencilla).
 * Los nombres de perfil son descriptores llanos (frutado/amargo/picante
 * bajos, medios o altos); cada cosecha mueve el perfil dentro de una variedad.
 * Los cruces valen para cocinar y para terminar en crudo.
 */
export type PerfilId =
	| "suave"
	| "ligero"
	| "medio-amable"
	| "medio-caracter"
	| "intenso-redondo"
	| "intenso-picante";

export interface Perfil {
	id: PerfilId;
	frutado: 1 | 2 | 3;
	amargo: 0 | 1 | 2 | 3;
	picante: 0 | 1 | 2 | 3;
	banda: "delicado" | "medio" | "intenso";
	nombre: Record<Lang, string>;
	nota: Record<Lang, string>;
	/** Pistas aromáticas para reconocer el perfil en botella, sin catarlo en serio. */
	aromas: Record<Lang, string>;
	variedades: string;
}

export const perfiles: Perfil[] = [
	{
		id: "suave",
		frutado: 1,
		amargo: 0,
		picante: 0,
		banda: "delicado",
		nombre: { es: "Suave y dulce", en: "Soft and sweet" },
		nota: {
			es: "Frutado bajo, sin amargor ni picor que se note. Acompaña sin aparecer.",
			en: "Low fruitiness, with no noticeable bitterness or pungency. It accompanies without showing up."
		},
		aromas: {
			es: "Fruto seco suave, almendra y una pulpa dulce casi sin astringencia.",
			en: "Soft nuts, almond and a sweet flesh with almost no astringency."
		},
		variedades: "Arbequina, Blanqueta en su punto más dulce"
	},
	{
		id: "ligero",
		frutado: 1,
		amargo: 1,
		picante: 1,
		banda: "delicado",
		nombre: { es: "Ligero", en: "Light" },
		nota: {
			es: "Frutado bajo y un punto de amargo/picante apenas presente. Suaviza donde un medio pelearía.",
			en: "Low fruitiness and barely-there bitterness and pungency. It softens where a medium would fight."
		},
		aromas: {
			es: "Manzana verde, hierba fresca y fruto seco todavía amable.",
			en: "Green apple, fresh grass and still-gentle nuts."
		},
		variedades: "Arbequina, Villalonga, Blanqueta"
	},
	{
		id: "medio-amable",
		frutado: 2,
		amargo: 1,
		picante: 1,
		banda: "medio",
		nombre: { es: "Medio amable", en: "Gentle medium" },
		nota: {
			es: "Frutado medio, con amargor y picor contenidos y una astringencia mínima. El comodín de diario.",
			en: "Medium fruitiness, bitterness and pungency held back and minimal astringency. The daily all-rounder."
		},
		aromas: {
			es: "Hierba cortada y hoja de tomatera, todavía sin aristas.",
			en: "Cut grass and tomato leaf, still without sharp edges."
		},
		variedades: "Empeltre, Hojiblanca suave, Manzanilla Cacereña"
	},
	{
		id: "medio-caracter",
		frutado: 2,
		amargo: 2,
		picante: 2,
		banda: "medio",
		nombre: { es: "Medio con carácter", en: "Medium with character" },
		nota: {
			es: "Frutado en torno a cinco y amargo, picante y astringencia en la misma zona: ya dejan huella.",
			en: "Fruitiness around five, with bitterness, pungency and astringency in the same zone: it already leaves a mark."
		},
		aromas: {
			es: "Matices propios de la variedad, del verde de hierba al tomate maduro.",
			en: "The variety's own nuances, from grassy green to ripe tomato."
		},
		variedades: "Hojiblanca, Picual de maduro, Manzanilla Cacereña verde"
	},
	{
		id: "intenso-redondo",
		frutado: 3,
		amargo: 2,
		picante: 2,
		banda: "intenso",
		nombre: { es: "Intenso redondo", en: "Round intense" },
		nota: {
			es: "Frutado marcado y complejo, con amargo y picante suaves o medios y bien puestos. Sostiene platos con peso sin gritar.",
			en: "Marked, complex fruitiness with soft-to-medium bitterness and pungency well placed. It carries weighty dishes without shouting."
		},
		aromas: {
			es: "Hoja verde, tomatera y a veces fruto rojo; mucho matiz en nariz y en boca.",
			en: "Green leaf, tomato plant and sometimes red fruit; plenty of nuance in nose and mouth."
		},
		variedades: "Picual, Cornicabra, Hojiblanca verde"
	},
	{
		id: "intenso-picante",
		frutado: 3,
		amargo: 3,
		picante: 3,
		banda: "intenso",
		nombre: { es: "Intenso picante", en: "Pungent intense" },
		nota: {
			es: "Frutado, amargo y picante todos altos: potente en nariz y en boca. Úsalo con intención, también cocinando, donde el calor lo doma.",
			en: "Fruitiness, bitterness and pungency all high: powerful in nose and mouth. Use it on purpose, including in cooking, where heat tames it."
		},
		aromas: {
			es: "Verde intenso de hoja y alcachofa, con ese hormigueo final en garganta.",
			en: "Intense leaf-and-artichoke green, with that final tingle in the throat."
		},
		variedades: "Picual temprano, Cornicabra verde, Picudo"
	}
];

export const perfilPorId: Record<PerfilId, Perfil> = Object.fromEntries(
	perfiles.map((p) => [p.id, p])
) as Record<PerfilId, Perfil>;

export type GrupoId =
	| "verdura"
	| "pasta"
	| "arroz"
	| "carne"
	| "pescado"
	| "quesos";

export const grupos: { id: GrupoId; nombre: Record<Lang, string> }[] = [
	{ id: "verdura", nombre: { es: "Verduras y ensaladas", en: "Vegetables and salads" } },
	{ id: "pasta", nombre: { es: "Pasta y pizza", en: "Pasta and pizza" } },
	{ id: "arroz", nombre: { es: "Arroces y legumbres", en: "Rice and pulses" } },
	{ id: "carne", nombre: { es: "Carnes", en: "Meats" } },
	{ id: "pescado", nombre: { es: "Pescados y mariscos", en: "Fish and seafood" } },
	{ id: "quesos", nombre: { es: "Quesos, salsas y postres", en: "Cheese, sauces and desserts" } }
];

export interface Plato {
	grupo: GrupoId;
	nombre: Record<Lang, string>;
	nota: Record<Lang, string>;
	perfiles: PerfilId[];
	/** Palabras extra para el buscador (ambos idiomas, sin tildes). */
	buscar: string;
}

const p = (es: string, en: string): Record<Lang, string> => ({ es, en });

export const platos: Plato[] = [
	// Verduras y ensaladas
	{
		grupo: "verdura",
		nombre: p("Ensalada de lechuga y tomate", "Lettuce and tomato salad"),
		nota: p(
			"El tomate manda con su ácido y dulzor: pide un aceite de verdad, no un chorrito tímido; con cebolla, incluso el intenso picante en chorro aromático. La lechuga sola, en cambio, se conforma con un delicado que no la amargue.",
			"Tomato leads with acid and sweetness: it asks for a real oil, not a timid drizzle; with onion, even a pungent intense as an aromatic drizzle. Lettuce on its own settles for a delicate oil that does not turn it bitter."
		),
		perfiles: ["intenso-redondo", "intenso-picante"],
		buscar: "ensalada salad lechuga lettuce tomate tomato cebolla onion berros watercress"
	},
	{
		grupo: "verdura",
		nombre: p("Alcachofas y verduras amargas", "Artichokes and bitter greens"),
		nota: p(
			"Amargo con amargo se entiende: un aceite verde y con pulso acompaña la alcachofa y la endibia sin esa pelea que se les suponía. Acelgas y espinacas, verdes intensas, van mejor con el intenso redondo herbáceo.",
			"Bitter with bitter understands each other: a green oil with backbone accompanies artichoke and endive without the supposed fight. Chard and spinach, intensely green, sit better with a grassy round intense."
		),
		perfiles: ["medio-caracter", "intenso-redondo", "intenso-picante"],
		buscar: "alcachofa artichoke endibia endive acelga chard espinaca spinach verdura amarga bitter hierba grass"
	},
	{
		grupo: "verdura",
		nombre: p("Berenjena frita o a la parmesana", "Fried or parmesan eggplant"),
		nota: p(
			"La berenjena absorbe grasa y pide tomate y queso: un intenso sostiene el conjunto y el picor corta la fritura.",
			"Eggplant soaks up fat and asks for tomato and cheese: an intense oil holds it together and its pungency cuts the frying."
		),
		perfiles: ["intenso-redondo", "intenso-picante"],
		buscar: "berenjena eggplant aubergine parmesana parmesan frita fried"
	},
	{
		grupo: "verdura",
		nombre: p("Calabaza y tubérculos dulces", "Pumpkin and sweet roots"),
		nota: p(
			"Dulce contra dulce: calabaza, boniato o nabo hervidos o asados van bien con un aceite ligero que no les ponga amargor por delante.",
			"Sweet against sweet: pumpkin, sweet potato or turnip, boiled or roasted, sit well with a light oil that does not put bitterness in front."
		),
		perfiles: ["ligero", "medio-amable"],
		buscar: "calabaza pumpkin boniato sweet potato nabo turnip patata potato hervida boiled"
	},
	{
		grupo: "verdura",
		nombre: p("Champiñones, espárragos blancos y setas suaves", "Mushrooms, white asparagus and mild fungi"),
		nota: p(
			"Sabor fino y poca grasa: un delicado de notas de fruto seco suma sin tapar; el espárrago blanco, pálido y poco amargo, pide justo eso. Si van a la plancha con jamón, sube un punto.",
			"Fine flavour and little fat: a delicate oil with nutty notes adds without covering; white asparagus, pale and barely bitter, asks for exactly that. With ham on the grill, step up one notch."
		),
		perfiles: ["suave", "ligero", "medio-amable"],
		buscar: "champinon mushroom esparrago asparagus seta fungi blanco white suave mild coles cabbage repollo"
	},
	{
		grupo: "verdura",
		nombre: p("Gazpacho y salmorejo", "Gazpacho and salmorejo"),
		nota: p(
			"La matriz los reparte entre amable e intenso: cocina con un medio amable y termina en crudo con un chorro intenso sobre el tomate frío.",
			"The matrix splits them between gentle and intense: cook with a gentle medium and finish raw with an intense drizzle over the cold tomato."
		),
		perfiles: ["medio-amable", "intenso-redondo"],
		buscar: "gazpacho salmorejo tomate tomato sopa fria cold soup"
	},
	{
		grupo: "verdura",
		nombre: p("Patata según su preparación", "Potato, by preparation"),
		nota: p(
			"La patata es el ejemplo perfecto de que manda la preparación: hervida pide un ligero; en puré, un suave o un intenso redondo si va enriquecido; en ensalada fría, el intenso redondo; asada con pimienta negra, el intenso picante.",
			"Potato is the perfect example that preparation leads: boiled asks for a light oil; as mash, a soft one or a round intense if enriched; in a cold salad, round intense; roasted with black pepper, pungent intense."
		),
		perfiles: ["suave", "ligero", "intenso-redondo", "intenso-picante"],
		buscar: "patata potato pure mash hervida boiled cocida asada roasted pimienta pepper ensalada salad"
	},
	{
		grupo: "verdura",
		nombre: p("Coles, repollo y legumbre en ensalada fría", "Cabbage and pulses in a cold salad"),
		nota: p(
			"Coles cocidas, repollo y legumbre hervida en frío: sabor suave que un amargo pisaría. Un delicado de fruto seco acompaña sin dominar —igual que en la ensaladilla o las ensaladas de arroz y pasta frías—.",
			"Cooked cabbage, pulses served cold: mild flavour that bitterness would step on. A delicate nutty oil accompanies without dominating — just as in ensaladilla or cold rice and pasta salads."
		),
		perfiles: ["suave", "ligero", "medio-amable"],
		buscar: "col cabbage repollo legumbre pulses ensalada salad fria cold ensaladilla arroz pasta"
	},
	{
		grupo: "verdura",
		nombre: p("Verduras a la parrilla y rehogadas", "Grilled and sautéed vegetables"),
		nota: p(
			"La brasa ahumada y el rehogado concentran sabor: un medio-amable para saltear y un intenso para terminar lo asado.",
			"Smoky grilling and sautéing concentrate flavour: gentle medium for the pan, intense to finish what is grilled."
		),
		perfiles: ["medio-amable", "intenso-redondo", "intenso-picante"],
		buscar: "parrilla grill parrillada rehogado sauteed verduras vegetables pimientos peppers"
	},
	// Pasta y pizza
	{
		grupo: "pasta",
		nombre: p("Pasta al pesto y con parmesano", "Pesto pasta and with parmesan"),
		nota: p(
			"Albahaca, fruto seco y queso curado: territorio intenso. El picor del aceite juega en el mismo equipo que el pesto.",
			"Basil, nuts and aged cheese: intense territory. The oil's pungency plays on the same team as the pesto."
		),
		perfiles: ["intenso-redondo", "intenso-picante"],
		buscar: "pesto pasta parmesano parmesan albahaca basil"
	},
	{
		grupo: "pasta",
		nombre: p("Pasta a la boloñesa y con tomate", "Bolognese pasta and with tomato sauce"),
		nota: p(
			"Carne y tomate cocidos piden cuerpo: un medio con carácter sostiene la salsa sin competir con ella.",
			"Cooked meat and tomato ask for body: a medium with character holds the sauce without competing with it."
		),
		perfiles: ["medio-caracter", "intenso-redondo"],
		buscar: "bolonesa bolognese tomate tomato salsa sauce pasta espagueti spaghetti macarrones"
	},
	{
		grupo: "pasta",
		nombre: p("Pasta hervida sencilla y salsas de crema", "Simple boiled pasta and cream sauces"),
		nota: p(
			"Con hierbas, ajo o queso fundido, la pasta admite casi todo: de un delicado con notas de tomatera a un intenso picante si buscas el toque. En crema suave manda el delicado de fruto seco, que además decora en verde pálido.",
			"With herbs, garlic or melted cheese, pasta takes almost anything: from a delicate oil with tomato-plant notes to a pungent intense if you want the kick. In a soft cream sauce, a nutty delicate leads — and it also garnishes in pale green."
		),
		perfiles: ["suave", "ligero", "medio-amable", "intenso-picante"],
		buscar: "carbonara crema cream salsa sauce queso cheese pasta hervida boiled hierbas herbs ajo garlic marisco seafood"
	},
	{
		grupo: "pasta",
		nombre: p("Pizza margarita", "Margherita pizza"),
		nota: p(
			"Tomate, mozzarella y albahaca frescos: base ligera o medio amable. Un chorro en crudo al salir del horno vale más que subir la intensidad en la masa.",
			"Fresh tomato, mozzarella and basil: a light or gentle-medium base. A drizzle when it leaves the oven beats raising intensity in the dough."
		),
		perfiles: ["ligero", "medio-amable", "medio-caracter"],
		buscar: "pizza margarita mozzarella tomate tomato albahaca basil"
	},
	{
		grupo: "pasta",
		nombre: p("Pizza de vegetales, aceitunas o cuatro quesos", "Vegetable, olive or four-cheese pizza"),
		nota: p(
			"Más ingredientes, más peso: vegetales y berenjena piden el intenso redondo; de setas, el medio con carácter; con aceitunas, el picante suma sin pelear.",
			"More ingredients, more weight: vegetables and eggplant ask for round intense; mushroom, medium with character; with olives, pungency adds without fighting."
		),
		perfiles: ["medio-caracter", "intenso-redondo", "intenso-picante"],
		buscar: "pizza vegetales vegetables aceitunas olives cuatro quesos four cheese setas mushrooms berenjena eggplant"
	},
	{
		grupo: "pasta",
		nombre: p("Lasaña, canelones y ravioli rellenos", "Lasagne, cannelloni and stuffed ravioli"),
		nota: p(
			"Relleno y bechamel igualan casi todos los casos: medio-amable, medio con carácter o intenso redondo según el relleno mande.",
			"Filling and béchamel even out almost every case: gentle medium, medium with character or round intense depending on how much the filling leads."
		),
		buscar: "lasana lasagne canelones cannelloni ravioli relleno stuffed",
		perfiles: ["medio-amable", "medio-caracter", "intenso-redondo"]
	},
	// Arroces y legumbres
	{
		grupo: "arroz",
		nombre: p("Arroz blanco y a la cubana", "White rice and cubana-style rice"),
		nota: p(
			"Fondo casi neutro: un delicado deja hablar al arroz y al huevo frito que lo acompaña. El azafrán del arroz frito admite ya un medio amable.",
			"An almost neutral base: a delicate oil lets the rice and the fried egg with it speak. Saffron in fried rice already takes a gentle medium."
		),
		perfiles: ["suave", "ligero", "medio-amable"],
		buscar: "arroz rice blanco white cubana huevo egg azafran saffron frito fried"
	},
	{
		grupo: "arroz",
		nombre: p("Arroces de carne, marisco y a banda", "Meat, seafood and a banda rice"),
		nota: p(
			"Caldo concentrado y sofrito: un medio con carácter o un intenso redondo aguantan el conjunto y limpian la grasa del sofrito ya en el plato.",
			"Concentrated stock and sofrito: a medium with character or a round intense carries the whole and cleans the sofrito fat on the plate."
		),
		perfiles: ["medio-caracter", "intenso-redondo"],
		buscar: "arroz rice paella pollo chicken conejo rabbit marisco seafood banda socarrat"
	},
	{
		grupo: "arroz",
		nombre: p("Risotto", "Risotto"),
		nota: p(
			"El risotto sencillo se queda en medio amable; si suma vegetales y parmesano, sube al intenso redondo. La cremosidad manda en ambos casos.",
			"A simple risotto stays at gentle medium; adding vegetables and parmesan steps it up to round intense. Creaminess leads either way."
		),
		perfiles: ["medio-amable", "medio-caracter", "intenso-redondo"],
		buscar: "risotto arroz rice parmesano parmesan crema cream vegetales vegetables"
	},
	{
		grupo: "arroz",
		nombre: p("Lentejas y legumbre guisada", "Lentils and stewed pulses"),
		nota: p(
			"Guisada, lo terroso manda: un medio con carácter levanta el guiso y, con chorizo, el intenso redondo acompaña sin tapar el pimentón. En frío, la misma legumbre hervida pide bajar a delicado.",
			"Stewed, earthiness leads: a medium with character lifts the stew and, with chorizo, round intense accompanies without covering the paprika. Served cold, the same boiled pulse asks you to step down to delicate."
		),
		perfiles: ["medio-amable", "medio-caracter", "intenso-redondo"],
		buscar: "lentejas lentils legumbre pulses guiso stew chorizo alubias beans fabada ensalada salad fria cold"
	},
	{
		grupo: "arroz",
		nombre: p("Judías verdes con jamón o salteadas", "Green beans with ham or sautéed"),
		nota: p(
			"Verde y salado a la vez: del ligero al medio con carácter según pese más el jamón que la verdura.",
			"Green and salty at once: from light to medium with character depending on whether ham or vegetable weighs more."
		),
		perfiles: ["ligero", "medio-amable", "medio-caracter", "intenso-redondo"],
		buscar: "judias verdes green beans jamon ham salteadas sauteed"
	},
	// Carnes
	{
		grupo: "carne",
		nombre: p("Aves, pollo y cerdo asados o a la plancha", "Poultry, chicken and pork, roast or grilled"),
		nota: p(
			"Carne blanca de sabor delicado: ligero o medio amable acompaña sin imponer, y un intenso redondo muy fresco puede realzarla por contraste. En el cerdo, si no es el sabor que manda, el intenso redondo sostiene el resto del plato.",
			"Delicate white meat: light or gentle medium accompanies without imposing, and a very fresh round intense can lift it by contrast. With pork, if it is not the leading flavour, round intense holds the rest of the dish."
		),
		perfiles: ["ligero", "medio-amable", "intenso-redondo"],
		buscar: "pollo chicken ave poultry cerdo pork asado roast parrilla grill plancha"
	},
	{
		grupo: "carne",
		nombre: p("Guisos de vacuno, cordero y pollo", "Beef, lamb and chicken stews"),
		nota: p(
			"Cuanto más condimento y salsa, más aceite: estofado sencillo con un medio amable; elaborado, con el intenso redondo. El calor rebaja el picor, no lo temas en la cazuela.",
			"The more seasoning and sauce, the more oil: a simple stew with a gentle medium; a composed one, with round intense. Heat tames pungency; do not fear it in the pot."
		),
		perfiles: ["medio-amable", "medio-caracter", "intenso-redondo"],
		buscar: "guiso stew vacuno beef cordero lamb pollo chicken estofado rabo oxtail"
	},
	{
		grupo: "carne",
		nombre: p("Cordero según preparación, vacuno sencillo y caza", "Lamb by preparation, simple beef and game"),
		nota: p(
			"Lechal asado: ligero o medio amable. Chuletas a la plancha: medio amable o intenso redondo. Guisado: intenso redondo. En caza, el intenso redondo de amargor equilibrado suaviza y realza; si el amargo tapa la carne, baja a un ligero. Lo mismo en vacuno simple: delicado, nada de amargos altos.",
			"Roast suckling lamb: light or gentle medium. Grilled chops: gentle medium or round intense. Stewed: round intense. For game, a round intense with balanced bitterness softens and lifts; if bitterness covers the meat, step down to a light oil. The same for simple beef: delicate, no high bitterness."
		),
		perfiles: ["ligero", "medio-amable", "medio-caracter", "intenso-redondo"],
		buscar: "cordero lamb lechal asado roast caza game jabali wild boar vacuno beef chuletas chops"
	},
	// Pescados y mariscos
	{
		grupo: "pescado",
		nombre: p("Pescado blanco a la plancha o al vapor", "White fish grilled or steamed"),
		nota: p(
			"Cocción simple, sabor fino: ligero o medio amable con notas de hierba cortada o tomatera. En plancha sencilla evita los aceites de amargor alto, que se imponen al pescado.",
			"Simple cooking, fine flavour: light or gentle medium with cut-grass or tomato-plant notes. On a simple grill, avoid high-bitterness oils, which impose themselves on the fish."
		),
		perfiles: ["suave", "ligero", "medio-amable"],
		buscar: "pescado blanco white fish plancha grilled vapor steamed merluza hake lubina seabass hierba tomatera"
	},
	{
		grupo: "pescado",
		nombre: p("Pescado en salsa o especiado", "Fish in sauce or spiced"),
		nota: p(
			"En cazuela o con salsa manda el conjunto: un intenso redondo sirve para cocinar y para el toque final —salvo en el pil-pil, donde la emulsión es la que manda y el aceite debe quedarse en un medio amable—.",
			"In a casserole or with sauce, the whole leads: a round intense works for cooking and for the final touch — except pil-pil, where the emulsion rules and the oil should stay a gentle medium."
		),
		perfiles: ["medio-amable", "medio-caracter", "intenso-redondo"],
		buscar: "pescado fish salsa sauce cazuela pil-pil bacalao cod especiado spiced graso oily"
	},
	{
		grupo: "pescado",
		nombre: p("Pescado graso y marisco sencillo", "Oily fish and simple seafood"),
		nota: p(
			"El pescado azul ya trae su grasa: un ligero o medio amable no compite; el marisco sencillo, igual, con notas de manzana verde o hoja de tomatera. En cazuela, sube al intenso redondo.",
			"Oily fish already brings its fat: light or gentle medium does not compete; simple seafood likewise, with green-apple or tomato-leaf notes. In a casserole, step up to round intense."
		),
		perfiles: ["ligero", "medio-amable", "intenso-redondo"],
		buscar: "pescado graso oily fish marisco seafood salmon salmon atun tuna sardina plancha grill cazuela casserole"
	},
	// Quesos, salsas y postres
	{
		grupo: "quesos",
		nombre: p("Quesos frescos y blandos", "Fresh and soft cheeses"),
		nota: p(
			"Requesón, fresco de cabra, brie: textura blanda y sabor suave piden un delicado —a veces con notas de almendra, avellana o hierbas— que no los amargue.",
			"Ricotta-style, fresh goat cheese, brie: soft texture and mild flavour ask for a delicate oil — sometimes with almond, hazelnut or herb notes — that does not turn them bitter."
		),
		perfiles: ["suave", "ligero"],
		buscar: "queso cheese fresco fresh blando soft brie requeson ricotta"
	},
	{
		grupo: "quesos",
		nombre: p("Quesos semiduros", "Semi-hard cheeses"),
		nota: p(
			"Más cuerpo y más sal: un medio amable, con carácter o un intenso redondo según la curación avance.",
			"More body and more salt: gentle medium, with character, or round intense as curing advances."
		),
		perfiles: ["medio-amable", "medio-caracter", "intenso-redondo"],
		buscar: "queso cheese semiduro semi gouda manchego curado aged"
	},
	{
		grupo: "quesos",
		nombre: p("Quesos azules", "Blue cheeses"),
		nota: p(
			"El azul ya trae mucho carácter: un ligero dulce lo suaviza y redondea la textura en vez de pelear con él.",
			"Blue cheese already brings plenty of character: a light sweet oil softens it and rounds the texture instead of fighting it."
		),
		perfiles: ["ligero", "medio-amable"],
		buscar: "queso cheese azul blue roquefort cabrales stilton"
	},
	{
		grupo: "quesos",
		nombre: p("Quesos curados duros", "Hard aged cheeses"),
		nota: p(
			"Parmesano, manchego curado: pulso de igual a igual, con el intenso redondo o el picante aguantando los matices del queso.",
			"Parmesan, aged Manchego: met as an equal, with round or pungent intense holding the cheese's nuances."
		),
		perfiles: ["intenso-redondo", "intenso-picante"],
		buscar: "queso cheese parmesano parmesan curado aged duro hard manchego pecorino"
	},
	{
		grupo: "quesos",
		nombre: p("Mayonesa, alioli y salsas frías fuertes", "Mayonnaise, alioli and strong cold sauces"),
		nota: p(
			"La emulsión es la protagonista: la mayonesa pide un ligero que la sostenga sin amargor; el alioli, ya con ajo, acepta un intenso redondo que aporta frescura.",
			"The emulsion is the star: mayonnaise asks for a light oil that holds it without bitterness; alioli, already garlicky, takes a round intense that adds freshness."
		),
		perfiles: ["ligero", "medio-amable", "intenso-redondo"],
		buscar: "mayonesa mayonnaise mahonesa salsa emulsion alioli ajo garlic"
	},
	{
		grupo: "quesos",
		nombre: p("Helados y tartas de fruta", "Ice cream and fruit cakes"),
		nota: p(
			"El aceite como grasa del postre: un delicado de fruto seco, plátano o frutos rojos redondea sin picor. Prueba también en crudo sobre fruta fresca.",
			"Oil as the dessert's fat: a delicate oil with nuts, banana or red fruit rounds it off without pungency. Try it raw over fresh fruit too."
		),
		perfiles: ["suave", "ligero"],
		buscar: "helado ice cream tarta cake fruta fruit postre dessert platano banana"
	},
	{
		grupo: "quesos",
		nombre: p("Yogur según acompañamiento", "Yoghurt, by accompaniment"),
		nota: p(
			"Con miel manda el delicado de frutos secos; blanco o con fruta, un intenso redondo de picante equilibrado —hierba fresca, frutos rojos— contrasta y no empalaga.",
			"With honey, a nutty delicate leads; plain or with fruit, a round intense with balanced pungency — fresh grass, red fruit — contrasts without cloying."
		),
		perfiles: ["suave", "ligero", "intenso-redondo"],
		buscar: "yogur yoghurt miel honey fruta fruit blanco plain postre dessert"
	},
	{
		grupo: "quesos",
		nombre: p("Chocolate negro", "Dark chocolate"),
		nota: p(
			"Amargo contra amargo, con grasa a ambos lados: un intenso redondo acompaña el cacao sin dulzor añadido.",
			"Bitter against bitter, fat on both sides: a round intense accompanies cocoa with no added sweetness."
		),
		perfiles: ["intenso-redondo"],
		buscar: "chocolate cacao cocoa negro dark postre dessert"
	},
	{
		grupo: "quesos",
		nombre: p("Embutidos y jamón en tapas", "Cured meats and ham as tapas"),
		nota: p(
			"Grasa noble y sal: jamón y embutido suave van con medio amable; chorizo, morcilla y cecina piden medio con carácter o intenso que corte.",
			"Noble fat and salt: ham and mild cured meat go with gentle medium; chorizo, blood sausage and cecina ask for character or cutting intense."
		),
		perfiles: ["medio-amable", "medio-caracter", "intenso-redondo", "intenso-picante"],
		buscar: "jamon ham chorizo morcilla embutido cured cecina tapa tapas pincho"
	}
];

export const grupoPorId: Record<GrupoId, (typeof grupos)[number]["nombre"]> =
	Object.fromEntries(grupos.map((g) => [g.id, g.nombre])) as Record<
		GrupoId,
		Record<Lang, string>
	>;
