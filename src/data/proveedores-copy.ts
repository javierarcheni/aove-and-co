import type { Lang } from "../i18n/config";

export interface ProveedoresCopy {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	badge: string;
	h1Lead: string;
	h1Highlight: string;
	lead: string;
	heroNote: string;
	intro: string[];
	filtros: {
		eyebrow: string;
		title: string;
		intro: string;
		searchLabel: string;
		searchPlaceholder: string;
		ccaaLabel: string;
		ccaaAll: string;
		variedadLabel: string;
		variedadAll: string;
		selloLabel: string;
		selloAll: string;
		noResults: string;
		reset: string;
		countOf: string;
		proveedores: string;
		fichas: string;
		verificado: string;
		sinWeb: string;
		premiosLabel: string;
		note: string;
	};
	faqTitle: string;
	cv: { eyebrow: string; title: string; intro: string };
	faq: { q: string; a: string }[];
	ctaTitle: string;
	ctaText: string;
	ctaProductor: string;
	ctaComprador: string;
	ctaPremios: string;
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

export const proveedoresCopy: Record<Lang, ProveedoresCopy> = {
	es: {
		metaTitle: "Proveedores de AOVE: directorio verificado | AOVE & Co",
		metaDescription:
			"Directorio de productores de AOVE verificados por premios y fuentes públicas: filtra por territorio, variedad y certificación. Para HORECA, distribución y export.",
		eyebrow: "Herramientas · Directorio B2B",
		badge: "Directorio B2B · Verificado",
		h1Lead: "Proveedores de AOVE,",
		h1Highlight: "verificados.",
		lead:
			"El paso que falta en el sector no es educar al consumidor: es conectar el producto con quien lo distribuye. Este directorio reúne a los productores más premiados de España con su dato comercial contrastado —empezando por lo verificable— para que compradores de HORECA, distribución y export sepan a quién mirar.",
		heroNote:
			"Fichas construidas desde las bases de premios verificadas por AOVE & Co y completadas solo con fuentes públicas. Sin listados de pago.",
		intro: [
			"Las bases de premios que seguimos en la guía de premios son, además, un mapa comercial: 291 productores con aceite premiado en la campaña 2025/26. Este directorio toma los más destacados —corte de 42 empresas por peso de premios y reparto territorial, con un bloque propio de la Comunitat Valenciana— y los presenta como lo vería un comprador: qué produce, de dónde, con qué certificaciones y con qué respaldo en palmarés.",
			"La regla del directorio es la misma de toda la web: solo dato verificable. Los campos comerciales (web, ecológico, DOP, formatos) se rellenan únicamente cuando hay fuente pública que los confirme; donde no la hay, la ficha no lo dice. La próxima pasada de verificación —y el propio productor, si quiere enviar su ficha— irá completando el cuadro."
		],
		filtros: {
			eyebrow: "El directorio",
			title: "Filtra como comprador",
			intro:
				"Busca por empresa o marca, o filtra por territorio, variedad y certificación. Cada ficha lleva su respaldo en premios y el enlace web cuando existe.",
			searchLabel: "Busca empresa o marca",
			searchPlaceholder: "Prueba: Knolive, Subbética, Valencia…",
			ccaaLabel: "Territorio",
			ccaaAll: "Todas las comunidades",
			variedadLabel: "Variedad",
			variedadAll: "Todas las variedades",
			selloLabel: "Certificación",
			selloAll: "Todas",
			noResults: "Sin resultados con esos filtros. Prueba a ampliar el territorio.",
			reset: "Limpiar",
			countOf: "de",
			proveedores: "empresas",
			fichas: "fichas",
			verificado: "Contrastado por AOVE & Co · dic. 2026",
			sinWeb: "Sin web pública verificada",
			premiosLabel: "Palmarés",
			note:
				"El peso de premios es orientativo: suma podios y puestos en las seis listas que seguimos (ESAO, EVOOLEUM, AOVE World Cup, Mario Solinas, WBOO y Flos Olei), con más peso para puestos de honor. No es una liga única ni un ranking cerrado: es la señal pública más fiable de que una almazara sabe hacer virgen extra de forma consistente."
		},
		faqTitle: "Preguntas frecuentes",
		cv: {
			eyebrow: "Foco · Comunitat Valenciana",
			title: "Los proveedores de la Comunitat Valenciana",
			intro:
				"Trece de las fichas del directorio son valencianas: de Relleu a Onil, de Requena a Enguera y Atzeneta del Maestrat, cubriendo Valencia, Alicante y Castellón. Si tu compra o tu proyecto es de aquí, empieza por esta lista — y cruza con variedad y certificación en el filtro de arriba."
		},
		faq: [
			{
				q: "¿Cómo se eligen los productores del directorio?",
				a: "Por peso verificado en premios: cruzamos las seis listas que seguimos y ordenamos por podios y puestos de honor, con cuota territorial. El corte inicial es de 42 empresas, con un bloque propio de proveedores de la Comunitat Valenciana; se ampliará por tandas de verificación."
			},
			{
				q: "¿Puedo pagar por aparecer en el directorio?",
				a: "No. El directorio no vende listados: la independencia es lo que lo hace útil para un comprador. Un productor puede pedir su ficha y la construimos con los mismos criterios públicos para todos."
			},
			{
				q: "¿Qué significa «sin dato público» en una ficha?",
				a: "Que ese campo (web, ecológico, formatos…) no aparece en fuentes públicas verificables en el momento del contraste. No significa que el productor no lo tenga: significa que aquí solo se escribe lo comprobable."
			},
			{
				q: "¿Cómo uso esto si soy comprador?",
				a: "Filtra por lo que necesitas —territorio, variedad, certificación— y usa el palmarés de cada ficha como filtro de calidad. Si quieres una introducción con un productor concreto, escríbeme: la conexión es parte del servicio."
			}
		],
		ctaTitle: "¿Tienes aceite o lo buscas?",
		ctaText:
			"Si eres productor de esta lista, envía tu ficha comercial y la completamos gratis con los mismos criterios. Si eres comprador —HORECA, distribución, export—, te conecto con quien encaja.",
		ctaProductor: "Soy productor: enviar mi ficha",
		ctaComprador: "Soy comprador: pedir introducción",
		ctaPremios: "Explorar la guía de premios",
		methodEyebrow: "Método y fuentes",
		methodTitle: "Cómo se ha construido el directorio",
		methodItems: [
			"Selección de partida: agregación de las seis listas de premios verificadas de la campaña 2025/26 (291 productores con premio), ordenada por podios y puestos de honor con cuota territorial.",
			"Fichas con dato de premios al 100 %: marca, empresa, territorio, variedades y palmarés salen de las bases de premios publicadas en la guía de premios, con enlaces a sus fuentes.",
			"Campos comerciales solo con fuente pública: web oficial, certificación ecológica, DOP y formatos se rellenan únicamente cuando la web del productor u otra fuente pública los confirma; el resto queda sin dato en esta pasada.",
			"Sin listados de pago y sin catas propias: el directorio no valora la calidad del aceite, solo recoge y organiza lo verificable.",
			"Fecha de contraste: diciembre de 2026. La próxima pasada amplía fichas y productores.",
			"Página independiente, sin patrocinio."
		],
		sourcesTitle: "Bibliografía y fuentes",
		sourceBook:
			"Bases de premios de AOVE & Co: ESAO 2025/26, EVOOLEUM 2026, AOVE World Cup 2024-2026, Mario Solinas (COI) 2026, WBOO 2025/2026 y Flos Olei 2026, con sus fuentes originales. Webs oficiales de los productores citados en las fichas.",
		sourceNote:
			"Directorio original de AOVE & Co. Los enlaces a productores se dan como servicio de localización; no hay comerciales ni afiliación.",
		updated: "Última actualización",
		breadcrumbHome: "Inicio",
		breadcrumbHistorias: "Publicaciones",
		breadcrumbCurrent: "Proveedores de AOVE"
	},
	en: {
		metaTitle: "EVOO suppliers: verified directory | AOVE & Co",
		metaDescription:
			"A directory of EVOO producers verified by awards and public sources: filter by territory, variety and certification. For HORECA, distribution and export buyers.",
		eyebrow: "Tools · B2B directory",
		badge: "B2B directory · Verified",
		h1Lead: "EVOO suppliers,",
		h1Highlight: "verified.",
		lead:
			"What the sector is missing is not consumer education: it is connecting the product with whoever distributes it. This directory gathers Spain's most awarded producers with their contrasted commercial data — starting with what can be verified — so HORECA, distribution and export buyers know who to look at.",
		heroNote:
			"Entries built from the award databases verified by AOVE & Co and completed only with public sources. No paid listings.",
		intro: [
			"The award databases we follow in the awards guide are, in addition, a commercial map: 291 producers with awarded oil in the 2025/26 campaign. This directory takes the most outstanding ones — a cut of 42 companies by award weight and territorial spread, with a dedicated Valencian Community block — and presents them as a buyer would see them: what they produce, from where, with which certifications and what awards backing.",
			"The directory's rule is the same as the whole site: verifiable data only. Commercial fields (website, organic, PDO, formats) are filled only when a public source confirms them; where there is none, the entry does not say it. The next verification pass — and the producer, if they send their sheet — will complete the picture."
		],
		filtros: {
			eyebrow: "The directory",
			title: "Filter as a buyer",
			intro:
				"Search by company or brand, or filter by territory, variety and certification. Each entry carries its award record and its website link when it exists.",
			searchLabel: "Search company or brand",
			searchPlaceholder: "Try: Knolive, Subbética, Valencia…",
			ccaaLabel: "Territory",
			ccaaAll: "All regions",
			variedadLabel: "Variety",
			variedadAll: "All varieties",
			selloLabel: "Certification",
			selloAll: "All",
			noResults: "No results with those filters. Try widening the territory.",
			reset: "Clear",
			countOf: "of",
			proveedores: "companies",
			fichas: "entries",
			verificado: "Checked by AOVE & Co · Dec 2026",
			sinWeb: "No verified public website",
			premiosLabel: "Awards",
			note:
				"Award weight is indicative: it adds podiums and positions across the six lists we track (ESAO, EVOOLEUM, AOVE World Cup, Mario Solinas, WBOO and Flos Olei), with more weight for honour positions. It is not a single league nor a closed ranking: it is the most reliable public signal that a mill consistently makes great virgin oil."
		},
		faqTitle: "Frequently asked questions",
		cv: {
			eyebrow: "Focus · Valencian Community",
			title: "The suppliers of the Valencian Community",
			intro:
				"Thirteen of the directory's entries are Valencian: from Relleu to Onil, from Requena to Enguera and Atzeneta del Maestrat, covering Valencia, Alicante and Castellón. If your purchase or your project is from here, start with this list — and cross it with variety and certification in the filter above."
		},
		faq: [
			{
				q: "How are the directory's producers chosen?",
				a: "By verified award weight: we cross the six lists we track and order by podiums and honour positions, with territorial share. The initial cut is 42 companies, including a dedicated Valencian Community block; it will grow in verification passes."
			},
			{
				q: "Can I pay to appear in the directory?",
				a: "No. The directory does not sell listings: independence is what makes it useful to a buyer. A producer can request their entry and we build it under the same public criteria for everyone."
			},
			{
				q: "What does “no public data” mean in an entry?",
				a: "That the field (website, organic, formats…) does not appear in verifiable public sources at the time of checking. It does not mean the producer lacks it: it means only what is checkable gets written here."
			},
			{
				q: "How do I use this as a buyer?",
				a: "Filter by what you need — territory, variety, certification — and use each entry's award record as your quality filter. If you want an introduction to a specific producer, write to me: connection is part of the service."
			}
		],
		ctaTitle: "Got oil, or looking for it?",
		ctaText:
			"If you are a producer on this list, send your commercial sheet and we complete it for free under the same criteria. If you are a buyer — HORECA, distribution, export — I connect you with the right fit.",
		ctaProductor: "I'm a producer: send my sheet",
		ctaComprador: "I'm a buyer: request an introduction",
		ctaPremios: "Explore the awards guide",
		methodEyebrow: "Method and sources",
		methodTitle: "How the directory was built",
		methodItems: [
			"Starting selection: aggregation of the six verified award lists of the 2025/26 campaign (291 awarded producers), ordered by podiums and honour positions with territorial share.",
			"Entries with 100% award data: brand, company, territory, varieties and palmarés come from the award databases published in the awards guide, linked to their original sources.",
			"Commercial fields only with public sources: official website, organic certification, PDO and formats are filled only when the producer's website or another public source confirms them; the rest stays without data in this pass.",
			"No paid listings and no tastings of our own: the directory does not rate oil quality, it only collects and organises what is verifiable.",
			"Check date: December 2026. The next pass expands entries and producers.",
			"An independent page, sponsored by no one."
		],
		sourcesTitle: "Bibliography and sources",
		sourceBook:
			"AOVE & Co award databases: ESAO 2025/26, EVOOLEUM 2026, AOVE World Cup 2024-2026, Mario Solinas (IOC) 2026, WBOO 2025/2026 and Flos Olei 2026, with their original sources. Official websites of the producers cited in the entries.",
		sourceNote:
			"An original AOVE & Co directory. Producer links are provided as a locating service; no commercials, no affiliation.",
		updated: "Last updated",
		breadcrumbHome: "Home",
		breadcrumbHistorias: "Publications",
		breadcrumbCurrent: "EVOO suppliers"
	}
};
