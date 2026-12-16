import type { Lang } from "../i18n/config";

export interface PalmaresCopy {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	badge: string;
	h1Lead: string;
	h1Highlight: string;
	lead: string;
	heroNote: string;
	stats: {
		records: string;
		sources: string;
		countries: string;
		producers: string;
	};
	geo: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		tableSource: string;
		tableSeat: string;
		tableTop: string;
		tableShare: string;
		records: string;
		second: string;
		note: string;
		callout: string;
	};
	medals: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		finalists: string;
		regional: string;
		open: string;
		noBottle: string;
		noBottleNote: string;
		breakdownTitle: string;
		wbooNote: string;
		callout: string;
	};
	consensus: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		levels: {
			one: string;
			two: string;
			three: string;
			four: string;
			five: string;
			six: string;
		};
		namesTitle: string;
		othersTitle: string;
		note: string;
	};
	myths: {
		eyebrow: string;
		title: string;
		intro: string;
		organicTitle: string;
		organicText: string;
		organicAwarded: string;
		organicFirst: string;
		scoreTitle: string;
		scoreText: string;
		caveat: string;
	};
	closing: {
		eyebrow: string;
		title: string;
		tips: { title: string; text: string }[];
		ctaPremios: string;
		ctaVariedades: string;
	};
	method: {
		eyebrow: string;
		title: string;
		items: string[];
		sourcesTitle: string;
		sources: {
			esao: string;
			evooleum: string;
			mario: string;
			awc: string;
			wboo: string;
			flos: string;
		};
		note: string;
		updated: string;
	};
}

