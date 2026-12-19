import type { Lang } from "../i18n/config";

export interface FraudeCopy {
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
	ctaPanel: string;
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

export const fraudeCopy: Record<Lang, FraudeCopy> = {
	es: {
		metaTitle: "¿Dónde está el fraude en el aceite de oliva? | AOVE & Co",
		metaDescription:
			"El fraude del AOVE con datos oficiales: los controles de la UE, las operaciones policiales y los cinco escondites del aceite vendido como virgen extra. Sin marcas, sin alarmismo y con lo que puede hacer el comprador.",
		eyebrow: "Publicaciones · Estándares",
		badge: "Estándares · La otra cara de la estantería",
		h1Lead: "El fraude del AOVE:",
		h1Highlight: "dónde se esconde y cómo se descubre.",
		lead:
			"Nadie se entera del fraude del aceite porque el fraude no se ve: la botella falsa tiene la misma foto que la buena. Pero los datos oficiales son públicos y cuentan dónde se esconde. Esta guía los traduce — sin marcas, sin alarmismo y con una idea clara: el sistema lo detecta, y tu pregunta es el control que falta.",
		heroNote:
			"Contenido divulgativo original de AOVE & Co a partir de fuentes oficiales: Tribunal de Cuentas Europeo, Comisión Europea, Guardia Civil, Europol y agencias nacionales de consumo. Se citan operaciones policiales por su nombre de expediente; ninguna empresa ni marca concreta es mencionada.",
		intro: [
			"El aceite de oliva es uno de los alimentos con más historial de fraude del mundo, y uno de los que menos lo cuentan. El comprador no tiene conciencia del problema porque el fraude del aceite es invisible: una botella de virgen extra maquillada tiene la misma etiqueta, el mismo color dorado y la misma foto que la honesta. La diferencia está dentro, y a veces ni el laboratorio la encuentra.",
			"Pero la evidencia es pública. Los controles de la Unión Europea, los informes del Tribunal de Cuentas y las operaciones policiales de los últimos años cuentan con precisión dónde se esconde el engaño. Esta guía los recoge — sin marcas, sin alarmismo y con lo que sí puedes hacer tú."
		],
		secciones: [
			{
				eyebrow: "01 · Qué es fraude (y qué no)",
				title: "Intención de engaño, y una frontera que conviene conocer",
				p1:
					"El fraude agroalimentario es un incumplimiento intencionado de la norma para obtener ventaja económica. En el aceite, las formas documentadas por la red de fraude de la Unión Europea son tres: sustituir o diluir el aceite con otros más baratos (semilla, orujo, aceites de menor categoría), falsificar la información —vender de categoría inferior como «virgen extra», falsear origen o denominación— y adulterar con aditivos o colorantes.",
				p2:
					"Y hay una frontera que el consumidor debe conocer: buena parte de los aceites «extra» que no cumplen la norma no son fraude, son degradación. Un aceite bueno mal guardado —luz, calor, tiempo en el almacén— llega a la estantería como extra cuando ya no lo es. Es ilegal venderlo y engaña igual al comprador, pero no hay intención de engaño: hay negligencia. El fraude verdadero —el que persigue la policía— es el que muñequea categorías y papeles a propósito.",
				items: [
					{
						title: "Sustitución y dilución",
						text: "Mezclar aceite de oliva con semilla, orujo o aceites de menor categoría. Es la forma clásica y la que detectan la composición de ácidos grasos y los marcadores del laboratorio."
					},
					{
						title: "Falsificar la etiqueta",
						text: "Vender virgen o lampante como «extra», cambiar el origen, aprovechar una DOP que no toca o colarse con alegaciones ecológicas. Es el tipo más frecuente en las notificaciones europeas."
					},
					{
						title: "Degradación: no es fraude",
						text: "Aceite correcto mal almacenado que llega pasado. Ilegal en venta, injusto para el comprador — pero negligencia, no delito. Es alrededor de un tercio de las no conformidades de categoría."
					}
				],
				callout: "El fraude es intención; la degradación es negligencia. Ambos engañan al comprador — solo uno se persigue como delito."
			},
			{
				eyebrow: "02 · Los números de la UE",
				title: "Lo que dicen los controles oficiales",
				p1:
					"El Tribunal de Cuentas Europeo dedicó su informe especial de 2026 a los sistemas de control del aceite de oliva. En los controles de conformidad de 2018–2023, el 14 % de los de etiquetado y el 32 % de los de categoría detectaron que el aceite no era lo declarado. En 2024, con 3.083 controles de categoría, la no conformidad fue del 31,3 % — y más alta en los países que no producen (39,5 %).",
				p2:
					"Y el número que más dice: el 93 % de los análisis fisicoquímicos cumplen la norma, pero solo el 68 % de las valoraciones organolépticas — la cata — la confirman. El aceite maquillado pasa la máquina y cae en la copa. La valoración organoléptica tiene el mismo valor legal que la analítica: por eso el panel de cata existe y por eso funciona.",
				items: [
					{
						title: "32 % en categoría",
						text: "De los controles dirigidos de 2018–2023 detectaron que el aceite no era de la categoría vendida. En etiquetado, 14 %."
					},
					{
						title: "93 % contra 68 %",
						text: "Cumplimiento de la analítica fisicoquímica frente al de la valoración organoléptica. El fraude vive justo donde la cata mira."
					},
					{
						title: "39,5 % en el destino",
						text: "Los países que no producen presentan tasas de no conformidad más altas: el aceite que viaja lejos de su casa llega con más engaños dentro."
					}
				],
				callout: "Los datos son de controles dirigidos por riesgo — no representan el mercado entero, lo advierte el propio Tribunal de Cuentas. Pero dicen exactamente dónde mirar."
			},
			{
				eyebrow: "03 · Los casos que lo demuestran",
				title: "Tres operaciones, tres maneras de engañar",
				p1:
					"En diciembre de 2023, la Guardia Civil, los Carabinieri y Europol ejecutaron la operación «Omegabad»: once detenidos y registros simultáneos en Ciudad Real, Jaén y Córdoba y en Sicilia y Toscana. El método documentado: comprar aceites turbios —un subproducto no comerciable—, mezclarlos hasta ajustar los parámetros de grasas y eritrodiol, convertirlos en lampante y luego en virgen y virgen extra, y falsificar la documentación rompiendo la trazabilidad. Europol cifra en 260.000 litros el total incautado, no apto para consumo.",
				p2:
					"Meses antes, la operación «Giraoliva2sev» había inmovilizado 143.433 litros en Sevilla, Córdoba y Badajoz: aceite vendido como virgen extra que era una mezcla de semilla y orujo, con etiquetas dadas de baja, códigos de barras que no correspondían — y precios muy por debajo del mercado. Beneficio ilícito estimado: más de 850.000 €. Y en 2024, la operación «Elizón» mostró la cara del robo: un grupo criminal sustrajo 70.000 € en AOVE envasado premium de una cooperativa de Jaén, arrancando las etiquetas para impedir su identificación.",
				items: [
					{
						title: "Omegabad · el papel",
						text: "Falsificar categorías y documentos en el granel, ajustar parámetros de laboratorio y romper la trazabilidad. Once detenidos entre España e Italia; el aceite entraba a la UE por Portugal."
					},
					{
						title: "Giraoliva2sev · el precio",
						text: "Marcas pirata vendidas muy por debajo del mercado. El precio imposible no es una ganga: es el rastro que delató la operación."
					},
					{
						title: "Elizón · el robo",
						text: "Cuando el aceite vale más que el dinero, las cooperativas se vuelven objetivo. Etiquetas arrancadas, furgonetas robadas, 70.000 € de AOVE premium desaparecidos."
					}
				],
				callout: "Europol lo escribió en el comunicado: la inflación, la caída de producción y la demanda creciente crearon «el caldo de cultivo perfecto» para los fraudistas."
			},
			{
				eyebrow: "04 · Los cinco escondites",
				title: "El mapa del engaño",
				p1:
					"Cruzando los casos y las notificaciones, el fraude del aceite vive en cinco rincones. Ninguno es la estantería de tu tienda de confianza — y esa es la mejor noticia de esta guía.",
				p2:
					"Repite la matiza honesta: hay mucho aceite no conforme que no es fraude sino degradación. El engaño intencionado —el de las operaciones— se concentra donde hay margen para manipular y poca cara a cara con el comprador.",
				items: [
					{
						title: "1 · La categoría",
						text: "Vender virgen o lampante como «extra». Es el tipo dominante en las notificaciones europeas (80 de 130 en 2024) y el más fácil de maquillar: la analítica puede pasar, la cata no."
					},
					{
						title: "2 · El granel y su papel",
						text: "Cambiar categorías en camino, falsificar documentación, romper la trazabilidad, ajustar parámetros de laboratorio. El granel es el punto donde el aceite pierde su nombre."
					},
					{
						title: "3 · El envasado pirata",
						text: "Marcas de bajo coste con etiquetas dadas de baja, códigos de barras que no corresponden y domicilios sociales que cambian. La señal: precios imposibles."
					},
					{
						title: "4 · El destino",
						text: "Las tasas más altas de no conformidad están en los países que no producen. El fraude viaja lejos del panel que puede detectarlo."
					},
					{
						title: "5 · El robo",
						text: "En campañas de precios altos, el aceite envasado premium se convierte en objetivo de bandas organizadas. Etiquetas arrancadas, mercancía sin rastro."
					}
				],
				callout: "El precio por debajo del mercado no es ganga: es el rastro. Es la regla que Giraoliva2sev escribió con 143.000 litros."
			},
			{
				eyebrow: "05 · Cómo se descubre",
				title: "El panel de cata es el cortafuegos",
				p1:
					"La razón por la que sabemos del fraude es que el sistema lo detecta. La analítica fisicoquímica cumple en el 93 % de los controles; la valoración organoléptica, solo en el 68 %. Un aceite maquillado puede tener los números dentro de la norma y el frutado muerto: la cata es la prueba que no se puede maquillar, y tiene el mismo valor legal que el laboratorio — con contraanálisis en otros paneles para los casos controvertidos.",
				p2:
					"La química pilla lo químico: la composición de ácidos grasos y los esteroides como el eritrodiol delatan mezclas de semilla u orujo; el K270 y el ΔK delatan oxidación y refinados camuflados. Y el futuro ya está publicado en arXiv: sensores de fluorescencia de bajo coste con aprendizaje automático clasifican extra, virgen y lampante con precisiones de hasta el 100 % en muestras españolas, y el origen geográfico se discrimina por compuestos volátiles con aciertos del 89–93 %. La verificación barata está a la vuelta de la esquina.",
				items: [
					{
						title: "El panel de cata",
						text: "8–12 catadores entrenados, medianas y fichas del COI: el único control que detecta lo que la química no ve. El 68 % de cumplimiento es su firma."
					},
					{
						title: "La analítica",
						text: "Composición de ácidos grasos, eritrodiol, absorbancias en UV: el laboratorio delata diluciones y refinados. Cumple en el 93 % de los casos — por eso el fraude se cuida de pasar sus números."
					},
					{
						title: "El futuro barato",
						text: "Sensores de fluorescencia portátiles con ML, origen por volátiles, pureza por NIR: la verificación al alcance del comprador está llegando desde la investigación abierta."
					}
				],
				callout: "Un mercado donde el fraude fuera invisible no publicaría informes del Tribunal de Cuentas. Que sepamos dónde está es la prueba de que alguien está mirando."
			}
		],
		herramienta: {
			eyebrow: "Herramienta",
			title: "Qué puede hacer el comprador",
			intro:
				"El sistema detecta el fraude a gran escala; el último control es el tuyo. Cinco gestos que cierran puertas al engaño.",
			items: [
				{
					title: "Desconfía del precio imposible",
					text: "El aceite vendido muy por debajo del precio de su categoría fue el rastro de Giraoliva2sev. En un sector donde el origen se paga por debajo del coste de producción, la ganga no existe."
				},
				{
					title: "Compra en canal que responda",
					text: "Productor con nombre, tienda con cara, marca que publica su ficha. El anonimato es el hábitat natural del envasado pirata."
				},
				{
					title: "Exige la triada y comprueba",
					text: "Cosecha reciente, variedad, origen; DOP o IGP con contra-sello; premios con fuente. Cada dato verificable es una puerta cerrada al engaño."
				},
				{
					title: "Sé el panel de tu mesa",
					text: "Cata tu compra. Si un «extra» no sabe a extra —plano, rancio, avinado—, es tu prueba directa. Denúncialo a la autoridad de seguridad alimentaria de tu país: es el mecanismo que activa todo el sistema."
				},
				{
					title: "No demonices el sector",
					text: "Las operaciones demuestran que el sistema funciona: hay control, hay detección y hay consecuencias. La mayoría del mercado es aceite real. El fraude vive donde nadie pregunta — y tu pregunta es el control que falta."
				}
			],
			callout: "El fraude se esconde donde nadie mira y nadie pregunta. La mirada y la pregunta son gratis — y son exactamente lo que esta web intenta que tengas."
		},
		faqTitle: "Preguntas frecuentes",
		faq: [
			{
				q: "¿Cuánto aceite de la UE es fraudulento?",
				a: "No existe una cifra global, y conviene desconfiar de quien la dé. Los controles oficiales son dirigidos por riesgo — buscan donde es más probable encontrar problemas — así que sus porcentajes (31–32 % de no conformidad de categoría en 2023–24) no son representativos del mercado entero. Lo dice textualmente el Tribunal de Cuentas Europeo. Lo que sí sabes es dónde se esconde: en los cinco escondites de esta guía."
			},
			{
				q: "Mi botella dice «extra» pero no sabe a extra. ¿Es fraude?",
				a: "Puede ser fraude o puede ser degradación — un aceite bueno mal guardado. Ambos son ilegales en la venta y engañan al comprador; la diferencia está en la intención. Vendérselo sabiendo lo que era es delito; venderlo por no cuidar el almacenaje es negligencia sancionable. Para ti, el resultado es el mismo: en ambos casos puedes reclamar y denunciar."
			},
			{
				q: "¿El aceite importado es más fraudulento?",
				a: "Los controles detectan más no conformidades en los países que no producen (39,5 % en 2024 frente a 30,3 % en productores), y el Tribunal de Cuentas lo confirma como patrón. Pero recuerda la matiza: esos controles también son dirigidos por riesgo. La conclusión práctica es simple: donde el consumidor no puede contrastar con productores ni paneles locales, el fraude tiene más espacio."
			},
			{
				q: "¿El precio bajo siempre es señal de fraude?",
				a: "No siempre: hay aceite honesto de gran volumen con costes bajos por escala — como explicamos en nuestra guía del precio. La señal de alarma es el precio bajo «extra» con etiqueta anónima, sin cosecha ni variedad, muy por debajo del resto de su categoría. Es exactamente el patrón del caso Giraoliva2sev."
			},
			{
				q: "¿Los premios pueden ser parte del fraude?",
				a: "Un concurso con panel publicado y medalla verificable es prescripción legítima. El riesgo está en los laureles sin fuente: si un premio no se puede comprobar —qué concurso, qué año, qué panel—, no comprueba calidad, la imita. Nuestra guía de premios existe justo para poder verificarlo aceite por aceite."
			},
			{
				q: "¿Qué hago si compro un aceite que no sabe a extra?",
				a: "Conserva la botella y el ticket, y contacta con la marca: un productor serio responde. Si no lo hace, denuncia ante la autoridad de seguridad alimentaria de tu país (AESAN en España) o la de consumo. Las operaciones policiales de los últimos años empezaron así: en una alerta, en una inspección de camión, en una denuncia."
			}
		],
		ctaTitle: "El control que falta eres tú",
		ctaText:
			"El fraude se descubre catando — en el panel de la almazara y en tu mesa. Catar es una habilidad que se aprende, y en nuestros Encuentros mensuales en Valencia se aprende en una tarde: el productor delante y el vaso en la mano.",
		ctaPanel: "Así trabaja un panel de cata",
		ctaEtiquetas: "La etiqueta, sin mitos",
		ctaEncuentros: "Apuntarme a un Encuentro",
		methodEyebrow: "Método",
		methodTitle: "Cómo se ha construido esta guía",
		methodItems: [
			"Marco de controles: Tribunal de Cuentas Europeo, Informe Especial 01/2026 «Sistemas de control del aceite de oliva en la UE» — tasas de no conformidad de etiquetado y categoría 2018–2023, cumplimiento de analítica (93 %) frente a cata (68 %), patrón de países no productores y advertencia de que los controles son dirigidos por riesgo.",
			"Resultados de controles: Comisión Europea, hoja de resultados de comprobaciones de calidad del aceite de oliva (2024: 3.083 controles de categoría, 31,3 % de no conformidad).",
			"Tipología y notificaciones: DG SANTE — notificaciones de aceite de oliva en la red de alerta y cooperación (2024: falsificación de categoría 80, dilución 13, DOP/IGP 5); informes anuales de la Red de Fraude Agroalimentario (FFN) y de la red de alerta (ACN) 2020–2022.",
			"Casos policiales documentados: Ministerio del Interior — operaciones Omegabad (2023, con Carabinieri y Europol), Giraoliva2sev (2023) y Elizón (2024); Europol — Operation OPSON (2023). Se citan los nombres de operación; ninguna empresa ni marca concreta es mencionada.",
			"Comparativa internacional: CAFIA (autoridad checa de seguridad alimentaria), inspección de aceites de oliva en el mercado checo (2022).",
			"Tecnología de detección: el estudio de fuentes arXiv del proyecto — sensores de fluorescencia con ML (hasta 100 % de acierto), origen por compuestos volátiles (89–93 %), pureza por NIR (97,2 %).",
			"Piezas propias del proyecto: panel de cata, controles de almazara, etiquetas sin mitos, precio del AOVE, DOPs e IGPs y guía de premios."
		],
		sourcesTitle: "Fuentes",
		sourceBook:
			"Tribunal de Cuentas Europeo, Informe Especial 01/2026 · Comisión Europea, comprobaciones de calidad del aceite de oliva (resultados 2024) · DG SANTE, notificaciones de aceite de oliva en la red ACN (2025) · Guardia Civil / Ministerio del Interior (Omegabad, Giraoliva2sev, Elizón) · Europol (Operation OPSON, 2023) · CAFIA (2022) · red arXiv del proyecto.",
		sourceNote:
			"Todos los casos citados son públicos y se citan por el nombre de la operación, sin mencionar empresas ni marcas: los imputados se benefician de la presunción de inocencia. Los datos de controles corresponden a verificaciones dirigidas por riesgo y no representan la calidad media del mercado, como advierten las propias fuentes. Ninguna marca ni precio de producto concreto se recomienda en esta guía.",
		updated: "Actualizado",
		breadcrumbHome: "Inicio",
		breadcrumbHistorias: "Publicaciones",
		breadcrumbCurrent: "El fraude del AOVE"
	},
	en: {
		metaTitle: "Where is olive oil fraud? | AOVE & Co",
		metaDescription:
			"EVOO fraud with official data: EU controls, police operations and the five hiding places of oil sold as extra virgin. No brands, no alarmism — and what the buyer can do about it.",
		eyebrow: "Publications · Standards",
		badge: "Standards · The other side of the shelf",
		h1Lead: "EVOO fraud:",
		h1Highlight: "where it hides and how it gets caught.",
		lead:
			"Nobody hears about olive oil fraud because fraud is invisible: the fake bottle has the same photo as the honest one. But the official data is public, and it tells exactly where the deception hides. This guide translates it — no brands, no alarmism, and one clear idea: the system catches it, and your question is the missing control.",
		heroNote:
			"Original editorial content by AOVE & Co based on official sources: the European Court of Auditors, the European Commission, Spain's Civil Guard, Europol and national consumer agencies. Police operations are cited by their case names; no specific company or brand is mentioned.",
		intro: [
			"Olive oil is one of the world's most fraud-prone foods, and one of the least talked about. Buyers have no awareness of the problem because EVOO fraud is invisible: a doctored extra virgin bottle carries the same label, the same golden colour and the same photo as the honest one. The difference is inside — and sometimes not even the laboratory finds it.",
			"But the evidence is public. European Union controls, European Court of Auditors reports and the police operations of recent years tell with precision where the deception hides. This guide collects it — no brands, no alarmism, and what you can actually do."
		],
		secciones: [
			{
				eyebrow: "01 · What is fraud (and what isn't)",
				title: "Intent to deceive, and a boundary worth knowing",
				p1:
					"Agri-food fraud is an intentional breach of the rules for economic gain. In olive oil, the forms documented by the EU fraud network are three: substituting or diluting the oil with cheaper ones (seed, pomace, lower grades), falsifying information — selling a lower grade as «extra virgin», faking origin or designation — and adulterating with additives or colourings.",
				p2:
					"And there's a boundary buyers must know: many non-compliant «extra» oils are not fraud, they are degradation. A good oil badly stored — light, heat, time in the warehouse — reaches the shelf as extra when it no longer is. Selling it is illegal and deceives the buyer just the same, but there is no intent to deceive: there is negligence. Real fraud — the kind police chase — deliberately manipulates categories and paperwork.",
				items: [
					{
						title: "Substitution and dilution",
						text: "Blending olive oil with seed oil, pomace oil or lower grades. The classical form, detected by fatty acid composition and laboratory markers."
					},
					{
						title: "Faking the label",
						text: "Selling virgin or lampante as «extra», switching origin, borrowing a designation that doesn't apply, leaning on organic claims. The most frequent type in European notifications."
					},
					{
						title: "Degradation is not fraud",
						text: "Good oil badly stored, arriving past its quality. Illegal to sell and unfair to the buyer — but negligence, not crime. It accounts for about a third of category non-conformities."
					}
				],
				callout: "Fraud is intent; degradation is negligence. Both deceive the buyer — only one is pursued as a crime."
			},
			{
				eyebrow: "02 · The EU numbers",
				title: "What the official controls say",
				p1:
					"The European Court of Auditors dedicated its 2026 special report to olive oil control systems. In conformity checks over 2018–2023, 14% of label checks and 32% of category checks found the oil wasn't what was declared. In 2024, with 3,083 category checks, non-compliance was 31.3% — higher in countries that don't produce (39.5%).",
				p2:
					"And the most telling number: 93% of physico-chemical analyses comply with the norm, but only 68% of organoleptic assessments — the tasting — do. Doctored oil passes the machine and falls in the glass. Sensory assessment carries the same legal value as analysis: that's why the tasting panel exists, and why it works.",
				items: [
					{
						title: "32% in category",
						text: "Of risk-directed checks in 2018–2023 found the oil wasn't of the sold category. In labelling, 14%."
					},
					{
						title: "93% versus 68%",
						text: "Compliance of physico-chemical analysis against organoleptic assessment. Fraud lives exactly where tasting looks."
					},
					{
						title: "39.5% at destination",
						text: "Non-producing countries show higher non-compliance rates: oil travelling far from home arrives with more deception inside."
					}
				],
				callout: "These are risk-directed checks — they don't represent the whole market, as the Court of Auditors itself warns. But they tell exactly where to look."
			},
			{
				eyebrow: "03 · The cases that prove it",
				title: "Three operations, three ways of deceiving",
				p1:
					"In December 2023, Spain's Civil Guard, Italy's Carabinieri and Europol ran operation «Omegabad»: eleven arrests and simultaneous searches in Ciudad Real, Jaén and Córdoba, and in Sicily and Tuscany. The documented method: buying cloudy oils — a non-marketable by-product —, blending them until fat and erythrodiol parameters fit, converting them into lampante and then into virgin and extra virgin, and forging the documentation while breaking traceability. Europol puts the total seizure at 260,000 litres, unfit for consumption.",
				p2:
					"Months earlier, operation «Giraoliva2sev» had immobilised 143,433 litres in Seville, Córdoba and Badajoz: oil sold as extra virgin that was a blend of seed oil and pomace oil, with deactivated labels, mismatched barcodes — and prices far below the market. Estimated illicit profit: over €850,000. And in 2024, operation «Elizón» showed the face of theft: a criminal gang took €70,000 of premium bottled EVOO from a Jaén cooperative, tearing off the labels to prevent identification.",
				items: [
					{
						title: "Omegabad · the paperwork",
						text: "Faking categories and documents in the bulk chain, tuning laboratory parameters and breaking traceability. Eleven arrests between Spain and Italy; the oil entered the EU through Portugal."
					},
					{
						title: "Giraoliva2sev · the price",
						text: "Pirate brands sold far below market. The impossible price isn't a bargain: it's the trail that gave the operation away."
					},
					{
						title: "Elizón · the theft",
						text: "When oil is worth more than money, cooperatives become targets. Torn-off labels, stolen vans, €70,000 of premium EVOO gone."
					}
				],
				callout: "Europol wrote it in the press release: inflation, falling production and rising demand created «the perfect breeding ground» for fraudsters."
			},
			{
				eyebrow: "04 · The five hiding places",
				title: "The map of deception",
				p1:
					"Crossing the cases and the notifications, olive oil fraud lives in five corners. None of them is the shelf of your trusted shop — and that's the best news in this guide.",
				p2:
					"Repeat the honest caveat: much non-compliant oil is not fraud but degradation. The intentional deception — the one in police operations — concentrates where there is room to manipulate and no face-to-face with the buyer.",
				items: [
					{
						title: "1 · The category",
						text: "Selling virgin or lampante as «extra». The dominant type in European notifications (80 of 130 in 2024) and the easiest to disguise: analysis can pass, tasting doesn't."
					},
					{
						title: "2 · The bulk chain",
						text: "Switching categories en route, forging documents, breaking traceability, tuning lab parameters. Bulk is where oil loses its name."
					},
					{
						title: "3 · The pirate bottler",
						text: "Low-cost brands with deactivated labels, mismatched barcodes and shifting registered addresses. The signal: impossible prices."
					},
					{
						title: "4 · The destination",
						text: "The highest non-compliance rates are in non-producing countries. Fraud travels away from the panel that can detect it."
					},
					{
						title: "5 · The theft",
						text: "In high-price campaigns, premium bottled oil becomes a target for organised bands. Torn labels, untraceable goods."
					}
				],
				callout: "A price below the market is not a bargain: it's the trail. It's the rule Giraoliva2sev wrote with 143,000 litres."
			},
			{
				eyebrow: "05 · How it gets caught",
				title: "The tasting panel is the firewall",
				p1:
					"The reason we know about fraud is that the system detects it. Physico-chemical analysis complies in 93% of controls; organoleptic assessment, in only 68%. A doctored oil can hold its numbers within the norm and have dead fruitiness: tasting is the proof that can't be disguised, and it carries the same legal weight as the laboratory — with counter-assessments in other panels for contested cases.",
				p2:
					"Chemistry catches the chemical: fatty acid composition and steroids like erythrodiol betray seed or pomace blends; K270 and delta-K betray oxidation and disguised refining. And the future is already published on arXiv: low-cost fluorescence sensors with machine learning classify extra, virgin and lampante with accuracies up to 100% on Spanish samples, and geographic origin is discriminated from volatile compounds at 89–93%. Cheap verification is around the corner.",
				items: [
					{
						title: "The tasting panel",
						text: "8–12 trained tasters, medians and IOC sheets: the only control that catches what chemistry can't see. The 68% compliance is its signature."
					},
					{
						title: "The analysis",
						text: "Fatty acid composition, erythrodiol, UV absorbances: the laboratory betrays seed and pomace blends. It complies in 93% of cases — which is why fraudsters mind their numbers."
					},
					{
						title: "The cheap future",
						text: "Portable fluorescence sensors with ML, origin from volatiles, purity by NIR: buyer-level verification is arriving from open research."
					}
				],
				callout: "A market where fraud were invisible wouldn't publish Court of Auditors reports. That we know where it hides is proof someone is looking."
			}
		],
		herramienta: {
			eyebrow: "Tool",
			title: "What the buyer can do",
			intro:
				"The system catches fraud at scale; the last control is yours. Five gestures that close doors to deception.",
			items: [
				{
					title: "Distrust the impossible price",
					text: "Oil sold far below its category's market price was the trail in Giraoliva2sev. In a sector where origin trades below production cost, the bargain doesn't exist."
				},
				{
					title: "Buy through channels that answer",
					text: "A named producer, a shop with a face, a brand that publishes its technical sheet. Anonymity is the natural habitat of the pirate bottler."
				},
				{
					title: "Demand the triad and check it",
					text: "Recent harvest, variety, origin; PDO or PGI with a counter-seal; awards with a source. Every verifiable datum is a door closed to deception."
				},
				{
					title: "Be the panel of your table",
					text: "Taste your purchase. If an «extra» doesn't taste like one — flat, rancid, winy — that's your direct proof. Report it to your country's food safety authority: it's the mechanism that switches the whole system on."
				},
				{
					title: "Don't demonise the sector",
					text: "The operations prove the system works: there is control, detection and consequence. Most of the market is real oil. Fraud lives where nobody asks — and your question is the missing control."
				}
			],
			callout: "Fraud hides where nobody looks and nobody asks. The look and the question are free — and they are exactly what this website wants you to have."
		},
		faqTitle: "Frequently asked questions",
		faq: [
			{
				q: "How much EU olive oil is fraudulent?",
				a: "There is no global figure, and you should distrust anyone who gives one. Official controls are risk-directed — they look where problems are more likely — so their percentages (31–32% category non-compliance in 2023–24) don't represent the whole market, as the European Court of Auditors states verbatim. What you do know is where it hides: the five corners of this guide."
			},
			{
				q: "My bottle says «extra» but doesn't taste like it. Is it fraud?",
				a: "It can be fraud or degradation — a good oil badly stored. Both are illegal to sell and deceive the buyer; the difference is intent. Selling it knowingly is a crime; selling it through careless storage is punishable negligence. For you the outcome is the same: in both cases you can claim and report."
			},
			{
				q: "Is imported oil more fraudulent?",
				a: "Controls detect more non-compliance in non-producing countries (39.5% in 2024 versus 30.3% in producers), and the Court of Auditors confirms it as a pattern. Remember the caveat: those controls are also risk-directed. The practical conclusion is simple: where buyers can't contrast with local producers and panels, fraud has more room."
			},
			{
				q: "Is a low price always a fraud signal?",
				a: "Not always: honest high-volume oil exists with low costs from scale — as our price guide explains. The alarm signal is a low-priced «extra» with an anonymous label, no harvest or variety, far below the rest of its category. That's exactly the Giraoliva2sev pattern."
			},
			{
				q: "Can awards be part of the fraud?",
				a: "A contest with a published panel and a verifiable medal is legitimate prescription. The risk lies in sourceless laurels: if an award can't be checked — which contest, which year, which panel — it doesn't verify quality, it imitates it. Our awards guide exists precisely so it can be verified oil by oil."
			},
			{
				q: "What if I bought an oil that doesn't taste like extra?",
				a: "Keep the bottle and the receipt, and contact the brand: a serious producer answers. If it doesn't, report it to your country's food safety authority (AESAN in Spain) or consumer agency. Recent police operations started that way: with an alert, a truck inspection, a complaint."
			}
		],
		ctaTitle: "The missing control is you",
		ctaText:
			"Fraud gets caught by tasting — at the mill's panel and at your table. Tasting is a skill you can learn, and at our monthly gatherings in Valencia you learn it in an afternoon: the producer right there and the glass in your hand.",
		ctaPanel: "How a tasting panel works",
		ctaEtiquetas: "Labels without myths",
		ctaEncuentros: "Join a gathering",
		methodEyebrow: "Method",
		methodTitle: "How this guide was built",
		methodItems: [
			"Controls frame: European Court of Auditors, Special Report 01/2026 «Control systems for olive oil in the EU» — label and category non-compliance rates 2018–2023, analysis compliance (93%) versus tasting (68%), the non-producing-country pattern, and the warning that controls are risk-directed.",
			"Control results: European Commission, olive oil quality checks factsheet (2024: 3,083 category checks, 31.3% non-compliance).",
			"Typology and notifications: DG SANTE — olive oil notifications in the Alert and Cooperation network (2024: category falsification 80, dilution 13, PDO/PGI 5); annual reports of the Agri-Food Fraud Network (FFN) and the ACN network 2020–2022.",
			"Documented police cases: Ministry of the Interior (Spain) — operations Omegabad (2023, with Carabinieri and Europol), Giraoliva2sev (2023) and Elizón (2024); Europol — Operation OPSON (2023). Operations are cited by case name; no company or brand is mentioned.",
			"International comparison: CAFIA (Czech food safety authority), inspection of olive oils on the Czech market (2022).",
			"Detection technology: the project's arXiv source study — fluorescence sensors with ML (up to 100% accuracy), origin from volatile compounds (89–93%), purity by NIR (97.2%).",
			"Project pieces: tasting panel, mill controls, labels without myths, EVOO price, PDOs and PGIs, awards guide."
		],
		sourcesTitle: "Sources",
		sourceBook:
			"European Court of Auditors, Special Report 01/2026 · European Commission, olive oil quality checks (2024 results) · DG SANTE, olive oil notifications in the ACN network (2025) · Civil Guard / Ministry of the Interior (Omegabad, Giraoliva2sev, Elizón) · Europol (Operation OPSON, 2023) · CAFIA (2022) · the project's arXiv source study.",
		sourceNote:
			"All cited cases are public and cited by operation name, with no companies or brands mentioned: the accused benefit from the presumption of innocence. Control data corresponds to risk-directed verifications and doesn't represent average market quality, as the sources themselves warn. No brand or specific product price is recommended in this guide.",
		updated: "Updated",
		breadcrumbHome: "Home",
		breadcrumbHistorias: "Publications",
		breadcrumbCurrent: "EVOO fraud"
	}
};
