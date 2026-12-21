import type { Lang, PageId } from "../i18n/config";

export interface HistoriaCard {
	pageId: PageId;
	imageId: string;
	label: string;
	title: string;
	text: string;
}

export const historiasHub: Record<
	Lang,
	{
		metaTitle: string;
		metaDescription: string;
		eyebrow: string;
		h1: string;
		intro: string;
		featured: {
			pageId: PageId;
			label: string;
			title: string;
			text: string;
			cta: string;
			stats: {
				records: string;
				sources: string;
				producers: string;
			};
		};
		cards: HistoriaCard[];
		read: string;
		guideCta: string;
		encuentrosCta: string;
		guidesEyebrow: string;
		guidesTitle: string;
		guidesText: string;
		herramientaLabel: string;
		todoLabel: string;
		categoriasLabel: string;
		categorias: { id: string; nombre: string }[];
		premiosTitle: string;
		premiosText: string;
		variedadesTitle: string;
		variedadesText: string;
		valenciaTitle: string;
		valenciaText: string;
		etiquetasTitle: string;
		etiquetasText: string;
		controlesTitle: string;
		controlesText: string;
		panelTitle: string;
		panelText: string;
		porcentajesTitle: string;
		porcentajesText: string;
		maridajeTitle: string;
		maridajeText: string;
		esmorzarTitle: string;
		esmorzarText: string;
		saludTitle: string;
		saludText: string;
		pielTitle: string;
		pielText: string;
		andalusiTitle: string;
		andalusiText: string;
		dopsTitle: string;
		dopsText: string;
		proveedoresTitle: string;
		proveedoresText: string;
		fritoTitle: string;
		fritoText: string;
		romaTitle: string;
		romaText: string;
		maquinaTitle: string;
		maquinaText: string;
		mundoTitle: string;
		mundoText: string;
		precioTitle: string;
		precioText: string;
		superintensivoTitle: string;
		superintensivoText: string;
		fisicaTitle: string;
		fisicaText: string;
		fraudeTitle: string;
		fraudeText: string;
		marcasTitle: string;
		marcasText: string;
		genealogiaTitle: string;
		genealogiaText: string;
		economiaTitle: string;
		economiaText: string;
		ctaTitle: string;
		ctaText: string;
		ctaContacto: string;
	}