export const palmaresCopy: Record<Lang, PalmaresCopy> = {
	es: {
		metaTitle: "Lo que un palmarés no te cuenta | AOVE & Co",
		metaDescription:
			"Hemos cruzado 591 registros de 8 listas de premios. Geografía, categorías y consensos: lo que aparece cuando miras más allá del podio.",
		eyebrow: "Publicaciones · Datos",
		badge: "Campaña 2025/26 · 6 fuentes",
		h1Lead: "Lo que un palmarés",
		h1Highlight: "no te cuenta.",
		lead: "Un premio no mide el mejor aceite en abstracto: mide una categoría, un jurado y un conjunto de muestras. Al cruzar las listas aparecen patrones que ninguna enseña por separado. La señal útil no es sumar medallas, sino ver quién coincide.",
		heroNote:
			"591 registros de la guía de premios 2025/26. Las listas no son comparables entre sí: las cifras describen estructura, no calidad.",
		stats: {
			records: "registros",
			sources: "fuentes",
			countries: "países",
			producers: "productores"
		},
		geo: {
			eyebrow: "01 · Geografía",
			title: "Cada lista tiene su casa",
			p1: "No es lo mismo ganar en Valencia que en Roma. Los concursos con sede en España están dominados por aceites españoles; el italiano, por italianos. El ranking alemán WBOO es la excepción: Italia lidera el total, pero entre botellas España va ligeramente por delante.",
			p2: "No demuestra favoritismo: los circuitos de participación, los idiomas y los mercados son distintos. Pero el patrón es demasiado consistente para ignorarlo.",
			tableSource: "Fuente",
			tableSeat: "Sede",
			tableTop: "País con más registros",
			tableShare: "Cuota",
			records: "registros",
			second: "2º",
			note: "WBOO no es un concurso: suma resultados de 6-7 competiciones. Su liderazgo italiano viene de las almazaras; entre aceites, España supera ligeramente a Italia.",
			callout: "La geografía del palmarés no es la geografía del aceite."
		},
		medals: {
			eyebrow: "02 · Anatomía",
			title: "No todas las medallas pesan igual",
			p1: "En las menciones propias de ESAO Awards, más de la mitad son finalistas, no podios. Y casi la mitad son categorías regionales españolas. Solo una pequeña parte se decide en la categoría internacional abierta.",
			p2: "En el conjunto de la guía, una de cada diez fichas no es una medalla de cata a una botella: son rankings de almazaras, diseño de packaging o categorías de finca, extracción, cantidad o precio.",
			finalists: "finalistas",
			regional: "regionales españolas",
			open: "internacional abierta",
			noBottle: "no son una botella",
			noBottleNote: "52 almazaras WBOO + 3 packaging AWC + 8 categorías Flos",
			breakdownTitle: "Composición de ESAO Awards",
			wbooNote:
				"WBOO tiene 159 filas, pero 121 productos únicos: 38 aparecen en dos rankings (general y ecológico).",
			callout:
				"Contar medallas sin mirar la categoría es como sumar goles de deportes distintos."
		},
		consensus: {
			eyebrow: "03 · Consenso",
			title: "Ganar en todas partes es rarísimo",
			p1: "Tras normalizar nombres, hay 282 productores o marcas. La mayoría aparece en una sola fuente. Solo tres aparecen en cinco de las seis fuentes, y ninguno en las seis.",
			p2: "Ese es el dato útil: la coincidencia entre jurados independientes dice más que el número de medallas.",
			levels: {
				one: "1 fuente",
				two: "2 fuentes",
				three: "3 fuentes",
				four: "4 fuentes",
				five: "5 fuentes",
				six: "6 fuentes"
			},
			namesTitle: "Los tres que aparecen en cinco fuentes",
			othersTitle: "Otros seis en cuatro fuentes",
			note: "Normalización aproximada de nombres de productor; puede agrupar marcas del mismo grupo."
		},
		myths: {
			eyebrow: "04 · Mitos",
			title: "Dos creencias que los datos no sostienen",
			intro: "No son conclusiones sobre calidad: son efectos de categoría, muestra y circuito. Pero ayudan a leer mejor un palmarés.",
			organicTitle: "Ecológico no gana más en ESAO",
			organicText:
				"En esta muestra, las fichas ecológicas tienen una tasa de premio ligeramente menor que las no ecológicas. En primeros premios, el porcentaje es prácticamente idéntico.",
			organicAwarded: "con premio",
			organicFirst: "con primer premio",
			scoreTitle: "El mejor puntuado no es el más premiado",
			scoreText:
				"El mejor puntuado de EVOOLEUM aparece en dos concursos. Parqueoliva Serie Oro, un punto por debajo, aparece en cuatro. La puntuación técnica y el consenso entre jurados no son lo mismo.",
			caveat: "Ninguna de estas lecturas corona un aceite. Sirven para comparar con contexto."
		},
		closing: {
			eyebrow: "Cómo usarlo",
			title: "Cuatro reglas para leer un palmarés",
			tips: [
				{
					title: "Mira la categoría antes que la medalla",
					text: "Un finalista regional no compite con un campeón internacional."
				},
				{
					title: "Cruza listas independientes",
					text: "La coincidencia entre jurados es más informativa que el número de badges."
				},
				{
					title: "Prueba el aceite",
					text: "El palmarés es una pista; la cosecha, el suelo y tu gusto mandan."
				},
				{
					title: "Compara año y cosecha",
					text: "Una medalla cuenta el aceite de su edición. Si tu botella es de otra campaña, tómala como referencia del productor, no como garantía de esta cosecha."
				}
			],
			ctaPremios: "Explorar la guía de premios",
			ctaVariedades: "Ver variedades de aceituna"
		},
		method: {
			eyebrow: "Método",
			title: "Cómo se ha hecho",
			items: [
				"Partimos de los 591 registros de la guía de premios 2025/26: ESAO, EVOOLEUM, Mario Solinas, AOVE World Cup, WBOO y Flos Olei.",
				"Las 8 listas salen de 6 fuentes: EVOOLEUM se desglosa en tres clasificaciones y WBOO agrupa cuatro rankings. WBOO no es un concurso: agrega resultados de 6-7 competiciones.",
				"Las cuotas de país describen los registros de cada lista, no las muestras presentadas. No permiten concluir favoritismo.",
				"La normalización de productores es aproximada; las cifras de consenso pueden variar si se afina la entity resolution.",
				"No hay puntuaciones sensoriales homogéneas entre listas. No hemos creado un ranking propio ni sumado medallas."
			],
			sourcesTitle: "Fuentes",
			sources: {
				esao: "ESAO",
				evooleum: "EVOOLEUM",
				mario: "Mario Solinas",
				awc: "AOVE World Cup",
				wboo: "WBOO",
				flos: "Flos Olei"
			},
			note: "Esta historia es una lectura independiente de AOVE & Co. No está vinculada a las entidades organizadoras.",
			updated: "Datos actualizados"
		}
	},
	en: {
		metaTitle: "What an awards list doesn't tell you | AOVE & Co",
		metaDescription:
			"We cross-referenced 591 records from 8 award lists. Geography, categories and consensus: what appears when you look beyond the podium.",
		eyebrow: "Publications · Data",
		badge: "2025/26 campaign · 6 sources",
		h1Lead: "What an awards list",
		h1Highlight: "doesn't tell you.",
		lead: "An award does not measure the best oil in the abstract: it measures a category, a jury and a set of samples. Cross-referencing the lists reveals patterns that no single list shows. The useful signal is not adding medals, but seeing who agrees.",
		heroNote:
			"591 records from the 2025/26 awards guide. The lists are not comparable with each other: the figures describe structure, not quality.",
		stats: {
			records: "records",
			sources: "sources",
			countries: "countries",
			producers: "producers"
		},
		geo: {
			eyebrow: "01 · Geography",
			title: "Every list has its home",
			p1: "Winning in Valencia is not the same as winning in Rome. Competitions based in Spain are dominated by Spanish oils; the Italian one, by Italians. The German WBOO ranking is the exception: Italy leads overall, but among bottles Spain is slightly ahead.",
			p2: "This does not prove favouritism: participation circuits, languages and markets differ. But the pattern is too consistent to ignore.",
			tableSource: "Source",
			tableSeat: "Based in",
			tableTop: "Country with most records",
			tableShare: "Share",
			records: "records",
			second: "2nd",
			note: "WBOO is not a competition: it adds up results from 6-7 competitions. Its Italian lead comes from mills; among oils, Spain is slightly ahead of Italy.",
			callout: "The geography of the awards is not the geography of the oil."
		},
		medals: {
			eyebrow: "02 · Anatomy",
			title: "Not all medals weigh the same",
			p1: "In the ESAO Awards mentions themselves, more than half are finalists, not podiums. And almost half are Spanish regional categories. Only a small part is decided in the open international category.",
			p2: "Across the guide, one in ten records is not a tasting medal for a bottle: they are mill rankings, packaging design or farm, extraction, quantity or price categories.",
			finalists: "finalists",
			regional: "Spanish regional",
			open: "open international",
			noBottle: "are not a bottle",
			noBottleNote: "52 WBOO mills + 3 AWC packaging + 8 Flos categories",
			breakdownTitle: "ESAO Awards breakdown",
			wbooNote:
				"WBOO has 159 rows but 121 unique products: 38 appear in two rankings (general and organic).",
			callout:
				"Counting medals without looking at the category is like adding up goals from different sports."
		},
		consensus: {
			eyebrow: "03 · Consensus",
			title: "Winning everywhere is extremely rare",
			p1: "After normalising names, there are 282 producers or brands. Most appear in a single source. Only three appear in five of the six sources, and none in all six.",
			p2: "That is the useful data: agreement between independent juries says more than the number of medals.",
			levels: {
				one: "1 source",
				two: "2 sources",
				three: "3 sources",
				four: "4 sources",
				five: "5 sources",
				six: "6 sources"
			},
			namesTitle: "The three in five sources",
			othersTitle: "Six more in four sources",
			note: "Approximate producer-name normalisation; it may group brands from the same company."
		},
		myths: {
			eyebrow: "04 · Myths",
			title: "Two beliefs the data does not support",
			intro: "These are not conclusions about quality: they are effects of category, sample and circuit. But they help read an awards list better.",
			organicTitle: "Organic does not win more in ESAO",
			organicText:
				"In this sample, organic profiles have a slightly lower award rate than non-organic ones. For first prizes, the percentage is practically identical.",
			organicAwarded: "with an award",
			organicFirst: "with a first prize",
			scoreTitle: "The highest-scored is not the most awarded",
			scoreText:
				"EVOOLEUM's highest-scoring oil appears in two competitions. Parqueoliva Serie Oro, one point below, appears in four. Technical score and jury consensus are not the same thing.",
			caveat: "None of these readings crowns an oil. They help compare with context."
		},
		closing: {
			eyebrow: "How to use it",
			title: "Four rules for reading an awards list",
			tips: [
				{
					title: "Look at the category before the medal",
					text: "A regional finalist does not compete with an international champion."
				},
				{
					title: "Cross-reference independent lists",
					text: "Agreement between juries is more informative than the number of badges."
				},
				{
					title: "Taste the oil",
					text: "The awards list is a clue; the harvest, the soil and your taste decide."
				},
				{
					title: "Compare award year and harvest",
					text: "A medal describes the oil from its edition. If your bottle is from another harvest, take it as a reference for the producer, not a guarantee for this crop."
				}
			],
			ctaPremios: "Explore the awards guide",
			ctaVariedades: "See olive varieties"
		},
		method: {
			eyebrow: "Method",
			title: "How this was made",
			items: [
				"We started from the 591 records in the 2025/26 awards guide: ESAO, EVOOLEUM, Mario Solinas, AOVE World Cup, WBOO and Flos Olei.",
				"The 8 lists come from 6 sources: EVOOLEUM is split into three rankings and WBOO groups four rankings. WBOO is not a competition: it aggregates results from 6-7 competitions.",
				"Country shares describe each list's records, not the samples submitted. They do not support conclusions about favouritism.",
				"Producer normalisation is approximate; the consensus figures may vary if entity resolution is refined.",
				"There are no homogeneous sensory scores across lists. We have not created our own ranking or added up medals."
			],
			sourcesTitle: "Sources",
			sources: {
				esao: "ESAO",
				evooleum: "EVOOLEUM",
				mario: "Mario Solinas",
				awc: "AOVE World Cup",
				wboo: "WBOO",
				flos: "Flos Olei"
			},
			note: "This story is an independent AOVE & Co reading. It is not linked to the organising bodies.",
			updated: "Data updated"
		}
	}
};
