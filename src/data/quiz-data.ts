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
		metaTitle: "¿Cuánto sabes de aceite de oliva? Test de 10 preguntas | AOVE & Co",
		metaDescription:
			"Test de aceite de oliva virgen extra: 10 preguntas sobre etiquetas, variedades, precios, salud y mitos. Con puntuación y explicación en cada respuesta.",
		eyebrow: "Juego · 10 preguntas",
		h1Lead: "¿Cuánto sabes de",
		h1Highlight: "aceite de oliva?",
		lead:
			"Diez preguntas para comprobar lo que sabes —y lo que te han contado mal— sobre el aceite de oliva virgen extra. Sin registro, con puntuación y explicación en cada respuesta.",
		breadcrumbHome: "Inicio",
		breadcrumbHistorias: "Publicaciones",
		breadcrumbCurrent: "¿Cuánto sabes de aceite de oliva?",
		startCta: "Empezar el test",
		startNote: "10 preguntas · 2 minutos · sin registro",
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
				pageId: "historiaFrito",
				title: "Freír con AOVE",
				text: "Qué pasa con el punto de humo, la degradación y los fenoles cuando calientas."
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
			}
		],
		bands: [
			{
				min: 0,
				max: 3,
				title: "Aprendiz de almazara",
				text: "Hay mucho aceite por descubrir. Empieza por la etiqueta y por una cata: en dos minutos cambia la forma de comprar."
			},
			{
				min: 4,
				max: 6,
				title: "Catador en prácticas",
				text: "Ya tienes lo básico. Te faltan un par de mitos por desmontar y algo de calle de almazara."
			},
			{
				min: 7,
				max: 9,
				title: "Nariz fina",
				text: "Se nota que has leído, catado y preguntado. Estás a un paso de discutir de fenoles sin mirar el móvil."
			},
			{
				min: 10,
				max: 10,
				title: "Maestro/a del AOVE",
				text: "Diez de diez. Puedes dar la cata, leer la etiqueta y desmontar el mito del punto de humo en la sobremesa."
			}
		]
	},
	en: {
		metaTitle: "How much do you know about olive oil? 10-question quiz | AOVE & Co",
		metaDescription:
			"Extra virgin olive oil quiz: 10 questions on labels, varieties, yields, health and myths. With a score and an explanation for every answer.",
		eyebrow: "Quiz · 10 questions",
		h1Lead: "How much do you know about",
		h1Highlight: "olive oil?",
		lead:
			"Ten questions to check what you know —and what you have been told wrong— about extra virgin olive oil. No sign-up, with a score and an explanation for every answer.",
		breadcrumbHome: "Home",
		breadcrumbHistorias: "Publications",
		breadcrumbCurrent: "How much do you know about olive oil?",
		startCta: "Start the quiz",
		startNote: "10 questions · 2 minutes · no sign-up",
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
				pageId: "historiaFrito",
				title: "Frying with EVOO",
				text: "What happens to smoke point, degradation and phenols when you heat it."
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
			}
		],
		bands: [
			{
				min: 0,
				max: 3,
				title: "Mill apprentice",
				text: "Plenty of oil left to discover. Start with the label and a tasting: two minutes can change how you buy."
			},
			{
				min: 4,
				max: 6,
				title: "Taster in training",
				text: "You have the basics. A couple of myths still need dismantling and a bit of mill-floor experience."
			},
			{
				min: 7,
				max: 9,
				title: "Fine nose",
				text: "You have read, tasted and asked. One step away from discussing phenols without checking your phone."
			},
			{
				min: 10,
				max: 10,
				title: "EVOO master",
				text: "Ten out of ten. You can lead the tasting, read the label and dismantle the smoke-point myth at dinner."
			}
		]
	}
};
