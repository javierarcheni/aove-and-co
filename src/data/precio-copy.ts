import type { Lang } from "../i18n/config";

export interface PrecioCopy {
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
	tienda: {
		eyebrow: string;
		title: string;
		intro: string;
		preguntas: { title: string; text: string }[];
		escenarios: { title: string; text: string }[];
		callout: string;
	};
	faqTitle: string;
	faq: { q: string; a: string }[];
	ctaTitle: string;
	ctaText: string;
	ctaPremios: string;
	ctaValencia: string;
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

export const precioCopy: Record<Lang, PrecioCopy> = {
	es: {
		metaTitle: "¿Por qué un AOVE cuesta 8 € y otro 30 €? | AOVE & Co",
		metaDescription:
			"Del árbol a la estantería: rendimiento, elaboración, escala, envase, distribución y marca. Qué explica cada eslabón el precio del AOVE y cómo decidir cuándo merece la pena pagar más.",
		eyebrow: "Publicaciones · Herramientas",
		badge: "Herramientas · El precio cuenta un trabajo",
		h1Lead: "Dos botellas, dos mundos:",
		h1Highlight: "lo que separa un 8 € de un 30 €.",
		lead:
			"En la misma estantería conviven aceites a 8 y a 30 euros el litro. No es magia ni trampa: cada precio cuenta un trabajo distinto, y algunos eslabones pesan más de lo que imaginas. Esta guía desmonta los seis que hay entre la aceituna y tu cocina, sin caricaturizar a ninguno de los dos precios.",
		heroNote:
			"Contenido divulgativo original de AOVE & Co, con datos de fuentes públicas citadas al final. No recomendamos marcas concretas ni cobramos por aparecer.",
		intro: [
			"Cuando el aceite en origen se pagaba a más de 8 euros el kilo, la pregunta del precio la hacía todo el mundo. Hoy que vuelve a rondar los 3, la pregunta sigue viva, porque en la estantería la diferencia entre dos virgen extra no la explica el origen solo: hay seis eslabones entre el olivar y tu mesa, y cada uno suma su parte.",
			"No vamos a decirte qué aceite comprar. Vamos a explicarte qué paga cada precio, para que la próxima vez que cojas una botella de 8 € y otra de 30 € sepas qué estás comparando de verdad. Spoiler: a veces la compra correcta es la barata."
		],
		secciones: [
			{
				eyebrow: "01 · Aceituna",
				title: "El litro caro empieza en el árbol",
				p1:
					"Un olivar medio rinde en torno a un 20 %: de cada 100 kilos de aceituna salen unos 20 litros de aceite, es decir, unos 5 kilos de fruta por litro. Un temprano cosechado en verde y cuidado al máximo baja al 14–17 %: son 6 o 7 kilos de aceituna por litro. La fruta del aceite caro no solo es más cara: hace falta más.",
				p2:
					"Y detrás de cada kilo hay trabajo: recolección en vuelo (nunca de suelo), riego cuando toca, poda, y mucha más mano de obra para recoger temprano. La aceituna sana de cosecha temprana se paga bastante más por kilo que la de maduro, porque es la que da aromas, fenoles y esa sensación de vivo en la boca. Si quieres los números técnicos, están en nuestra guía de los porcentajes de la aceituna.",
				items: [
					{
						title: "Rendimiento",
						text: "Del 14–17 % de un temprano cuidado al 20–23 % de un maduro de más volumen. Menos rendimiento, más kilos por litro, más precio."
					},
					{
						title: "Mano de obra",
						text: "Recoger en verde y en vuelo cuesta más horas por kilo que esperar a la madurez. El tiempo es parte del precio."
					},
					{
						title: "Cuidado del año",
						text: "Riego, sanidad y poda de cada campaña dejan huella. Dos años de la misma finca no dan el mismo aceite."
					}
				],
				grafico: {
					title: "El rendimiento manda: aceite por cada 100 kg de aceituna",
					unit: "Rendimiento industrial (%)",
					highlightLabel: "Temprano cuidado",
					otherLabel: "Olivar más maduro o de volumen",
					source:
						"Rangos de referencia de esta guía: el temprano cuidado baja al 14–17 % (unas 6–7 kg de fruta por litro) y el olivar medio ronda el 20 % (unos 5 kg por litro). Menos rendimiento, más kilos por litro… y más precio.",
					tickStep: 5,
					axisMax: 25,
					rows: [
						{ nombre: "Temprano cuidado", valor: 14, valorMax: 17, valorLabel: "14–17", destacado: true },
						{ nombre: "Olivar medio", valor: 20, valorMax: 20, valorLabel: "≈20" },
						{ nombre: "Maduro de volumen", valor: 20, valorMax: 23, valorLabel: "20–23" }
					]
				},
				callout: "El aceite de 30 € no nace en la almazara: nace en un olivar que da menos fruta y mejor."
			},
			{
				eyebrow: "02 · Almazara",
				title: "La elaboración manda, y también se paga",
				p1:
					"Entre la aceituna y el depósito, la almazara decide cuánto del trabajo del olivar sobrevive. Molturar en las primeras 24 horas, batidas cortas a temperatura controlada, menos kilos por hora cuando el fruto lo pide: todo eso protege aromas y suma coste de energía y de tiempo. Nuestra guía de controles de almazara explica qué mira el laboratorio en cada paso.",
				p2:
					"Ojo con una idea falsa: aceite barato no significa elaboración mala. Una gran cooperativa con volumen muele más de lo que cuesta, tiene laboratorio propio y puede ofrecer un virgen extra honesto a precio de supermercado. La diferencia de precio entre una cooperativa y un productor pequeño rara vez está en la calidad de la elaboración: está en el eslabón siguiente.",
				items: [
					{
						title: "Tiempo",
						text: "Del patio al molino en horas, no en días. Cada día de espera cuesta frescura."
					},
					{
						title: "Control",
						text: "Temperatura, batidora y velocidad de molienda ajustadas por partida. Más control, más coste."
					},
					{
						title: "Laboratorio",
						text: "Analizar cada depósito cuesta dinero, y es lo que separa un aceite que sabe lo que es de uno que lo presume."
					}
				],
				callout: "El aceite barato bien hecho existe. Lo que casi nunca es barato es el aceite de cosecha temprana en botella pequeña."
			},
			{
				eyebrow: "03 · Escala",
				title: "Mil litros contra un millón",
				p1:
					"Aquí está gran parte del secreto. Un productor pequeño que envasa 1.000 litros al año reparte sus costes fijos —análisis, envasado, etiquetado, web, ferias— entre muy pocas botellas. Una cooperativa o envasadora que mueve cientos de miles de litros diluye los mismos conceptos hasta hacerlos casi invisibles. El precio por botella no dice lo que vale el aceite: dice cuántas botellas comparten el papeleo.",
				p2:
					"Ninguno de los dos negocios es mejor. El pequeño suele apostar por singularidad: variedades locales, tempranos, micro-lotes. El grande ofrece regularidad y precio. El consumidor no elige entre bueno y malo: elige entre dos modelos que hacen cosas distintas.",
				items: [
					{
						title: "Costes fijos",
						text: "El registro sanitario, el análisis o el diseño de etiqueta cuestan lo mismo para 1.000 botellas que para 1.000.000."
					},
					{
						title: "Envases pequeños",
						text: "Pedir 3.000 botellas a un vidriero sale a precio de volumen; pedir 500, a precio de artesanía. La escala también está en la fábrica de vidrio."
					},
					{
						title: "Riesgo propio",
						text: "Quien envasa poco absorbe el golpe de una campaña mala en cada botella. Parte del precio es seguro de vida."
					}
				],
				callout: "El precio pequeño no siempre es precio grande: a veces es precio repartido entre menos gente."
			},
			{
				eyebrow: "04 · Botella",
				title: "El envase y su papeleo",
				p1:
					"Lo que sostiene la mano también cobra: botella de vidrio oscuro, válvula o corona, caja, etiqueta impresa, lote, fecha de cosecha, registro sanitario y un análisis por partida. En un micro-lote, ese conjunto puede pasar de un euro por botella. En una marca de gran volumen, se queda en céntimos.",
				p2:
					"Detalle que sorprende a todos: desde el 1 de enero de 2025 el aceite de oliva paga un IVA superreducido del 4 % en España, como el pan o la leche. El precio que ves ya lo lleva dentro; en los años de la crisis de precios se movió del 10 al 2 % y de vuelta, y eso explica parte de los vaivenes de etiqueta de 2023–2024.",
				items: [
					{
						title: "Vidrio y cierre",
						text: "La botella oscura y el cierre hermético protegen el aceite del enemigo número uno: el tiempo."
					},
					{
						title: "Etiqueta honesta",
						text: "Cosecha, variedad y origen son información que cuesta compilar y que un buen precio debería poder mostrar. Nuestra guía de la etiqueta sin mitos te dice dónde mirar."
					},
					{
						title: "Impuestos",
						text: "El 4 % de IVA es ley desde 2025. No es un descuento del fabricante: es el tipo de los alimentos básicos."
					}
				],
				callout: "De cada euro de packaging en un micro-lote, casi todo es honestidad: vidrio que protege y papel que informa."
			},
			{
				eyebrow: "05 · Camino",
				title: "De la bodega a la estantería",
				p1:
					"Pongamos cifras de diciembre de 2026, porque son ilustrativas: el virgen extra cotiza en origen a unos 3 euros el kilo, cerca de 2,70 € por litro. Ese es el dinero que cobra la almazara a granel, sin botella ni estantería. Si en la tienda pagas 8 €, unos 5 € son camino: envasado, transporte, distribución, margen del supermercado y márgenes de cada eslabón intermedio.",
				p2:
					"En un aceite especializado a 30 €, la matemática es la inversa: el aceite en sí puede seguir siendo la parte menor del precio. El resto es cómo llega hasta ti y quién te lo cuenta. Y una nota honesta: este año el origen ha caído cerca de un 30 % respecto a 2025, pero el coste de producirlo está entre 3 y 5,3 € por kilo según el tipo de olivar. Producir así está costando dinero, y el precio de etiqueta lo reflejará cuando el camino se ajuste.",
				items: [
					{
						title: "Distribución",
						text: "Transporte cuidado en verano, almacenaje sin luz ni calor, plazos de cobro. El aceite frágil cobra su cuidado."
					},
					{
						title: "Margen de tienda",
						text: "En tienda especializada el productor suele percibir cerca de la mitad del precio de etiqueta. En gran superficie el reparto es distinto, pero también existe."
					},
					{
						title: "Sensibilidad del precio",
						text: "El precio de origen se mueve a la semana; el de estantería se mueve en meses. No son relojes iguales."
					}
				],
				grafico: {
					title: "Del origen a la estantería: precio por litro",
					unit: "€ por litro · diciembre de 2026",
					highlightLabel: "En origen, a granel",
					otherLabel: "En la estantería",
					source:
						"Marco ilustrativo de diciembre de 2026: en origen, unos 3 €/kg (≈2,70 €/L); en estantería, de unos 6–8 €/L en supermercado a 15–35 €/L en tienda especializada para micro-lotes de temprano. El aceite en sí es la parte pequeña del precio final.",
					tickStep: 10,
					axisMax: 40,
					rows: [
						{ nombre: "En origen (granel)", valor: 2.7, valorMax: 2.7, valorLabel: "≈2,7", destacado: true },
						{ nombre: "Supermercado", valor: 6, valorMax: 8, valorLabel: "6–8" },
						{ nombre: "Tienda especializada", valor: 15, valorMax: 35, valorLabel: "15–35" }
					]
				},
				callout: "El aceite en sí es la parte pequeña del precio de estantería. Lo demás es el camino, y el camino también se cobra."
			},
			{
				eyebrow: "06 · Nombre",
				title: "Marca, premios y prescripción",
				p1:
					"La última parte del precio es la que más discusiones de sobremesa levanta. Una marca que compite en concursos, cata en público, diseña packaging y aparece en guías gasta dinero. Parte de ese gasto es información real: un premio significa que un panel independiente cató esa botella y la prefirió frente a cientos. Nuestra guía de premios 2025/26 te permite verificarlo aceite por aceite.",
				p2:
					"Pero el premio no convierte un aceite en el mejor del mundo, ni es motivo para cobrar el triple. Es prescripción: un punto de partida para quien no sabe por dónde empezar. La prueba de que la marca está haciendo su trabajo es que la etiqueta aguanta preguntas: ¿cosecha del año? ¿variedad? ¿origen? Si el precio lo cuentan los datos y no el diseño, se paga solo.",
				items: [
					{
						title: "Premios verificables",
						text: "Un concurso con panel publicado vale más que una etiqueta con tres laureles sin fuente. Siempre puedes comprobar qué premio es y de qué año."
					},
					{
						title: "Cata en vivo",
						text: "Los premios que más valen son los que puedes reprobar en casa: si el aroma te sorprende, la marca ganó algo más que un concurso."
					},
					{
						title: "El límite",
						text: "Cuando lo único que distingue un aceite de 30 € es la historia y la caja, ya sabes lo que estás pagando. No está mal comprarlo una vez; está mal llamarlo calidad."
					}
				],
				callout: "La marca buena justifica su precio con datos en la etiqueta. La otra, con adjetivos."
			}
		],
		tienda: {
			eyebrow: "Herramienta",
			title: "Cómo decidir delante de la estantería",
			intro:
				"No necesitas saber más de lo que sabes. Necesitas cuatro preguntas y la valentía de elegir según el uso, no según el adjetivo.",
			preguntas: [
				{
					title: "¿Cuánto cuesta el litro?",
					text: "Compara siempre por litro, nunca por botella: entre 250 ml y 5 L hay marcas que ganan el doble solo con el formato."
				},
				{
					title: "¿De qué cosecha es?",
					text: "Un AOVE con más de 18 meses en anaquel perdió lo que lo hacía especial, cobre lo que cobre."
				},
				{
					title: "¿Qué variedad y de dónde?",
					text: "Si la etiqueta lo dice, es aceite que sabe lo que es. Si no, es aceite que espera no preguntarte."
				},
				{
					title: "¿Qué hay verificable?",
					text: "Un premio con fuente, una DOP o IGP, un panel técnico. Nada de esto es obligatorio para comprar, pero reordena la balanza."
				}
			],
			escenarios: [
				{
					title: "El 8 € bien gastado",
					text: "Virgen extra de supermercado con cosecha del año para cocinar y freír a diario, o granel de cooperativa de confianza. Es la compra correcta si tu aceite hace fondo de sartén más que zumo de mesa. No lo sientas como un ajuste: es exactamente para eso."
				},
				{
					title: "El 30 € que vale",
					text: "Cosecha temprana del año, variedad singular, producción pequeña, envasado reciente y algo verificable (premio de panel, finca identificable). Si lo vas a consumir en crudo —pan con aceite, tomate, salmorejo, un helado— cada céntimo se nota en la boca."
				},
				{
					title: "El 30 € de humo",
					text: "Botella bonita, sin cosecha, sin variedad, con adjetivos y sin fuente. El diseño puede estar muy bien; el aceite detrás puede estar bien también. Pero tu dinero va a la caja, no al olivar."
				}
			],
			callout: "En crudo, paga lo que puedas justificar. En la sartén, cosecha reciente y honestidad bastan."
		},
		faqTitle: "Preguntas frecuentes",
		faq: [
			{
				q: "¿El AOVE caro es mejor que el barato?",
				a: "No existe una respuesta universal. Un temprano de cosecha reciente suele tener más aromas y fenoles, pero para freír a diario esa diferencia no se aprecia. Compra por uso: en crudo, lo mejor que te puedas permitir; en cocinar, cosecha y honestidad."
			},
			{
				q: "¿Por qué los precios de súper subieron tanto y no bajan igual?",
				a: "El precio de etiqueta se compone sobre todo de envasado, distribución y márgenes, que se ajustan lentamente. El origen cae a la semana; la estantería, en meses. Si el origen sigue bajo, la etiqueta acabará reflejándolo, con retraso."
			},
			{
				q: "¿Granel o botella?",
				a: "Para cocinar, granel de confianza es una gran compra y suele ser el mejor precio por litro. Para consumir en crudo y guardar, botella cerrada con cosecha reciente: el granel no protege del aire ni de la luz."
			},
			{
				q: "¿Las medallas justifican el precio?",
				a: "Un premio de panel independiente es prescripción, no calidad absoluta. Vale para acercarte a un aceite que no conoces; no vale para justificar por sí solo un triple de precio."
			},
			{
				q: "¿El formato de 250 ml o el de 5 L?",
				a: "Para cocinar y si lo consumes rápido, la garrafa gana. Para el aceite que bebes en crudo, botella pequeña: menos tiempo abierto, menos contacto con aire, mejor última gota."
			},
			{
				q: "¿Por qué el mismo «extra» en dos supermercados difiere 3 €?",
				a: "Marca blanca contra marca de envasadora, distinta escala, distinto reparto con el distribuidor. El aceite en sí puede venir de la misma zona; lo que pagas distinto es el camino."
			},
			{
				q: "¿El aceite barato es peor para la salud?",
				a: "Legalmente, todo virgen extra cumple los mismos criterios. Lo que cambia es la frescura, la intensidad del frutado y la trazabilidad. Para salud, los datos disponibles apuntan al consumo regular de AOVE, no al precio de la botella."
			},
			{
				q: "¿Cuánto debería costar un buen AOVE?",
				a: "Marco honesto de diciembre de 2026: en origen, unos 3 €/kg; envasado y camino suman desde unos 6–8 €/L en supermercado hasta 15–35 €/L en tienda especializada para micro-lotes de temprano. Más allá, que te sepan decir por qué."
			}
		],
		ctaTitle: "Del precio al vaso",
		ctaText:
			"Entender el precio es entender el aceite. La diferencia entre un 8 y un 30 no se lee en la etiqueta: se cata. En nuestros Encuentros mensuales en Valencia la vives en primera persona, con el productor delante y el vaso en la mano.",
		ctaPremios: "Explorar la guía de premios",
		ctaValencia: "Ver la guía de AOVE en Valencia",
		ctaEncuentros: "Apuntarme a un Encuentro",
		methodEyebrow: "Método",
		methodTitle: "Cómo se ha construido esta guía",
		methodItems: [
			"Marco conceptual: los seis eslabones del precio (materia prima, elaboración, escala, envase, distribución, marca) siguiendo la estructura de costes habitual del sector descrita en la bibliografía técnica del proyecto.",
			"Cifras de origen de diciembre de 2026: precios de referencia de Poolred, Ministerio de Agricultura (MAPA) y Junta de Andalucía para virgen extra (2,5–3,2 €/kg, entre un 29 % y un 43 % por debajo de diciembre de 2025; máximo de la crisis de sequía en diciembre de 2023 por encima de 8,4 €/kg).",
			"Costes de producción de referencia: entre 3 y 5,3 €/kg según tipo de olivar, según estimaciones del sector publicadas en diciembre de 2026 (Acora, Córdoba).",
			"Marco fiscal: IVA superreducido del 4 % para aceites de oliva desde el 1 de enero de 2025 (Agencia Tributaria, art. 91.Dos.1.1.º de la Ley 37/1992, modificado por el RDL 4/2024).",
			"Marco normativo: Reglamento Delegado (UE) 2022/2104 de comercialización de aceites de oliva y criterios del Consejo Oleícola Internacional.",
			"Rendimientos de referencia (14–23 %) y criterios de cosecha: bibliografía técnica y piezas del propio proyecto (porcentajes, controles de almazara, etiqueta)."
		],
		sourcesTitle: "Fuentes",
		sourceBook:
			"Poolred · Ministerio de Agricultura, Pesca y Alimentación · Junta de Andalucía (precios agrícolas semanales) · Acora (Córdoba) · Agencia Tributaria · Reglamento Delegado (UE) 2022/2104 · Consejo Oleícola Internacional.",
		sourceNote:
			"Los repartos de margen (distribución, tienda) son órdenes de magnitud habituales del sector, no cifras auditadas: cada canal negocia su parte. Ninguna marca ni precio de producto concreto se cita en esta guía.",
		updated: "Actualizado",
		breadcrumbHome: "Inicio",
		breadcrumbHistorias: "Publicaciones",
		breadcrumbCurrent: "¿Por qué un AOVE cuesta 8 € y otro 30 €?"
	},
	en: {
		metaTitle: "Why does one EVOO cost €8 and another €30? | AOVE & Co",
		metaDescription:
			"From the tree to the shelf: yield, milling, scale, packaging, distribution and brand. What each link in the chain explains about EVOO pricing and how to decide when paying more is worth it.",
		eyebrow: "Publications · Tools",
		badge: "Tools · The price tells you about the work",
		h1Lead: "Two bottles, two worlds:",
		h1Highlight: "what separates €8 from €30.",
		lead:
			"On the same shelf live oils that cost €8 and €30 per litre. It's not magic and it's not a trick: each price tells a different story about the work behind it, and some links weigh more than you'd think. This guide takes apart the six links between the olive and your kitchen, without caricaturing either price.",
		heroNote:
			"Original editorial content by AOVE & Co, with data from public sources cited at the end. We recommend no specific brands and we are not paid to feature anyone.",
		intro: [
			"When olive oil at origin traded above €8 per kilo, everyone was asking about price. Now that it's back around €3, the question is still alive, because on the shelf the difference between two extra virgins isn't explained by origin alone: there are six links between the grove and your table, and each one adds its share.",
			"We're not going to tell you which oil to buy. We're going to explain what each price pays for, so that next time you pick up an €8 bottle and a €30 one you know what you're really comparing. Spoiler: sometimes the right purchase is the cheap one."
		],
		secciones: [
			{
				eyebrow: "01 · Olive",
				title: "The expensive litre starts in the tree",
				p1:
					"An average grove yields around 20%: from every 100 kilos of olives you get about 20 litres of oil, roughly 5 kilos of fruit per litre. An early harvest picked green and looked after to the maximum drops to 14–17%: 6 or 7 kilos of olives per litre. The fruit behind the expensive oil is not only more expensive: it takes more of it.",
				p2:
					"And behind every kilo there is work: harvesting straight from the tree (never off the ground), irrigation when needed, pruning, and far more labour to pick early. Healthy early-harvest olives command a much higher price per kilo than ripe ones, because they carry the aromas, the phenols and that alive sensation in the mouth. If you want the technical numbers, they're in our olive percentages guide.",
				items: [
					{
						title: "Yield",
						text: "From 14–17% for a well-tended early harvest to 20–23% for a higher-volume ripe one. Lower yield, more kilos per litre, higher price."
					},
					{
						title: "Labour",
						text: "Picking green, off the tree, takes more hours per kilo than waiting for ripeness. Time is part of the price."
					},
					{
						title: "The year's care",
						text: "Irrigation, plant health and pruning of each campaign leave their mark. Two years from the same estate don't give the same oil."
					}
				],
				grafico: {
					title: "Yield rules: oil per 100 kg of olives",
					unit: "Industrial yield (%)",
					highlightLabel: "Careful early harvest",
					otherLabel: "Riper or higher-volume groves",
					source:
						"Reference ranges from this guide: a careful early harvest drops to 14–17% (some 6–7 kg of fruit per litre) and an average grove yields around 20% (some 5 kg per litre). Lower yield, more kilos per litre… and a higher price.",
					tickStep: 5,
					axisMax: 25,
					rows: [
						{ nombre: "Careful early harvest", valor: 14, valorMax: 17, valorLabel: "14–17", destacado: true },
						{ nombre: "Average grove", valor: 20, valorMax: 20, valorLabel: "≈20" },
						{ nombre: "Ripe, high volume", valor: 20, valorMax: 23, valorLabel: "20–23" }
					]
				},
				callout: "The €30 oil is not born at the mill: it is born in a grove that gives less fruit, and better."
			},
			{
				eyebrow: "02 · Mill",
				title: "Processing decides, and it is paid for",
				p1:
					"Between the olive and the tank, the mill decides how much of the grove's work survives. Crushing within the first 24 hours, short malaxation at controlled temperature, fewer kilos per hour when the fruit asks for it: all of that protects aromas and adds energy and time cost. Our mill controls guide explains what the laboratory checks at every step.",
				p2:
					"Watch out for a false idea: cheap oil does not mean bad processing. A large cooperative with volume mills at what it actually costs, runs its own laboratory and can offer an honest extra virgin at supermarket price. The price gap between a cooperative and a small producer rarely lies in processing quality: it lies in the next link.",
				items: [
					{
						title: "Time",
						text: "From yard to mill in hours, not days. Every day of waiting costs freshness."
					},
					{
						title: "Control",
						text: "Temperature, malaxer and milling speed tuned batch by batch. More control, more cost."
					},
					{
						title: "Laboratory",
						text: "Testing every tank costs money, and it's what separates an oil that knows what it is from one that merely claims it."
					}
				],
				callout: "Well-made cheap oil exists. What is almost never cheap is early-harvest oil in a small bottle."
			},
			{
				eyebrow: "03 · Scale",
				title: "A thousand litres against a million",
				p1:
					"Here lies much of the secret. A small producer bottling 1,000 litres a year spreads fixed costs —testing, bottling, labelling, web, fairs— across very few bottles. A cooperative or packer moving hundreds of thousands of litres dilutes the same concepts until they're almost invisible. The price per bottle doesn't tell you what the oil is worth: it tells you how many bottles share the paperwork.",
				p2:
					"Neither business is better. The small one usually bets on singularity: local varieties, early harvests, micro-batches. The big one offers consistency and price. As a buyer you're not choosing between good and bad: you're choosing between two models that do different things.",
				items: [
					{
						title: "Fixed costs",
						text: "The sanitary registration, the testing or the label design cost the same for 1,000 bottles as for 1,000,000."
					},
					{
						title: "Small formats",
						text: "Ordering 3,000 bottles from a glassmaker gets a volume price; ordering 500 gets a craftsman's price. Scale is also in the glass factory."
					},
					{
						title: "Bearing the risk",
						text: "Whoever bottles little absorbs the blow of a bad campaign in every bottle. Part of the price is life insurance."
					}
				],
				callout: "A small price isn't always a big price: sometimes it's a price shared among fewer people."
			},
			{
				eyebrow: "04 · Bottle",
				title: "The container and its paperwork",
				p1:
					"What you hold in your hand charges too: dark glass bottle, valve or crown cap, box, printed label, lot number, harvest date, sanitary registration and a test per batch. In a micro-batch that bundle can top a euro per bottle. In a large-volume brand it stays down to pennies.",
				p2:
					"A detail that surprises everyone: since 1 January 2025 olive oil pays a 4% super-reduced VAT in Spain, like bread or milk. The price you see already includes it; during the price-crisis years it moved from 10% down to 2% and back, which explains part of the label swings of 2023–2024.",
				items: [
					{
						title: "Glass and closure",
						text: "The dark bottle and the airtight closure protect the oil from its number-one enemy: time."
					},
					{
						title: "An honest label",
						text: "Harvest, variety and origin are information that costs work to compile, and a fair price should be able to show it. Our labels-without-myths guide tells you where to look."
					},
					{
						title: "Taxes",
						text: "The 4% VAT has been law since 2025. It's not a manufacturer discount: it's the rate for staple foods."
					}
				],
				callout: "Of every euro of packaging in a micro-batch, almost all of it is honesty: glass that protects and paper that informs."
			},
			{
				eyebrow: "05 · Journey",
				title: "From the cellar to the shelf",
				p1:
					"Let's use December 2026 figures, because they illustrate the point: extra virgin trades at origin around €3 per kilo, about €2.70 per litre. That is the money the mill charges for bulk oil, with no bottle and no shelf. If you pay €8 in the shop, some €5 are the journey: bottling, transport, distribution, the supermarket margin and the margins of every intermediate link.",
				p2:
					"For a €30 speciality oil the maths is inverted: the oil itself may still be the smaller part of the price. The rest is how it reaches you and who tells you about it. And an honest note: this year the origin price fell close to 30% versus 2025, but the cost of producing it sits between €3 and €5.3 per kilo depending on the type of grove. Producing this way is losing money, and shelf prices will reflect it once the journey adjusts.",
				items: [
					{
						title: "Distribution",
						text: "Careful transport in summer, storage away from light and heat, payment terms. Fragile oil charges for its care."
					},
					{
						title: "Shop margin",
						text: "In speciality retail the producer typically receives close to half the sticker price. In supermarkets the split is different, but it exists just the same."
					},
					{
						title: "Price sensitivity",
						text: "The origin price moves week to week; the shelf price moves in months. They are not the same clock."
					}
				],
				grafico: {
					title: "From origin to shelf: price per litre",
					unit: "€ per litre · December 2026",
					highlightLabel: "At origin, in bulk",
					otherLabel: "On the shelf",
					source:
						"Illustrative December 2026 frame: at origin, around €3/kg (≈€2.70/L); on the shelf, from some €6–8/L in supermarkets to €15–35/L in specialist shops for early-harvest micro-batches. The oil itself is the small part of the final price.",
					tickStep: 10,
					axisMax: 40,
					rows: [
						{ nombre: "At origin (bulk)", valor: 2.7, valorMax: 2.7, valorLabel: "≈2.7", destacado: true },
						{ nombre: "Supermarket", valor: 6, valorMax: 8, valorLabel: "6–8" },
						{ nombre: "Specialist shop", valor: 15, valorMax: 35, valorLabel: "15–35" }
					]
				},
				callout: "The oil itself is the small part of the shelf price. The rest is the journey, and the journey gets paid too."
			},
			{
				eyebrow: "06 · Name",
				title: "Brand, awards and prescription",
				p1:
					"The last part of the price fuels the most dinner-table arguments. A brand that competes in contests, tastes in public, designs packaging and appears in guides spends money. Part of that spend is real information: an award means an independent panel tasted that bottle and preferred it over hundreds. Our 2025/26 awards guide lets you verify it oil by oil.",
				p2:
					"But an award doesn't turn an oil into the best in the world, and it isn't a licence to charge triple. It's prescription: a starting point for whoever doesn't know where to begin. The proof that a brand is doing its job is a label that survives questions: is this year's harvest stated? The variety? The origin? If the price is backed by data and not by design, it pays for itself.",
				items: [
					{
						title: "Verifiable awards",
						text: "A contest with a published panel is worth more than a label with three laurels and no source. You can always check which award it is and from which year."
					},
					{
						title: "Live tasting",
						text: "The awards that matter most are the ones you can re-taste at home: if the aroma surprises you, the brand won something bigger than a contest."
					},
					{
						title: "The limit",
						text: "When the only things distinguishing a €30 oil are the story and the box, you already know what you're paying for. Buying it once is fine; calling it quality is not."
					}
				],
				callout: "The good brand justifies its price with data on the label. The other one, with adjectives."
			}
		],
		tienda: {
			eyebrow: "Tool",
			title: "How to decide at the shelf",
			intro:
				"You don't need to know more than you already do. You need four questions and the nerve to choose by use, not by adjective.",
			preguntas: [
				{
					title: "How much is the litre?",
					text: "Always compare per litre, never per bottle: between 250 ml and 5 L, some brands double the price with format alone."
				},
				{
					title: "Which harvest?",
					text: "An EVOO that has spent more than 18 months on the shelf has lost what made it special, whatever it costs."
				},
				{
					title: "Which variety, from where?",
					text: "If the label says it, this is an oil that knows what it is. If it doesn't, it's an oil hoping you won't ask."
				},
				{
					title: "What's verifiable?",
					text: "An award with a source, a PDO or PGI, a technical panel. None of this is required to buy, but it rebalances the scales."
				}
			],
			escenarios: [
				{
					title: "The €8 well spent",
					text: "Extra virgin from the supermarket with this year's harvest for everyday cooking and frying, or bulk oil from a cooperative you trust. It's the right purchase if your oil does more pan work than dressing. Don't feel it as a compromise: that's exactly what it's for."
				},
				{
					title: "The €30 that's worth it",
					text: "Early harvest from this year, a singular variety, small production, recent bottling and something verifiable (a panel award, an identifiable estate). If you'll consume it raw —bread with oil, tomato, salmorejo, a gelato— every cent shows up in the mouth."
				},
				{
					title: "The €30 of smoke",
					text: "Pretty bottle, no harvest, no variety, adjectives and no source. The design may be very good; the oil behind it may be good too. But your money goes to the box, not to the grove."
				}
			],
			callout: "Raw, pay what you can justify. In the pan, a recent harvest and honesty are enough."
		},
		faqTitle: "Frequently asked questions",
		faq: [
			{
				q: "Is expensive EVOO better than cheap EVOO?",
				a: "There is no universal answer. An early-harvest oil from a recent campaign usually has more aroma and phenols, but for everyday frying you won't notice the difference. Buy by use: raw, the best you can afford; for cooking, harvest and honesty."
			},
			{
				q: "Why did supermarket prices rise so much and not fall equally?",
				a: "The sticker price is mostly bottling, distribution and margins, which adjust slowly. Origin falls by the week; the shelf, by the month. If origin stays low, the label will eventually reflect it, with a lag."
			},
			{
				q: "Bulk or bottle?",
				a: "For cooking, trusted bulk is a great purchase and usually the best price per litre. For raw use and storage, a sealed bottle with a recent harvest: bulk doesn't protect from air or light."
			},
			{
				q: "Do medals justify the price?",
				a: "An award from an independent panel is prescription, not absolute quality. It helps you approach an oil you don't know; it doesn't justify, on its own, triple the price."
			},
			{
				q: "250 ml format or 5 L?",
				a: "For cooking, and if you go through it fast, the tin wins. For the oil you drink raw, small bottles: less time open, less contact with air, a better last drop."
			},
			{
				q: "Why does the same «extra» differ by €3 across two supermarkets?",
				a: "Private label versus packer brand, different scale, different split with the distributor. The oil itself may come from the same area; what you pay differently is the journey."
			},
			{
				q: "Is cheap oil worse for your health?",
				a: "Legally, every extra virgin meets the same criteria. What changes is freshness, the intensity of the fruitiness and traceability. For health, the data point to regular consumption of EVOO, not to the price of the bottle."
			},
			{
				q: "How much should a good EVOO cost?",
				a: "An honest frame as of December 2026: at origin, around €3/kg; bottling and journey add from about €6–8/L in supermarkets up to €15–35/L in speciality retail for early-harvest micro-batches. Beyond that, they should be able to tell you why."
			}
		],
		ctaTitle: "From price to glass",
		ctaText:
			"Understanding the price is understanding the oil. The difference between an 8 and a 30 isn't read on the label: it's tasted. At our monthly gatherings in Valencia you live it first-hand, with the producer right there and the glass in your hand.",
		ctaPremios: "Explore the awards guide",
		ctaValencia: "See the Valencia EVOO guide",
		ctaEncuentros: "Join a gathering",
		methodEyebrow: "Method",
		methodTitle: "How this guide was built",
		methodItems: [
			"Conceptual frame: the six price links (raw material, processing, scale, container, distribution, brand) following the sector's usual cost structure described in the project's technical bibliography.",
			"Origin figures for December 2026: reference prices for extra virgin from Poolred, the Ministry of Agriculture (MAPA) and the Junta de Andalucía (€2.5–3.2/kg, 29–43% below December 2025; the drought-crisis peak in December 2023 above €8.4/kg).",
			"Reference production costs: €3–5.3/kg depending on grove type, per sector estimates published in December 2026 (Acora, Córdoba).",
			"Tax frame: 4% super-reduced VAT for olive oils since 1 January 2025 (Spanish Tax Agency, art. 91.Dos.1.1.º of Law 37/1992, amended by RDL 4/2024).",
			"Regulatory frame: Delegated Regulation (EU) 2022/2104 on olive oil marketing and International Olive Council criteria.",
			"Reference yields (14–23%) and harvest criteria: technical bibliography and pieces of the project itself (percentages, mill controls, labels)."
		],
		sourcesTitle: "Sources",
		sourceBook:
			"Poolred · Ministry of Agriculture, Fisheries and Food · Junta de Andalucía (weekly agricultural prices) · Acora (Córdoba) · Spanish Tax Agency · Delegated Regulation (EU) 2022/2104 · International Olive Council.",
		sourceNote:
			"Margin splits (distribution, retail) are usual sector orders of magnitude, not audited figures: each channel negotiates its share. No brand or specific product price is cited in this guide.",
		updated: "Updated",
		breadcrumbHome: "Home",
		breadcrumbHistorias: "Publications",
		breadcrumbCurrent: "Why does one EVOO cost €8 and another €30?"
	}
};