> = {
	es: {
		metaTitle: "Publicaciones de AOVE — AOVE & Co",
		metaDescription:
			"Artículos y guías sobre aceite de oliva virgen extra: premios, variedades, productores y territorios, con enlaces a las fuentes originales.",
		eyebrow: "Publicaciones",
		h1: "Publicaciones para conocer más del aceite de oliva",
		intro:
			"Artículos y guías para entender mejor el aceite de oliva virgen extra: los premios, las variedades, los productores y los territorios que hay detrás de cada botella.",
		featured: {
			pageId: "historiaPalmares",
			label: "Datos · Campaña 2025/26",
			title: "Lo que un palmarés no te cuenta",
			text: "Hemos cruzado 591 registros de 8 listas: geografía, categorías y consensos que no se ven en una lista aislada.",
			cta: "Leer el análisis",
			stats: {
				records: "registros",
				sources: "fuentes",
				producers: "productores"
			}
		},
		cards: [
			{
				pageId: "historiaEspana",
				imageId: "H181",
				label: "España · 2025/26",
				title: "Los AOVEs más premiados de España en 2025/26",
				text: "Una selección de 85 aceites españoles con podios en ESAO, AOVE World Cup, EVOOLEUM y Mario Solinas, con fuentes originales."
			},
			{
				pageId: "historiaCv",
				imageId: "H067",
				label: "Comunitat Valenciana · 2025/26",
				title: "Los AOVEs valencianos más premiados de 2025/26",
				text: "Un recorrido por 35 referencias valencianas: podios, finalistas y aceites que aparecen en las guías de premios. Con fuentes y enlaces originales."
			},
			{
				pageId: "historiaAndalucia",
				imageId: "H130",
				label: "Andalucía · 2025/26",
				title: "Los AOVEs andaluces más premiados de 2025/26",
				text: "87 referencias andaluzas: podios, finalistas y aceites de las guías de premios, con fuentes y enlaces originales."
			},
			{
				pageId: "historiaCastillaLaMancha",
				imageId: "H149",
				label: "Castilla-La Mancha · 2025/26",
				title: "Los AOVEs manchegos más premiados de 2025/26",
				text: "25 referencias manchegas: podios, finalistas y aceites de las guías de premios, con fuentes y enlaces originales."
			}
		],
		read: "Leer publicación",
		guideCta: "Explorar la guía de premios",
		encuentrosCta: "Ver encuentros",
		guidesEyebrow: "Guías",
		herramientaLabel: "Herramienta",
		todoLabel: "Todo",
		categoriasLabel: "Filtrar por especialización",
		categorias: [
			{ id: "herramientas", nombre: "Herramientas" },
			{ id: "estandares", nombre: "Estándares" },
			{ id: "cata", nombre: "Cata y cocina" },
			{ id: "salud", nombre: "Salud" },
			{ id: "historia", nombre: "Historia" },
			{ id: "mercado", nombre: "Mercado" }
		],
		guidesTitle: "Para seguir aprendiendo",
		guidesText:
			"Recursos para consultar cuando quieras: premios, variedades, guías de cocina y laboratorio e historias locales.",
		premiosTitle: "Guía de premios 2025/26",
		premiosText:
			"Todas las listas, con buscador por país, variedad, premio y puntuación.",
		variedadesTitle: "Variedades de aceituna",
		variedadesText:
			"Las 24 variedades principales para AOVE, ordenadas por superficie destinada a aceite.",
		valenciaTitle: "Aceite de oliva virgen extra en Valencia",
		valenciaText:
			"Qué variedades se cultivan aquí y cómo reconocer un gourmet o premium antes de comprar.",
		etiquetasTitle: "La etiqueta sin mitos",
		etiquetasText:
			"Virgen extra, prensado en frío y primera presión: qué significan de verdad y qué mirar en 10 segundos.",
		controlesTitle: "Controles de almazara en llano",
		controlesText:
			"Acidez, peróxidos y cata explicados sin laboratorio, más tu mini-control en casa.",
		panelTitle: "Así trabaja un panel de cata",
		panelText:
			"8–12 catadores, copa a 28 °C y dos medianas: el método COI que decide si un aceite es virgen extra.",
		porcentajesTitle: "Los porcentajes de la aceituna",
		porcentajesText:
			"Humedad, grasa y rendimiento industrial: qué significa cada número y por qué el 22% del agricultor no es el 19,5% de la almazara.",
		maridajeTitle: "Maridaje por variedad",
		maridajeText:
			"Delicado, medio o intenso: busca tu plato o responde tres preguntas y mira qué perfil le va, con el porqué.",
		esmorzarTitle: "Esmorzar valenciano con AOVE",
		esmorzarText:
			"El ritual de media mañana desde el aceite: 6 bocatas clásicos y 3 propuestas nuevas.",
		saludTitle: "AOVE y salud: lo que dice la ciencia",
		saludText:
			"Lo autorizado, el PREDIMED sin maquillaje y por qué los fenoles mandan.",
		pielTitle: "Aceite de oliva y piel",
		pielText:
			"Lo que midió el ensayo de 2025, el riesgo del uso diario y cómo leer una crema de oliva sin humo.",
		andalusiTitle: "El aceite andalusí: palabras, regadío y luz",
		andalusiText:
			"Aceite, aceituna, almazara y candil vienen del árabe. Huertas, alquerías y candiles de barro en la Valencia andalusí.",
		dopsTitle: "Las DOPs e IGPs del AOVE en España",
		dopsText:
			"33 denominaciones y 3 IGP, el mapa por comunidades con las novedades de 2025-26 y cómo verificar un sello al comprar.",
		proveedoresTitle: "Proveedores de AOVE",
		proveedoresText:
			"Directorio B2B de 42 productores verificados por premios: filtra por territorio, variedad y certificación.",
		fritoTitle: "Freír sin miedo",
		fritoText:
			"El humo no manda: datos abiertos, qué aceite para cada fritura y cómo reutilizar.",
		romaTitle: "El aceite de los romanos",
		romaText:
			"Viveros, prensas de viga y ánforas: qué aceite consumían y qué no sabemos.",
		maquinaTitle: "La máquina italiana",
		maquinaText:
			"Pieralisi, Alfa Laval y GEA: quién hizo tu almazara y qué son dos o tres fases.",
		mundoTitle: "El aceite español en el mundo",
		mundoText:
			"Quién compra, la amenaza de EEUU, Túnez y rivales, emergentes y marca España.",
		precioTitle: "¿Por qué un AOVE cuesta 8 € y otro 30 €?",
		precioText:
			"Del árbol a la estantería: los seis eslabones del precio y cómo decidir cuándo pagar más merece la pena.",
		superintensivoTitle: "El olivar superintensivo y sus variedades",
		superintensivoText:
			"Tradicional, intensivo y seto: Sikitita, Lecciana, Arbosana y el mapa mundial, explicados para el comprador.",
		fisicaTitle: "La física del AOVE: por qué flota lento",
		fisicaText:
			"Una gota de agua cae en el aceite a 2 mm por minuto: densidad, viscosidad y centrifugación, explicadas para tu cocina.",
		fraudeTitle: "El fraude del AOVE: dónde se esconde",
		fraudeText:
			"Los controles de la UE, las operaciones policiales y los cinco escondites del aceite vendido como extra.",
		marcasTitle: "Mapa de marcas blancas del AOVE",
		marcasText:
			"Quién envasa el AOVE de Mercadona, Lidl, Día, Alcampo, Carrefour, Eroski y Consum, con fuentes fechadas.",
		genealogiaTitle: "El árbol genealógico del olivo",
		genealogiaText:
			"Las cuatro variedades fundadoras del Mediterráneo —y la historia valenciana de la farga— según la genética.",
		economiaTitle: "La economía del sector del aceite de oliva",
		economiaText:
			"Campaña 2026/27: precios en origen, balance de mercado, medidas regulatorias y escenarios, con fuentes oficiales contrastadas.",
		ctaTitle: "¿Tienes un aceite o un proyecto?",
		ctaText:
			"Si haces AOVE, lo vendes o quieres colaborar, puedo ayudarte a darle visibilidad y abrir mercado.",
		ctaContacto: "Hablemos"
	},
	en: {
		metaTitle: "EVOO publications — AOVE & Co",
		metaDescription:
			"Articles and guides on extra virgin olive oil: awards, varieties, producers and regions, with links to the original sources.",
		eyebrow: "Publications",
		h1: "Publications to learn more about olive oil",
		intro:
			"Articles and guides to better understand extra virgin olive oil: the awards, the varieties, the producers and the territories behind every bottle.",
		featured: {
			pageId: "historiaPalmares",
			label: "Data · 2025/26 campaign",
			title: "What an awards list doesn't tell you",
			text: "We cross-referenced 591 records from 8 lists: geography, categories and consensus that a single list doesn't show.",
			cta: "Read the analysis",
			stats: {
				records: "records",
				sources: "sources",
				producers: "producers"
			}
		},
		cards: [
			{
				pageId: "historiaEspana",
				imageId: "H181",
				label: "Spain · 2025/26",
				title: "The most awarded Spanish EVOOs of 2025/26",
				text: "A selection of 85 Spanish oils with podiums in ESAO, AOVE World Cup, EVOOLEUM and Mario Solinas, with original sources."
			},
			{
				pageId: "historiaCv",
				imageId: "H067",
				label: "Valencia Region · 2025/26",
				title: "The most awarded Valencian EVOOs of 2025/26",
				text: "A journey through 35 Valencian references: podiums, finalists and oils that appear in the award guides. With sources and original links."
			},
			{
				pageId: "historiaAndalucia",
				imageId: "H130",
				label: "Andalusia · 2025/26",
				title: "The most awarded Andalusian EVOOs of 2025/26",
				text: "87 Andalusian references: podiums, finalists and oils from the award guides, with sources and original links."
			},
			{
				pageId: "historiaCastillaLaMancha",
				imageId: "H149",
				label: "Castilla-La Mancha · 2025/26",
				title: "The most awarded Castilla-La Mancha EVOOs of 2025/26",
				text: "25 Castilla-La Mancha references: podiums, finalists and oils from the award guides, with sources and original links."
			}
		],
		read: "Read publication",
		guideCta: "Explore the awards guide",
		encuentrosCta: "See gatherings",
		guidesEyebrow: "Guides",
		herramientaLabel: "Tool",
		todoLabel: "All",
		categoriasLabel: "Filter by specialisation",
		categorias: [
			{ id: "herramientas", nombre: "Tools" },
			{ id: "estandares", nombre: "Standards" },
			{ id: "cata", nombre: "Tasting & kitchen" },
			{ id: "salud", nombre: "Health" },
			{ id: "historia", nombre: "History" },
			{ id: "mercado", nombre: "Market" }
		],
		guidesTitle: "Keep learning",
		guidesText:
			"Resources to come back to: awards, varieties, kitchen and lab guides, and local stories.",
		premiosTitle: "2025/26 awards guide",
		premiosText:
			"Every list, with search by country, variety, award and score.",
		variedadesTitle: "Olive varieties",
		variedadesText:
			"The 24 main varieties for EVOO, ordered by the area destined for oil.",
		valenciaTitle: "Extra virgin olive oil in Valencia",
		valenciaText:
			"Which varieties grow here and how to spot a gourmet or premium oil before buying.",
		etiquetasTitle: "Labels without myths",
		etiquetasText:
			"Extra virgin, cold pressed and first press: what they really mean and what to check in 10 seconds.",
		controlesTitle: "Mill controls, plainly",
		controlesText:
			"Acidity, peroxides and tasting with no lab coat, plus your mini-check at home.",
		panelTitle: "How a tasting panel works",
		panelText:
			"8–12 tasters, a glass at 28 °C and two medians: the IOC method that decides extra virgin.",
		porcentajesTitle: "Olive percentages",
		porcentajesText:
			"Moisture, fat and industrial yield: what each number means and why the farmer's 22% is not the mill's 19.5%.",
		maridajeTitle: "Pairing by variety",
		maridajeText:
			"Delicate, medium or intense: find your dish or answer three questions and see which profile suits it, and why.",
		esmorzarTitle: "Valencian esmorzar with EVOO",
		esmorzarText:
			"The mid-morning ritual through oil: 6 classic bocadillos and 3 new ideas.",
		saludTitle: "EVOO and health: what science says",
		saludText:
			"What is authorised, PREDIMED without makeup and why phenols rule.",
		pielTitle: "Olive oil and skin",
		pielText:
			"What the 2025 trial measured, the daily-use risk and how to read an olive cream without hype.",
		andalusiTitle: "Andalusi olive oil: words, irrigation and light",
		andalusiText:
			"Aceite, aceituna, almazara and candil come from Arabic. Huertas, alquerías and clay oil lamps in Andalusi Valencia.",
		dopsTitle: "Spain's olive oil PDOs & PGIs",
		dopsText:
			"33 designations and 3 PGIs, the map by region with the 2025-26 changes and how to verify a seal when buying.",
		proveedoresTitle: "EVOO suppliers",
		proveedoresText:
			"B2B directory of 42 award-verified producers: filter by territory, variety and certification.",
		fritoTitle: "Frying without fear",
		fritoText:
			"Smoke doesn't rule: open data, which oil for each fry and how to reuse.",
		romaTitle: "The Romans' oil",
		romaText:
			"Nurseries, beam presses and amphorae: what oil they consumed — and didn't.",
		maquinaTitle: "The Italian machine",
		maquinaText:
			"Pieralisi, Alfa Laval and GEA: who built your mill and what two or three phases mean.",
		mundoTitle: "Spanish oil in the world",
		mundoText:
			"Who buys, the US threat, Tunisia and rivals, emerging markets and Marca España.",
		precioTitle: "Why does one EVOO cost €8 and another €30?",
		precioText:
			"From the tree to the shelf: the six links of the price and how to decide when paying more is worth it.",
		superintensivoTitle: "Super high-density olive farming and its varieties",
		superintensivoText:
			"Traditional, intensive and hedgerow: Sikitita, Lecciana, Arbosana and the world map, explained for the buyer.",
		fisicaTitle: "The physics of EVOO: why oil floats slowly",
		fisicaText:
			"A water drop falls through oil at 2 mm per minute: density, viscosity and centrifugation, explained for your kitchen.",
		fraudeTitle: "EVOO fraud: where it hides",
		fraudeText:
			"EU controls, police operations and the five hiding places of oil sold as extra virgin — with official data.",
		marcasTitle: "Private-label EVOO map",
		marcasText:
			"Who bottles the EVOO of Mercadona, Lidl, Día, Alcampo, Carrefour, Eroski and Consum, with dated sources.",
		genealogiaTitle: "The olive family tree",
		genealogiaText:
			"The Mediterranean's four founding varieties —and the Valencian story of farga— according to genetics.",
		economiaTitle: "The olive oil sector economy",
		economiaText:
			"2026/27 campaign: origin prices, market balance, regulatory measures and scenarios, checked against official sources.",
		ctaTitle: "Do you have an oil or a project?",
		ctaText:
			"If you make EVOO, sell it or want to collaborate, I can help you gain visibility and open markets.",
		ctaContacto: "Let's talk"
	}
};

