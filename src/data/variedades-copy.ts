import type { Lang } from "../i18n/config";

export interface VariedadesCopy {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	badge: string;
	h1Lead: string;
	h1Highlight: string;
	lead: string;
	heroNote: string;
	stats: {
		total: string;
		aceite: string;
		top4: string;
		dop: string;
	};
	mapEyebrow: string;
	mapTitle: string;
	mapText: string;
	mapNote: string;
	mapCta: string;
	guideEyebrow: string;
	guideTitle: string;
	guideText: string;
	filters: {
		title: string;
		search: string;
		searchPlaceholder: string;
		dop: string;
		stability: string;
		all: string;
		high: string;
		medium: string;
		low: string;
		none: string;
		reset: string;
	};
	results: {
		of: string;
		varieties: string;
		order: string;
		emptyTitle: string;
		emptyText: string;
	};
	card: {
		oilHa: string;
		totalHa: string;
		share: string;
		stability: string;
		stabilityShort: {
			alta: string;
			media: string;
			baja: string;
		};
		noData: string;
		origin: string;
		profile: string;
		uses: string;
		agronomy: string;
		dop: string;
		dopSecondary: string;
		source: string;
		coi: string;
		secondary: string;
		verified: string;
		orientative: string;
		details: string;
		hours: string;
	};
	tipsEyebrow: string;
	tipsTitle: string;
	tips: { title: string; text: string }[];
	ctaEyebrow: string;
	ctaTitle: string;
	ctaText: string;
	ctaPremios: string;
	ctaHistorias: string;
	methodEyebrow: string;
	methodTitle: string;
	method: string[];
	sourcesTitle: string;
	sources: {
		esyrce: string;
		coi: string;
		secondary: string;
		vivero: string;
	};
	sourceNote: string;
	updated: string;
}

