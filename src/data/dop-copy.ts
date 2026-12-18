import type { Lang } from "../i18n/config";

export interface DopCopy {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	badge: string;
	h1Lead: string;
	h1Highlight: string;
	lead: string;
	heroNote: string;
	intro: string[];
	marco: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	mapas: {
		eyebrow: string;
		title: string;
		p1: string;
		altasTitle: string;
		altas: { title: string; text: string }[];
		ccaas: { nombre: string; figuras: string[] }[];
		callout: string;
	};
	variedades: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	tamano: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	noPromete: {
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

export const dopCopy: Record<Lang, DopCopy> = {
	es: {
		metaTitle: "DOPs e IGPs del AOVE: mapa de España | AOVE & Co",
		metaDescription:
			"Guía de las 33 DOPs y 3 IGPs del aceite de oliva virgen español: qué significa cada sello, el mapa por comunidades y cómo verificarlo al comprar.",
		eyebrow: "Publicaciones · Estándares",
		badge: "Estándares · Calidad diferenciada",
		h1Lead: "Las DOPs e IGPs del AOVE,",
		h1Highlight: "el mapa completo.",
		lead:
			"España tiene 33 denominaciones de origen protegidas y 3 indicaciones geográficas de aceite de oliva virgen —y el mapa acaba de moverse: una DOP anulada y dos nuevas en 2026. Esta guía explica qué te promete cada sello, dónde están todas y cómo comprobarlas al comprar.",
		heroNote:
			"Guía divulgativa original de AOVE & Co, contrastada con el registro oficial del MAPA, EUR-Lex y eAmbrosia. No reproduce textos ajenos.",
		intro: [
			"Cuando una botella dice «Denominación de Origen Protegida», no promete que sea el mejor aceite del mundo: promete algo más raro y más verificable —que todo el aceite salió de una zona delimitada, según un pliego de condiciones público, controlado lote a lote por un organismo certificador. Es el único sello que responde con nombre y expediente a la pregunta «¿de dónde viene esto?».",
			"El mapa español ha estado en movimiento: en octubre de 2025 la Unión Europea anuló la DOP Aceite de la Comunitat Valenciana, en verano de 2026 registró la nueva Sierras Espadán y Calderona y en septiembre de 2026 la Valle del Tiétar. Lo que sigue es el mapa completo, actualizado a diciembre de 2026, con las fuentes oficiales al lado."
		],
		marco: {
			eyebrow: "01 · El marco",
			title: "DOP e IGP: qué promete cada sello",
			p1:
				"Las dos figuras nacen de la normativa europea de regímenes de calidad (Reglamento (UE) 2024/1143, que sustituyó al 1151/2012) y del reglamento específico de comercialización del aceite de oliva (Reglamento Delegado (UE) 2022/2104), que reserva las menciones de origen para los aceites vírgenes.",
			p2: "La diferencia práctica entre las dos es de una frase:",
			items: [
				{
					title: "DOP: todo en la zona",
					text: "Origen, transformación y elaboración de la totalidad del aceite ocurren dentro de la zona geográfica delimitada. El vínculo con el terreno y el saber hacer de la comarca es máximo."
				},
				{
					title: "IGP: al menos una fase en la zona",
					text: "Basta con que una fase (siempre la producción o la transformación) ocurra en la zona, y la reputación del nombre también cuenta. Es una figura más flexible, no inferior."
				},
				{
					title: "El pliego de condiciones",
					text: "Cada figura se apoya en un pliego público: zona exacta (a veces municipio a municipio), variedades admitidas, proceso y límites analíticos o sensoriales. Está registrado en eAmbrosia, la base de datos de la Comisión, y se puede leer entero."
				},
				{
					title: "Control y contraetiqueta",
					text: "Un consejo regulador u organismo de control certifica cada lote contra el pliego. Lo que llega a la botella es la contraetiqueta o sello numerado: sin él, la mención DOP en la etiqueta es solo tinta."
				}
			],
			callout: "DOP e IGP no premian una calidad: garantizan un origen controlado. La calidad la pone la almazara encima."
		},
		mapas: {
			eyebrow: "02 · El mapa",
			title: "Las 33 DOPs y 3 IGPs, comunidad a comunidad",
			p1:
				"Lista completa según el registro oficial del Ministerio de Agricultura (julio 2026) más las altas posteriores, con el expediente de registro europeo de cada figura. Si un nombre no está en eAmbrosia con su código, no es una DOP: es un eslogan.",
			altasTitle: "Lo que ha cambiado en 2025-26",
			altas: [
				{
					title: "Anulada: Aceite de la Comunitat Valenciana",
					text: "Registrada en 2014, la UE la anuló el 29 de octubre de 2025 (Reglamento de Ejecución 2025/2195) a petición de la propia autoridad española y de su consejo. Caso raro y útil: las denominaciones no son eternas."
				},
				{
					title: "Alta: Sierras Espadán y Calderona (Castellón)",
					text: "Registrada en verano de 2026, toma el testigo de la anterior para el interior castellonense, en las sierras que le dan nombre."
				},
				{
					title: "Alta: Valle del Tiétar (Ávila)",
					text: "La DOP más nueva de España: 29 de septiembre de 2026 (Reglamento de Ejecución 2026/2167). Su pliego es exigente —acidez máxima de 0,3 %, peróxidos por debajo de 10, ceras bajo 100 mg/kg— y une a seis almazaras del valle."
				}
			],
			ccaas: [
				{
					nombre: "Andalucía · 12 DOP + 1 IGP",
					figuras: [
						"DOP Baena (PDO-ES-0069)",
						"DOP Priego de Córdoba (PDO-ES-0053)",
						"DOP Sierra de Segura (PDO-ES-0071)",
						"DOP Sierra Mágina (PDO-ES-0054)",
						"DOP Sierra de Cazorla (PDO-ES-0137)",
						"DOP Sierra de Cádiz (PDO-ES-0219)",
						"DOP Montes de Granada (PDO-ES-0169)",
						"DOP Poniente de Granada (PDO-ES-0273)",
						"DOP Estepa (PDO-ES-0341)",
						"DOP Aceite de Lucena (PDO-ES-0760)",
						"DOP Antequera (PDO-ES-0327)",
						"DOP Montoro-Adamuz (PDO-ES-0658)",
						"IGP Aceite de Jaén (PGI-ES-2322)"
					]
				},
				{
					nombre: "Aragón · 3 DOP",
					figuras: [
						"DOP Aceite del Bajo Aragón (PDO-ES-0118)",
						"DOP Aceite del Somontano (PDO-ES-03035)",
						"DOP Aceite Sierra del Moncayo (PDO-ES-0797)"
					]
				},
				{
					nombre: "Castilla-La Mancha · 4 DOP",
					figuras: [
						"DOP Aceite Campo de Calatrava (PDO-ES-0642)",
						"DOP Aceite Campo de Montiel (PDO-ES-0590)",
						"DOP Aceite de La Alcarria (PDO-ES-0562)",
						"DOP Montes de Toledo (PDO-ES-0083)"
					]
				},
				{
					nombre: "Cataluña · 5 DOP",
					figuras: [
						"DOP Les Garrigues (PDO-ES-0070)",
						"DOP Siurana (PDO-ES-0072)",
						"DOP Aceite del Baix Ebre-Montsià / Oli del Baix Ebre-Montsià (PDO-ES-0274)",
						"DOP Aceite de Terra Alta / Oli de Terra Alta (PDO-ES-0245)",
						"DOP Oli de l'Empordà (PDO-ES-1161)"
					]
				},
				{
					nombre: "Comunitat Valenciana · 1 DOP",
					figuras: ["DOP Aceite de las Sierras Espadán y Calderona (julio 2026)"]
				},
				{
					nombre: "Extremadura · 3 DOP",
					figuras: [
						"DOP Aceite Villuercas Ibores Jara (PDO-ES-02828)",
						"DOP Aceite Monterrubio (PDO-ES-0198)",
						"DOP Gata-Hurdes (PDO-ES-0121)"
					]
				},
				{
					nombre: "Castilla y León · 1 DOP",
					figuras: ["DOP Aceite Valle del Tiétar (septiembre 2026), entre Ávila y el valle cacereño"]
				},
				{
					nombre: "La Rioja · 1 DOP",
					figuras: ["DOP Aceite de la Rioja (PDO-ES-0312)"]
				},
				{
					nombre: "Madrid · 1 DOP",
					figuras: ["DOP Aceite de Madrid (PDO-ES-02812)"]
				},
				{
					nombre: "Navarra · 1 DOP",
					figuras: ["DOP Aceite de Navarra (PDO-ES-0695)"]
				},
				{
					nombre: "Baleares · 1 DOP + 2 IGP",
					figuras: [
						"DOP Aceite de Mallorca / Oli de Mallorca (PDO-ES-0263)",
						"IGP Aceite de Ibiza / Oli d'Eivissa (PGI-ES-02459)",
						"IGP Oli de Menorca (PGI-ES-03012)"
					]
				}
			],
			callout: "Una botella puede decir «de la sierra» sin ningún trámite. Decir «DOP Sierra de Segura» implica un expediente europeo, un pliego y un control por lote."
		},
		variedades: {
			eyebrow: "03 · Variedades",
			title: "El pliego manda, y las variedades lo matizan",
			p1:
				"Según el catálogo oficial del Ministerio de Agricultura (julio 2026), la Picual aparece citada en los pliegos de 20 de las figuras españolas, la Arbequina en 19 y la Hojiblanca en 11. La Cornicabra y la Empeltre, en 8 cada una.",
			p2:
				"¿Qué significa para el comprador? Que el sello dice dónde se hizo el aceite, no siempre con qué aceituna: muchos pliegos admiten varias variedades o dejan espacio a mezclas dentro de la zona.",
			items: [
				{
					title: "La variedad está en la etiqueta, no en el sello",
					text: "Si buscas un Picual 100 %, no basta con una DOP: mira la mención de variedad de la botella. Muchos pliegos son multi-variedad por diseño, porque el olivar de una comarca nunca es un varietal puro."
				},
				{
					title: "Variedades locales que el sello protege",
					text: "El sistema también custodia aceitunas de muy poca superficie: Royal de Cazorla y Royal de Calatayud, Sevillenca, Morrut, Verdial de Huévar o la Manzanilla de Jaén citan 3 pliegos o menos. Sin DOP, muchas de estas variedades serían más difíciles de defender."
				},
				{
					title: "El sello no equivale a un perfil de cata",
					text: "Dos aceites de la misma DOP pueden ser amargo-picante o dulce-afrutado según la cosecha y la variedad. El sello delimita origen y proceso; el perfil se lee en la ficha de cata de cada botella."
				}
			],
			callout: "El pliego es el mapa del territorio; la variedad es lo que decides tú en la estantería."
		},
		tamano: {
			eyebrow: "04 · El tamaño del sello",
			title: "Un nicho de calidad dentro de un gigante",
			p1:
				"Según los datos del Ministerio de Agricultura para 2024, el sector de los aceites de oliva vírgenes con calidad diferenciada movió 73.102 toneladas por un valor comercializado de 289,5 millones de euros. Es una cifra grande para una categoría y pequeña frente al sector total del AOVE español, que se mide en millones de toneladas por campaña.",
			p2:
				"La distribución del valor también es instructiva: tres figuras concentran más de la mitad del negocio certificado.",
			items: [
				{
					title: "Baena, Siurana y Priego de Córdoba",
					text: "La DOP Baena concentra el 33,54 % del valor del sector certificado, la DOP Siurana el 11,21 % y la DOP Priego de Córdoba el 9,79 %: juntas suman el 54,54 %. Unas pocas figuras veteranas cargan con la mayor parte del negocio."
				},
				{
					title: "El mercado interior manda",
					text: "El 85,08 % del valor se vende dentro de España, el 8,12 % a países de la UE y el 6,80 % a terceros países. La exportación certificada ha crecido en la última década, aunque ha frenado los dos últimos años."
				},
				{
					title: "Nuevo dinero, nuevo mapa",
					text: "Las dos altas de 2026 —Sierras Espadán y Calderona y Valle del Tiétar— apuntan a lo mismo: zonas de montaña y de interior que quieren convertir paisaje y pliego en diferenciación comercial."
				}
			],
			callout: "73.000 toneladas con sello sobre un mar de aceite: la DOP es una reserva de precisión dentro del gran mercado."
		},
		noPromete: {
			eyebrow: "Para no mitificar",
			title: "Lo que una DOP no te promete",
			intro: "El sello se estropea cuando se le pide más de lo que da. Cuatro cautelas de compra:",
			tips: [
				{
					title: "Es un piso, no un techo",
					text: "La DOP garantiza origen y proceso controlados. Que ese lote concreto sea memorable depende de la almazara: cosecha, análisis y premios completan el cuadro, no lo sustituyen."
				},
				{
					title: "La variedad no va incluida",
					text: "La Picual aparece en 20 pliegos: un sello no te dice qué aceituna. La mención de variedad de la botella es la que responde eso."
				},
				{
					title: "No es lo mismo que ecológico",
					text: "DOP y agricultura ecológica son sistemas distintos que pueden combinarse o no. Y la declaración de salud de los polifenoles es otra cosa: exige una analítica concreta, no un sello de origen."
				},
				{
					title: "Cómo verificarla al comprar",
					text: "Busca la contraetiqueta o sello numerado del consejo regulador (o su QR), consulta la web del consejo y contrasta el nombre en el registro eAmbrosia de la Comisión con su expediente. Si el nombre no está registrado, no es una DOP."
				}
			]
		},
		faqTitle: "Preguntas frecuentes",
		faq: [
			{
				q: "¿Qué significa exactamente que una botella lleve DOP?",
				a: "Que la totalidad del aceite —de la aceituna a la botella— procede de una zona delimitada, que se ha elaborado según un pliego de condiciones público y registrado en la UE, y que cada lote ha sido certificado por un organismo de control. El sello UE y la contraetiqueta numerada son la prueba física."
			},
			{
				q: "¿DOP o IGP: cuál es mejor?",
				a: "Ninguna es mejor por definición. La DOP exige que todo ocurra en la zona; la IGP admite que alguna fase ocurra fuera y da más peso a la reputación. Lo que define la exigencia es el pliego de condiciones de cada figura: hay IGPs con límites más duros que DOPs veteranas."
			},
			{
				q: "¿La DOP garantiza la variedad de aceituna?",
				a: "No automáticamente. Según el catálogo del MAPA, la Picual aparece en los pliegos de 20 figuras y la Arbequina en 19: los pliegos suelen admitir varias variedades. La variedad está en la etiqueta de la botella, no en el sello."
			},
			{
				q: "¿DOP es lo mismo que ecológico?",
				a: "No. Son sistemas distintos: la DOP certifica origen y proceso, la agricultura ecológica certifica el método de cultivo. Un aceite puede ser las dos cosas, solo una o ninguna. Y la declaración de salud sobre polifenoles es una tercera vía, que exige una analítica específica del lote."
			},
			{
				q: "¿Por qué se anuló la DOP Aceite de la Comunitat Valenciana?",
				a: "La propia autoridad española y su consejo regulador lo pidieron, y la UE la anuló el 29 de octubre de 2025. La estrategia fue reorganizar el sello en una DOP nueva y más definida, Sierras Espadán y Calderona, registrada en verano de 2026 para el interior castellonense."
			},
			{
				q: "¿Cómo compruebo que mi botella es DOP de verdad?",
				a: "Tres comprobaciones: la contraetiqueta o sello numerado del consejo regulador (o su QR) en el envase; la web del consejo, que suele verificar lotes y empresas; y el registro eAmbrosia de la Comisión Europea, donde cada DOP tiene su nombre y su expediente. Si no aparece en el registro, la mención es decoración."
			}
		],
		ctaTitle: "Sigue explorando",
		ctaText:
			"El sello dice de dónde viene; la variedad y los premios dicen cómo es. Cruza esta guía con la de variedades y la de premios, o pruébalo en vivo en un encuentro.",
		ctaPremios: "Explorar la guía de premios",
		ctaVariedades: "Ver variedades de aceituna",
		ctaEncuentros: "Ver encuentros",
		methodEyebrow: "Método y fuentes",
		methodTitle: "Cómo se ha hecho esta guía",
		methodItems: [
			"Síntesis divulgativa original: no reproduce textos de las fuentes; explica en palabras propias lo contrastado.",
			"Listado completo de figuras contrastado con la explicación oficial de expedientes del Ministerio de Agricultura (julio de 2026), actualizada con las altas registradas después en EUR-Lex.",
			"Novedades verificadas en el Registro Oficial de la UE: anulación de la DOP Aceite de la Comunitat Valenciana (Reg. de Ejecución 2025/2195, octubre de 2025) y registro de la DOP Aceite Valle del Tiétar (Reg. de Ejecución 2026/2167, septiembre de 2026).",
			"Datos de variedades por pliegos del documento oficial del MAPA «Variedades de aceituna en las indicaciones geográficas de aceite de oliva de España» (julio de 2026).",
			"Datos de mercado del informe oficial del MAPA «Datos de las DOPs, IGPs y ETGs» (año 2024): toneladas, valor y reparto por mercados.",
			"Marco legal: Reglamento (UE) 2024/1143 (regímenes de calidad) y Reglamento Delegado (UE) 2022/2104 (comercialización del aceite de oliva). Registro europeo de consulta: eAmbrosia.",
			"Página independiente, sin patrocinio."
		],
		sourcesTitle: "Bibliografía y fuentes",
		sourceBook:
			"MAPA, explicación de expedientes de DOP/IGP (julio de 2026) y documento «Variedades de aceituna en las IGs de aceite de oliva de España» (julio de 2026). — MAPA, «Datos de las DOPs, IGPs y ETGs de productos agroalimentarios», año 2024. — Reg. (UE) 2024/1143 y Reg. Delegado (UE) 2022/2104. — Reg. de Ejecución (UE) 2025/2195 y (UE) 2026/2167 (EUR-Lex). — Registro eAmbrosia de la Comisión Europea.",
		sourceNote:
			"Guía original de AOVE & Co. El registro oficial actual de todas las figuras puede consultarse en eAmbrosia (ec.europa.eu).",
		updated: "Última actualización",
		breadcrumbHome: "Inicio",
		breadcrumbHistorias: "Publicaciones",
		breadcrumbCurrent: "Denominaciones de origen"
	},
	en: {
		metaTitle: "Spain's olive oil PDOs & PGIs: full map | AOVE & Co",
		metaDescription:
			"A guide to Spain's 33 PDOs and 3 PGIs for virgin olive oil: what each seal means, the map by region with 2025-26 changes and how to verify a seal when buying.",
		eyebrow: "Publications · Standards",
		badge: "Standards · Protected quality",
		h1Lead: "Spain's olive oil PDOs and PGIs,",
		h1Highlight: "the full map.",
		lead:
			"Spain holds 33 protected designations of origin and 3 protected geographical indications for virgin olive oil — and the map just moved: one PDO annulled and two new ones in 2026. This guide explains what each seal promises, where they all sit and how to check them before you buy.",
		heroNote:
			"An original AOVE & Co explainer, checked against Spain's Ministry of Agriculture register, EUR-Lex and the EU's eAmbrosia database. It reproduces no borrowed texts.",
		intro: [
			"When a bottle says “Protected Designation of Origin”, it does not promise the best oil in the world: it promises something rarer and far more verifiable — that all the oil came from a delimited zone, under a public specification document, certified batch by batch by a control body. It is the only seal that answers “where exactly is this from?” with a name and a registration number.",
			"Spain's map has been moving: in October 2025 the EU annulled the PDO Aceite de la Comunitat Valenciana, in summer 2026 it registered the new Sierras Espadán y Calderona, and in September 2026 the Valle del Tiétar. What follows is the complete map, updated to December 2026, with official sources alongside."
		],
		marco: {
			eyebrow: "01 · The framework",
			title: "PDO and PGI: what each seal promises",
			p1:
				"Both figures come from the EU quality-schemes regulation (Regulation (EU) 2024/1143, which replaced Regulation 1151/2012) and from the olive oil marketing standard (Delegated Regulation (EU) 2022/2104), which reserves origin mentions for virgin oils.",
			p2: "The practical difference between the two is one sentence long:",
			items: [
				{
					title: "PDO: everything inside the zone",
					text: "Origin, processing and preparation of the whole oil happen within the delimited geographical zone. The link to the land and the area's know-how is maximal."
				},
				{
					title: "PGI: at least one stage in the zone",
					text: "One stage (production or processing) must occur in the zone, and the name's reputation also counts. A more flexible figure, not an inferior one."
				},
				{
					title: "The specification document",
					text: "Each figure rests on a public specification: exact zone (sometimes village by village), allowed varieties, process and analytical or sensory limits. It is registered in eAmbrosia, the European Commission's database, and can be read in full."
				},
				{
					title: "Control and numbered seal",
					text: "A regulatory council or control body certifies every batch against the specification. What reaches the bottle is the numbered counter-label or seal: without it, the PDO wording on a label is just ink."
				}
			],
			callout: "PDO and PGI do not award quality: they guarantee a controlled origin. Quality is what the mill puts on top."
		},
		mapas: {
			eyebrow: "02 · The map",
			title: "The 33 PDOs and 3 PGIs, region by region",
			p1:
				"Complete list per Spain's Ministry of Agriculture official register (July 2026) plus later additions, each with its EU registration file. If a name is not in eAmbrosia with its code, it is not a PDO: it is a slogan.",
			altasTitle: "What changed in 2025-26",
			altas: [
				{
					title: "Annulled: Aceite de la Comunitat Valenciana",
					text: "Registered in 2014, annulled by the EU on 29 October 2025 (Implementing Regulation 2025/2195) at the request of Spain's own authorities and council. A rare, instructive case: designations are not eternal."
				},
				{
					title: "New: Sierras Espadán y Calderona (Castellón)",
					text: "Registered in summer 2026, it takes over from the previous PDO for inland Castellón, in the mountain ranges that give it its name."
				},
				{
					title: "New: Valle del Tiétar (Ávila)",
					text: "Spain's newest PDO: 29 September 2026 (Implementing Regulation 2026/2167). Its specification is demanding — max 0.3% acidity, peroxide value under 10, waxes below 100 mg/kg — and it joins six mills of the valley."
				}
			],
			ccaas: [
				{
					nombre: "Andalusia · 12 PDO + 1 PGI",
					figuras: [
						"DOP Baena (PDO-ES-0069)",
						"DOP Priego de Córdoba (PDO-ES-0053)",
						"DOP Sierra de Segura (PDO-ES-0071)",
						"DOP Sierra Mágina (PDO-ES-0054)",
						"DOP Sierra de Cazorla (PDO-ES-0137)",
						"DOP Sierra de Cádiz (PDO-ES-0219)",
						"DOP Montes de Granada (PDO-ES-0169)",
						"DOP Poniente de Granada (PDO-ES-0273)",
						"DOP Estepa (PDO-ES-0341)",
						"DOP Aceite de Lucena (PDO-ES-0760)",
						"DOP Antequera (PDO-ES-0327)",
						"DOP Montoro-Adamuz (PDO-ES-0658)",
						"IGP Aceite de Jaén (PGI-ES-2322)"
					]
				},
				{
					nombre: "Aragon · 3 PDO",
					figuras: [
						"DOP Aceite del Bajo Aragón (PDO-ES-0118)",
						"DOP Aceite del Somontano (PDO-ES-03035)",
						"DOP Aceite Sierra del Moncayo (PDO-ES-0797)"
					]
				},
				{
					nombre: "Castilla-La Mancha · 4 PDO",
					figuras: [
						"DOP Aceite Campo de Calatrava (PDO-ES-0642)",
						"DOP Aceite Campo de Montiel (PDO-ES-0590)",
						"DOP Aceite de La Alcarria (PDO-ES-0562)",
						"DOP Montes de Toledo (PDO-ES-0083)"
					]
				},
				{
					nombre: "Catalonia · 5 PDO",
					figuras: [
						"DOP Les Garrigues (PDO-ES-0070)",
						"DOP Siurana (PDO-ES-0072)",
						"DOP Aceite del Baix Ebre-Montsià / Oli del Baix Ebre-Montsià (PDO-ES-0274)",
						"DOP Aceite de Terra Alta / Oli de Terra Alta (PDO-ES-0245)",
						"DOP Oli de l'Empordà (PDO-ES-1161)"
					]
				},
				{
					nombre: "Valencian Community · 1 PDO",
					figuras: ["DOP Aceite de las Sierras Espadán y Calderona (July 2026)"]
				},
				{
					nombre: "Extremadura · 3 PDO",
					figuras: [
						"DOP Aceite Villuercas Ibores Jara (PDO-ES-02828)",
						"DOP Aceite Monterrubio (PDO-ES-0198)",
						"DOP Gata-Hurdes (PDO-ES-0121)"
					]
				},
				{
					nombre: "Castilla y León · 1 PDO",
					figuras: ["DOP Aceite Valle del Tiétar (September 2026), between Ávila and the Cáceres side of the valley"]
				},
				{
					nombre: "La Rioja · 1 PDO",
					figuras: ["DOP Aceite de la Rioja (PDO-ES-0312)"]
				},
				{
					nombre: "Madrid · 1 PDO",
					figuras: ["DOP Aceite de Madrid (PDO-ES-02812)"]
				},
				{
					nombre: "Navarre · 1 PDO",
					figuras: ["DOP Aceite de Navarra (PDO-ES-0695)"]
				},
				{
					nombre: "Balearic Islands · 1 PDO + 2 PGI",
					figuras: [
						"DOP Aceite de Mallorca / Oli de Mallorca (PDO-ES-0263)",
						"IGP Aceite de Ibiza / Oli d'Eivissa (PGI-ES-02459)",
						"IGP Oli de Menorca (PGI-ES-03012)"
					]
				}
			],
			callout: "A bottle may say “from the sierra” with no paperwork at all. Saying “DOP Sierra de Segura” implies a European registration, a specification and per-batch control."
		},
		variedades: {
			eyebrow: "03 · Varieties",
			title: "The specification leads, varieties add nuance",
			p1:
				"Per Spain's Ministry of Agriculture catalogue (July 2026), Picual appears in the specifications of 20 of the Spanish figures, Arbequina in 19 and Hojiblanca in 11. Cornicabra and Empeltre, 8 each.",
			p2:
				"What does that mean for the buyer? The seal tells you where the oil was made, not always from which olive: many specifications allow several varieties or leave room for blends within the zone.",
			items: [
				{
					title: "The variety sits on the label, not on the seal",
					text: "If you want 100% Picual, a PDO is not enough: check the variety wording on the bottle. Many specifications are multi-variety by design, because a region's olive grove is never a single cultivar."
				},
				{
					title: "Local varieties the seal protects",
					text: "The system also guards olives of very little acreage: Royal de Cazorla and Royal de Calatayud, Sevillenca, Morrut, Verdial de Huévar or Manzanilla de Jaén appear in 3 specifications or fewer. Without PDOs, many of these varieties would be harder to defend."
				},
				{
					title: "The seal is not a tasting profile",
					text: "Two oils from the same PDO can be bitter-pungent or sweet-fruity depending on harvest and variety. The seal delimits origin and process; the profile is read on each bottle's tasting sheet."
				}
			],
			callout: "The specification is the map of the territory; the variety is what you decide at the shelf."
		},
		tamano: {
			eyebrow: "04 · The size of the seal",
			title: "A niche of quality inside a giant",
			p1:
				"Per the Ministry of Agriculture's data for 2024, virgin olive oils with protected quality moved 73,102 tonnes at a marketed value of €289.5 million. A large figure for a category, and a small one against Spain's total EVOO sector, which runs in millions of tonnes per campaign.",
			p2: "The value distribution is instructive too: three figures carry more than half the certified business.",
			items: [
				{
					title: "Baena, Siurana and Priego de Córdoba",
					text: "DOP Baena concentrates 33.54% of the sector's certified value, DOP Siurana 11.21% and DOP Priego de Córdoba 9.79%: together they add up to 54.54%. A few veteran figures carry most of the business."
				},
				{
					title: "The home market rules",
					text: "85.08% of the value is sold within Spain, 8.12% to EU countries and 6.80% to third countries. Certified exports have grown over the last decade, though they slowed in the last two years."
				},
				{
					title: "New money, new map",
					text: "2026's two additions — Sierras Espadán y Calderona and Valle del Tiétar — point the same way: mountain and inland areas turning landscape and specification into commercial differentiation."
				}
			],
			callout: "73,000 certified tonnes on a sea of oil: the PDO is a reserve of precision inside the big market."
		},
		noPromete: {
			eyebrow: "Not to mythologise",
			title: "What a PDO does not promise",
			intro: "The seal spoils when you ask more of it than it gives. Four buying cautions:",
			tips: [
				{
					title: "A floor, not a ceiling",
					text: "A PDO guarantees controlled origin and process. Whether that specific batch is memorable depends on the mill: harvest, analysis and awards complete the picture, they do not replace it."
				},
				{
					title: "The variety is not included",
					text: "Picual appears in 20 specifications: a seal does not tell you the olive. The bottle's variety wording answers that."
				},
				{
					title: "Not the same as organic",
					text: "PDO and organic farming are different systems that may or may not combine. And the polyphenol health claim is yet another thing: it requires a specific batch analysis, not an origin seal."
				},
				{
					title: "How to verify it when buying",
					text: "Look for the numbered counter-label or seal of the regulatory council (or its QR), check the council's website, and match the name against the EU's eAmbrosia register with its file number. If the name is not registered, the mention is decoration."
				}
			]
		},
		faqTitle: "Frequently asked questions",
		faq: [
			{
				q: "What does it mean, exactly, that a bottle carries a PDO?",
				a: "That the whole oil — from olive to bottle — comes from a delimited zone, that it was made under a public specification registered in the EU, and that each batch was certified by a control body. The EU seal and the numbered counter-label are the physical proof."
			},
			{
				q: "PDO or PGI: which is better?",
				a: "Neither is better by definition. A PDO requires everything to happen inside the zone; a PGI allows some stage outside and gives more weight to reputation. What defines the demands is each figure's specification: some PGIs have harder limits than veteran PDOs."
			},
			{
				q: "Does a PDO guarantee the olive variety?",
				a: "Not automatically. Per the Ministry of Agriculture's catalogue, Picual appears in 20 specifications and Arbequina in 19: specifications usually allow several varieties. The variety sits on the bottle's label, not on the seal."
			},
			{
				q: "Is PDO the same as organic?",
				a: "No. They are different systems: a PDO certifies origin and process, organic farming certifies the growing method. An oil can be both, one or neither. And the polyphenol health claim is a third path, requiring a specific batch analysis."
			},
			{
				q: "Why was the PDO Aceite de la Comunitat Valenciana annulled?",
				a: "Spain's own authority and its regulatory council requested it, and the EU annulled it on 29 October 2025. The strategy was to reorganise the seal into a new, more defined PDO — Sierras Espadán y Calderona — registered in summer 2026 for inland Castellón."
			},
			{
				q: "How do I check my bottle is a real PDO?",
				a: "Three checks: the numbered counter-label or seal of the regulatory council (or its QR) on the package; the council's website, which usually verifies batches and companies; and the European Commission's eAmbrosia register, where every PDO has its name and file number. If it is not in the register, the wording is decoration."
			}
		],
		ctaTitle: "Keep exploring",
		ctaText:
			"The seal says where it comes from; variety and awards say what it is like. Cross this guide with the varieties and awards guides, or taste it live at a gathering.",
		ctaPremios: "Explore the awards guide",
		ctaVariedades: "See olive varieties",
		ctaEncuentros: "See gatherings",
		methodEyebrow: "Method and sources",
		methodTitle: "How this guide was made",
		methodItems: [
			"Original plain-language synthesis: it reproduces no source text; it explains the checked material in our own words.",
			"The complete figure list was checked against the Spanish Ministry of Agriculture's official file explanation (July 2026), updated with the registrations made afterwards in EUR-Lex.",
			"News verified in the EU's Official Register: annulment of the PDO Aceite de la Comunitat Valenciana (Implementing Regulation 2025/2195, October 2025) and registration of the PDO Aceite Valle del Tiétar (Implementing Regulation 2026/2167, September 2026).",
			"Variety-per-specification data from the Ministry's official document “Variedades de aceituna en las indicaciones geográficas de aceite de oliva de España” (July 2026).",
			"Market data from the Ministry's official report “Datos de las DOPs, IGPs y ETGs” (year 2024): tonnes, value and market split.",
			"Legal framework: Regulation (EU) 2024/1143 (quality schemes) and Delegated Regulation (EU) 2022/2104 (olive oil marketing). Reference EU register: eAmbrosia.",
			"An independent page, sponsored by no one."
		],
		sourcesTitle: "Bibliography and sources",
		sourceBook:
			"MAPA, explanation of PDO/PGI files (July 2026) and “Variedades de aceituna en las IGs de aceite de oliva de España” (July 2026). — MAPA, “Datos de las DOPs, IGPs y ETGs de productos agroalimentarios”, year 2024. — Regulation (EU) 2024/1143 and Delegated Regulation (EU) 2022/2104. — Implementing Regulations (EU) 2025/2195 and (EU) 2026/2167 (EUR-Lex). — The European Commission's eAmbrosia register.",
		sourceNote:
			"An original AOVE & Co guide. The current official register of all figures can be consulted at eAmbrosia (ec.europa.eu).",
		updated: "Last updated",
		breadcrumbHome: "Home",
		breadcrumbHistorias: "Publications",
		breadcrumbCurrent: "PDOs and PGIs"
	}
};