export interface HistoriaRegionContent {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	h1: string;
	lead: string;
	intro: string[];
	about: string;
	stats: {
		references: string;
		awarded: string;
		finalists: string;
		podiums: string;
	};
	methodologyTitle: string;
	methodology: string[];
	sourcesTitle: string;
	sources: {
		esao: string;
		awo: string;
		evooleum: string;
		mario: string;
	};
	sectionFirstTitle: string;
	sectionFirstText: string;
	sectionSecondTitle: string;
	sectionSecondText: string;
	sectionFinalistsTitle: string;
	sectionFinalistsText: string;
	sectionOthersTitle: string;
	sectionOthersText: string;
	sectionVarietiesTitle: string;
	sectionVarietiesText: string;
	sectionReadTitle: string;
	sectionReadText: string;
	faqTitle: string;
	faq: { q: string; a: string }[];
	ctaTitle: string;
	ctaText: string;
	guideCta: string;
	encuentrosCta: string;
	oliveCta: string;
	sourceLabel: string;
	updated: string;
	breadcrumbHome: string;
	breadcrumbHistorias: string;
	breadcrumbCurrent: string;
}

export const mejoresAovesCv: Record<Lang, HistoriaRegionContent> = {
	es: {
		metaTitle:
			"Mejores aceites de oliva de Valencia 2025/26 | AOVE & Co",
		metaDescription:
			"35 AOVEs de Valencia y la Comunitat (Valencia, Alicante y Castellón) en las listas de premios 2025/26: podios, finalistas y referencias, con enlaces a las fuentes originales.",
		eyebrow: "Publicaciones · Comunitat Valenciana",
		h1: "Los AOVEs valencianos más premiados de 2025/26",
		lead: "Una selección construida a partir de ESAO 2025/26 y AOVE World Cup 2026. 35 referencias valencianas, 19 con premio y 12 finalistas. Sin rankings inventados: cada ficha enlaza a su fuente original.",
		intro: [
			"La Comunitat Valenciana no es solo una tierra de paso del aceite. Es un territorio con variedades propias, cooperativas históricas y proyectos pequeños que están encontrando su sitio en los concursos internacionales.",
			"Esta página reúne los AOVEs valencianos que aparecen en dos de las listas de premios que hemos revisado para la campaña 2025/26. No es una lista oficial ni una cata propia: es una lectura ordenada de lo que dicen los premios, con enlaces a cada ficha para que puedas comprobarlo."
		],
		about: "Aceite de oliva virgen extra de la Comunitat Valenciana",
		stats: {
			references: "referencias valencianas",
			awarded: "con premio",
			finalists: "finalistas",
			podiums: "podios"
		},
		methodologyTitle: "Cómo se ha hecho esta selección",
		methodology: [
			"Hemos partido de las fichas de la Guía ESAO 2025/26 y del palmarés de AOVE World Cup 2026. De ahí hemos seleccionado las referencias cuya comunidad autónoma es la Comunitat Valenciana.",
			"ESAO publica la comunidad autónoma en su guía, lo que permite un corte territorial fiable. AOVE World Cup publica municipio y provincia; hemos traducido la provincia a comunidad autónoma. EVOOLEUM no se incluye porque su listado público solo indica país.",
			"La lista incluye podios, finalistas y también referencias que aparecen en la guía sin premio. Esas últimas no son “mejores” por premio: están para que el mapa valenciano sea completo. No hemos creado una puntuación propia.",
			"Las fuentes y enlaces originales están al final de cada ficha. Esta página es una recopilación independiente de AOVE & Co y no está vinculada a las entidades organizadoras."
		],
		sourcesTitle: "Fuentes",
		sources: {
			esao: "Guía ESAO 2025/26",
			awo: "AOVE World Cup 2026",
			evooleum: "EVOOLEUM 2026 (no usado para el corte territorial)",
			mario: "Mario Solinas 2026"
		},
		sectionFirstTitle: "Primeros puestos",
		sectionFirstText:
			"Campeones y primeros premios de ESAO y AOVE World Cup. Cuando un aceite aparece en varias categorías, mostramos todos sus premios en la misma ficha.",
		sectionSecondTitle: "Segundos y terceros",
		sectionSecondText: "El resto del podio valenciano en ESAO 2025/26.",
		sectionFinalistsTitle: "Finalistas",
		sectionFinalistsText:
			"Aceites que llegaron a la final en ESAO. En categorías con muchas muestras, estar en la final ya da una pista del nivel.",
		sectionOthersTitle: "Otras referencias valencianas",
		sectionOthersText:
			"Aceites que aparecen en la guía de ESAO pero no tienen premio registrado en estas listas. Los incluimos para que la fotografía territorial no se quede solo en el podio.",
		sectionVarietiesTitle: "Las variedades que aparecen",
		sectionVarietiesText:
			"Estas son las variedades que más se repiten en el corte. Algunas son claramente valencianas; otras son variedades internacionales que también se cultivan aquí. No todas las fichas publican variedad.",
		sectionReadTitle: "Cómo leer estos premios",
		sectionReadText:
			"Un premio no es una verdad absoluta. Depende de la cosecha, la categoría, el panel y las muestras presentadas. Úsalo como una pista, no como una etiqueta definitiva.",
		faqTitle: "Preguntas frecuentes",
		faq: [
			{
				q: "¿Cuál es el mejor AOVE de la Comunitat Valenciana?",
				a: "No hay uno solo. En este corte, los primeros puestos de ESAO 2025/26 son Magia de Penyagolosa Arbequina y Pobill Ecologics Arbequina; en AOVE World Cup 2026, Oli Oli Arroniz. Son premios de categorías distintas, no una liga única."
			},
			{
				q: "¿Qué variedades valencianas aparecen?",
				a: "Farga, Alfafarenca, Blanqueta, Villalonga, Canetera/Nana y Grossal, entre otras, junto a variedades más extendidas como Arbequina o Picual."
			},
			{
				q: "¿Por qué hay aceites sin premio?",
				a: "Porque están en la guía de ESAO pero no tienen premio registrado en estas listas. Los incluimos como contexto territorial, no como podio."
			},
			{
				q: "¿Por qué no aparece EVOOLEUM?",
				a: "Porque su listado público no publica comunidad autónoma; solo país. Para un corte territorial fiable necesitaríamos enriquecer esos datos."
			},
			{
				q: "¿Esta página es oficial?",
				a: "No. Es una recopilación independiente de AOVE & Co a partir de fuentes públicas. Cada ficha enlaza a su fuente original."
			}
		],
		ctaTitle: "Sigue explorando",
		ctaText:
			"La guía completa reúne todas las listas con buscador y filtros. Y si quieres probar los aceites en persona, te esperamos en los encuentros.",
		guideCta: "Explorar la guía de premios",
		encuentrosCta: "Ver encuentros",
		oliveCta: "Descubrir Oli va!",
		sourceLabel: "Fuente",
		updated: "Última actualización",
		breadcrumbHome: "Inicio",
		breadcrumbHistorias: "Publicaciones",
		breadcrumbCurrent: "Mejores AOVEs de la Comunitat Valenciana"
	},
	en: {
		metaTitle:
			"Best olive oil in Valencia 2025/26 | AOVE & Co",
		metaDescription:
			"35 EVOOs from Valencia and the Region (Valencia, Alicante and Castellón) in the 2025/26 awards: podiums, finalists and references, with links to the original sources.",
		eyebrow: "Publications · Valencia Region",
		h1: "The most awarded Valencian EVOOs of 2025/26",
		lead: "A selection built from ESAO 2025/26 and AOVE World Cup 2026. 35 Valencian references, 19 with an award and 12 finalists. No invented rankings: every card links to its original source.",
		intro: [
			"The Valencia Region is not just a stopover for olive oil. It is a territory with its own varieties, historic cooperatives and small projects that are finding their place in international competitions.",
			"This page gathers the Valencian EVOOs that appear in two of the award lists we reviewed for the 2025/26 season. It is not an official ranking or our own tasting: it is an ordered reading of what the awards say, with links to each source so you can check it."
		],
		about: "Extra virgin olive oil from the Valencia Region",
		stats: {
			references: "Valencian references",
			awarded: "with an award",
			finalists: "finalists",
			podiums: "podiums"
		},
		methodologyTitle: "How this selection was made",
		methodology: [
			"We started from the ESAO 2025/26 guide and the AOVE World Cup 2026 results. From there we selected the references whose region is the Valencia Region.",
			"ESAO publishes the region in its guide, which allows a reliable territorial cut. AOVE World Cup publishes the town and province; we translated the province into its region. EVOOLEUM is not included because its public list only shows country.",
			"The list includes podiums, finalists and also references that appear in the guide without an award. The latter are not “best” by award: they are there to complete the Valencian map. We have not created our own score.",
			"The original sources and links are at the end of each card. This page is an independent AOVE & Co compilation and is not linked to the organising bodies."
		],
		sourcesTitle: "Sources",
		sources: {
			esao: "ESAO Guide 2025/26",
			awo: "AOVE World Cup 2026",
			evooleum: "EVOOLEUM 2026 (not used for the territorial cut)",
			mario: "Mario Solinas 2026"
		},
		sectionFirstTitle: "First places",
		sectionFirstText:
			"Champions and first prizes from ESAO and AOVE World Cup. When an oil appears in several categories, we show all its awards on the same card.",
		sectionSecondTitle: "Second and third places",
		sectionSecondText: "The rest of the Valencian podium in ESAO 2025/26.",
		sectionFinalistsTitle: "Finalists",
		sectionFinalistsText:
			"Oils that reached the final in ESAO. In categories with many entries, reaching the final already says something about their level.",
		sectionOthersTitle: "Other Valencian references",
		sectionOthersText:
			"Oils that appear in the ESAO guide but have no award on record in these lists. We include them so the territorial picture is not limited to the podium.",
		sectionVarietiesTitle: "The varieties that appear",
		sectionVarietiesText:
			"These are the varieties that recur most in this cut. Some are clearly Valencian; others are international varieties also grown here. Not every card lists a variety.",
		sectionReadTitle: "How to read these awards",
		sectionReadText:
			"An award is not an absolute truth. It depends on the harvest, the category, the panel and the samples submitted. Use it as a clue, not a definitive label.",
		faqTitle: "Frequently asked questions",
		faq: [
			{
				q: "What is the best EVOO in the Valencia Region?",
				a: "There is no single one. In this cut, the first places in ESAO 2025/26 are Magia de Penyagolosa Arbequina and Pobill Ecologics Arbequina; in AOVE World Cup 2026, Oli Oli Arroniz. They are awards in different categories, not one single league."
			},
			{
				q: "Which Valencian varieties appear?",
				a: "Farga, Alfafarenca, Blanqueta, Villalonga, Canetera/Nana and Grossal, among others, alongside more widespread varieties such as Arbequina or Picual."
			},
			{
				q: "Why are there oils without an award?",
				a: "Because they are in the ESAO guide but have no award on record in these lists. We include them as territorial context, not as a podium."
			},
			{
				q: "Why is EVOOLEUM not included?",
				a: "Because its public list does not publish region, only country. A reliable territorial cut would require enriching that data."
			},
			{
				q: "Is this page official?",
				a: "No. It is an independent AOVE & Co compilation from public sources. Every card links to its original source."
			}
		],
		ctaTitle: "Keep exploring",
		ctaText:
			"The full guide brings all the lists together with search and filters. And if you want to taste the oils in person, join one of our gatherings.",
		guideCta: "Explore the awards guide",
		encuentrosCta: "See gatherings",
		oliveCta: "Discover Oli va!",
		sourceLabel: "Source",
		updated: "Last updated",
		breadcrumbHome: "Home",
		breadcrumbHistorias: "Publications",
		breadcrumbCurrent: "Best Valencian olive oils"
	}
};

