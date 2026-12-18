import type { Lang, PageId } from "../i18n/config";

export interface QuizQuestion {
	id: string;
	question: string;
	options: string[];
	correct: number;
	explanation: string;
	link?: { pageId: PageId; label: string };
}

export interface QuizBand {
	min: number;
	max: number;
	title: string;
	text: string;
}

export interface QuizCopy {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	h1Lead: string;
	h1Highlight: string;
	lead: string;
	breadcrumbHome: string;
	breadcrumbHistorias: string;
	breadcrumbCurrent: string;
	startCta: string;
	startNote: string;
	questionLabel: string;
	ofLabel: string;
	nextCta: string;
	seeResultCta: string;
	correctLabel: string;
	wrongLabel: string;
	scoreLabel: string;
	shareCta: string;
	copied: string;
	retryCta: string;
	reviewTitle: string;
	reviewText: string;
	newsletterTitle: string;
	newsletterText: string;
	newsletterCta: string;
	disclaimer: string;
	learnEyebrow: string;
	learnTitle: string;
	learnText: string;
	learnLinks: { pageId: PageId; title: string; text: string }[];
	questions: QuizQuestion[];
	bands: QuizBand[];
}

export const quizCopy: Record<Lang, QuizCopy> = {
	es: {
		metaTitle: "¿Cuánto sabes de aceite de oliva? Test de 16 preguntas | AOVE & Co",
		metaDescription:
			"Test de aceite de oliva virgen extra: 16 preguntas sobre etiquetas, variedades, precios, salud, freidora de aire, historia y mitos. Con puntuación y explicación en cada respuesta.",
		eyebrow: "Juego · 16 preguntas",
		h1Lead: "¿Cuánto sabes de",
		h1Highlight: "aceite de oliva?",
		lead:
			"Dieciséis preguntas para comprobar lo que sabes —y lo que te han contado mal— sobre el aceite de oliva virgen extra. Sin registro, con puntuación y explicación en cada respuesta.",
		breadcrumbHome: "Inicio",
		breadcrumbHistorias: "Publicaciones",
		breadcrumbCurrent: "¿Cuánto sabes de aceite de oliva?",
		startCta: "Empezar el test",
		startNote: "16 preguntas · 3 minutos · sin registro",
		questionLabel: "Pregunta",
		ofLabel: "de",
		nextCta: "Siguiente",
		seeResultCta: "Ver resultado",
		correctLabel: "Correcto",
		wrongLabel: "No era esa",
		scoreLabel: "Aciertos",
		shareCta: "Compartir resultado",
		copied: "Enlace copiado",
		retryCta: "Volver a jugar",
		reviewTitle: "Lo que se te ha escapado",
		reviewText: "Cada respuesta enlaza a la guía donde está explicado.",
		newsletterTitle: "¿Te ha gustado? Hay más.",
		newsletterText:
			"Recibe avisos de nuevos test, guías y encuentros. Sin ruido y sin rellenar formularios eternos.",
		newsletterCta: "Recibir avisos",
		disclaimer:
			"Test divulgativo basado en las guías de AOVE & Co. No sustituye una cata ni una analítica.",
		learnEyebrow: "Sigue aprendiendo",
		learnTitle: "De dónde salen las preguntas",
		learnText:
			"Cada respuesta se apoya en una guía publicada. Si fallas una, tienes el enlace para resolverla sin buscar en veinte webs.",
		learnLinks: [
			{
				pageId: "historiaEtiquetas",
				title: "La etiqueta sin mitos",
				text: "Virgen extra, acidez, prensado y extracción en frío: qué significan de verdad."
			},
			{
				pageId: "historiaPanel",
				title: "Así trabaja un panel de cata",
				text: "El método oficial del COI: copia azul, mediana y de 8 a 12 catadores entrenados."
			},
			{
				pageId: "variedades",
				title: "24 variedades de aceituna",
				text: "Farga, Blanqueta, Picual, Arbequina y compañía, ordenadas por superficie."
			},
			{
				pageId: "historiaSalud",
				title: "AOVE y salud",
				text: "Lo que dice la ciencia y la única declaración de polifenoles autorizada."
			},
			{
				pageId: "historiaPiel",
				title: "Aceite de oliva y piel",
				text: "Lo que midió el ensayo de 2025 y el riesgo del uso diario a secas."
			},
			{
				pageId: "historiaFrito",
				title: "Freír con AOVE",
				text: "Punto de humo, freidora de aire y qué pasa con los fenoles cuando calientas."
			},
			{
				pageId: "historiaMaridaje",
				title: "Maridaje por variedad",
				text: "Pesa el plato, elige banda y busca tu plato en el buscador de 36 platos."
			},
			{
				pageId: "historiaAndalusi",
				title: "El aceite andalusí",
				text: "Aceite, aceituna, almazara y candil: palabras que llegaron del árabe."
			},
			{
				pageId: "historiaRoma",
				title: "Lo que consumían los romanos",
				text: "Dressel 20, tituli picti y el Monte Testaccio, la montaña de ánforas de Roma."
			}
		],
		questions: [
			{
				id: "frio",
				question: "En la etiqueta, «extracción en frío» significa que el aceite se obtuvo…",
				options: [
					"De aceitunas recogidas con frío",
					"Por debajo de 27 ºC",
					"Sin filtrar y con posos",
					"Con prensa de capachos"
				],
				correct: 1,
				explanation:
					"La UE reserva esa mención para aceites obtenidos por debajo de 27 ºC. Que luego sea más o menos aromático depende del fruto, del tiempo hasta el molino y de la conservación.",
				link: { pageId: "historiaEtiquetas", label: "Leer la guía de etiquetas" }
			},
			{
				id: "categoria",
				question: "¿Cuál de estas categorías es una mezcla de aceite refinado y virgen?",
				options: ["Virgen extra", "Virgen", "Aceite de oliva (a secas)", "Lampante"],
				correct: 2,
				explanation:
					"El «aceite de oliva» a secas no es zumo directo: parte de un refinado y se mezcla con virgen. Los «suave» e «intenso» de estantería suelen ser esta categoría.",
				link: { pageId: "historiaEtiquetas", label: "Ver las categorías" }
			},
			{
				id: "acidez",
				question: "Una acidez de 0,3 % en la etiqueta quiere decir que el aceite…",
				options: [
					"Sabe más suave",
					"Tiene menos ácidos grasos libres",
					"Pica menos en garganta",
					"Es más verde"
				],
				correct: 1,
				explanation:
					"La acidez mide ácidos grasos libres, no sabor. Un 0,3 % habla de fruto sano y proceso limpio; el picor y el amargor son otra cosa.",
				link: { pageId: "historiaEtiquetas", label: "Acidez, sin confusión" }
			},
			{
				id: "color",
				question: "¿Un color verde intenso garantiza que el aceite es mejor?",
				options: [
					"Sí, siempre",
					"No: el color no puntúa en la cata oficial",
					"Solo si es ecológico",
					"Solo si es temprano"
				],
				correct: 1,
				explanation:
					"El color no puntúa en la cata oficial. El verde suele indicar fruto temprano, pero lo que cuenta es un frutado limpio, sin defectos, y una buena conservación.",
				link: { pageId: "historiaEtiquetas", label: "Por qué el color engaña" }
			},
			{
				id: "panel",
				question: "En la cata oficial del COI, ¿qué no se puntúa?",
				options: ["El olor", "El gusto", "El color", "El picor en garganta"],
				correct: 2,
				explanation:
					"El método oficial valora olor y gusto en una copia de tintación azul —el color ni se mira, para no condicionar—. Un panel cualificado lo forman entre 8 y 12 catadores entrenados unas 40 horas.",
				link: { pageId: "historiaPanel", label: "Ver cómo trabaja un panel" }
			},
			{
				id: "farga",
				question: "¿Qué variedad valenciana está ligada a olivos milenarios del norte de Castellón?",
				options: ["Picual", "Arbequina", "Farga", "Hojiblanca"],
				correct: 2,
				explanation:
					"La Farga es la variedad de referencia del norte de Castellón. Da un perfil de entrada dulce, amargo medio y picante ligero, con matices florales y de frutos secos.",
				link: { pageId: "variedades", label: "Ver la ficha de la Farga" }
			},
			{
				id: "rendimiento",
				question: "Para un litro de AOVE de aceituna verde hacen falta, más o menos…",
				options: ["2–3 kg", "4–5 kg", "5–6 kg", "8–10 kg"],
				correct: 2,
				explanation:
					"La aceituna verde trae menos aceite: unos 5–6 kg por litro frente a 4–5 kg de la madura. Por eso el temprano auténtico no puede costar como un convencional.",
				link: { pageId: "historiaPorcentajes", label: "Entender el rendimiento" }
			},
			{
				id: "efsa",
				question: "La declaración de salud sobre polifenoles exige…",
				options: [
					"5 g al día de cualquier aceite",
					"20 g al día de un aceite con al menos 5 mg de hidroxitirosol y derivados",
					"50 g al día de virgen extra",
					"No exige ninguna cantidad"
				],
				correct: 1,
				explanation:
					"Es la condición exacta del Reglamento UE 432/2012: 20 g al día —unas dos cucharadas— de un aceite con al menos 5 mg de hidroxitirosol y derivados. Los tempranos verdes suelen encajar, pero pide la analítica.",
				link: { pageId: "historiaSalud", label: "Leer la guía de salud" }
			},
			{
				id: "piel",
				question: "¿Es buena idea echarse aceite de oliva en la cara a diario?",
				options: [
					"Sí, es lo que llevan las cremas",
					"No está demostrado: puede alterar la barrera cutánea",
					"Solo si es virgen extra",
					"Solo en verano"
				],
				correct: 1,
				explanation:
					"El ácido oleico puede desorganizar la barrera de la piel —lo midió Danby en 2013— y el ensayo clínico de 2025 es más contenido que el marketing. En cosmética el aceite va formulado, no a secas.",
				link: { pageId: "historiaPiel", label: "Leer la guía de aceite y piel" }
			},
			{
				id: "freir",
				question: "¿Freír con AOVE es una mala idea?",
				options: [
					"Sí: humea antes y se degrada más",
					"No: es estable si no lo quemas",
					"Solo vale para frituras cortas",
					"Solo si es un aceite suave"
				],
				correct: 1,
				explanation:
					"El virgen extra aguanta bien la fritura por su equilibrio de ácido oleico y antioxidantes. El calor se lleva los fenoles con el tiempo: reserva el más intenso para crudo y usa uno medio para la sartén.",
				link: { pageId: "historiaFrito", label: "Freír sin miedo" }
			},
			{
				id: "airfryer",
				question: "La freidora de aire usa menos aceite… ¿pero qué no evita?",
				options: [
					"La grasa que ya lleva el congelado prefrito",
					"El tiempo de cocción",
					"Que el producto sea ultraprocesado",
					"Nada: lo evita todo"
				],
				correct: 0,
				explanation:
					"Las patatas prefritas y los nuggets ya vienen fritos en fábrica con aceite de semilla o palma: la freidora de aire termina esa fritura industrial. Su carril natural es justo el ultraprocesado, que en España ronda el 24 % de la energía de la dieta.",
				link: { pageId: "historiaFrito", label: "La freidora de aire, con datos" }
			},
			{
				id: "tiempo",
				question: "¿El aceite mejora con el tiempo, como el vino?",
				options: [
					"Sí, gana complejidad",
					"No: se consume en 9–12 meses tras la cosecha",
					"Solo el temprano",
					"Solo si está en tinaja"
				],
				correct: 1,
				explanation:
					"El aceite no mejora con el tiempo: la luz, el calor y el oxígeno lo oxidan. Guárdalo cerrado, fresco y oscuro, y consúmelo en 9–12 meses tras la cosecha.",
				link: { pageId: "historiaEtiquetas", label: "Cómo conservarlo" }
			},
			{
				id: "premio",
				question: "¿Un premio garantiza que un AOVE es el mejor para ti?",
				options: [
					"Sí, si es oro",
					"No: es una pista, no una verdad absoluta",
					"Solo si es ecológico",
					"Solo si es de Jaén"
				],
				correct: 1,
				explanation:
					"Un premio depende de la categoría, el panel, la cosecha y las muestras presentadas. Sirve para descubrir referencias, no para decidir por ti: prueba y compara.",
				link: { pageId: "historiaPalmares", label: "Lo que un palmarés no te cuenta" }
			},
			{
				id: "andalusi",
				question: "¿De dónde viene la palabra «aceite»?",
				options: [
					"Del latín oleum directamente",
					"Del árabe andalusí azzáyt, y este del arameo",
					"Del griego elaion",
					"Del francés huile"
				],
				correct: 1,
				explanation:
					"Lo certifica el DLE: aceite viene del árabe hispánico azzáyt (clásico azzayt, del arameo zaytā). Antes de esa palabra, el castellano decía óleo. Y aceituna es su diminutivo: «la aceitita».",
				link: { pageId: "historiaAndalusi", label: "Leer la guía andalusí" }
			},
			{
				id: "romanos",
				question: "¿Cómo llegaba el aceite de la Bética a Roma?",
				options: [
					"En botellas de vidrio selladas",
					"En ánforas Dressel 20, a granel por mar",
					"En toneles de madera",
					"En latas de hojalata"
				],
				correct: 1,
				explanation:
					"Las ánforas Dressel 20 —unos 60–70 litros— cruzaban el Mediterráneo selladas con corcho y numeradas con tituli picti. Los cascos vacíos se apilaron por millones en el Monte Testaccio, la montaña artificial de Roma.",
				link: { pageId: "historiaRoma", label: "Ver la guía de romanos" }
			},
			{
				id: "maridaje",
				question: "Al elegir el aceite para un plato, lo primero que hay que pesar es…",
				options: ["El color del plato", "El peso del plato", "El precio del aceite", "La forma de la botella"],
				correct: 1,
				explanation:
					"Plato ligero pide aceite delicado; plato contundente, aceite intenso; y en medio, la preparación decide. Tres preguntas y tres bandas, y aciertas casi siempre.",
				link: { pageId: "historiaMaridaje", label: "Ver el maridaje por variedad" }
			}
		],
		bands: [
			{
				min: 0,
				max: 5,
				title: "Aprendiz de almazara",
				text: "Hay mucho aceite por descubrir. Empieza por la etiqueta y por una cata: en dos minutos cambia la forma de comprar."
			},
			{
				min: 6,
				max: 11,
				title: "Catador en prácticas",
				text: "Ya tienes lo básico. Te faltan un par de mitos por desmontar y algo de calle de almazara."
			},
			{
				min: 12,
				max: 15,
				title: "Nariz fina",
				text: "Se nota que has leído, catado y preguntado. Estás a un paso de discutir de fenoles sin mirar el móvil."
			},
			{
				min: 16,
				max: 16,
				title: "Maestro/a del AOVE",
				text: "Dieciséis de dieciséis. Puedes dar la cata, leer la etiqueta y desmontar el mito del punto de humo en la sobremesa."
			}
		]
	},
	en: {
		metaTitle: "How much do you know about olive oil? 16-question quiz | AOVE & Co",
		metaDescription:
			"Extra virgin olive oil quiz: 16 questions on labels, varieties, yields, health, air fryers, history and myths. With a score and an explanation for every answer.",
		eyebrow: "Quiz · 16 questions",
		h1Lead: "How much do you know about",
		h1Highlight: "olive oil?",
		lead:
			"Sixteen questions to check what you know —and what you have been told wrong— about extra virgin olive oil. No sign-up, with a score and an explanation for every answer.",
		breadcrumbHome: "Home",
		breadcrumbHistorias: "Publications",
		breadcrumbCurrent: "How much do you know about olive oil?",
		startCta: "Start the quiz",
		startNote: "16 questions · 3 minutes · no sign-up",
		questionLabel: "Question",
		ofLabel: "of",
		nextCta: "Next",
		seeResultCta: "See result",
		correctLabel: "Correct",
		wrongLabel: "Not quite",
		scoreLabel: "Correct answers",
		shareCta: "Share result",
		copied: "Link copied",
		retryCta: "Play again",
		reviewTitle: "What slipped past you",
		reviewText: "Each answer links to the guide where it is explained.",
		newsletterTitle: "Enjoyed it? There's more.",
		newsletterText:
			"Get new quizzes, guides and gathering dates. No noise and no endless forms.",
		newsletterCta: "Get updates",
		disclaimer:
			"An educational quiz based on AOVE & Co guides. It does not replace a tasting or a lab analysis.",
		learnEyebrow: "Keep learning",
		learnTitle: "Where the questions come from",
		learnText:
			"Every answer is backed by a published guide. If you miss one, the link is right there instead of twenty tabs.",
		learnLinks: [
			{
				pageId: "historiaEtiquetas",
				title: "Labels without myths",
				text: "Extra virgin, acidity, pressing and cold extraction: what they really mean."
			},
			{
				pageId: "historiaPanel",
				title: "Inside a tasting panel",
				text: "The official IOC method: blue glass, medians and 8 to 12 trained tasters."
			},
			{
				pageId: "variedades",
				title: "24 olive varieties",
				text: "Farga, Blanqueta, Picual, Arbequina and the rest, ordered by area."
			},
			{
				pageId: "historiaSalud",
				title: "EVOO and health",
				text: "What science says and the only authorised polyphenol claim."
			},
			{
				pageId: "historiaPiel",
				title: "Olive oil and skin",
				text: "What the 2025 trial measured and the risk of daily raw use."
			},
			{
				pageId: "historiaFrito",
				title: "Frying with EVOO",
				text: "Smoke point, the air fryer and what happens to phenols under heat."
			},
			{
				pageId: "historiaMaridaje",
				title: "Pairing by variety",
				text: "Weigh the dish, pick a band and search among 36 crossed dishes."
			},
			{
				pageId: "historiaAndalusi",
				title: "Andalusi olive oil",
				text: "Aceite, aceituna, almazara and candil: words that came from Arabic."
			},
			{
				pageId: "historiaRoma",
				title: "What Romans consumed",
				text: "Dressel 20, tituli picti and Monte Testaccio, Rome's mountain of amphorae."
			}
		],
		questions: [
			{
				id: "cold",
				question: "On the label, “cold extraction” means the oil was obtained…",
				options: [
					"From olives picked in cold weather",
					"Below 27 °C",
					"Unfiltered, with sediment",
					"With a mat press"
				],
				correct: 1,
				explanation:
					"EU rules reserve that wording for oils obtained below 27 °C. How aromatic it ends up depends on the fruit, the time to the mill and storage.",
				link: { pageId: "historiaEtiquetas", label: "Read the labels guide" }
			},
			{
				id: "grade",
				question: "Which of these grades is a blend of refined and virgin oil?",
				options: ["Extra virgin", "Virgin", "Olive oil (plain)", "Lampante"],
				correct: 2,
				explanation:
					"Plain “olive oil” is not direct juice: it starts from refined oil and is blended with virgin. The “mild” and “intense” supermarket bottles are usually this grade.",
				link: { pageId: "historiaEtiquetas", label: "See the grades" }
			},
			{
				id: "acidity",
				question: "A label acidity of 0.3% means the oil…",
				options: [
					"Tastes milder",
					"Has fewer free fatty acids",
					"Stings less in the throat",
					"Is greener"
				],
				correct: 1,
				explanation:
					"Acidity measures free fatty acids, not flavour. 0.3% points to healthy fruit and clean processing; pungency and bitterness are a different matter.",
				link: { pageId: "historiaEtiquetas", label: "Acidity, without confusion" }
			},
			{
				id: "colour",
				question: "Does an intense green colour guarantee better quality?",
				options: [
					"Yes, always",
					"No: colour is not scored in official tasting",
					"Only if it is organic",
					"Only if it is early harvest"
				],
				correct: 1,
				explanation:
					"Colour is not scored in official tasting. Green usually points to early fruit, but what counts is clean fruitiness, no defects and good storage.",
				link: { pageId: "historiaEtiquetas", label: "Why colour misleads" }
			},
			{
				id: "panel",
				question: "In the official IOC tasting, what is not scored?",
				options: ["Smell", "Taste", "Colour", "Throat pungency"],
				correct: 2,
				explanation:
					"The official method scores smell and taste in a blue-tinted glass — colour is not even looked at, to avoid bias. A qualified panel has 8 to 12 tasters trained for some 40 hours.",
				link: { pageId: "historiaPanel", label: "See how a panel works" }
			},
			{
				id: "farga",
				question: "Which Valencian variety is linked to ancient trees in northern Castellón?",
				options: ["Picual", "Arbequina", "Farga", "Hojiblanca"],
				correct: 2,
				explanation:
					"Farga is the reference variety in northern Castellón. It gives a sweet entry, medium bitterness and light pungency, with floral and nutty notes.",
				link: { pageId: "variedades", label: "See the Farga profile" }
			},
			{
				id: "yield",
				question: "Roughly how many kilos of green olives does one litre of EVOO need?",
				options: ["2–3 kg", "4–5 kg", "5–6 kg", "8–10 kg"],
				correct: 2,
				explanation:
					"Green olives carry less oil: about 5–6 kg per litre, against 4–5 kg for ripe fruit. That is why genuine early harvest cannot cost the same as a conventional oil.",
				link: { pageId: "historiaPorcentajes", label: "Understand the yield" }
			},
			{
				id: "efsa",
				question: "The health claim on polyphenols requires…",
				options: [
					"5 g a day of any oil",
					"20 g a day of an oil with at least 5 mg of hydroxytyrosol and derivatives",
					"50 g a day of extra virgin",
					"No amount at all"
				],
				correct: 1,
				explanation:
					"It is the exact condition in EU Regulation 432/2012: 20 g a day —about two tablespoons— of an oil with at least 5 mg of hydroxytyrosol and derivatives. Early green oils often qualify, but ask for the analysis.",
				link: { pageId: "historiaSalud", label: "Read the health guide" }
			},
			{
				id: "skin",
				question: "Is putting olive oil on your face daily a good idea?",
				options: [
					"Yes, it is what creams contain",
					"Not proven: it can disrupt the skin barrier",
					"Only if it is extra virgin",
					"Only in summer"
				],
				correct: 1,
				explanation:
					"Free oleic acid can disrupt the skin barrier — measured by Danby in 2013 — and the 2025 clinical trial is far more modest than the marketing. In cosmetics the oil comes formulated, not raw.",
				link: { pageId: "historiaPiel", label: "Read the skin guide" }
			},
			{
				id: "frying",
				question: "Is frying with EVOO a bad idea?",
				options: [
					"Yes: it smokes sooner and degrades more",
					"No: it is stable if you do not burn it",
					"It only works for short frying",
					"Only if the oil is mild"
				],
				correct: 1,
				explanation:
					"Extra virgin handles frying well thanks to its oleic acid and antioxidants. Heat does strip phenols over time: keep the most intense oil for raw use and use a medium one in the pan.",
				link: { pageId: "historiaFrito", label: "Frying without fear" }
			},
			{
				id: "airfryer",
				question: "The air fryer uses less oil… but what does it not avoid?",
				options: [
					"The fat already carried by prefrozen food",
					"Cooking time",
					"The product being ultra-processed",
					"Nothing: it avoids it all"
				],
				correct: 0,
				explanation:
					"Prefried chips and nuggets arrive already fried at the factory in seed or palm oil: the air fryer finishes that industrial frying. Its natural lane is precisely ultra-processed food, which supplies about 24% of dietary energy in Spain.",
				link: { pageId: "historiaFrito", label: "The air fryer, with data" }
			},
			{
				id: "time",
				question: "Does oil improve with age, like wine?",
				options: [
					"Yes, it gains complexity",
					"No: consume it within 9–12 months of harvest",
					"Only early harvest does",
					"Only in clay jars"
				],
				correct: 1,
				explanation:
					"Oil does not improve with age: light, heat and oxygen oxidise it. Keep it sealed, cool and dark, and consume it within 9–12 months of harvest.",
				link: { pageId: "historiaEtiquetas", label: "How to store it" }
			},
			{
				id: "award",
				question: "Does an award guarantee an EVOO is the best for you?",
				options: [
					"Yes, if it is gold",
					"No: it is a clue, not absolute truth",
					"Only if it is organic",
					"Only if it is from Jaén"
				],
				correct: 1,
				explanation:
					"An award depends on the category, the panel, the harvest and the samples entered. It helps you discover references, not decide for you: taste and compare.",
				link: { pageId: "historiaPalmares", label: "What an awards list doesn't tell you" }
			},
			{
				id: "andalusi",
				question: "Where does the word “aceite” (oil) come from?",
				options: [
					"Directly from Latin oleum",
					"From Andalusi Arabic azzáyt, and before that Aramaic",
					"From Greek elaion",
					"From French huile"
				],
				correct: 1,
				explanation:
					"The Royal Academy's dictionary certifies it: aceite comes from Hispano-Arabic azzáyt (Classical azzayt, from Aramaic zaytā). Before that word, Spanish said óleo. And aceituna is its diminutive: “the little oil”.",
				link: { pageId: "historiaAndalusi", label: "Read the Andalusi guide" }
			},
			{
				id: "romans",
				question: "How did oil travel from Baetica to Rome?",
				options: [
					"In sealed glass bottles",
					"In Dressel 20 amphorae, in bulk by sea",
					"In wooden barrels",
					"In tin cans"
				],
				correct: 1,
				explanation:
					"Dressel 20 amphorae — some 60–70 litres — crossed the Mediterranean sealed with cork and numbered with tituli picti. The empty shards piled up by the millions at Monte Testaccio, Rome's artificial mountain.",
				link: { pageId: "historiaRoma", label: "See the Romans guide" }
			},
			{
				id: "pairing",
				question: "When choosing oil for a dish, the first thing to weigh is…",
				options: ["The dish's colour", "The dish's weight", "The oil's price", "The bottle's shape"],
				correct: 1,
				explanation:
					"A light dish asks for a delicate oil; a hearty dish, an intense one; in between, preparation decides. Three questions, three bands, and you are right almost every time.",
				link: { pageId: "historiaMaridaje", label: "See pairing by variety" }
			}
		],
		bands: [
			{
				min: 0,
				max: 5,
				title: "Mill apprentice",
				text: "Plenty of oil left to discover. Start with the label and a tasting: two minutes can change how you buy."
			},
			{
				min: 6,
				max: 11,
				title: "Taster in training",
				text: "You have the basics. A couple of myths still need dismantling and a bit of mill-floor experience."
			},
			{
				min: 12,
				max: 15,
				title: "Fine nose",
				text: "You have read, tasted and asked. One step away from discussing phenols without checking your phone."
			},
			{
				min: 16,
				max: 16,
				title: "EVOO master",
				text: "Sixteen out of sixteen. You can lead the tasting, read the label and dismantle the smoke-point myth at dinner."
			}
		]
	}
};
