import type { Lang } from "../i18n/config";

export interface FisicaCopy {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	badge: string;
	h1Lead: string;
	h1Highlight: string;
	lead: string;
	heroNote: string;
	intro: string[];
	secciones: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		items: { title: string; text: string }[];
		grafico?: {
			title: string;
			unit: string;
			highlightLabel: string;
			otherLabel: string;
			source: string;
			tickStep?: number;
			axisMax?: number;
			rows: { nombre: string; valor: number; valorMax?: number; valorLabel?: string; destacado?: boolean }[];
		};
		callout: string;
	}[];
	herramienta: {
		eyebrow: string;
		title: string;
		intro: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	faqTitle: string;
	faq: { q: string; a: string }[];
	ctaTitle: string;
	ctaText: string;
	ctaControles: string;
	ctaEtiquetas: string;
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

export const fisicaCopy: Record<Lang, FisicaCopy> = {
	es: {
		metaTitle: "La física del AOVE: por qué el aceite flota lento | AOVE & Co",
		metaDescription:
			"Una gota de agua cae dentro del aceite a 2 mm por minuto. La física —densidad, viscosidad, centrifugación y Darcy— que gobierna cada etapa de la elaboración del AOVE, explicada para la cocina.",
		eyebrow: "Publicaciones · Estándares",
		badge: "Estándares · La física de tu botella",
		h1Lead: "Por qué el aceite flota lento:",
		h1Highlight: "la física que gobierna tu AOVE.",
		lead:
			"Entre la aceituna y tu botella hay una historia de gotas que se mueven demasiado despacio y de máquinas que las apuran. Dos físicos la han contado en un paper de arXiv; esta guía la traduce al lenguaje de tu cocina.",
		heroNote:
			"Contenido divulgativo original de AOVE & Co a partir del preprint de arXiv «The Physics of Olive Oil» (Parnovsky y Varlamov, 2025) y de las fuentes clásicas que él cita. No recomendamos marcas concretas ni cobramos por aparecer.",
		intro: [
			"Las guías del aceite se escriben casi siempre con química —acidez, polifenoles— o con agronomía —variedades, cosecha—. Pero las preguntas que el consumidor se hace de verdad son de otra materia: ¿por qué el aceite flota sobre el agua de la vinagreta? ¿por qué la abuela dejaba decantar la almazara un día entero? ¿por qué en la almazara moderna hay una turbina que ruge?",
			"La respuesta está en la física: tres leyes de hace más de un siglo y un número que lo explica casi todo. Una gota de agua cae dentro del aceite a 2 mm por minuto — 12 cm por hora. Ese número, por sí solo, cuenta la mitad de la historia del AOVE."
		],
		secciones: [
			{
				eyebrow: "01 · La cuenta de la aceituna",
				title: "Lo que entra y lo que sale",
				p1:
					"Toda la física del aceite empieza en una cuenta simple. Cada 100 kilos de aceituna contienen entre 12 y 18 kilos de aceite —según variedad, lugar y año—, entre el 35 y el 50 % de su peso en agua, y el resto es sólido: piel, hueso y pulpa. Esa mezcla es la pasta que la almazara tiene que separar en tres capas.",
				p2:
					"El sólido mojado que queda —la sansa o orujo— todavía lleva aceite atrapado. Antes se prensaba de nuevo para sacar un aceite de segunda calidad que servía para las lámparas (de ahí el nombre «lampante») y para el jabón; hoy se extrae con disolventes como el hexano y se refina: ya no es virgen, es aceite de orujo. Plinio el Viejo lo resumió en el siglo I: «el primer aceite es para comer; el resto, para las lámparas».",
				items: [
					{
						title: "Aceite: 12–18 kg",
						text: "Por cada 100 kg de aceituna. El rango depende de la variedad, la madurez y la campaña — y es la razón física de los rendimientos que explicamos en nuestra guía de porcentajes."
					},
					{
						title: "Agua: 35–50 %",
						text: "Más de la mitad de la fruta no es aceite. El problema de la almazara no es sacar el aceite de la aceituna: es separarlo del agua que lo rodea."
					},
					{
						title: "La sansa",
						text: "El sólido húmedo que queda tras separar aceite y agua. De su segundo aprovechamiento nacen el lampante histórico y el aceite de orujo refinado de hoy."
					}
				],
				grafico: {
					title: "De qué se compone la aceituna: por cada 100 kg",
					unit: "kg por cada 100 kg de aceituna",
					highlightLabel: "Aceite",
					otherLabel: "Agua y sólido (sansa)",
					source:
						"Rangos del preprint citado: 12–18 kg de aceite y un 35–50 % de agua por cada 100 kg, según variedad, lugar y año; el sólido (piel, hueso y pulpa) es el resto hasta 100. Rangos marginales: en un mismo fruto, las tres partes suman 100.",
					tickStep: 10,
					axisMax: 60,
					rows: [
						{ nombre: "Aceite", valor: 12, valorMax: 18, valorLabel: "12–18", destacado: true },
						{ nombre: "Agua", valor: 35, valorMax: 50, valorLabel: "35–50" },
						{ nombre: "Sólido (sansa)", valor: 32, valorMax: 53, valorLabel: "32–53" }
					]
				},
				callout: "«El primer aceite es para comer; el resto, para las lámparas.» — Plinio el Viejo, Historia Natural, libro XV."
			},
			{
				eyebrow: "02 · El enemigo invisible",
				title: "La oxidación: el reloj que manda en la almazara",
				p1:
					"El aceite no se estropea por tocar madera o por enfriarse: se estropea por tocar aire. El oxígeno ataca la grasa y, con el tiempo, convierte un aceite con frutado en un aceite rancio. El enemigo número uno del AOVE no es un defecto de elaboración: es el oxígeno del aire, y está en todas partes.",
				p2:
					"Y aquí está el dilema que definió mil años de almazaras: la separación por decantación —dejar que el aceite flote por sí solo sobre el agua— funcionaba, pero era lenta. Cuanto más esperabas, más limpia quedaba la capa de aceite. Y cuanto más esperabas, más horas pasaba el aceite en contacto con el aire. La calidad vivía en una ventana estrecha entre la lentitud de las gotas y el reloj de la oxidación.",
				items: [
					{
						title: "El dilema",
						text: "Esperar más limpiaba mejor y estropeaba más. La almazera clásica no podía ganar: solo elegir cuánto perder."
					},
					{
						title: "El aire",
						text: "Cada hora de la pasta en la tina era oxígeno en contacto con la grasa. La oxidación no se ve: se cata, y después ya no tiene remedio."
					},
					{
						title: "El reloj",
						text: "Por eso el ideal del elaborador siempre fue el mismo: separar rápido, sin que el aceite respire. La física tardó siglos en ponerle solución."
					}
				],
				callout: "La calidad del AOVE vivía —y vive— en una carrera entre las gotas que flotan y el aire que oxidan."
			},
			{
				eyebrow: "03 · Las gotas lentas",
				title: "Doce centímetros por hora",
				p1:
					"El aceite flota en el agua porque su densidad es menor: unos 0,91 g/cm³ frente a 1,00 del agua. Pero fíjate en la diferencia: solo un 9 %. Ese pequeño margen es el que determina la velocidad — y la historia de la elaboración.",
				p2:
					"Los físicos Hadamard (francés) y Rybczyński (polaco) calcularon de forma independiente, en 1911, a qué velocidad se mueve una gota dentro de otro fluido. Aplicado al AOVE, el resultado es elocuente: una burbuja de 0,2 mm sube en el agua a 3,3 cm por segundo; una gota de aceite del mismo tamaño sube 16,5 veces más despacio — y una gota de agua que «cae» dentro del aceite, la más lenta de todas, desciende a 2 mm por minuto: 12 centímetros por hora. Y va a peor: la velocidad cae con el cuadrado del tamaño, así que una gota la mitad de pequeña tarda el cuádruple.",
				items: [
					{
						title: "La burbuja: 3,3 cm/s",
						text: "Una burbuja de 0,2 mm sube rápido en el agua porque el empuje de Arquímedes supera con mucho el peso del gas."
					},
					{
						title: "El aceite en el agua: 16,5× más lento",
						text: "Solo un 9 % de diferencia de densidad: la gota de aceite sube 2 mm por segundo. Son 12 cm por minuto — y en la decantación las gotas pequeñas eran muchas más pequeñas."
					},
					{
						title: "El agua en el aceite: 12 cm/hora",
						text: "La viscosidad del aceite es unas 80 veces la del agua. Una gota de agua dentro del aceite desciende a 0,035 mm por segundo: los restos de agua que no esperaban lo suficiente acabaron en la botella."
					}
				],
				callout: "Una gota de agua cae dentro del aceite a 2 mm por minuto. Ese número explica por qué tu abuela dejaba decantar la aceituna un día entero."
			},
			{
				eyebrow: "04 · La turbina",
				title: "La centrifugadora no separa: multiplica la gravedad",
				p1:
					"En la almazara moderna, el aparato que sigue llamándose «decanter» ya no decanta nada: es un separador centrífugo horizontal que gira a 3.000–3.500 rpm. En su pared, la pasta sufre aceleraciones de 1.000 a 4.000 veces la gravedad. Todas las velocidades de las gotas —que dependen de g— se multiplican por miles, y lo que antes era un día de espera se convierte en minutos.",
				p2:
					"Dentro del tambor ocurre algo elegante: lo pesado (agua y sólidos) sale expulsado hacia la pared, y el aceite, empujado por el principio de Arquímedes dentro de la fase acuosa, se concentra hacia el eje. Un tornillo sinfín que gira a velocidad ligeramente distinta arrastra los sólidos hacia la salida. Después, una centrifugadora vertical acaba con las gotitas de agua más pequeñas, y el aceite queda listo para el filtro. El flujo del aceite a través de la capa porosa de sansa lo gobierna, además, la ley de Darcy — la misma que manda en el café espresso y en el petróleo: más presión de centrifugación, más caudal, cientos de veces más que en una prensa.",
				items: [
					{
						title: "3.500 rpm, 1.000–4.000 g",
						text: "La centrifugadora no cambia la física de las gotas: cambia la gravedad que sienten. Multiplicar g por miles es multiplicar la velocidad de separación por miles."
					},
					{
						title: "Arquímedes gana",
						text: "El aceite pesa menos que el agua, así que dentro del tambor giratorio el empuje lo empuja hacia el eje, mientras agua y sólidos van a la pared. Un tornillo sinfín expulsa los sólidos sin parar."
					},
					{
						title: "Darcy en la sansa",
						text: "El aceite atraviesa la capa porosa de pulpa como el agua atraviesa el café. La ley de filtración de Darcy (1856) explica por qué la centrifugación extrae cientos de veces más que una prensa."
					}
				],
				callout: "La centrifugadora no inventó la separación: multiplicó la gravedad. Y al multiplicar la gravedad, mató el dilema."
			},
			{
				eyebrow: "05 · El baño de nitrógeno",
				title: "Ganar la carrera al aire",
				p1:
					"Con la separación resuelta en minutos, el enemigo se convierte en el último: el oxígeno. Por eso el aceite moderno se envasa en atmósfera de nitrógeno — un gas inerte, sin oxígeno — para que el líquido no toque aire ni en el llenado. La misma lógica que en la bodega: el vino se protege del oxígeno igual que el aceite.",
				p2:
					"Antes de embotellar, el aceite pasa por el doble control de siempre: análisis químico y cata profesional. Y la física explica, de paso, por qué esta industria existe con la escala que tiene: el mercado mundial del aceite de oliva movía unos 22.300 millones de dólares en 2022 y se proyecta hacia los 33.000 millones en 2030. Ese tamaño —y el precio asequible de la estantería que explicamos en nuestra guía de los 8 € y los 30 €— no sería posible resolviendo el dilema de las gotas a mano.",
				items: [
					{
						title: "Nitrógeno",
						text: "No es química rara: es aire sin oxígeno. Un gas inerte que desplaza al enemigo número uno del aceite en el momento más vulnerable: el llenado."
					},
					{
						title: "El doble control",
						text: "Analítica (acidez, peróxidos, absorbancias) y cata en panel: la física separa, la química mide y el panel confirma. Los tres controles que explicamos en nuestra guía de almazara."
					},
					{
						title: "La escala",
						text: "Un mercado que roza los 33.000 millones de dólares no existe con decantación de un día. La física de las gotas es, literalmente, la que permite el precio del aceite que compras."
					}
				],
				callout: "Cada etapa moderna del AOVE es la misma física de siempre, corriendo contra el reloj más rápido: menos horas de aire, más aceite vivo en tu botella."
			},
			{
				eyebrow: "06 · Física en tu cocina",
				title: "Tu botella también obedece a Hadamard",
				p1:
					"Lo mejor de esta historia es que no necesita laboratorio para comprobarse. La física de las gotas se ve en cualquier mesa, y una vez que la ves, no la olvidas.",
				p2:
					"Y también explica el trato que le das a la botella. Cada vez que la abres, el aire entra: la misma oxidación que la centrifugadora evitó en la almazara empieza de nuevo en tu cocina, gota a gota, sin prisa.",
				items: [
					{
						title: "La vinagreta siempre se corta",
						text: "Con un 9 % de diferencia de densidad, el aceite flotará sobre el vinagre siempre, por mucho que batas. Batir solo suspende: en cuanto dejas de remover, las gotas grandes vuelven a subir. No existe aceite que «no se corte»."
					},
					{
						title: "Batir une, emulsionar separa",
						text: "En la almazara, batir acerca las gotas de aceite para que se fundan en gotas mayores que flotan más rápido (la física de Rayleigh y Frenkel). En casa ocurre lo mismo si dejas reposar: las gotas grandes suben, las pequeñas tardan. Por eso el alioli, que es una emulsión forzada, necesita batir sin parar."
					},
					{
						title: "Tu botella no tiene nitrógeno",
						text: "La fábrica llena en atmósfera inerte; tu cocina no. Cada apertura es aire nuevo en contacto con el aceite. Cierra bien, guarda oscuro y fresco, y consume antes de que las gotas de tiempo hagan su trabajo."
					}
				],
				callout: "En tu cocina también hay una centrifugadora: se llama tiempo. Deja reposar la vinagreta y verás las gotas subir a su velocidad de 1911."
			}
		],
		herramienta: {
			eyebrow: "Herramienta",
			title: "Cinco números para recordar",
			intro:
				"Si solo te llevas números de esta guía, que sean estos: cuentan el AOVE entero con física de hace un siglo.",
			items: [
				{
					title: "0,91 g/cm³",
					text: "La densidad del aceite frente a 1,00 del agua. Un 9 % de diferencia: poco, y por eso el aceite flota lento."
				},
				{
					title: "80×",
					text: "La viscosidad del aceite frente a la del agua. Es la razón por la que una gota de agua dentro del aceite cae tan despacio."
				},
				{
					title: "2 mm por minuto",
					text: "La caída de una gota de agua dentro del aceite. 12 cm por hora: la medida del día de decantación de tu abuela."
				},
				{
					title: "1.000–4.000 g",
					text: "La gravedad efectiva en la pared del decanter a 3.500 rpm. La centrifugadora no separa mejor: hace que las mismas gotas se separen miles de veces más rápido."
				},
				{
					title: "4.000 rpm",
					text: "Las cuchillas de la molienda, que en 15 minutos hacen la pasta y acercan las gotas para que se fundan en mayores — las que sí flotan a tiempo."
				}
			],
			callout: "Cada número es una decisión que tomó alguien antes de que llegaras a la estantería: moler rápido, batir, girar, llenar sin aire. Tu botella es física aplicada con fecha de cosecha."
		},
		faqTitle: "Preguntas frecuentes",
		faq: [
			{
				q: "¿Por qué flota el aceite sobre el agua?",
				a: "Porque su densidad es menor: unos 0,91 g/cm³ frente a 1,00 del agua. La diferencia es solo del 9 %, y por eso el empuje es débil y el aceite sube despacio. Es la misma física del corcho en el agua, con menos margen."
			},
			{
				q: "¿Por qué la almazara «ruge»?",
				a: "Por el decanter: un tambor girando a 3.000–3.500 rpm que somete la pasta a aceleraciones de 1.000–4.000 veces la gravedad. A esa gravedad efectiva, las gotas de aceite que antes tardaban horas en flotar lo hacen en segundos."
			},
			{
				q: "¿Qué es el aceite lampante de verdad?",
				a: "Históricamente, el aceite de segunda extracción, demasiado pobre para comer y bueno para quemar en lámparas — de ahí el nombre. Plinio el Viejo lo escribía en el siglo I. Hoy el nombre designa al aceite virgen con defectos que debe refinarse antes de consumo, y el de orujo se extrae con disolventes."
			},
			{
				q: "¿Por qué antes se dejaba decantar uno o varios días?",
				a: "Porque las gotas de agua dentro del aceite caen a unos 2 mm por minuto — 12 cm por hora — y las pequeñas, mucho más despacio. Había que esperar para que el aceite quedase limpio. El problema era que cada hora de espera era aire en contacto con el aceite: oxidación. La centrifugadora resolvió el dilema multiplicando la gravedad."
			},
			{
				q: "¿El nitrógeno del envasado es «química rara»?",
				a: "No: es el mismo aire de la atmósfera sin oxígeno. Es un gas inerte que desplaza al oxígeno — el responsable de la oxidación — durante el llenado. No reacciona con el aceite: solo le quita el enemigo de encima."
			},
			{
				q: "¿Puedo separar agua y aceite en casa?",
				a: "Parcialmente. El reposo separa las gotas grandes — a la velocidad de 1911 —, pero las gotitas pequeñas tardarían días, y mientras tanto el aceite se oxida. La centrifugadora existe justo para lo que en casa no puedes hacer: multiplicar la gravedad. En casa, mejor prevenir: botella cerrada, oscura y fresca."
			}
		],
		ctaTitle: "De la física al vaso",
		ctaText:
			"La física separa, la química mide y el panel confirma — pero el resultado final se cata. En nuestros Encuentros mensuales en Valencia lo vives en primera persona: el productor delante y el vaso en la mano.",
		ctaControles: "Ver los controles de la almazara",
		ctaEtiquetas: "La etiqueta, sin mitos",
		ctaEncuentros: "Apuntarme a un Encuentro",
		methodEyebrow: "Método",
		methodTitle: "Cómo se ha construido esta guía",
		methodItems: [
			"Fuente principal: «The Physics of Olive Oil», S. Parnovsky y A. A. Varlamov, arXiv:2601.00017v1 [physics.app-ph], diciembre de 2025 — preprint divulgativo sin revisión por pares, construido sobre las visitas al Museo del Aceite de Monte San Savino (Toscana). Sus cifras se han contrastado con las fuentes que cita.",
			"Leyes clásicas: Hadamard (1911) y Rybczyński (1911) para la velocidad de gotas en fluidos; Frenkel (1946) para la coalescencia; Darcy (1856) para la filtración en medios porosos.",
			"Historia: Plinio el Viejo, Historia Natural, libro XV (el lampante y las calidades del aceite); Cato, De Agri Cultura.",
			"Cifras de mercado: estimaciones del sector citadas en el preprint (mercado mundial de aceite de oliva, 2022–2030).",
			"Cifras de rendimiento propias: los rendimientos industriales de esta guía (12–18 kg por 100 kg según el paper) se presentan junto a los de nuestra guía de porcentajes (14–23 % según variedad y campaña), que es la referencia del proyecto."
		],
		sourcesTitle: "Fuentes",
		sourceBook:
			"arXiv:2601.00017v1 (Parnovsky y Varlamov, 2025) · Hadamard, C. R. Acad. Sci. 152 (1911) · Rybczyński, Bull. Acad. Sci. Cracovie (1911) · Frenkel, Kinetic Theory of Liquids (1946) · Darcy (1857) · Plinio el Viejo, Naturalis Historia XV.",
		sourceNote:
			"La fuente principal es un preprint de arXiv, sin revisión por pares; las leyes físicas que sostiene sí son canónicas y están citadas. Ninguna marca ni precio de producto concreto se recomienda en esta guía.",
		updated: "Actualizado",
		breadcrumbHome: "Inicio",
		breadcrumbHistorias: "Publicaciones",
		breadcrumbCurrent: "La física del AOVE"
	},
	en: {
		metaTitle: "The physics of EVOO: why olive oil floats slowly | AOVE & Co",
		metaDescription:
			"A drop of water falls through olive oil at 2 mm per minute. The physics — density, viscosity, centrifugation and Darcy's law — behind every stage of EVOO making, translated for your kitchen.",
		eyebrow: "Publications · Standards",
		badge: "Standards · The physics of your bottle",
		h1Lead: "Why oil floats slowly:",
		h1Highlight: "the physics that rules your EVOO.",
		lead:
			"Between the olive and your bottle lies a story of drops moving far too slowly, and machines hurrying them up. Two physicists told it in an arXiv paper; this guide translates it into the language of your kitchen.",
		heroNote:
			"Original editorial content by AOVE & Co based on the arXiv preprint «The Physics of Olive Oil» (Parnovsky and Varlamov, 2025) and the classical sources it cites. We recommend no specific brands and we are not paid to feature anyone.",
		intro: [
			"Olive oil guides are almost always written with chemistry — acidity, polyphenols — or agronomy — varieties, harvest. But the questions buyers actually ask belong to a different discipline: why does the oil float on the vinegar in my dressing? Why did grandmothers let the mill settle for a whole day? Why is there a roaring turbine in the modern mill?",
			"The answer lies in physics: three laws from over a century ago, and one number that explains almost everything. A drop of water falls through olive oil at 2 mm per minute — 12 centimetres per hour. That number, by itself, tells half the story of EVOO."
		],
		secciones: [
			{
				eyebrow: "01 · The olive's arithmetic",
				title: "What goes in, what comes out",
				p1:
					"All the physics of oil starts with a simple count. Every 100 kilos of olives hold between 12 and 18 kilos of oil — depending on variety, place and year — between 35 and 50% of their weight in water, and the rest is solid: skin, pit and pulp. That mixture is the paste the mill has to split into three layers.",
				p2:
					"The wet solid left behind — the pomace or sansa — still carries trapped oil. It used to be pressed again for a second-grade oil good for lamps (hence the name «lampante») and soap; today it is extracted with solvents like hexane and refined: no longer virgin, it's pomace oil. Pliny the Elder summed it up in the first century: «the first oil is for food, the rest for lamps».",
				items: [
					{
						title: "Oil: 12–18 kg",
						text: "Per 100 kg of olives. The range depends on variety, maturity and campaign — and it is the physical reason behind the yields explained in our percentages guide."
					},
					{
						title: "Water: 35–50%",
						text: "More than half the fruit is not oil. The mill's problem is not getting oil out of the olive: it is separating it from the water surrounding it."
					},
					{
						title: "The pomace",
						text: "The wet solid left after oil and water are separated. Its second use gave us the historical lampante oil and today's refined pomace oil."
					}
				],
				grafico: {
					title: "What an olive is made of: per 100 kg",
					unit: "kg per 100 kg of olives",
					highlightLabel: "Oil",
					otherLabel: "Water and solid (pomace)",
					source:
						"Ranges from the cited preprint: 12–18 kg of oil and 35–50% water per 100 kg, depending on variety, place and year; the solid (skin, stone and pulp) is the remainder up to 100. Marginal ranges: in any single fruit, the three parts add up to 100.",
					tickStep: 10,
					axisMax: 60,
					rows: [
						{ nombre: "Oil", valor: 12, valorMax: 18, valorLabel: "12–18", destacado: true },
						{ nombre: "Water", valor: 35, valorMax: 50, valorLabel: "35–50" },
						{ nombre: "Solid (pomace)", valor: 32, valorMax: 53, valorLabel: "32–53" }
					]
				},
				callout: "«The first oil is for food, the rest for lamps.» — Pliny the Elder, Natural History, Book XV."
			},
			{
				eyebrow: "02 · The invisible enemy",
				title: "Oxidation: the clock that runs the mill",
				p1:
					"Oil doesn't spoil from touching wood or from cooling down: it spoils from touching air. Oxygen attacks the fat and, over time, turns a fruity oil into a rancid one. EVOO's number-one enemy isn't a processing fault: it is the oxygen in the air, and it is everywhere.",
				p2:
					"And here lies the dilemma that defined a thousand years of mills: separation by settling — letting the oil float up on its own — worked, but slowly. The longer you waited, the cleaner the oil layer. And the longer you waited, the more hours the oil spent touching air. Quality lived in a narrow window between the slowness of the drops and the clock of oxidation.",
				items: [
					{
						title: "The dilemma",
						text: "Waiting more cleaned better and spoiled more. The classical miller couldn't win: only choose how much to lose."
					},
					{
						title: "The air",
						text: "Every hour the paste spent in the vat was oxygen touching the fat. Oxidation is invisible: it is tasted, and after that there is no remedy."
					},
					{
						title: "The clock",
						text: "That's why the maker's ideal was always the same: separate fast, without letting the oil breathe. Physics took centuries to offer a way out."
					}
				],
				callout: "EVOO quality lived — and lives — in a race between the drops that float and the air that oxidises them."
			},
			{
				eyebrow: "03 · The slow drops",
				title: "Twelve centimetres per hour",
				p1:
					"Oil floats on water because its density is lower: about 0.91 g/cm³ against water's 1.00. But look at the gap: only 9%. That small margin determines the speed — and the history of oil making.",
				p2:
					"The physicists Hadamard (French) and Rybczyński (Polish) independently calculated, in 1911, how fast a drop moves inside another fluid. Applied to EVOO, the result is eloquent: a 0.2 mm bubble rises through water at 3.3 cm per second; an oil drop of the same size rises 16.5 times slower — and a drop of water «falling» inside the oil, the slowest of all, descends at 2 mm per minute: 12 centimetres per hour. And it gets worse: speed falls with the square of size, so a half-size drop takes four times longer.",
				items: [
					{
						title: "The bubble: 3.3 cm/s",
						text: "A 0.2 mm bubble rises fast in water because Archimedes' buoyancy far exceeds the gas's weight."
					},
					{
						title: "Oil in water: 16.5× slower",
						text: "Just a 9% density gap: the oil drop rises 2 mm per second. Twelve centimetres per minute — and in settling, the drops were far smaller than that."
					},
					{
						title: "Water in oil: 12 cm/hour",
						text: "Oil's viscosity is some 80 times water's. A water drop inside the oil descends at 0.035 mm per second: the water residues that didn't wait long enough ended up in the bottle."
					}
				],
				callout: "A drop of water falls through olive oil at 2 mm per minute. That number explains why your grandmother let the olives settle for a whole day."
			},
			{
				eyebrow: "04 · The turbine",
				title: "The centrifuge doesn't separate: it multiplies gravity",
				p1:
					"In the modern mill, the machine still called a «decanter» decants nothing: it is a horizontal centrifugal separator spinning at 3,000–3,500 rpm. At its wall, the paste suffers accelerations of 1,000 to 4,000 times gravity. Every drop velocity — which depends on g — is multiplied by thousands, and what used to take a day of waiting now takes minutes.",
				p2:
					"Inside the drum something elegant happens: the heavy stuff (water and solids) is flung to the wall, and the oil — pushed by Archimedes' buoyancy within the watery phase — concentrates towards the axis. A screw conveyor spinning at a slightly different speed drags the solids out. Then a vertical centrifuge finishes off the smallest water drops, and the oil is ready for the filter. The flow of oil through the porous pomace layer is governed, on top of that, by Darcy's law — the same one ruling espresso and petroleum: more centrifugal pressure, more flow, hundreds of times more than a press.",
				items: [
					{
						title: "3,500 rpm, 1,000–4,000 g",
						text: "The centrifuge doesn't change the physics of drops: it changes the gravity they feel. Multiplying g by thousands multiplies the speed of separation by thousands."
					},
					{
						title: "Archimedes wins",
						text: "Oil weighs less than water, so inside the spinning drum buoyancy pushes it towards the axis while water and solids go to the wall. A screw conveyor carries the solids out non-stop."
					},
					{
						title: "Darcy in the pomace",
						text: "The oil crosses the porous pulp layer the way water crosses coffee. Darcy's law of filtration (1856) explains why centrifugation extracts hundreds of times more than a press."
					}
				],
				callout: "The centrifuge didn't invent separation: it multiplied gravity. And by multiplying gravity, it killed the dilemma."
			},
			{
				eyebrow: "05 · The nitrogen bath",
				title: "Winning the race against air",
				p1:
					"With separation solved in minutes, the enemy becomes the last one: oxygen. That's why modern oil is bottled in a nitrogen atmosphere — an inert gas, with no oxygen — so the liquid never touches air, not even while filling. The same logic as the winery: wine is protected from oxygen just like oil.",
				p2:
					"Before bottling, the oil goes through the age-old double check: chemical analysis and professional tasting. And physics explains, in passing, why this industry exists at its current scale: the world olive oil market moved about $22.3 billion in 2022 and is projected towards $33 billion by 2030. That scale — and the affordable shelf price explained in our €8-versus-€30 guide — would be impossible solving the drop dilemma by hand.",
				items: [
					{
						title: "Nitrogen",
						text: "Not exotic chemistry: it's air without oxygen. An inert gas that displaces the oil's number-one enemy at the most vulnerable moment: filling."
					},
					{
						title: "The double check",
						text: "Chemical analysis (acidity, peroxides, absorbances) and panel tasting: physics separates, chemistry measures, the panel confirms. The three controls explained in our mill guide."
					},
					{
						title: "The scale",
						text: "A market approaching $33 billion doesn't exist with a day-long settling. The physics of drops is, literally, what makes the price of the oil you buy possible."
					}
				],
				callout: "Every modern stage of EVOO is the same old physics, running against a faster clock: fewer hours of air, more living oil in your bottle."
			},
			{
				eyebrow: "06 · Physics in your kitchen",
				title: "Your bottle obeys Hadamard too",
				p1:
					"The best part of this story is that it needs no laboratory to be checked. The physics of drops shows up at any table, and once you see it, you don't forget it.",
				p2:
					"It also explains how you treat the bottle. Every time you open it, air comes in: the same oxidation the centrifuge avoided at the mill starts again in your kitchen, drop by drop, unhurried.",
				items: [
					{
						title: "The dressing always splits",
						text: "With just a 9% density gap, oil will always float over vinegar, however hard you whisk. Whisking only suspends: the moment you stop stirring, the big drops rise again. No oil «doesn't split»."
					},
					{
						title: "Whisking joins; emulsions fight separation",
						text: "At the mill, whisking brings oil drops together so they merge into bigger drops that float faster (Rayleigh and Frenkel's physics). The same happens at home if you let things rest: big drops rise, small ones lag. That's why alioli — a forced emulsion — needs constant whisking."
					},
					{
						title: "Your bottle has no nitrogen",
						text: "The factory fills in an inert atmosphere; your kitchen doesn't. Every opening is fresh air touching the oil. Close it well, keep it dark and cool, and consume before time's drops do their work."
					}
				],
				callout: "Your kitchen has a centrifuge too: it's called time. Let the dressing rest and you'll watch the drops rise at their 1911 speed."
			}
		],
		herramienta: {
			eyebrow: "Tool",
			title: "Five numbers worth remembering",
			intro:
				"If you take only numbers from this guide, let these be the ones: they tell the whole EVOO story with century-old physics.",
			items: [
				{
					title: "0.91 g/cm³",
					text: "Oil's density against water's 1.00. A 9% gap: small, and that's why oil floats slowly."
				},
				{
					title: "80×",
					text: "Oil's viscosity against water's. It's why a water drop inside oil falls so slowly."
				},
				{
					title: "2 mm per minute",
					text: "The fall of a water drop inside oil. 12 cm per hour: the measure of your grandmother's settling day."
				},
				{
					title: "1,000–4,000 g",
					text: "The effective gravity at the decanter's wall at 3,500 rpm. The centrifuge doesn't separate better: it makes the same drops separate thousands of times faster."
				},
				{
					title: "4,000 rpm",
					text: "The milling blades, which in 15 minutes make the paste and bring drops together so they merge into bigger ones — the ones that float in time."
				}
			],
			callout: "Every number is a decision someone made before you reached the shelf: mill fast, whisk, spin, fill without air. Your bottle is applied physics with a harvest date."
		},
		faqTitle: "Frequently asked questions",
		faq: [
			{
				q: "Why does oil float on water?",
				a: "Because its density is lower: about 0.91 g/cm³ against water's 1.00. The difference is only 9%, which is why buoyancy is weak and the oil rises slowly. It's cork-in-water physics, with less margin."
			},
			{
				q: "Why does the mill «roar»?",
				a: "Because of the decanter: a drum spinning at 3,000–3,500 rpm that subjects the paste to accelerations of 1,000–4,000 times gravity. At that effective gravity, the oil drops that used to take hours to float now take seconds."
			},
			{
				q: "What is lampante oil, really?",
				a: "Historically, the second-extraction oil, too poor for food and good for burning in lamps — hence the name. Pliny the Elder wrote about it in the first century. Today the name designates virgin oil with defects that must be refined before consumption, and pomace oil is extracted with solvents."
			},
			{
				q: "Why did they use to let it settle for days?",
				a: "Because water drops inside oil fall at about 2 mm per minute — 12 cm per hour — and smaller ones far more slowly. Waiting was needed for the oil to come out clean. The problem: every hour of waiting was air touching the oil — oxidation. The centrifuge solved the dilemma by multiplying gravity."
			},
			{
				q: "Is the nitrogen in bottling «exotic chemistry»?",
				a: "No: it's the same atmosphere without oxygen. An inert gas displacing oxygen — the agent of oxidation — during filling. It doesn't react with the oil: it simply takes the enemy out of the way."
			},
			{
				q: "Can I separate water and oil at home?",
				a: "Partly. Resting separates the big drops — at the 1911 speed — but the small ones would take days, and meanwhile the oil oxidises. The centrifuge exists precisely for what you can't do at home: multiply gravity. At home, prevention is better: closed bottle, dark and cool."
			}
		],
		ctaTitle: "From physics to glass",
		ctaText:
			"Physics separates, chemistry measures and the panel confirms — but the final result is tasted. At our monthly gatherings in Valencia you live it first-hand: the producer right there and the glass in your hand.",
		ctaControles: "See the mill controls",
		ctaEtiquetas: "Labels without myths",
		ctaEncuentros: "Join a gathering",
		methodEyebrow: "Method",
		methodTitle: "How this guide was built",
		methodItems: [
			"Main source: «The Physics of Olive Oil», S. Parnovsky and A. A. Varlamov, arXiv:2601.00017v1 [physics.app-ph], December 2025 — an un-peer-reviewed outreach preprint built around visits to the Olive Oil Museum of Monte San Savino (Tuscany). Its figures have been cross-checked against the sources it cites.",
			"Classical laws: Hadamard (1911) and Rybczyński (1911) for drop velocities in fluids; Frenkel (1946) for coalescence; Darcy (1856) for filtration in porous media.",
			"History: Pliny the Elder, Natural History, Book XV (lampante and oil grades); Cato, De Agri Cultura.",
			"Market figures: sector estimates cited in the preprint (world olive oil market, 2022–2030).",
			"Own yield figures: this guide's industrial yields (12–18 kg per 100 kg, per the paper) are presented alongside those of our percentages guide (14–23% by variety and campaign), which is the project's reference."
		],
		sourcesTitle: "Sources",
		sourceBook:
			"arXiv:2601.00017v1 (Parnovsky and Varlamov, 2025) · Hadamard, C. R. Acad. Sci. 152 (1911) · Rybczyński, Bull. Acad. Sci. Cracovie (1911) · Frenkel, Kinetic Theory of Liquids (1946) · Darcy (1857) · Pliny the Elder, Naturalis Historia XV.",
		sourceNote:
			"The main source is an un-peer-reviewed arXiv preprint; the physical laws it rests on are canonical and cited. No brand or specific product price is recommended in this guide.",
		updated: "Updated",
		breadcrumbHome: "Home",
		breadcrumbHistorias: "Publications",
		breadcrumbCurrent: "The physics of EVOO"
	}
};