export const mejoresAovesAndalucia: Record<Lang, HistoriaRegionContent> = {
	es: {
		metaTitle:
			"Mejores AOVEs de Andalucía 2025/26 | AOVE & Co",
		metaDescription:
			"87 AOVEs andaluces en premios 2025/26: podios y finalistas de ESAO, AOVE World Cup y Mario Solinas. Cada ficha enlaza a su fuente.",
		eyebrow: "Publicaciones · Andalucía",
		h1: "Los AOVEs andaluces más premiados de 2025/26",
		lead: "Una selección construida a partir de ESAO 2025/26 y AOVE World Cup 2026. 87 referencias andaluzas, 58 con premio y 27 finalistas. Sin rankings inventados: cada ficha enlaza a su fuente original.",
		intro: [
			"Andalucía es el corazón del olivar español: Picual, Hojiblanca, Picuda, arbequinas de sierra y cooperativas que llevan décadas haciendo aceite. También es el territorio con más presencia en las listas de premios.",
			"Esta página reúne los AOVEs andaluces que aparecen en varias de las listas de premios que hemos revisado para la campaña 2025/26. No es una lista oficial ni una cata propia: es una lectura ordenada de lo que dicen los premios, con enlaces a cada ficha para que puedas comprobarlo."
		],
		about: "Aceite de oliva virgen extra de Andalucía",
		stats: {
			references: "referencias andaluzas",
			awarded: "con premio",
			finalists: "finalistas",
			podiums: "podios"
		},
		methodologyTitle: "Cómo se ha hecho esta selección",
		methodology: [
			"Hemos partido de las fichas de la Guía ESAO 2025/26, el palmarés de AOVE World Cup 2026 y los premios Mario Solinas 2026. De ahí hemos seleccionado las referencias cuya comunidad autónoma es Andalucía.",
			"ESAO publica la comunidad autónoma en su guía, lo que permite un corte territorial fiable. AOVE World Cup publica municipio y provincia; hemos traducido la provincia a comunidad autónoma. EVOOLEUM no se incluye porque su listado público solo indica país.",
			"La lista incluye podios, finalistas y también referencias que aparecen en la guía sin premio. Esas últimas no son “mejores” por premio: están para que el mapa andaluz sea completo. No hemos creado una puntuación propia.",
			"Las fuentes y enlaces originales están al final de cada ficha. Esta página es una recopilación independiente de AOVE & Co y no está vinculada a las entidades organizadoras."
		],
		sourcesTitle: "Fuentes",
		sources: {
			esao: "Guía ESAO 2025/26",
			awo: "AOVE World Cup 2026",
			evooleum: "EVOOLEUM 2026 (no usado para el corte territorial)",
			mario: "Mario Solinas 2026"
		},
		sectionFirstTitle: "Primeros puestos",
		sectionFirstText:
			"Campeones y primeros premios de ESAO y AOVE World Cup. Cuando un aceite aparece en varias categorías o listas, mostramos todos sus premios en la misma ficha.",
		sectionSecondTitle: "Segundos y terceros",
		sectionSecondText: "El resto del podio andaluz en ESAO y AOVE World Cup.",
		sectionFinalistsTitle: "Finalistas",
		sectionFinalistsText:
			"Aceites que llegaron a la final en ESAO. En categorías con muchas muestras, estar en la final ya da una pista del nivel.",
		sectionOthersTitle: "Otras referencias andaluzas",
		sectionOthersText:
			"Aceites que aparecen en la guía de ESAO pero no tienen premio registrado en estas listas. Los incluimos para que la fotografía territorial no se quede solo en el podio.",
		sectionVarietiesTitle: "Las variedades que aparecen",
		sectionVarietiesText:
			"Picual y Hojiblanca dominan el corte, acompañadas de Arbequina, Picuda/Picudo, Manzanilla, Pajarero, Frantoio y Lechín, entre otras. No todas las fichas publican variedad.",
		sectionReadTitle: "Cómo leer estos premios",
		sectionReadText:
			"Un premio no es una verdad absoluta. Depende de la cosecha, la categoría, el panel y las muestras presentadas. Úsalo como una pista, no como una etiqueta definitiva.",
		faqTitle: "Preguntas frecuentes",
		faq: [
			{
				q: "¿Cuál es el mejor AOVE de Andalucía?",
				a: "No hay uno solo. En este corte aparecen primeros puestos como Señorío de Mesia Ecológico, Oro Bailén, Parqueoliva Serie Oro, Oleosubbética, Oro de Cánava, Supremo Royal o Casa de Abuelo, entre otros. Son premios de categorías distintas, no una liga única."
			},
			{
				q: "¿Qué variedades andaluzas aparecen?",
				a: "Picual, Hojiblanca, Picuda/Picudo, Arbequina, Manzanilla, Pajarero, Frantoio y Lechín, entre otras."
			},
			{
				q: "¿Por qué hay aceites sin premio?",
				a: "Porque están en la guía de ESAO pero no tienen premio registrado en estas listas. Los incluimos como contexto territorial, no como podio."
			},
			{
				q: "¿Por qué no aparece EVOOLEUM?",
				a: "Porque su listado público no publica comunidad autónoma; solo país. Para un corte territorial fiable necesitaríamos enriquecer esos datos."
			},
			{
				q: "¿Esta página es oficial?",
				a: "No. Es una recopilación independiente de AOVE & Co a partir de fuentes públicas. Cada ficha enlaza a su fuente original."
			}
		],
		ctaTitle: "Sigue explorando",
		ctaText:
			"La guía completa reúne todas las listas con buscador y filtros. Y si quieres probar los aceites en persona, te esperamos en los encuentros.",
		guideCta: "Explorar la guía de premios",
		encuentrosCta: "Ver encuentros",
		oliveCta: "Descubrir Oli va!",
		sourceLabel: "Fuente",
		updated: "Última actualización",
		breadcrumbHome: "Inicio",
		breadcrumbHistorias: "Publicaciones",
		breadcrumbCurrent: "Mejores AOVEs de Andalucía"
	},
	en: {
		metaTitle:
			"Best Andalusian olive oils 2025/26 | AOVE & Co",
		metaDescription:
			"87 Andalusian EVOOs from the 2025/26 awards: podiums, finalists and references from ESAO, AOVE World Cup and Mario Solinas, with links to the original sources.",
		eyebrow: "Publications · Andalusia",
		h1: "The most awarded Andalusian EVOOs of 2025/26",
		lead: "A selection built from ESAO 2025/26 and AOVE World Cup 2026. 87 Andalusian references, 58 with an award and 27 finalists. No invented rankings: every card links to its original source.",
		intro: [
			"Andalusia is the heart of Spanish olive growing: Picual, Hojiblanca, Picuda, mountain Arbequina and cooperatives that have been making oil for decades. It is also the region with the strongest presence in the award lists.",
			"This page gathers the Andalusian EVOOs that appear in several of the award lists we reviewed for the 2025/26 season. It is not an official ranking or our own tasting: it is an ordered reading of what the awards say, with links to each source so you can check it."
		],
		about: "Extra virgin olive oil from Andalusia",
		stats: {
			references: "Andalusian references",
			awarded: "with an award",
			finalists: "finalists",
			podiums: "podiums"
		},
		methodologyTitle: "How this selection was made",
		methodology: [
			"We started from the ESAO 2025/26 guide, the AOVE World Cup 2026 results and the Mario Solinas 2026 awards. From there we selected the references whose region is Andalusia.",
			"ESAO publishes the region in its guide, which allows a reliable territorial cut. AOVE World Cup publishes the town and province; we translated the province into its region. EVOOLEUM is not included because its public list only shows country.",
			"The list includes podiums, finalists and also references that appear in the guide without an award. The latter are not “best” by award: they are there to complete the Andalusian map. We have not created our own score.",
			"The original sources and links are at the end of each card. This page is an independent AOVE & Co compilation and is not linked to the organising bodies."
		],
		sourcesTitle: "Sources",
		sources: {
			esao: "ESAO Guide 2025/26",
			awo: "AOVE World Cup 2026",
			evooleum: "EVOOLEUM 2026 (not used for the territorial cut)",
			mario: "Mario Solinas 2026"
		},
		sectionFirstTitle: "First places",
		sectionFirstText:
			"Champions and first prizes from ESAO and AOVE World Cup. When an oil appears in several categories or lists, we show all its awards on the same card.",
		sectionSecondTitle: "Second and third places",
		sectionSecondText: "The rest of the Andalusian podium in ESAO and AOVE World Cup.",
		sectionFinalistsTitle: "Finalists",
		sectionFinalistsText:
			"Oils that reached the final in ESAO. In categories with many entries, reaching the final already says something about their level.",
		sectionOthersTitle: "Other Andalusian references",
		sectionOthersText:
			"Oils that appear in the ESAO guide but have no award on record in these lists. We include them so the territorial picture is not limited to the podium.",
		sectionVarietiesTitle: "The varieties that appear",
		sectionVarietiesText:
			"Picual and Hojiblanca dominate this cut, alongside Arbequina, Picuda/Picudo, Manzanilla, Pajarero, Frantoio and Lechín, among others. Not every card lists a variety.",
		sectionReadTitle: "How to read these awards",
		sectionReadText:
			"An award is not an absolute truth. It depends on the harvest, the category, the panel and the samples submitted. Use it as a clue, not a definitive label.",
		faqTitle: "Frequently asked questions",
		faq: [
			{
				q: "What is the best EVOO in Andalusia?",
				a: "There is no single one. In this cut, first places include Señorío de Mesia Ecológico, Oro Bailén, Parqueoliva Serie Oro, Oleosubbética, Oro de Cánava, Supremo Royal and Casa de Abuelo, among others. They are awards in different categories, not one single league."
			},
			{
				q: "Which Andalusian varieties appear?",
				a: "Picual, Hojiblanca, Picuda/Picudo, Arbequina, Manzanilla, Pajarero, Frantoio and Lechín, among others."
			},
			{
				q: "Why are there oils without an award?",
				a: "Because they are in the ESAO guide but have no award on record in these lists. We include them as territorial context, not as a podium."
			},
			{
				q: "Why is EVOOLEUM not included?",
				a: "Because its public list does not publish region, only country. A reliable territorial cut would require enriching that data."
			},
			{
				q: "Is this page official?",
				a: "No. It is an independent AOVE & Co compilation from public sources. Every card links to its original source."
			}
		],
		ctaTitle: "Keep exploring",
		ctaText:
			"The full guide brings all the lists together with search and filters. And if you want to taste the oils in person, join one of our gatherings.",
		guideCta: "Explore the awards guide",
		encuentrosCta: "See gatherings",
		oliveCta: "Discover Oli va!",
		sourceLabel: "Source",
		updated: "Last updated",
		breadcrumbHome: "Home",
		breadcrumbHistorias: "Publications",
		breadcrumbCurrent: "Best Andalusian olive oils"
	}
};