export const variedadesCopy: Record<Lang, VariedadesCopy> = {
	es: {
		metaTitle:
			"Variedades de aceituna para AOVE: guía de 24 variedades | AOVE & Co",
		metaDescription:
			"Guía de las 24 variedades de aceituna cultivadas en España para hacer aceite de oliva virgen extra, ordenadas por superficie destinada a aceite: origen, perfil, estabilidad y DOP.",
		eyebrow: "Guía · Variedades de aceituna",
		badge: "ESYRCE 2024 · 24 variedades",
		h1Lead: "Las variedades de aceituna",
		h1Highlight: "que hacen el AOVE.",
		lead: "24 variedades cultivadas en España, ordenadas por superficie destinada a aceite. Qué son, dónde crecen, cómo saben y qué aportan cuando llegan a la botella.",
		heroNote:
			"Superficie: ESYRCE 2024 (MAPA). Perfil y usos: fuentes secundarias, orientativos.",
		stats: {
			total: "variedades",
			aceite: "hectáreas para aceite",
			top4: "del aceite en 4 variedades",
			dop: "con DOP documentada"
		},
		mapEyebrow: "El mapa",
		mapTitle: "Cuatro variedades ocupan casi todo",
		mapText:
			"La superficie destinada a aceite no se reparte por igual. Picual, Arbequina, Cornicabra y Hojiblanca suman el 87% de las hectáreas. El resto son variedades locales, algunas con muy poca superficie y mucha personalidad.",
		mapNote:
			"Picual sola concentra el 55% de la superficie para aceite. Las barras muestran hectáreas destinadas a aceite; la superficie total puede incluir otros usos.",
		mapCta: "Ver las 24 fichas",
		guideEyebrow: "Fichas",
		guideTitle: "Las 24 variedades, una a una",
		guideText:
			"Ordenadas por hectáreas destinadas a aceite. Cada ficha mezcla datos verificados (superficie, origen COI) con notas sensoriales orientativas.",
		filters: {
			title: "Filtros",
			search: "Buscar",
			searchPlaceholder: "Nombre, alias, zona…",
			dop: "Solo con DOP documentada",
			stability: "Estabilidad",
			all: "Todas",
			high: "Alta (100+ h)",
			medium: "Media (50–99 h)",
			low: "Baja (<50 h)",
			none: "Sin dato",
			reset: "Limpiar"
		},
		results: {
			of: "de",
			varieties: "variedades",
			order: "Ordenadas por hectáreas para aceite",
			emptyTitle: "No hay variedades con esos filtros",
			emptyText: "Prueba a quitar algún filtro o busca otro nombre."
		},
		card: {
			oilHa: "ha para aceite",
			totalHa: "ha totales",
			share: "del total para aceite",
			stability: "Estabilidad",
			stabilityShort: {
				alta: "Alta",
				media: "Media",
				baja: "Baja"
			},
			noData: "Sin dato",
			origin: "Origen y zona",
			profile: "Perfil",
			uses: "Usos sugeridos",
			agronomy: "Agronomía",
			dop: "DOP documentadas",
			dopSecondary: "Otras DOP citadas (sin verificar)",
			source: "Fuente",
			coi: "Ficha COI",
			secondary: "Fuente secundaria",
			verified: "Origen COI",
			orientative: "Perfil orientativo",
			details: "Más datos",
			hours: "h"
		},
		tipsEyebrow: "Cómo leerla",
		tipsTitle: "Tres cosas que conviene saber",
		tips: [
			{
				title: "Superficie no es calidad",
				text: "Una variedad con muchas hectáreas no es mejor. Significa que es rentable, resistente o fácil de cultivar. Royal de Cazorla tiene 34 hectáreas y un perfil muy apreciado."
			},
			{
				title: "La estabilidad no es un ranking",
				text: "Las horas de rancimat miden la resistencia a la oxidación. Picual y Cornicabra superan las 100 horas; Arbequina, con 38, es más delicada. No es mejor o peor: pide otro uso y otro ritmo de consumo."
			},
			{
				title: "La DOP no certifica la variedad",
				text: "Certifica un origen y un pliego. Muchos aceites son coupages: una variedad dominante da la base y las secundarias ajustan el perfil. La variedad es una pista, no una garantía."
			}
		],
		ctaEyebrow: "Sigue explorando",
		ctaTitle: "De la variedad a la botella",
		ctaText:
			"La guía de premios reúne todos los aceites premiados con buscador por variedad. Y en Historias cruzamos las listas para ver qué territorios y variedades ganan.",
		ctaPremios: "Ver aceites premiados",
		ctaHistorias: "Leer historias",
		methodEyebrow: "Método",
		methodTitle: "Cómo se ha hecho esta guía",
		method: [
			"Partimos de 24 variedades cultivadas mayoritariamente en España para aceite. Quedan fuera las internacionales y las de mesa pura.",
			"El orden usa las hectáreas destinadas a aceite de ESYRCE 2024 (MAPA). La superficie total incluye otros usos, por eso Hojiblanca baja al cuarto puesto.",
			"Origen y agronomía: catálogo del COI cuando existe; si no, fuentes secundarias. 18 de las 24 fichas tienen origen secundario. Las cifras de superficie son siempre ESYRCE 2024; los textos de origen pueden citar cifras históricas del COI.",
			"Perfil, estabilidad y usos son orientativos: vienen de fuentes secundarias y cambian con la cosecha, el suelo y la extracción. No es una recomendación agronómica."
		],
		sourcesTitle: "Fuentes",
		sources: {
			esyrce: "ESYRCE 2024 (MAPA)",
			coi: "Catálogo mundial del COI",
			secondary: "Carapublica",
			vivero: "Variedades de olivo (vivero)"
		},
		sourceNote:
			"Esta guía es una recopilación independiente de AOVE & Co. No está vinculada al MAPA, al COI ni a las denominaciones de origen.",
		updated: "Datos actualizados",
	},
	en: {
		metaTitle:
			"Olive varieties for EVOO: a guide to 24 varieties | AOVE & Co",
		metaDescription:
			"A guide to the 24 olive varieties grown in Spain for extra virgin olive oil, ordered by the area destined for oil: origin, profile, stability and PDO.",
		eyebrow: "Guide · Olive varieties",
		badge: "ESYRCE 2024 · 24 varieties",
		h1Lead: "The olive varieties",
		h1Highlight: "behind Spanish EVOO.",
		lead: "24 varieties grown in Spain, ordered by the area destined for oil. What they are, where they grow, how they taste and what they bring to the bottle.",
		heroNote:
			"Area: ESYRCE 2024 (MAPA). Profile and uses: secondary sources, indicative.",
		stats: {
			total: "varieties",
			aceite: "hectares for oil",
			top4: "of the oil in 4 varieties",
			dop: "with a documented PDO"
		},
		mapEyebrow: "The map",
		mapTitle: "Four varieties account for almost everything",
		mapText:
			"The area destined for oil is not evenly split. Picual, Arbequina, Cornicabra and Hojiblanca account for 87% of the hectares. The rest are local varieties, some with very little area and plenty of character.",
		mapNote:
			"Picual alone holds 55% of the oil area. Bars show hectares destined for oil; total area may include other uses.",
		mapCta: "See all 24",
		guideEyebrow: "Profiles",
		guideTitle: "The 24 varieties, one by one",
		guideText:
			"Ordered by hectares destined for oil. Each profile mixes verified data (area, COI origin) with indicative sensory notes.",
		filters: {
			title: "Filters",
			search: "Search",
			searchPlaceholder: "Name, alias, region…",
			dop: "Only with a documented PDO",
			stability: "Stability",
			all: "All",
			high: "High (100+ h)",
			medium: "Medium (50–99 h)",
			low: "Low (<50 h)",
			none: "No data",
			reset: "Clear"
		},
		results: {
			of: "of",
			varieties: "varieties",
			order: "Ordered by hectares for oil",
			emptyTitle: "No varieties match those filters",
			emptyText: "Try removing a filter or searching another name."
		},
		card: {
			oilHa: "ha for oil",
			totalHa: "total ha",
			share: "of the oil area",
			stability: "Stability",
			stabilityShort: {
				alta: "High",
				media: "Medium",
				baja: "Low"
			},
			noData: "No data",
			origin: "Origin and area",
			profile: "Profile",
			uses: "Suggested uses",
			agronomy: "Agronomy",
			dop: "Documented PDOs",
			dopSecondary: "Other PDOs cited (unverified)",
			source: "Source",
			coi: "COI profile",
			secondary: "Secondary source",
			verified: "COI origin",
			orientative: "Indicative profile",
			details: "More data",
			hours: "h"
		},
		tipsEyebrow: "How to read it",
		tipsTitle: "Three things worth knowing",
		tips: [
			{
				title: "Area is not quality",
				text: "A variety with many hectares is not better. It means it is profitable, resistant or easy to grow. Royal de Cazorla has 34 hectares and a highly valued profile."
			},
			{
				title: "Stability is not a ranking",
				text: "Rancimat hours measure resistance to oxidation. Picual and Cornicabra exceed 100 hours; Arbequina, at 38, is more delicate. Not better or worse: it asks for another use and another pace of consumption."
			},
			{
				title: "A PDO does not certify the variety",
				text: "It certifies an origin and a set of rules. Many oils are blends: a dominant variety gives the base and the others adjust the profile. Variety is a clue, not a guarantee."
			}
		],
		ctaEyebrow: "Keep exploring",
		ctaTitle: "From variety to bottle",
		ctaText:
			"The awards guide brings together every awarded oil with a variety filter. And in Stories we cross the lists to see which regions and varieties win.",
		ctaPremios: "See awarded oils",
		ctaHistorias: "Read stories",
		methodEyebrow: "Method",
		methodTitle: "How this guide was made",
		method: [
			"We started from 24 varieties grown mainly in Spain for oil. International and purely table varieties are excluded.",
			"The order uses hectares destined for oil from ESYRCE 2024 (MAPA). Total area includes other uses, which is why Hojiblanca drops to fourth place.",
			"Origin and agronomy: COI catalogue where available; otherwise secondary sources. 18 of the 24 profiles have a secondary origin. Area figures are always ESYRCE 2024; origin texts may cite historical COI figures.",
			"Profile, stability and uses are indicative: they come from secondary sources and change with the harvest, soil and extraction. This is not agronomic advice."
		],
		sourcesTitle: "Sources",
		sources: {
			esyrce: "ESYRCE 2024 (MAPA)",
			coi: "COI world catalogue",
			secondary: "Carapublica",
			vivero: "Olive varieties (nursery)"
		},
		sourceNote:
			"This guide is an independent AOVE & Co compilation. It is not linked to MAPA, the COI or the designations of origin.",
		updated: "Data updated",
	}
};
