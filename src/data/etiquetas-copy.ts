import type { Lang } from "../i18n/config";

export interface EtiquetasCopy {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	badge: string;
	h1Lead: string;
	h1Highlight: string;
	lead: string;
	heroNote: string;
	intro: string[];
	categorias: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	acidez: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		callout: string;
	};
	prensado: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		p3: string;
		callout: string;
	};
	frio: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		bullets: string[];
		callout: string;
	};
	gota: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		callout: string;
	};
	checklist: {
		eyebrow: string;
		title: string;
		intro: string;
		tips: { title: string; text: string }[];
	};
	faqTitle: string;
	faq: { q: string; a: string }[];
	ctaTitle: string;
	ctaText: string;
	ctaPremios: string;
	ctaVariedades: string;
	ctaEncuentros: string;
	methodEyebrow: string;
	methodTitle: string;
	methodItems: string[];
	sourcesTitle: string;
	sourceBook: string;
	sourceNote: string;
	updated: string;
	breadcrumbHome: string;
	breadcrumbHistorias: string;
	breadcrumbCurrent: string;
}

export const etiquetasCopy: Record<Lang, EtiquetasCopy> = {
	es: {
		metaTitle: "Qué dice la etiqueta del aceite de oliva | AOVE & Co",
		metaDescription:
			"Virgen extra, virgen, prensado en frío, primera presión y extracción en frío: qué significan de verdad, qué es mito y qué mirar en 10 segundos para elegir bien.",
		eyebrow: "Publicaciones · Guía",
		badge: "Guía divulgativa · Sin tecnicismos",
		h1Lead: "La etiqueta del aceite,",
		h1Highlight: "sin mitos.",
		lead: "Virgen extra, primera presión, prensado en frío, suave, intenso… La etiqueta del aceite parece clara hasta que intentas comparar dos botellas. Esta guía traduce esas palabras a lo que pasa de verdad en la almazara.",
		heroNote:
			"Contenido divulgativo original de AOVE & Co, inspirado en la bibliografía técnica citada al final. No reproduce ningún texto del libro.",
		intro: [
			"Si compras aceite en Valencia, en Jaén o en el súper de tu barrio, te encuentras con las mismas dudas: ¿el 0,3º es mejor que el 0,5º? ¿Si pone “prensado” es más artesano? ¿“Suave” significa flojo?",
			"La respuesta corta es que la etiqueta ya te dice casi todo, pero con un vocabulario heredado de cuando el aceite se hacía con prensas y capachos. Hoy la mayoría del virgen extra español sale de un proceso continuo con molino, batidora y centrífuga. Entender ese cambio es entender la etiqueta."
		],
		categorias: {
			eyebrow: "01 · Categorías",
			title: "Virgen extra, virgen y el resto: no es marketing",
			p1: "La Unión Europea define las categorías por análisis químico y cata, no por el diseño de la botella. Solo hay dos zumos directos de aceituna aptos para comer tal cual: el virgen extra y el virgen.",
			p2: "Todo lo que no sea virgen ha pasado por refinería o viene del orujo. Sigue siendo legal y seguro, pero ya no es zumo fresco: ha perdido aromas y compuestos interesantes por el camino.",
			items: [
				{
					title: "Virgen extra",
					text: "Zumo de aceituna superior, sin defectos de cata y con acidez libre ≤0,8%. Es el que buscas para aliñar en crudo y para catar."
				},
				{
					title: "Virgen",
					text: "Zumo de aceituna con pequeños defectos y acidez ≤2%. Apto para consumo, pero un escalón por debajo en aromas y equilibrio."
				},
				{
					title: "Aceite de oliva (a secas)",
					text: "Mezcla de refinado + virgen. Cuando lees “suave” o “intenso” suele ser esta categoría. El refinado parte de un lampante corregido en refinería."
				},
				{
					title: "Lampante y orujo",
					text: "El lampante no se puede vender tal cual para comer. El aceite de orujo viene de la pasta ya extraída, con disolventes y refino. No los verás como “virgen”."
				}
			],
			callout: "Si no pone “virgen” o “virgen extra”, no es zumo directo."
		},
		acidez: {
			eyebrow: "02 · Acidez",
			title: "La acidez no pica ni se saborea",
			p1: "La acidez de la etiqueta es un porcentaje de ácidos grasos libres, no una sensación en boca. Sube cuando la aceituna se magulla, fermenta, espera demasiado en el patio o el proceso se alarga. Una aceituna sana y molturada rápido da acidez muy baja.",
			p2: "Por eso un 0,3º no sabe “más suave” que un 0,5º. Lo que pica en garganta o amarga en lengua son los polifenoles y aromas del aceite fresco, que conviven perfectamente con una acidez baja.",
			callout: "Acidez baja = fruto sano y proceso limpio. El sabor lo ponen la variedad, la madurez y la frescura."
		},
		prensado: {
			eyebrow: "03 · Prensas",
			title: "“Primera presión”: una frase de otro siglo",
			p1: "Durante siglos el aceite se sacaba con prensas: de torre, de viga y quintal y, más tarde, hidráulicas con capachos de esparto. Había que prensar, remover la pasta y volver a prensar. En ese mundo, “primera presión” sí quería decir algo.",
			p2: "Hoy el sistema dominante en España es continuo y no prensa: las aceitunas se trituran en molino metálico de martillos, la pasta se bate despacio en termobatidora y el aceite se separa en una centrífuga horizontal (decanter), casi siempre de dos fases. No hay capachos ni “segundas presiones”.",
			p3: "Cuando ves “primer prensado en frío” en un virgen extra actual, suele ser una fórmula comercial heredada. Lo que garantiza calidad no es la palabra “prensa”, sino la categoría “virgen extra”, la cosecha y la trazabilidad de la almazara.",
			callout: "No descartes un gran aceite porque no ponga “prensado”."
		},
		frio: {
			eyebrow: "04 · Frío",
			title: "“En frío” significa controlar la temperatura",
			p1: "Batir la pasta con un poco de calor ayuda a juntar las gotas de aceite, pero pasarse quema aromas, oxida y se lleva por delante los polifenoles que dan estabilidad y picor. Por eso las guías técnicas insisten en no subir de 35 ºC y trabajar en torno a 25-30 ºC, con batidos que no se eternizan.",
			p2: "En etiqueta europea, “extracción en frío” tiene un sentido concreto: aceite obtenido por debajo de 27 ºC. Úsalo así:",
			bullets: [
				"Si pone “extracción en frío”, espera un aceite más aromático y estable, si el resto acompaña.",
				"Si no lo pone, no es automáticamente malo: mira categoría, cosecha y origen.",
				"Desconfía del “en frío” sin cosecha ni almazara identificada."
			],
			callout: "Frío = cuidado térmico en batido y centrifugado, no aceituna entrando helada."
		},
		gota: {
			eyebrow: "05 · Gota y flor",
			title: "“Flor”, “gota” o “lágrima”: la fracción más fina",
			p1: "Antes de centrifugar, una parte del aceite “suda” solo de la pasta si se pone en contacto con una superficie metálica: es la percolación o goteo. Los equipos clásicos españoles de este tipo se llamaron Alfin y su versión italiana Sinolea. Suele suponer un 10-15 % del aceite, de calidad muy alta.",
			p2: "De ahí vienen nombres bonitos como flor, lágrima o gota. Existen y son fracciones reales, pero son pequeñas y viven dentro de un lote mayor. No compres solo por la poesía: pide variedad, fecha de cosecha y análisis si es un aceite premium.",
			callout: "La “flor” existe, pero no hace milagros sola."
		},
		checklist: {
			eyebrow: "Cómo usarlo",
			title: "Qué mirar en 10 segundos en la tienda",
			intro: "Dale la vuelta a la botella y busca esto, en este orden:",
			tips: [
				{
					title: "Categoría exacta",
					text: "“Virgen extra” o “virgen”. Si solo dice “aceite de oliva”, es refinado + virgen."
				},
				{
					title: "Cosecha",
					text: "Campaña o fecha de recolección, no solo consumo preferente. El virgen extra es fresco: mejor dentro del año."
				},
				{
					title: "Variedad y origen",
					text: "Picual, arbequina, hojiblanca… y almazara o pueblo. Sin origen no hay historia que comprobar."
				},
				{
					title: "Envase y lote",
					text: "Cristal oscuro o lata, lote visible. La luz y el calor son enemigos del aroma."
				},
				{
					title: "La medalla, con medida",
					text: "Si la botella lleva un oro, busca qué concurso lo dio y de qué año es. En muchos concursos el oro es una banda de puntuación que pueden compartir varios aceites, no un primer puesto. Y mira la cosecha de esta botella: no siempre es la que cató el jurado."
				},
				{
					title: "Pica y amarga un poco",
					text: "En un virgen extra fresco, el picor y el amargor equilibrados son señal de vida, no defecto."
				}
			]
		},
		faqTitle: "Preguntas frecuentes",
		faq: [
			{
				q: "¿Un 0,3º es mejor que un 0,5º?",
				a: "No necesariamente. Ambos pueden ser virgen extra si la cata es perfecta. La acidez mide ácidos libres, no intensidad ni agrado. Entre dos vírgenes extra, manda la frescura, la variedad y si te gusta."
			},
			{
				q: "¿“Suave” significa de peor calidad?",
				a: "“Suave” suele indicar aceite de oliva (refinado + virgen), más neutro y estable para cocinar. No es defectuoso, pero no esperes los aromas de un virgen extra fresco."
			},
			{
				q: "¿El prensado en frío es mejor que la centrifugación?",
				a: "Hoy casi todo el virgen extra de calidad sale por centrifugación en continuo, con buen control de temperatura y limpieza. Un “prensado” sin datos de cosecha y cata no supera a un centrifugado bien hecho."
			},
			{
				q: "¿El virgen extra vale para freír?",
				a: "Sí. Es estable gracias a su ácido oleico y antioxidantes, si no lo quemas. Para frituras largas y neutras, un aceite de oliva (refinado + virgen) también funciona y es más barato."
			},
			{
				q: "¿Por qué pica en la garganta?",
				a: "Por los compuestos fenólicos del aceite fresco, sobre todo en aceitunas verdes y de cosecha temprana. Si el picor es limpio y se va, es buena señal."
			},
			{
				q: "¿Una medalla de oro significa que es el número uno?",
				a: "No necesariamente. En muchos concursos, el oro indica que el aceite alcanzó una banda de puntuación dentro de una lista y una categoría concretas. El puesto exacto, cuando existe, hay que buscarlo en los resultados oficiales de esa edición. La medalla es una pista; la cosecha de tu botella y tu gusto mandan."
			},
			{
				q: "¿Esta guía copia el libro?",
				a: "No. Es una explicación original de AOVE & Co a partir de lo aprendido en la bibliografía técnica citada abajo y en la normativa europea. Para el detalle de ingeniería, te remitimos al libro."
			}
		],
		ctaTitle: "Sigue probando",
		ctaText:
			"La etiqueta orienta, pero el gusto decide. En los encuentros lo comprobamos con tres aceites por edición, y en las guías tienes premios y variedades para comparar.",
		ctaPremios: "Explorar la guía de premios",
		ctaVariedades: "Ver variedades de aceituna",
		ctaEncuentros: "Ver encuentros",
		methodEyebrow: "Método y fuentes",
		methodTitle: "Cómo se ha hecho esta guía",
		methodItems: [
			"Síntesis divulgativa original: no reproduce frases del libro ni de la normativa, solo explica sus ideas con palabras llanas.",
			"Base técnica: capítulos 2 y 3 de Elaboración de aceites de oliva vírgenes sobre molienda, batido, percolación, prensas y centrifugación, y criterios de calidad.",
			"Categorías y acidez según la normativa europea de comercialización del aceite de oliva y los criterios del Consejo Oleícola Internacional.",
			"Temperaturas orientativas de trabajo en almazara (batido en torno a 25-30 ºC, sin superar 35 ºC; extracción en frío por debajo de 27 ºC).",
			"Esta página es independiente y no sustituye la etiqueta oficial ni el análisis de laboratorio."
		],
		sourcesTitle: "Bibliografía esencial",
		sourceBook:
			"Moreno Vega, A. y López Gálvez, M. Y. (2017). Elaboración de aceites de oliva vírgenes. Ediciones Mundi-Prensa.",
		sourceNote:
			"Guía original de AOVE & Co. Para el detalle de maquinaria, cálculos y protocolos de laboratorio, consulta el libro en tu biblioteca.",
		updated: "Última actualización",
		breadcrumbHome: "Inicio",
		breadcrumbHistorias: "Publicaciones",
		breadcrumbCurrent: "Etiquetas sin mitos"
	},
	en: {
		metaTitle: "What olive oil labels really mean | AOVE & Co",
		metaDescription:
			"Extra virgin, virgin, cold pressed, first press and cold extraction: what they really mean, what is myth, and what to check in 10 seconds.",
		eyebrow: "Publications · Guide",
		badge: "Plain-language guide",
		h1Lead: "Olive oil labels,",
		h1Highlight: "without the myths.",
		lead: "Extra virgin, first press, cold pressed, mild, intense… Olive oil labels look clear until you compare two bottles. This guide translates those words into what really happens inside the mill.",
		heroNote:
			"An original AOVE & Co explainer inspired by the technical literature quoted below. It does not reproduce any text from the book.",
		intro: [
			"If you buy oil in Valencia, in Jaén or in your local supermarket, the same questions come up: is 0.3º better than 0.5º? Is “pressed” more artisanal? Does “mild” mean bland?",
			"The short answer is that the label already tells you almost everything, but with words inherited from when oil was made with presses and mats. Today most Spanish extra virgin comes from a continuous process with a hammer mill, a malaxer and a centrifuge. Understanding that shift is understanding the label."
		],
		categorias: {
			eyebrow: "01 · Grades",
			title: "Extra virgin, virgin and the rest: not marketing",
			p1: "The EU defines grades by chemical analysis and tasting, not by bottle design. Only two olive juices can be eaten as they are: extra virgin and virgin.",
			p2: "Anything else has been through refining or comes from pomace. Still legal and safe, but no longer fresh juice: aromas and interesting compounds were lost on the way.",
			items: [
				{
					title: "Extra virgin",
					text: "Superior olive juice, no tasting defects, free acidity ≤0.8%. The one to look for raw and for tasting."
				},
				{
					title: "Virgin",
					text: "Olive juice with small defects and acidity ≤2%. Edible, but a step below in aroma and balance."
				},
				{
					title: "Olive oil (plain)",
					text: "A blend of refined + virgin. “Mild” or “intense” usually means this grade. Refined starts as lampante corrected in a refinery."
				},
				{
					title: "Lampante and pomace",
					text: "Lampante cannot be sold as food as it is. Pomace oil comes from already-extracted paste, with solvents and refining. You will never see them labelled “virgin”."
				}
			],
			callout: "If it does not say “virgin”, it is not direct juice."
		},
		acidez: {
			eyebrow: "02 · Acidity",
			title: "Acidity does not sting and has no taste",
			p1: "Label acidity is a percentage of free fatty acids, not a mouthfeel. It rises when olives are bruised, ferment, wait too long in the yard or the process drags on. Healthy olives milled quickly give very low acidity.",
			p2: "So 0.3º does not taste “milder” than 0.5º. What stings your throat or tastes bitter are the polyphenols and aromas of fresh oil, which live happily alongside low acidity.",
			callout: "Low acidity = healthy fruit and clean work. Flavour comes from variety, ripeness and freshness."
		},
		prensado: {
			eyebrow: "03 · Presses",
			title: "“First press”: a phrase from another century",
			p1: "For centuries oil was pressed: tower presses, beam-and-weight presses and later hydraulic presses with esparto mats. You pressed, broke up the paste and pressed again. In that world, “first press” meant something.",
			p2: "Today the dominant system in Spain is continuous and press-free: olives are crushed in a metal hammer mill, the paste is slowly malaxed in a thermo-malaxer and the oil is separated in a horizontal centrifuge (decanter), almost always two-phase. No mats, no “second pressings”.",
			p3: "When you read “first cold press” on a modern extra virgin, it is usually inherited marketing. What guarantees quality is not the word “press”, but the grade “extra virgin”, the harvest and the mill behind it.",
			callout: "Do not dismiss a great oil because it does not say “pressed”."
		},
		frio: {
			eyebrow: "04 · Cold",
			title: "“Cold” means temperature control",
			p1: "Warming the paste a little helps oil drops join, but overheating burns aromas, oxidises and destroys the polyphenols that give stability and pungency. Technical guides insist on staying below 35 ºC and working around 25-30 ºC, without endless malaxing.",
			p2: "On EU labels, “cold extraction” has a precise meaning: oil obtained below 27 ºC. Use it like this:",
			bullets: [
				"If it says “cold extraction”, expect a more aromatic and stable oil, if everything else checks out.",
				"If it does not, it is not automatically bad: look at grade, harvest and origin.",
				"Distrust “cold” with no harvest or mill named."
			],
			callout: "Cold = careful heat control in malaxing and spinning, not olives arriving frozen."
		},
		gota: {
			eyebrow: "05 · Drop and flower",
			title: "“Flower”, “drop” or “tear”: the finest fraction",
			p1: "Before centrifuging, some oil weeps out of the paste on its own when it touches a metal surface: percolation or dripping. The classic Spanish units for this were called Alfin, and the Italian version Sinolea. It is usually 10-15% of the oil, of very high quality.",
			p2: "That is where pretty names like flower, tear or drop come from. They are real fractions, but small ones inside a larger batch. Do not buy on poetry alone: ask for variety, harvest date and analysis on premium oils.",
			callout: "The “flower” is real, but it works no miracles alone."
		},
		checklist: {
			eyebrow: "How to use it",
			title: "What to check in 10 seconds in the shop",
			intro: "Turn the bottle around and look for this, in this order:",
			tips: [
				{
					title: "Exact grade",
					text: "“Extra virgin” or “virgin”. If it only says “olive oil”, it is refined + virgin."
				},
				{
					title: "Harvest",
					text: "Crop year or picking date, not just best-before. Extra virgin is fresh: best within the year."
				},
				{
					title: "Variety and origin",
					text: "Picual, Arbequina, Hojiblanca… plus mill or village. No origin, no story to check."
				},
				{
					title: "Pack and batch",
					text: "Dark glass or tin, visible batch. Light and heat are aroma killers."
				},
				{
					title: "Medals, in proportion",
					text: "If the bottle carries a gold, look for which competition awarded it and in what year. In many competitions gold is a scoring band several oils can share, not a first place. Then check this bottle's harvest: it is not always the one the jury tasted."
				},
				{
					title: "A little bite",
					text: "In fresh extra virgin, balanced pungency and bitterness mean life, not fault."
				}
			]
		},
		faqTitle: "Frequently asked questions",
		faq: [
			{
				q: "Is 0.3º better than 0.5º?",
				a: "Not necessarily. Both can be extra virgin if the tasting is flawless. Acidity measures free acids, not intensity or pleasure. Between two extra virgins, freshness, variety and your taste decide."
			},
			{
				q: "Does “mild” mean lower quality?",
				a: "“Mild” usually means olive oil (refined + virgin), more neutral and stable for cooking. Not faulty, but do not expect the aromas of fresh extra virgin."
			},
			{
				q: "Is cold pressing better than centrifugation?",
				a: "Today almost all quality extra virgin comes from continuous centrifugation with good temperature control and hygiene. A “pressed” oil with no harvest or tasting data does not beat a well-made centrifuged one."
			},
			{
				q: "Can I fry with extra virgin?",
				a: "Yes. It is stable thanks to oleic acid and antioxidants, if you do not burn it. For long neutral frying, plain olive oil (refined + virgin) also works and is cheaper."
			},
			{
				q: "Why does it sting my throat?",
				a: "Because of the phenolic compounds in fresh oil, especially from green, early-harvest olives. If the sting is clean and fades, it is a good sign."
			},
			{
				q: "Does a gold medal mean it came first?",
				a: "Not necessarily. In many competitions, gold means the oil reached a scoring band within a specific list and category. Any exact placing has to be checked in that edition's official results. A medal is a clue; your bottle's harvest and your taste decide."
			},
			{
				q: "Does this guide copy the book?",
				a: "No. It is an original AOVE & Co explainer based on the technical literature quoted below and EU rules. For engineering detail, we point you to the book."
			}
		],
		ctaTitle: "Keep tasting",
		ctaText:
			"Labels guide you, but taste decides. At the gatherings we check it with three oils per edition, and the guides give you awards and varieties to compare.",
		ctaPremios: "Explore the awards guide",
		ctaVariedades: "See olive varieties",
		ctaEncuentros: "See gatherings",
		methodEyebrow: "Method and sources",
		methodTitle: "How this guide was made",
		methodItems: [
			"Original plain-language synthesis: it does not reproduce sentences from the book or the rules, only explains their ideas.",
			"Technical base: chapters 2 and 3 of Elaboración de aceites de oliva vírgenes on milling, malaxing, percolation, presses and centrifugation, and quality criteria.",
			"Grades and acidity follow EU olive oil marketing rules and International Olive Council criteria.",
			"Working temperatures in the mill (malaxing around 25-30 ºC, never above 35 ºC; cold extraction below 27 ºC).",
			"This page is independent and does not replace the official label or lab analysis."
		],
		sourcesTitle: "Essential bibliography",
		sourceBook:
			"Moreno Vega, A. & López Gálvez, M. Y. (2017). Elaboración de aceites de oliva vírgenes. Mundi-Prensa.",
		sourceNote:
			"An original AOVE & Co guide. For machinery detail, calculations and lab protocols, check the book at your library.",
		updated: "Last updated",
		breadcrumbHome: "Home",
		breadcrumbHistorias: "Publications",
		breadcrumbCurrent: "Labels without myths"
	}
};