export interface HistoriaEspanaContent {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	h1: string;
	lead: string;
	intro: string[];
	about: string;
	stats: {
		selected: string;
		firsts: string;
		seconds: string;
		evoo: string;
	};
	methodologyTitle: string;
	methodology: string[];
	sourcesTitle: string;
	sources: {
		esao: string;
		awo: string;
		evooleum: string;
		mario: string;
	};
	sectionFirstTitle: string;
	sectionFirstText: string;
	sectionSecondTitle: string;
	sectionSecondText: string;
	sectionEvooTitle: string;
	sectionEvooText: string;
	sectionGalleryTitle: string;
	sectionGalleryText: string;
	sectionVarietiesTitle: string;
	sectionVarietiesText: string;
	sectionReadTitle: string;
	sectionReadText: string;
	faqTitle: string;
	faq: { q: string; a: string }[];
	ctaTitle: string;
	ctaText: string;
	guideCta: string;
	encuentrosCta: string;
	oliveCta: string;
	sourceLabel: string;
	updated: string;
	breadcrumbHome: string;
	breadcrumbHistorias: string;
	breadcrumbCurrent: string;
}

export const mejoresAovesEspana: Record<Lang, HistoriaEspanaContent> = {
	es: {
		metaTitle:
			"Los AOVEs más premiados de España 2025/26 | AOVE & Co",
		metaDescription:
			"Una selección de 85 aceites españoles con podios en ESAO, AOVE World Cup y premios EVOOLEUM y Mario Solinas 2026, con enlaces a las fuentes originales.",
		eyebrow: "Publicaciones · España",
		h1: "Los AOVEs más premiados de España en 2025/26",
		lead: "Una selección de 85 aceites españoles con al menos un podio en ESAO o AOVE World Cup, o un premio de categoría en EVOOLEUM 2026. Sin rankings inventados: cada ficha enlaza a su fuente original.",
		intro: [
			"España es el mayor productor mundial de aceite de oliva y también uno de los territorios con más presencia en los concursos internacionales. Picual, Hojiblanca, Cornicabra, Arbequina, Picuda, Farga… la diversidad es enorme.",
			"La selección principal reúne los 78 aceites que han ganado algo en las listas que hemos revisado. Debajo hemos añadido un archivo visual con el resto de botellas que tienen imagen, para que el mapa español quede lo más completo posible. Si quieres buscar y filtrar todas las listas, está la guía."
		],
		about: "Aceite de oliva virgen extra de España",
		stats: {
			selected: "aceites seleccionados",
			firsts: "primeros puestos",
			seconds: "segundos y terceros",
			evoo: "premios EVOOLEUM"
		},
		methodologyTitle: "Cómo se ha hecho esta selección",
		methodology: [
			"Hemos partido de la Guía ESAO 2025/26, el palmarés de AOVE World Cup 2026, los premios de EVOOLEUM 2026 y los premios Mario Solinas 2026. Hemos agrupado las fichas que representan el mismo aceite para no duplicarlo.",
			"Criterio de selección: aceites españoles con al menos un primer, segundo o tercer puesto en ESAO o AOVE World Cup, o con un premio de categoría o Top10 en EVOOLEUM 2026. No incluimos finalistas ni aceites que solo aparecen en el TOP100 sin premio de categoría.",
			"No hemos creado una puntuación única ni un ranking absoluto: un primer premio en una categoría territorial no es comparable con un TOP10 internacional. La página agrupa por tipo de reconocimiento.",
			"Cada ficha enlaza a su fuente original. Es una recopilación independiente de AOVE & Co, no una página oficial."
		],
		sourcesTitle: "Fuentes",
		sources: {
			esao: "Guía ESAO 2025/26",
			awo: "AOVE World Cup 2026",
			evooleum: "EVOOLEUM 2026",
			mario: "Mario Solinas 2026"
		},
		sectionFirstTitle: "Primeros puestos",
		sectionFirstText:
			"Campeones y primeros premios de ESAO y AOVE World Cup. Si un aceite aparece en varias listas, mostramos todos sus premios en la misma ficha.",
		sectionSecondTitle: "Segundos y terceros",
		sectionSecondText: "El resto del podio español en ESAO y AOVE World Cup.",
		sectionEvooTitle: "Premios EVOOLEUM",
		sectionEvooText:
			"Aceites que han recibido un Top10 o un premio de categoría en EVOOLEUM 2026 y no aparecen ya en el podio de ESAO o AOVE World Cup.",
		sectionGalleryTitle: "Todas las botellas con imagen",
		sectionGalleryText:
			"El resto de aceites españoles de las listas que tienen fotografía local. No es una selección de premios: es el archivo visual completo para que puedas poner cara a más botellas.",
		sectionVarietiesTitle: "Las variedades que aparecen",
		sectionVarietiesText:
			"Picual, Hojiblanca, Cornicabra, Arbequina, Picuda, Farga, Manzanilla… la selección recorre buena parte del mapa varietal español. No todas las fichas publican variedad.",
		sectionReadTitle: "Cómo leer estos premios",
		sectionReadText:
			"Un premio no es una verdad absoluta. Depende de la cosecha, la categoría, el panel y las muestras presentadas. Úsalo como una pista, no como una etiqueta definitiva.",
		faqTitle: "Preguntas frecuentes",
		faq: [
			{
				q: "¿Cuál es el mejor AOVE de España?",
				a: "No hay uno solo. En esta selección aparecen primeros puestos como Señorío de Mesia Ecológico, Oro Bailén, Oli d'Oliva Arbequina 100%, Parqueoliva Serie Oro, Oleosubbética, Magia de Penyagolosa u Oli Oli Arroniz, entre otros. Son premios de categorías distintas."
			},
			{
				q: "¿Están todos los aceites españoles de la guía?",
				a: "La página incluye los 85 premiados en la selección principal y 168 botellas más con imagen en el archivo visual. Los aceites sin foto y el resto de listas están en la guía completa con buscador y filtros."
			},
			{
				q: "¿Qué variedades aparecen?",
				a: "Picual, Hojiblanca, Cornicabra, Arbequina, Picuda, Farga, Manzanilla, Pajarero, Frantoio, Verdial y otras variedades presentes en el mapa español."
			},
			{
				q: "¿Por qué no aparece el TOP100 completo de EVOOLEUM?",
				a: "Porque el TOP100 es una selección de calidad, no un premio de categoría. En esta página incluimos solo los aceites con Top10 o premio de categoría EVOOLEUM; el resto está en la guía."
			},
			{
				q: "¿Esta página es oficial?",
				a: "No. Es una recopilación independiente de AOVE & Co a partir de fuentes públicas. Cada ficha enlaza a su fuente original."
			}
		],
		ctaTitle: "Sigue explorando",
		ctaText:
			"La guía completa reúne todas las listas con buscador y filtros. Y si quieres probar los aceites en persona, te esperamos en los encuentros.",
		guideCta: "Explorar la guía de premios",
		encuentrosCta: "Ver encuentros",
		oliveCta: "Descubrir Oli va!",
		sourceLabel: "Fuente",
		updated: "Última actualización",
		breadcrumbHome: "Inicio",
		breadcrumbHistorias: "Publicaciones",
		breadcrumbCurrent: "AOVEs más premiados de España"
	},
	en: {
		metaTitle: "The most awarded Spanish EVOOs 2025/26 | AOVE & Co",
		metaDescription:
			"A selection of 85 Spanish oils with podiums in ESAO, AOVE World Cup and EVOOLEUM and Mario Solinas 2026 awards, with links to the original sources.",
		eyebrow: "Publications · Spain",
		h1: "The most awarded Spanish EVOOs of 2025/26",
		lead: "A selection of 85 Spanish oils with at least one podium in ESAO or AOVE World Cup, or a category award in EVOOLEUM 2026. No invented rankings: every card links to its original source.",
		intro: [
			"Spain is the world's largest olive oil producer and one of the territories with the strongest presence in international competitions. Picual, Hojiblanca, Cornicabra, Arbequina, Picuda, Farga… the diversity is enormous.",
			"The main selection brings together the 78 oils that won something in the lists we reviewed. Below it, we have added a visual archive with the rest of the bottles that have an image, so the Spanish map is as complete as possible. If you want to search and filter every list, the guide is the place."
		],
		about: "Extra virgin olive oil from Spain",
		stats: {
			selected: "selected oils",
			firsts: "first places",
			seconds: "second and third places",
			evoo: "EVOOLEUM awards"
		},
		methodologyTitle: "How this selection was made",
		methodology: [
			"We started from the ESAO 2025/26 guide, the AOVE World Cup 2026 results, the EVOOLEUM 2026 awards and the Mario Solinas 2026 awards. We grouped entries that represent the same oil to avoid duplicates.",
			"Selection criteria: Spanish oils with at least a first, second or third place in ESAO or AOVE World Cup, or a category award or Top10 in EVOOLEUM 2026. We do not include finalists or oils that only appear in the TOP100 without a category award.",
			"We have not created a single score or an absolute ranking: a first prize in a regional category is not comparable to an international Top10. The page groups entries by type of recognition.",
			"Every card links to its original source. This is an independent AOVE & Co compilation, not an official page."
		],
		sourcesTitle: "Sources",
		sources: {
			esao: "ESAO Guide 2025/26",
			awo: "AOVE World Cup 2026",
			evooleum: "EVOOLEUM 2026",
			mario: "Mario Solinas 2026"
		},
		sectionFirstTitle: "First places",
		sectionFirstText:
			"Champions and first prizes from ESAO and AOVE World Cup. When an oil appears in several lists, we show all its awards on the same card.",
		sectionSecondTitle: "Second and third places",
		sectionSecondText: "The rest of the Spanish podium in ESAO and AOVE World Cup.",
		sectionEvooTitle: "EVOOLEUM awards",
		sectionEvooText:
			"Oils that received a Top10 or a category award in EVOOLEUM 2026 and do not already appear in the ESAO or AOVE World Cup podium.",
		sectionGalleryTitle: "Every bottle with an image",
		sectionGalleryText:
			"The rest of the Spanish oils from the lists that have a local photo. This is not an award selection: it is the complete visual archive so you can put a face to more bottles.",
		sectionVarietiesTitle: "The varieties that appear",
		sectionVarietiesText:
			"Picual, Hojiblanca, Cornicabra, Arbequina, Picuda, Farga, Manzanilla… the selection covers a good part of the Spanish varietal map. Not every card lists a variety.",
		sectionReadTitle: "How to read these awards",
		sectionReadText:
			"An award is not an absolute truth. It depends on the harvest, the category, the panel and the samples submitted. Use it as a clue, not a definitive label.",
		faqTitle: "Frequently asked questions",
		faq: [
			{
				q: "What is the best EVOO in Spain?",
				a: "There is no single one. In this selection, first places include Señorío de Mesia Ecológico, Oro Bailén, Oli d'Oliva Arbequina 100%, Parqueoliva Serie Oro, Oleosubbética, Magia de Penyagolosa and Oli Oli Arroniz, among others. They are awards in different categories."
			},
			{
				q: "Are all Spanish oils from the guide included?",
				a: "The page includes the 85 awarded oils in the main selection and 168 more bottles with an image in the visual archive. Oils without a photo and the rest of the lists are in the full guide with search and filters."
			},
			{
				q: "Which varieties appear?",
				a: "Picual, Hojiblanca, Cornicabra, Arbequina, Picuda, Farga, Manzanilla, Pajarero, Frantoio, Verdial and other varieties from the Spanish map."
			},
			{
				q: "Why is the full EVOOLEUM TOP100 not included?",
				a: "Because the TOP100 is a quality selection, not a category award. Here we include only oils with an EVOOLEUM Top10 or category award; the rest are in the guide."
			},
			{
				q: "Is this page official?",
				a: "No. It is an independent AOVE & Co compilation from public sources. Every card links to its original source."
			}
		],
		ctaTitle: "Keep exploring",
		ctaText:
			"The full guide brings all the lists together with search and filters. And if you want to taste the oils in person, join one of our gatherings.",
		guideCta: "Explore the awards guide",
		encuentrosCta: "See gatherings",
		oliveCta: "Discover Oli va!",
		sourceLabel: "Source",
		updated: "Last updated",
		breadcrumbHome: "Home",
		breadcrumbHistorias: "Publications",
		breadcrumbCurrent: "Most awarded Spanish EVOOs"
	}
};

