import type { Lang } from "../i18n/config";

export interface PorcentajesCopy {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	badge: string;
	h1Lead: string;
	h1Highlight: string;
	lead: string;
	heroNote: string;
	intro: string[];
	calidad: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	humedad: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	grasa: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	rendimiento: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	ejemplo: {
		eyebrow: string;
		title: string;
		p1: string;
		steps: { label: string; value: string; text: string }[];
		callout: string;
	};
	madurez: {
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
		items: { title: string; text: string }[];
		callout: string;
	};
	glosario: {
		eyebrow: string;
		title: string;
		intro: string;
		terms: { term: string; definition: string }[];
	};
	faqTitle: string;
	faq: { q: string; a: string }[];
	ctaTitle: string;
	ctaText: string;
	ctaControles: string;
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

export const porcentajesCopy: Record<Lang, PorcentajesCopy> = {
	es: {
		metaTitle:
			"Los porcentajes de la aceituna: grasa, humedad y rendimiento | AOVE & Co",
		metaDescription:
			"Qué significan el 22% de grasa, el 50% de humedad y el 19,5% de rendimiento industrial. Guía para entender los números del agricultor y la almazara.",
		eyebrow: "Publicaciones · Guía",
		badge: "Guía divulgativa · Los números del patio",
		h1Lead: "Del 22% del agricultor",
		h1Highlight: "al 19,5% de la almazara.",
		lead: "Humedad, grasa, aceite húmedo y rendimiento industrial: cuatro números que se parecen, pero no significan lo mismo. Esta guía traduce el lenguaje del patio y de la báscula.",
		heroNote:
			"Contenido divulgativo original de AOVE & Co, inspirado en la bibliografía técnica citada al final. No reproduce textos ni protocolos del libro.",
		intro: [
			"Cuando un agricultor dice “esta aceituna viene al 22%” y la almazara responde “el rendimiento es 19,5”, no se están contradiciendo. Están hablando de cosas distintas: una es la grasa que contiene el fruto; la otra, el aceite que se estima sacar.",
			"Entender esos porcentajes sirve para leer una analítica, discutir una liquidación con criterio y saber por qué una campaña con buena aceituna puede dar menos aceite del esperado."
		],
		calidad: {
			eyebrow: "01 · Calidad",
			title: "La calidad no cabe en un solo porcentaje",
			p1: "Antes de pesar y analizar, la almazara mira el fruto. No es lo mismo una aceituna sana recogida del árbol que una magullada, picada de mosca o con días de suelo. Esa primera clasificación visual condiciona todo lo que viene después.",
			p2: "A partir de ahí se mide la composición: cuánta agua trae, cuánta grasa contiene y qué rendimiento se puede esperar. La calidad es la suma de estado sanitario, madurez, limpieza y composición; no un número único.",
			items: [
				{
					title: "Estado sanitario",
					text: "Fruto sano, sin hongos ni fermentaciones. Es la base del frutado y de una acidez baja."
				},
				{
					title: "Madurez",
					text: "Ni verde ni pasado: el punto justo equilibra aceite, aroma y estabilidad."
				},
				{
					title: "Limpieza",
					text: "Hojas, tierra y piedras no son aceite. Las impurezas se controlan y forman parte de la muestra."
				},
				{
					title: "Variedad y campaña",
					text: "Dos aceitunas pueden dar el mismo porcentaje de grasa y aceites muy distintos."
				}
			],
			callout: "Un buen porcentaje con fruto malo sigue dando mal aceite."
		},
		humedad: {
			eyebrow: "02 · Humedad",
			title: "El agua que no se paga",
			p1: "La humedad es el porcentaje de agua del fruto. Una aceituna recién cogida puede rondar el 50%, y esa agua no se convierte en aceite: solo añade peso y complica la extracción.",
			p2: "Por eso la humedad se mide siempre. No es un dato menor: cambia el rendimiento, afecta a la conservación y explica por qué dos partidas con la misma grasa pueden pagarse distinto.",
			items: [
				{
					title: "Fruto fresco",
					text: "Una humedad alta no es mala por sí sola; en campaña temprana es normal."
				},
				{
					title: "Fruto pasado",
					text: "Si baja o sube de forma rara, puede avisar de sobremaduración, helada o mal almacenamiento."
				},
				{
					title: "Materia seca",
					text: "Todo lo que no es agua. Es la base para comparar la grasa entre partidas."
				}
			],
			callout: "El agua pesa, pero no da aceite."
		},
		grasa: {
			eyebrow: "03 · Grasa",
			title: "Cuánta grasa esconde el fruto",
			p1: "La grasa total es el potencial de aceite de la aceituna. Se puede expresar de dos formas: sobre el fruto tal cual, en húmedo, o sobre la materia seca, descontando el agua.",
			p2: "La segunda es la más útil para comparar: una aceituna con mucha agua puede parecer pobre en grasa y, sin embargo, tener una buena proporción sobre su materia seca.",
			items: [
				{
					title: "Grasa en húmedo",
					text: "El porcentaje sobre la aceituna entera, con su agua. Es el número que suele oírse en el patio."
				},
				{
					title: "Grasa sobre materia seca",
					text: "El porcentaje descontando el agua. Sirve para comparar partidas y variedades."
				},
				{
					title: "Aceite húmedo",
					text: "El aceite que corresponde al fruto tal cual. Es el paso intermedio hacia el rendimiento."
				}
			],
			callout: "No es lo mismo “22% de grasa” que “22% de aceite extraído”."
		},
		rendimiento: {
			eyebrow: "04 · Rendimiento",
			title: "Lo que de verdad sale de la almazara",
			p1: "El rendimiento industrial es la estimación de aceite que se obtendrá por cada 100 kilos de aceituna. No es la grasa del fruto: parte de ella y resta una corrección por la materia seca desgrasada, es decir, por lo que no es agua ni aceite.",
			p2: "Esa corrección depende de la instalación y se mueve en un coeficiente pequeño, entre 0,085 y 0,09. Por eso el rendimiento suele quedar unos puntos por debajo de la grasa húmeda.",
			items: [
				{
					title: "Base del pago",
					text: "En la práctica, es el porcentaje que suele usarse para liquidar la partida al agricultor."
				},
				{
					title: "No es una promesa",
					text: "Es una estimación de laboratorio; la extracción real puede variar según la fábrica y el fruto."
				},
				{
					title: "Materia seca desgrasada",
					text: "La parte del fruto que no es agua ni aceite. Cuanto más alta, mayor es la corrección."
				}
			],
			callout: "El rendimiento no resta calidad: descuenta lo que no se puede extraer."
		},
		ejemplo: {
			eyebrow: "05 · Ejemplo",
			title: "El cálculo que aclara el lío",
			p1: "Con una aceituna de 50% de humedad y 22% de grasa en húmedo, el rendimiento industrial se queda en torno al 19,5%. Así se pasa de un número a otro:",
			steps: [
				{
					label: "Humedad",
					value: "50%",
					text: "La mitad del fruto es agua."
				},
				{
					label: "Grasa en húmedo",
					value: "22%",
					text: "Es la grasa sobre el fruto tal cual."
				},
				{
					label: "Grasa sobre materia seca",
					value: "44%",
					text: "22 ÷ 50 × 100. El fruto tiene 44% de grasa en su parte seca."
				},
				{
					label: "Materia seca desgrasada",
					value: "28%",
					text: "100 − 50 − 22. Es lo que no es agua ni aceite."
				},
				{
					label: "Corrección",
					value: "2,5 puntos",
					text: "0,09 × 28 ≈ 2,5. Es la parte que se descuenta por la instalación."
				},
				{
					label: "Rendimiento industrial",
					value: "≈19,5%",
					text: "22 − 2,5 = 19,5. Es el aceite que se estima extraer."
				}
			],
			callout: "El 22% del agricultor y el 19,5% de la almazara pueden ser los dos correctos."
		},
		madurez: {
			eyebrow: "06 · Madurez",
			title: "El calendario del olivar",
			p1: "El índice de madurez se calcula con 100 aceitunas al azar y una escala de 0 a 7, según el color de la piel y de la pulpa. No es un porcentaje, pero explica muchos porcentajes: a más madurez, más aceite y menos frescura aromática.",
			p2: "El libro sitúa el mejor momento de recolección en el grado 5. Antes, el fruto pesa menos y cuesta más; después, el aceite gana cantidad pero pierde carácter y estabilidad.",
			items: [
				{
					title: "0-2",
					text: "Verde o amarillo. Fruto duro, poco aceite y aromas muy verdes."
				},
				{
					title: "3-4",
					text: "Empieza el cambio de color. Es la horquilla de los aceites más frescos."
				},
				{
					title: "5",
					text: "Punto de referencia: piel negra y pulpa violeta hasta la mitad."
				},
				{
					title: "6-7",
					text: "Fruto muy maduro. Más rendimiento, pero aceite más plano y delicado."
				}
			],
			callout: "La madurez no se mide en porcentaje, pero se nota en la botella."
		},
		acidez: {
			eyebrow: "07 · Acidez",
			title: "El número que es del aceite, no del fruto",
			p1: "La acidez no mide el sabor ácido ni la grasa de la aceituna. Es el porcentaje de ácidos grasos libres del aceite, expresado como ácido oleico, y sube cuando el fruto se rompe, fermenta o se retrasa la molturación.",
			p2: "Por eso una aceituna sana y molturada pronto da aceites de acidez baja. Y por eso la acidez sirve para clasificar el aceite, no para decidir cuánto aceite tiene el fruto.",
			items: [
				{
					title: "Virgen extra",
					text: "Acidez máxima 0,8% y buena puntuación de cata."
				},
				{
					title: "Virgen",
					text: "Acidez máxima 2% y pequeños defectos permitidos."
				},
				{
					title: "Lampante",
					text: "Acidez superior a 3,3% o defectos graves; no apto para consumo directo."
				}
			],
			callout: "La acidez habla del cuidado, no del rendimiento."
		},
		glosario: {
			eyebrow: "Glosario",
			title: "Palabras de patio y de laboratorio",
			intro: "Si te pierdes en una conversación de almazara, empieza por aquí.",
			terms: [
				{
					term: "Rendimiento graso",
					definition:
						"Porcentaje de grasa que contiene la aceituna. No es lo mismo que el aceite que se extrae."
				},
				{
					term: "Rendimiento industrial",
					definition:
						"Estimación de aceite que se obtendrá por cada 100 kg de aceituna."
				},
				{
					term: "Materia seca",
					definition: "Lo que queda al descontar el agua del fruto."
				},
				{
					term: "Materia seca desgrasada",
					definition:
						"Lo que queda al descontar también la grasa. Se usa para corregir el rendimiento."
				},
				{
					term: "Aceite húmedo",
					definition: "Aceite referido al fruto tal cual, con su agua."
				},
				{
					term: "Impurezas",
					definition:
						"Hojas, tierra, piedras y restos vegetales que acompañan a la partida."
				},
				{
					term: "Coeficiente r",
					definition:
						"Factor de corrección de la instalación, entre 0,085 y 0,09."
				},
				{
					term: "Atrojado",
					definition:
						"Aceituna amontonada durante horas o días. Fermenta y sube la acidez."
				}
			]
		},
		faqTitle: "Preguntas frecuentes",
		faq: [
			{
				q: "¿Por qué me pagan por 19,5% y no por el 22% que da el análisis?",
				a: "Porque el 22% es la grasa contenida en el fruto y el 19,5% es la estimación de aceite que se puede extraer. La diferencia es la materia seca desgrasada y las pérdidas de la instalación."
			},
			{
				q: "¿Qué es la materia seca?",
				a: "Todo lo que no es agua. Si una aceituna tiene 50% de humedad, el otro 50% es materia seca."
			},
			{
				q: "¿Una aceituna más madura da más aceite?",
				a: "Normalmente sí, pero no siempre compensa: el aceite pierde frescura, estabilidad y carácter. El punto 5 suele ser el equilibrio."
			},
			{
				q: "¿La acidez se mide en la aceituna?",
				a: "No. La acidez se mide en el aceite ya obtenido. En el fruto se miran humedad, grasa y estado sanitario."
			},
			{
				q: "¿El rendimiento industrial es siempre menor que la grasa?",
				a: "Casi siempre, porque se descuenta la materia seca desgrasada y la instalación no extrae el 100%. La diferencia depende del fruto y de la fábrica."
			},
			{
				q: "¿Esta guía copia el libro?",
				a: "No. Es una explicación original de AOVE & Co a partir de la bibliografía citada. Para protocolos y cálculos completos, consulta el libro."
			}
		],
		ctaTitle: "Sigue tirando del hilo",
		ctaText:
			"Los números explican el patio; la cata explica la botella. Si quieres seguir, la guía de controles entra en acidez, peróxidos y cata, y la de variedades te ayuda a poner nombre a lo que pruebas.",
		ctaControles: "Ver controles de calidad",
		ctaVariedades: "Ver variedades",
		ctaEncuentros: "Ver encuentros",
		methodEyebrow: "Método y fuentes",
		methodTitle: "Cómo se ha hecho esta guía",
		methodItems: [
			"Síntesis divulgativa original: no reproduce frases, protocolos ni fórmulas del libro; traduce sus ideas al lenguaje del patio.",
			"Base técnica: capítulos 1 y 4 de Elaboración de aceites de oliva vírgenes, sobre madurez, recepción, muestreo y análisis de aceitunas.",
			"Ejemplo aritmético propio para explicar la diferencia entre grasa húmeda y rendimiento industrial.",
			"Valores de referencia según normativa europea y criterios del COI para las categorías de aceite.",
			"Página independiente: no sustituye una analítica oficial ni la liquidación de una almazara."
		],
		sourcesTitle: "Bibliografía esencial",
		sourceBook:
			"Moreno Vega, A. y López Gálvez, M. Y. (2017). Elaboración de aceites de oliva vírgenes. Ediciones Mundi-Prensa, caps. 1 y 4.",
		sourceNote:
			"Guía original de AOVE & Co. Para métodos, reactivos y cálculos completos, consulta el libro en tu biblioteca.",
		updated: "Última actualización",
		breadcrumbHome: "Inicio",
		breadcrumbHistorias: "Publicaciones",
		breadcrumbCurrent: "Porcentajes de la aceituna"
	},
	en: {
		metaTitle:
			"What the olive percentages mean: fat, moisture and yield | AOVE & Co",
		metaDescription:
			"What 22% fat, 50% moisture and 19.5% industrial yield mean. A guide to the numbers farmers and mills use.",
		eyebrow: "Publications · Guide",
		badge: "Plain-language guide · Yard numbers",
		h1Lead: "From the farmer's 22%",
		h1Highlight: "to the mill's 19.5%.",
		lead: "Moisture, fat, wet oil and industrial yield: four numbers that look alike but do not mean the same. This guide translates the language of the yard and the weighbridge.",
		heroNote:
			"An original AOVE & Co explainer inspired by the technical literature quoted below. It does not reproduce the book's text or protocols.",
		intro: [
			"When a farmer says “this olive is at 22%” and the mill answers “yield is 19.5%”, they are not contradicting each other. They are talking about different things: the fat the fruit contains and the oil the mill expects to extract.",
			"Understanding those percentages helps you read a lab report, discuss a settlement with arguments and see why a good olive season can still deliver less oil than expected."
		],
		calidad: {
			eyebrow: "01 · Quality",
			title: "Quality does not fit in one percentage",
			p1: "Before weighing and analysing, the mill looks at the fruit. A healthy olive picked from the tree is not the same as a bruised, fly-damaged or days-old ground olive. That first visual sort shapes everything that follows.",
			p2: "Then comes composition: how much water it carries, how much fat it holds and what yield can be expected. Quality is the sum of health, ripeness, cleanliness and composition; not a single number.",
			items: [
				{
					title: "Health",
					text: "Sound fruit, with no mould or fermentation. It is the base of fruitiness and low acidity."
				},
				{
					title: "Ripeness",
					text: "Neither green nor overripe: the right point balances oil, aroma and stability."
				},
				{
					title: "Cleanliness",
					text: "Leaves, soil and stones are not oil. Impurities are checked and form part of the sample."
				},
				{
					title: "Variety and season",
					text: "Two olives can give the same fat percentage and very different oils."
				}
			],
			callout: "A good percentage from bad fruit still makes bad oil."
		},
		humedad: {
			eyebrow: "02 · Moisture",
			title: "The water you don't get paid for",
			p1: "Moisture is the fruit's water percentage. A freshly picked olive can be around 50%, and that water does not turn into oil: it only adds weight and complicates extraction.",
			p2: "That is why moisture is always measured. It is not a minor detail: it changes yield, affects keeping quality and explains why two batches with the same fat can be paid differently.",
			items: [
				{
					title: "Fresh fruit",
					text: "High moisture is not bad in itself; it is normal early in the season."
				},
				{
					title: "Overripe fruit",
					text: "If it drops or rises oddly, it may signal overripeness, frost or poor storage."
				},
				{
					title: "Dry matter",
					text: "Everything that is not water. It is the basis for comparing fat between batches."
				}
			],
			callout: "Water weighs, but it does not make oil."
		},
		grasa: {
			eyebrow: "03 · Fat",
			title: "How much fat the fruit hides",
			p1: "Total fat is the olive's oil potential. It can be expressed two ways: on the fruit as it is, wet, or on dry matter, discounting water.",
			p2: "The second is more useful for comparison: an olive with a lot of water may look poor in fat and still have a good proportion on its dry matter.",
			items: [
				{
					title: "Wet fat",
					text: "The percentage on the whole olive, water included. It is the number usually heard in the yard."
				},
				{
					title: "Fat on dry matter",
					text: "The percentage after discounting water. It helps compare batches and varieties."
				},
				{
					title: "Wet oil",
					text: "The oil corresponding to the fruit as it is. It is the stepping stone to yield."
				}
			],
			callout: "“22% fat” is not the same as “22% oil extracted”."
		},
		rendimiento: {
			eyebrow: "04 · Yield",
			title: "What actually comes out of the mill",
			p1: "Industrial yield is the estimate of oil obtained per 100 kilos of olives. It is not the fruit's fat: it starts from it and subtracts a correction for dry defatted matter, that is, for what is neither water nor oil.",
			p2: "That correction depends on the plant and moves in a small coefficient, between 0.085 and 0.09. That is why yield usually sits a few points below wet fat.",
			items: [
				{
					title: "Payment basis",
					text: "In practice, it is the percentage usually used to settle the batch with the farmer."
				},
				{
					title: "Not a promise",
					text: "It is a lab estimate; actual extraction can vary with the mill and the fruit."
				},
				{
					title: "Dry defatted matter",
					text: "The part of the fruit that is neither water nor oil. The higher it is, the bigger the correction."
				}
			],
			callout: "Yield does not subtract quality: it discounts what cannot be extracted."
		},
		ejemplo: {
			eyebrow: "05 · Example",
			title: "The calculation that clears it up",
			p1: "With an olive at 50% moisture and 22% wet fat, industrial yield lands around 19.5%. This is how one number becomes the other:",
			steps: [
				{
					label: "Moisture",
					value: "50%",
					text: "Half the fruit is water."
				},
				{
					label: "Wet fat",
					value: "22%",
					text: "Fat on the fruit as it is."
				},
				{
					label: "Fat on dry matter",
					value: "44%",
					text: "22 ÷ 50 × 100. The fruit has 44% fat in its dry part."
				},
				{
					label: "Dry defatted matter",
					value: "28%",
					text: "100 − 50 − 22. What is neither water nor oil."
				},
				{
					label: "Correction",
					value: "2.5 points",
					text: "0.09 × 28 ≈ 2.5. The share discounted for the plant."
				},
				{
					label: "Industrial yield",
					value: "≈19.5%",
					text: "22 − 2.5 = 19.5. The oil expected to be extracted."
				}
			],
			callout: "The farmer's 22% and the mill's 19.5% can both be right."
		},
		madurez: {
			eyebrow: "06 · Ripeness",
			title: "The olive grove's calendar",
			p1: "The ripeness index is calculated from 100 random olives on a 0-7 scale, based on skin and flesh colour. It is not a percentage, but it explains many percentages: more ripeness means more oil and less aromatic freshness.",
			p2: "The book places the best harvest moment at stage 5. Earlier, the fruit weighs less and is harder to extract; later, oil gains quantity but loses character and stability.",
			items: [
				{
					title: "0-2",
					text: "Green or yellow. Hard fruit, little oil and very green aromas."
				},
				{
					title: "3-4",
					text: "Colour starts to change. The window for the freshest oils."
				},
				{
					title: "5",
					text: "Reference point: black skin and violet flesh halfway to the stone."
				},
				{
					title: "6-7",
					text: "Very ripe fruit. More yield, but flatter, more delicate oil."
				}
			],
			callout: "Ripeness is not a percentage, but you taste it in the bottle."
		},
		acidez: {
			eyebrow: "07 · Acidity",
			title: "The number that belongs to the oil, not the fruit",
			p1: "Acidity does not measure sour taste or the olive's fat. It is the percentage of free fatty acids in the oil, expressed as oleic acid, and it rises when the fruit is bruised, ferments or waits too long before milling.",
			p2: "That is why healthy fruit milled promptly gives low-acidity oils. And that is why acidity classifies the oil, not the amount of oil in the fruit.",
			items: [
				{
					title: "Extra virgin",
					text: "Maximum acidity 0.8% and a good tasting score."
				},
				{
					title: "Virgin",
					text: "Maximum acidity 2% and minor defects allowed."
				},
				{
					title: "Lampante",
					text: "Acidity above 3.3% or serious defects; not fit for direct consumption."
				}
			],
			callout: "Acidity speaks of care, not yield."
		},
		glosario: {
			eyebrow: "Glossary",
			title: "Yard and lab words",
			intro: "If you get lost in a mill conversation, start here.",
			terms: [
				{
					term: "Fat yield",
					definition:
						"Percentage of fat in the olive. Not the same as the oil actually extracted."
				},
				{
					term: "Industrial yield",
					definition: "Estimated oil obtained per 100 kg of olives."
				},
				{
					term: "Dry matter",
					definition: "What remains after discounting the fruit's water."
				},
				{
					term: "Dry defatted matter",
					definition:
						"What remains after discounting fat too. Used to correct yield."
				},
				{
					term: "Wet oil",
					definition: "Oil referred to the fruit as it is, water included."
				},
				{
					term: "Impurities",
					definition:
						"Leaves, soil, stones and plant debris accompanying the batch."
				},
				{
					term: "r coefficient",
					definition: "Plant correction factor, between 0.085 and 0.09."
				},
				{
					term: "Fusty / atrojado",
					definition:
						"Olives piled up for hours or days. They ferment and raise acidity."
				}
			]
		},
		faqTitle: "Frequently asked questions",
		faq: [
			{
				q: "Why am I paid for 19.5% and not the 22% in the analysis?",
				a: "Because 22% is the fat contained in the fruit and 19.5% is the estimated oil that can be extracted. The difference is dry defatted matter and plant losses."
			},
			{
				q: "What is dry matter?",
				a: "Everything that is not water. If an olive has 50% moisture, the other 50% is dry matter."
			},
			{
				q: "Does a riper olive give more oil?",
				a: "Usually yes, but it does not always pay off: the oil loses freshness, stability and character. Stage 5 is usually the balance."
			},
			{
				q: "Is acidity measured in the olive?",
				a: "No. Acidity is measured in the oil already obtained. In the fruit we look at moisture, fat and health."
			},
			{
				q: "Is industrial yield always lower than fat?",
				a: "Almost always, because dry defatted matter is discounted and the plant does not extract 100%. The gap depends on the fruit and the mill."
			},
			{
				q: "Does this guide copy the book?",
				a: "No. It is an original AOVE & Co explainer based on the literature cited. For full protocols and calculations, check the book."
			}
		],
		ctaTitle: "Keep pulling the thread",
		ctaText:
			"Numbers explain the yard; tasting explains the bottle. If you want to go further, the quality-controls guide covers acidity, peroxides and tasting, and the varieties guide helps you name what you taste.",
		ctaControles: "See quality controls",
		ctaVariedades: "See varieties",
		ctaEncuentros: "See gatherings",
		methodEyebrow: "Method and sources",
		methodTitle: "How this guide was made",
		methodItems: [
			"Original plain-language synthesis: it does not reproduce sentences, protocols or formulas from the book; it translates its ideas into yard language.",
			"Technical base: chapters 1 and 4 of Elaboración de aceites de oliva vírgenes, on ripeness, reception, sampling and olive analysis.",
			"Our own arithmetic example to explain the difference between wet fat and industrial yield.",
			"Reference values follow EU rules and IOC criteria for oil categories.",
			"Independent page: it does not replace an official analysis or a mill settlement."
		],
		sourcesTitle: "Essential bibliography",
		sourceBook:
			"Moreno Vega, A. & López Gálvez, M. Y. (2017). Elaboración de aceites de oliva vírgenes. Mundi-Prensa, ch. 1 and 4.",
		sourceNote:
			"An original AOVE & Co guide. For full methods, reagents and calculations, check the book at your library.",
		updated: "Last updated",
		breadcrumbHome: "Home",
		breadcrumbHistorias: "Publications",
		breadcrumbCurrent: "Olive percentages"
	}
};
