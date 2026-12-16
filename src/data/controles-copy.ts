import type { Lang } from "../i18n/config";

export interface ControlesCopy {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	badge: string;
	h1Lead: string;
	h1Highlight: string;
	lead: string;
	heroNote: string;
	intro: string[];
	patio: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	aceituna: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	numeros: {
		eyebrow: string;
		title: string;
		p1: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	laboratorio: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		bullets: string[];
		callout: string;
	};
	trazabilidad: {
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

export const controlesCopy: Record<Lang, ControlesCopy> = {
	es: {
		metaTitle: "Cómo controla la almazara la calidad del aceite | AOVE & Co",
		metaDescription:
			"Muestreo, humedad, grasa, acidez, peróxidos, absorbancia UV y cata: los controles básicos de almazara explicados en llano y cómo usarlos para elegir mejor.",
		eyebrow: "Publicaciones · Guía",
		badge: "Guía divulgativa · Del laboratorio a tu cocina",
		h1Lead: "Cómo sabe la almazara",
		h1Highlight: "que tu aceite es bueno.",
		lead: "Antes de que una botella diga “virgen extra”, la almazara ya ha pesado, olido, medido y anotado mucho. Esta guía traduce sus controles físicos y químicos a lenguaje de consumidor.",
		heroNote:
			"Contenido divulgativo original de AOVE & Co, inspirado en la bibliografía técnica citada al final. No reproduce ningún texto del libro.",
		intro: [
			"Cuando dejas una aceituna en el patio y recoges una botella meses después, por en medio hay un trabajo invisible: tomar muestras representativas, medir humedad y grasa, vigilar acidez y oxidación, y guardar registros para que cada lote se pueda rastrear.",
			"Tú no necesitas un laboratorio en casa. Pero si entiendes qué mira la almazara, entiendes por qué dos aceites con la misma variedad saben tan distinto, y qué pedir en una cata o en una tienda."
		],
		patio: {
			eyebrow: "01 · Patio",
			title: "Todo empieza antes de moler",
			p1: "La calidad se juega en la recepción: de qué parcela viene el fruto, si es de vuelo o de suelo, si llega limpio, sano y fresco, o si lleva horas esperando amontonado. Una aceituna magullada o atrojada fermenta, y eso luego se nota en el vaso.",
			p2: "Por eso la almazara separa calidades, limpia y lava, pesa y toma una pequeña muestra de cada entrega. Esa muestra manda: sirve para pagar con justicia al agricultor y para decidir qué depósito merece cada partida.",
			items: [
				{
					title: "Muestreo",
					text: "Un puñado bien tomado vale más que un camión mal mirado. Se recoge en cinta o a la salida del lavado para que represente al lote entero."
				},
				{
					title: "Selección visual",
					text: "Fruto sano de árbol por un lado; suelo, picado o fermentado por otro. Mezclarlo todo castiga al mejor aceite."
				},
				{
					title: "Rapidez",
					text: "Molturar pronto evita fermentaciones y subidas de acidez. El tiempo en troje es enemigo del frutado."
				},
				{
					title: "Agua limpia",
					text: "Lavar con agua potable y renovarla a tiempo evita olores y contaminaciones que luego cuesta quitar."
				}
			],
			callout: "Un gran aceite casi siempre fue una gran recepción."
		},
		aceituna: {
			eyebrow: "02 · Aceituna",
			title: "Tres preguntas a cada partida",
			p1: "Con la muestra del patio, el pequeño laboratorio de la almazara responde a tres preguntas muy prácticas, sin palabras raras. Son las que explican el rendimiento y el precio.",
			p2: "No son análisis para presumir: sirven para no mezclar lo bueno con lo regular y para ajustar molino y batidora a cada fruto.",
			items: [
				{
					title: "¿Cuánta agua trae?",
					text: "La humedad dice si la aceituna viene fresca, helada o pasada. Mucha agua complica la extracción y avisa de problemas."
				},
				{
					title: "¿Cuánta grasa esconde?",
					text: "La grasa total sobre materia seca es el potencial de aceite. Varía por variedad, madurez y campaña."
				},
				{
					title: "¿Cuánto aceite saldrá?",
					text: "El rendimiento industrial estima los kilos de aceite por cada 100 de aceituna. Es la base del pago al agricultor."
				}
			],
			callout: "Pagar por rendimiento, no solo por kilos, premia al que cuida el fruto."
		},
		numeros: {
			eyebrow: "03 · Aceite",
			title: "Los cinco números que vigilan tu botella",
			p1: "Una vez sale el aceite, la almazara controla que sea lo que dice ser y que aguante bien hasta tu cocina. Estos son los básicos, contados sin bata blanca:",
			items: [
				{
					title: "Acidez libre",
					text: "Mide ácidos grasos sueltos por roturas y fermentaciones. Virgen extra ≤0,8%. No sabe a ácido: es un chivato de fruto sano y proceso limpio."
				},
				{
					title: "Peróxidos",
					text: "Miden oxidación inicial. Si suben, el aceite envejece antes y pierde frescura. Luz, calor y aire los disparan."
				},
				{
					title: "Absorbancia UV (K)",
					text: "Una luz especial delata oxidación avanzada o mezclas con refinado. Es el control que impide colar gato por liebre."
				},
				{
					title: "Humedad e impurezas",
					text: "Restos de agua y partículas enturbian, fermentan y acortan la vida del aceite. Un buen filtrado y decantado se notan en la copa."
				},
				{
					title: "Cata",
					text: "Un panel entrenado no busca solo que pique: se fija en si los aromas son reconocibles y vuelven al tragar, en si amargo y picante dejan sitio al frutado, en si ninguna sensación tapa a las demás y en qué queda en boca al final. También penaliza defectos: avinado, atrojado, rancio, metálico. Sin cata no hay virgen extra."
				}
			],
			callout: "Química + cata: ningún número solo hace un virgen extra."
		},
		laboratorio: {
			eyebrow: "04 · Laboratorio",
			title: "Un mini-lab, no una NASA",
			p1: "La almazara no necesita un gran laboratorio para lo diario: le bastan equipos sencillos, bien calibrados, y un método constante. Lo importante es medir siempre igual y anotarlo todo.",
			p2: "En campaña verás gestos simples que valen oro:",
			bullets: [
				"Valorar con reactivos la acidez por volumetría, con bureta y fenolftaleína.",
				"Medir humedad secando una pequeña cantidad y pesando la pérdida.",
				"Comprobar peróxidos y UV con espectrofotómetro para detectar oxidación.",
				"Limpiar y calibrar básculas, termómetros y material tras cada serie."
			],
			callout: "Orden, limpieza y repetición: la calidad también es un hábito."
		},
		trazabilidad: {
			eyebrow: "05 · Trazabilidad",
			title: "Del agricultor al lote de tu botella",
			p1: "Cada entrega deja rastro: quién trajo qué variedad, de qué parcela, cuándo, con qué rendimiento y a qué depósito fue. Ese cuaderno —hoy informático— es lo que permite separar un virgen extra temprano de un virgen tardío, y responder si algo sale mal.",
			p2: "Como consumidor, la trazabilidad la ves en la contraetiqueta: campaña, lote, almazara y origen. Si falta todo eso, no hay historia que comprobar.",
			callout: "Sin registros no hay calidad demostrable."
		},
		checklist: {
			eyebrow: "En casa",
			title: "Tu mini-control en 5 minutos",
			intro: "Sin reactivos: vaso, nariz y un poco de atención.",
			tips: [
				{
					title: "Calienta la copa",
					text: "Tapa un vasito con la mano, gira y huele: ¿sale hierba, tomate, almendra, plátano? Eso es frutado. Si huele a vinagre, a humedad o a cartón, hay defecto."
				},
				{
					title: "Prueba un sorbo corto",
					text: "Deja que cubra la lengua, aspira un poco de aire y traga despacio: los aromas que regresan desde la garganta forman parte de la cata. Amargo equilibrado y picor limpio son señal de frescura."
				},
				{
					title: "Mira y guarda",
					text: "Color no manda, pero turbidez con posos y botella transparente al sol sí avisan. Guarda en oscuro, fresco y bien cerrado."
				},
				{
					title: "Compara cosechas",
					text: "Prueba el mismo productor en dos campañas. Entenderás humedad, madurez y campaña mejor que con diez etiquetas."
				},
				{
					title: "Pregunta en tienda",
					text: "Variedad, campaña, almazara y lote. Quien lo sabe, lo cuenta encantado; quien no, cambia de tema."
				}
			]
		},
		faqTitle: "Preguntas frecuentes",
		faq: [
			{
				q: "¿La acidez baja garantiza que me gustará?",
				a: "No. Garantiza fruto sano y proceso limpio, pero el gusto lo ponen la variedad, la madurez y la frescura. Un virgen extra de 0,4º puede ser suave o intenso."
			},
			{
				q: "¿Qué son los peróxidos en llano?",
				a: "El primer aviso de oxidación. Un aceite con peróxidos altos envejece antes. Por eso importan cosecha reciente, envase opaco y buena conservación."
			},
			{
				q: "¿Qué es K270 / K232 sin fórmulas?",
				a: "Dos medidas con luz ultravioleta que delatan oxidación o mezclas con refinado. La almazara las usa para que nadie cuele un aceite viejo como fresco."
			},
			{
				q: "¿Por qué mi aceite pica y el de mi madre no?",
				a: "Por variedad, madurez y campaña. La picual temprana pica más; una hojiblanca tardía es más dulce. Ninguna es mejor por sistema."
			},
			{
				q: "¿El poso del fondo es malo?",
				a: "No necesariamente, pero el aceite sin filtrar con humedad e impurezas se conserva peor. En casa, mejor filtrado o decantado y bien guardado."
			},
			{
				q: "¿Esta guía copia el libro?",
				a: "No. Es una explicación original de AOVE & Co a partir de la bibliografía citada abajo. Para protocolos, fórmulas y equipos, te remitimos al libro."
			}
		],
		ctaTitle: "Sigue probando",
		ctaText:
			"Los números orientan, pero la cuchara decide. En los encuentros practicamos esta mini-cata con tres aceites, y en las guías tienes premios y variedades para comparar.",
		ctaPremios: "Explorar la guía de premios",
		ctaVariedades: "Ver variedades de aceituna",
		ctaEncuentros: "Ver encuentros",
		methodEyebrow: "Método y fuentes",
		methodTitle: "Cómo se ha hecho esta guía",
		methodItems: [
			"Síntesis divulgativa original: no reproduce frases del libro ni fórmulas de laboratorio, solo explica sus ideas en llano.",
			"Base técnica: capítulo 4 de Elaboración de aceites de oliva vírgenes sobre muestreo, análisis de aceituna, aceite y orujo, equipos y trazabilidad.",
			"Valores de referencia según normativa europea y criterios del Consejo Oleícola Internacional para virgen extra y virgen.",
			"Enfoque de consumidor: qué controla la almazara y qué puedes comprobar tú sin laboratorio.",
			"Página independiente: no sustituye el análisis oficial ni la etiqueta."
		],
		sourcesTitle: "Bibliografía esencial",
		sourceBook:
			"Moreno Vega, A. y López Gálvez, M. Y. (2017). Elaboración de aceites de oliva vírgenes. Ediciones Mundi-Prensa, cap. 4.",
		sourceNote:
			"Guía original de AOVE & Co. Para métodos, reactivos y cálculos, consulta el libro en tu biblioteca.",
		updated: "Última actualización",
		breadcrumbHome: "Inicio",
		breadcrumbHistorias: "Publicaciones",
		breadcrumbCurrent: "Controles de calidad"
	},
	en: {
		metaTitle: "How the mill checks olive oil quality | AOVE & Co",
		metaDescription:
			"Sampling, moisture, fat, acidity, peroxides, UV absorbance and tasting: basic mill controls explained in plain language and how to use them.",
		eyebrow: "Publications · Guide",
		badge: "Plain-language guide · From lab to kitchen",
		h1Lead: "How the mill knows",
		h1Highlight: "your oil is good.",
		lead: "Long before a bottle says “extra virgin”, the mill has weighed, smelled, measured and written down a lot. This guide translates its physical and chemical checks into consumer language.",
		heroNote:
			"An original AOVE & Co explainer inspired by the technical literature quoted below. It does not reproduce any text from the book.",
		intro: [
			"Between leaving olives in the yard and picking up a bottle months later, there is invisible work: taking representative samples, measuring moisture and fat, watching acidity and oxidation, and keeping records so every batch can be traced.",
			"You do not need a lab at home. But if you understand what the mill looks at, you understand why two oils from the same variety taste so different, and what to ask for at a tasting or in a shop."
		],
		patio: {
			eyebrow: "01 · Yard",
			title: "It all starts before milling",
			p1: "Quality is decided at reception: which plot the fruit comes from, whether it is tree-picked or ground-picked, whether it arrives clean, healthy and fresh, or has spent hours piled up. Bruised or long-stored olives ferment, and you taste it later.",
			p2: "So the mill separates qualities, cleans and washes, weighs and takes a small sample from each delivery. That sample rules: it pays the farmer fairly and decides which tank each batch deserves.",
			items: [
				{
					title: "Sampling",
					text: "A well-taken handful beats a badly checked truckload. It is collected on the belt or after washing to represent the whole batch."
				},
				{
					title: "Visual sorting",
					text: "Healthy tree-picked fruit on one side; ground, damaged or fermented fruit on the other. Mixing everything punishes the best oil."
				},
				{
					title: "Speed",
					text: "Milling soon avoids fermentations and rising acidity. Time piled up is the enemy of fruitiness."
				},
				{
					title: "Clean water",
					text: "Washing with drinking water and renewing it on time avoids smells and contamination that are hard to remove later."
				}
			],
			callout: "Great oil was almost always great reception."
		},
		aceituna: {
			eyebrow: "02 · Olives",
			title: "Three questions for every batch",
			p1: "With the yard sample, the mill's small lab answers three very practical questions, with no jargon. They explain yield and price.",
			p2: "They are not analyses for show: they keep good and average lots apart and tune the mill and malaxer to each fruit.",
			items: [
				{
					title: "How much water?",
					text: "Moisture tells whether olives arrive fresh, frosted or overripe. Too much water complicates extraction and warns of trouble."
				},
				{
					title: "How much fat?",
					text: "Total fat on dry matter is the oil potential. It varies by variety, ripeness and season."
				},
				{
					title: "How much oil will come out?",
					text: "Industrial yield estimates kilos of oil per 100 of olives. It is the basis for paying farmers."
				}
			],
			callout: "Paying by yield, not just kilos, rewards careful growers."
		},
		numeros: {
			eyebrow: "03 · Oil",
			title: "The five numbers guarding your bottle",
			p1: "Once the oil flows, the mill checks that it is what it claims and that it will keep well until your kitchen. These are the basics, with no white coat:",
			items: [
				{
					title: "Free acidity",
					text: "It measures loose fatty acids from damage and fermentation. Extra virgin ≤0.8%. It does not taste sour: it signals healthy fruit and clean work."
				},
				{
					title: "Peroxides",
					text: "They measure early oxidation. When high, oil ages faster and loses freshness. Light, heat and air push them up."
				},
				{
					title: "UV absorbance (K)",
					text: "A special light reveals advanced oxidation or blends with refined oil. It stops old oil being passed off as fresh."
				},
				{
					title: "Moisture and impurities",
					text: "Leftover water and particles cloud, ferment and shorten oil life. Good settling and filtering show in the glass."
				},
				{
					title: "Tasting",
					text: "A trained panel does not look only for pungency: it checks whether aromas are recognisable and return on swallowing, whether bitterness and pungency leave room for fruitiness, whether any sensation covers the others, and what remains in the mouth at the end. It also penalises defects: winey, fusty, rancid, metallic. No tasting, no extra virgin."
				}
			],
			callout: "Chemistry + tasting: no single number makes extra virgin."
		},
		laboratorio: {
			eyebrow: "04 · Lab",
			title: "A mini-lab, not NASA",
			p1: "For daily work the mill does not need a big lab: simple, well-calibrated equipment and a steady method are enough. What matters is measuring always the same way and writing it down.",
			p2: "During harvest you will see simple gestures that are worth gold:",
			bullets: [
				"Titrating acidity with reagents, burette and phenolphthalein.",
				"Measuring moisture by drying a small amount and weighing the loss.",
				"Checking peroxides and UV with a spectrophotometer to spot oxidation.",
				"Cleaning and calibrating scales, thermometers and glassware after each run."
			],
			callout: "Order, cleanliness and repetition: quality is also a habit."
		},
		trazabilidad: {
			eyebrow: "05 · Traceability",
			title: "From farmer to your bottle's batch",
			p1: "Every delivery leaves a trail: who brought which variety, from which plot, when, with what yield and to which tank it went. That notebook — now software — is what keeps an early extra virgin apart from a late virgin, and answers if something goes wrong.",
			p2: "As a consumer you see traceability on the back label: harvest, batch, mill and origin. If all that is missing, there is no story to check.",
			callout: "No records, no provable quality."
		},
		checklist: {
			eyebrow: "At home",
			title: "Your 5-minute mini-check",
			intro: "No reagents: a glass, your nose and a little attention.",
			tips: [
				{
					title: "Warm the glass",
					text: "Cover a small glass with your hand, swirl and smell: grass, tomato, almond, banana? That is fruitiness. Vinegar, damp or cardboard means defect."
				},
				{
					title: "Take a short sip",
					text: "Let it cover your tongue, breathe in a little air and swallow slowly: aromas returning from the throat are part of the tasting. Balanced bitterness and clean pungency mean freshness."
				},
				{
					title: "Look and store",
					text: "Colour does not rule, but cloudy oil with sediment and clear bottles in sunlight do warn. Store dark, cool and well closed."
				},
				{
					title: "Compare harvests",
					text: "Taste the same producer across two seasons. You will learn more about moisture, ripeness and season than from ten labels."
				},
				{
					title: "Ask in the shop",
					text: "Variety, harvest, mill and batch. Who knows is happy to tell; who does not changes the subject."
				}
			]
		},
		faqTitle: "Frequently asked questions",
		faq: [
			{
				q: "Does low acidity guarantee I will like it?",
				a: "No. It guarantees healthy fruit and clean work, but taste comes from variety, ripeness and freshness. A 0.4º extra virgin can be mild or intense."
			},
			{
				q: "What are peroxides, plainly?",
				a: "The first warning of oxidation. Oil with high peroxides ages faster. That is why recent harvest, dark bottles and good storage matter."
			},
			{
				q: "What is K270 / K232 without formulas?",
				a: "Two ultraviolet-light measures that reveal oxidation or blends with refined oil. Mills use them so nobody passes off old oil as fresh."
			},
			{
				q: "Why does my oil sting and my mother's not?",
				a: "Variety, ripeness and season. Early Picual stings more; late Hojiblanca tastes sweeter. Neither is better by default."
			},
			{
				q: "Is sediment at the bottom bad?",
				a: "Not necessarily, but unfiltered oil with moisture and impurities keeps worse. At home, filtered or settled oil stored well is safer."
			},
			{
				q: "Does this guide copy the book?",
				a: "No. It is an original AOVE & Co explainer based on the literature below. For protocols, reagents and maths, we point you to the book."
			}
		],
		ctaTitle: "Keep tasting",
		ctaText:
			"Numbers guide you, but the spoon decides. At the gatherings we practise this mini-tasting with three oils, and the guides give you awards and varieties to compare.",
		ctaPremios: "Explore the awards guide",
		ctaVariedades: "See olive varieties",
		ctaEncuentros: "See gatherings",
		methodEyebrow: "Method and sources",
		methodTitle: "How this guide was made",
		methodItems: [
			"Original plain-language synthesis: it does not reproduce sentences from the book or lab formulas, only explains their ideas.",
			"Technical base: chapter 4 of Elaboración de aceites de oliva vírgenes on sampling, olive, oil and pomace analysis, equipment and traceability.",
			"Reference values follow EU rules and International Olive Council criteria for extra virgin and virgin.",
			"Consumer angle: what the mill checks and what you can check without a lab.",
			"Independent page: it does not replace official analysis or the label."
		],
		sourcesTitle: "Essential bibliography",
		sourceBook:
			"Moreno Vega, A. & López Gálvez, M. Y. (2017). Elaboración de aceites de oliva vírgenes. Mundi-Prensa, ch. 4.",
		sourceNote:
			"An original AOVE & Co guide. For methods, reagents and calculations, check the book at your library.",
		updated: "Last updated",
		breadcrumbHome: "Home",
		breadcrumbHistorias: "Publications",
		breadcrumbCurrent: "Quality controls"
	}
};