export const mejoresAovesCastillaLaMancha: Record<
	Lang,
	HistoriaRegionContent
> = {
	es: {
		metaTitle:
			"AOVEs premiados de Castilla-La Mancha 2025/26 | AOVE & Co",
		metaDescription:
			"25 AOVEs de Castilla-La Mancha en premios 2025/26: podios, finalistas y referencias de ESAO, AOVE World Cup y Mario Solinas, con enlaces a las fuentes.",
		eyebrow: "Publicaciones · Castilla-La Mancha",
		h1: "Los AOVEs manchegos más premiados de 2025/26",
		lead: "Una selección construida a partir de ESAO 2025/26, AOVE World Cup 2026 y Mario Solinas 2026. 25 referencias manchegas, 21 con premio y 10 finalistas. Sin rankings inventados: cada ficha enlaza a su fuente original.",
		intro: [
			"Castilla-La Mancha es una de las grandes despensas del olivar español: Cornicabra, Picual, Arbequina, Hojiblanca y una tradición de cooperativas y almazaras que ha sabido adaptarse a los concursos internacionales.",
			"Esta página reúne los AOVEs manchegos que aparecen en varias de las listas de premios que hemos revisado para la campaña 2025/26. No es una lista oficial ni una cata propia: es una lectura ordenada de lo que dicen los premios, con enlaces a cada ficha para que puedas comprobarlo."
		],
		about: "Aceite de oliva virgen extra de Castilla-La Mancha",
		stats: {
			references: "referencias manchegas",
			awarded: "con premio",
			finalists: "finalistas",
			podiums: "podios"
		},
		methodologyTitle: "Cómo se ha hecho esta selección",
		methodology: [
			"Hemos partido de las fichas de la Guía ESAO 2025/26, el palmarés de AOVE World Cup 2026 y los premios Mario Solinas 2026. De ahí hemos seleccionado las referencias cuya comunidad autónoma es Castilla-La Mancha.",
			"ESAO publica la comunidad autónoma en su guía, lo que permite un corte territorial fiable. AOVE World Cup publica municipio y provincia; hemos traducido la provincia a comunidad autónoma. EVOOLEUM no se incluye porque su listado público solo indica país.",
			"La lista incluye podios, finalistas y también referencias que aparecen en la guía sin premio. Esas últimas no son “mejores” por premio: están para que el mapa manchego sea completo. No hemos creado una puntuación propia.",
			"Las fuentes y enlaces originales están al final de cada ficha. Esta página es una recopilación independiente de AOVE & Co y no está vinculada a las entidades organizadoras."
		],
		sourcesTitle: "Fuentes",
		sources: {
			esao: "Guía ESAO 2025/26",
			awo: "AOVE World Cup 2026",
			evooleum: "EVOOLEUM 2026 (no usado para el corte territorial)",
			mario: "Mario Solinas 2026"
		},
		sectionFirstTitle: "Primeros puestos",
		sectionFirstText:
			"Campeones y primeros premios de ESAO y AOVE World Cup. Cuando un aceite aparece en varias listas o categorías, mostramos todos sus premios en la misma ficha.",
		sectionSecondTitle: "Segundos y terceros",
		sectionSecondText:
			"El resto del podio manchego en ESAO, AOVE World Cup y Mario Solinas.",
		sectionFinalistsTitle: "Finalistas",
		sectionFinalistsText:
			"Aceites que llegaron a la final en ESAO o Mario Solinas. En categorías con muchas muestras, estar en la final ya da una pista del nivel.",
		sectionOthersTitle: "Otras referencias manchegas",
		sectionOthersText:
			"Aceites que aparecen en la guía de ESAO pero no tienen premio registrado en estas listas. Los incluimos para que la fotografía territorial no se quede solo en el podio.",
		sectionVarietiesTitle: "Las variedades que aparecen",
		sectionVarietiesText:
			"Cornicabra, Picual, Arbequina, Hojiblanca y Sikitita, entre otras. No todas las fichas publican variedad.",
		sectionReadTitle: "Cómo leer estos premios",
		sectionReadText:
			"Un premio no es una verdad absoluta. Depende de la cosecha, la categoría, el panel y las muestras presentadas. Úsalo como una pista, no como una etiqueta definitiva.",
		faqTitle: "Preguntas frecuentes",
		faq: [
			{
				q: "¿Cuál es el mejor AOVE de Castilla-La Mancha?",
				a: "No hay uno solo. En este corte aparecen primeros puestos como Oleo Pepillo 100% Sikitita, Valdenvero Hojiblanco y Dehesa de Almodóvar, entre otros. Son premios de categorías distintas, no una liga única."
			},
			{
				q: "¿Qué variedades manchegas aparecen?",
				a: "Cornicabra, Picual, Arbequina, Hojiblanca y Sikitita, entre otras."
			},
			{
				q: "¿Por qué hay aceites sin premio?",
				a: "Porque están en la guía de ESAO pero no tienen premio registrado en estas listas. Los incluimos como contexto territorial, no como podio."
			},
			{
				q: "¿Por qué no aparece EVOOLEUM?",
				a: "Porque su listado público no publica comunidad autónoma; solo país. Para un corte territorial fiable necesitaríamos enriquecer esos datos."
			},
			{
				q: "¿Esta página es oficial?",
				a: "No. Es una recopilación independiente de AOVE & Co a partir de fuentes públicas. Cada ficha enlaza a su fuente original."
			}
		],
		ctaTitle: "Sigue explorando",
		ctaText:
			"La guía completa reúne todas las listas con buscador y filtros. Y si quieres probar los aceites en persona, te esperamos en los encuentros.",
		guideCta: "Explorar la guía de premios",
		encuentrosCta: "Ver encuentros",
		oliveCta: "Descubrir Oli va!",
		sourceLabel: "Fuente",
		updated: "Última actualización",
		breadcrumbHome: "Inicio",
		breadcrumbHistorias: "Publicaciones",
		breadcrumbCurrent: "Mejores AOVEs de Castilla-La Mancha"
	},
	en: {
		metaTitle:
			"Best Castilla-La Mancha EVOOs 2025/26 | AOVE & Co",
		metaDescription:
			"25 Castilla-La Mancha EVOOs in the 2025/26 awards: podiums, finalists and entries from ESAO, AOVE World Cup and Mario Solinas, with source links.",
		eyebrow: "Publications · Castilla-La Mancha",
		h1: "The most awarded Castilla-La Mancha EVOOs of 2025/26",
		lead: "A selection built from ESAO 2025/26, AOVE World Cup 2026 and Mario Solinas 2026. 25 Castilla-La Mancha references, 21 with an award and 10 finalists. No invented rankings: every card links to its original source.",
		intro: [
			"Castilla-La Mancha is one of Spain's great olive-growing regions: Cornicabra, Picual, Arbequina, Hojiblanca and a tradition of cooperatives and mills that has adapted to international competitions.",
			"This page gathers the Castilla-La Mancha EVOOs that appear in several of the award lists we reviewed for the 2025/26 season. It is not an official ranking or our own tasting: it is an ordered reading of what the awards say, with links to each source so you can check it."
		],
		about: "Extra virgin olive oil from Castilla-La Mancha",
		stats: {
			references: "Castilla-La Mancha references",
			awarded: "with an award",
			finalists: "finalists",
			podiums: "podiums"
		},
		methodologyTitle: "How this selection was made",
		methodology: [
			"We started from the ESAO 2025/26 guide, the AOVE World Cup 2026 results and the Mario Solinas 2026 awards. From there we selected the references whose region is Castilla-La Mancha.",
			"ESAO publishes the region in its guide, which allows a reliable territorial cut. AOVE World Cup publishes the town and province; we translated the province into its region. EVOOLEUM is not included because its public list only shows country.",
			"The list includes podiums, finalists and also references that appear in the guide without an award. The latter are not “best” by award: they are there to complete the Castilla-La Mancha map. We have not created our own score.",
			"The original sources and links are at the end of each card. This page is an independent AOVE & Co compilation and is not linked to the organising bodies."
		],
		sourcesTitle: "Sources",
		sources: {
			esao: "ESAO Guide 2025/26",
			awo: "AOVE World Cup 2026",
			evooleum: "EVOOLEUM 2026 (not used for the territorial cut)",
			mario: "Mario Solinas 2026"
		},
		sectionFirstTitle: "First places",
		sectionFirstText:
			"Champions and first prizes from ESAO and AOVE World Cup. When an oil appears in several lists or categories, we show all its awards on the same card.",
		sectionSecondTitle: "Second and third places",
		sectionSecondText:
			"The rest of the Castilla-La Mancha podium in ESAO, AOVE World Cup and Mario Solinas.",
		sectionFinalistsTitle: "Finalists",
		sectionFinalistsText:
			"Oils that reached the final in ESAO or Mario Solinas. In categories with many entries, reaching the final already says something about their level.",
		sectionOthersTitle: "Other Castilla-La Mancha references",
		sectionOthersText:
			"Oils that appear in the ESAO guide but have no award on record in these lists. We include them so the territorial picture is not limited to the podium.",
		sectionVarietiesTitle: "The varieties that appear",
		sectionVarietiesText:
			"Cornicabra, Picual, Arbequina, Hojiblanca and Sikitita, among others. Not every card lists a variety.",
		sectionReadTitle: "How to read these awards",
		sectionReadText:
			"An award is not an absolute truth. It depends on the harvest, the category, the panel and the samples submitted. Use it as a clue, not a definitive label.",
		faqTitle: "Frequently asked questions",
		faq: [
			{
				q: "What is the best EVOO in Castilla-La Mancha?",
				a: "There is no single one. In this cut, first places include Oleo Pepillo 100% Sikitita, Valdenvero Hojiblanco and Dehesa de Almodóvar, among others. They are awards in different categories, not one single league."
			},
			{
				q: "Which Castilla-La Mancha varieties appear?",
				a: "Cornicabra, Picual, Arbequina, Hojiblanca and Sikitita, among others."
			},
			{
				q: "Why are there oils without an award?",
				a: "Because they are in the ESAO guide but have no award on record in these lists. We include them as territorial context, not as a podium."
			},
			{
				q: "Why is EVOOLEUM not included?",
				a: "Because its public list does not publish region, only country. A reliable territorial cut would require enriching that data."
			},
			{
				q: "Is this page official?",
				a: "No. It is an independent AOVE & Co compilation from public sources. Every card links to its original source."
			}
		],
		ctaTitle: "Keep exploring",
		ctaText:
			"The full guide brings all the lists together with search and filters. And if you want to taste the oils in person, join one of our gatherings.",
		guideCta: "Explore the awards guide",
		encuentrosCta: "See gatherings",
		oliveCta: "Discover Oli va!",
		sourceLabel: "Source",
		updated: "Last updated",
		breadcrumbHome: "Home",
		breadcrumbHistorias: "Publications",
		breadcrumbCurrent: "Best Castilla-La Mancha olive oils"
	}
};
