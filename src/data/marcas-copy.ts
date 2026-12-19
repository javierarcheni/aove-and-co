import type { Lang } from "../i18n/config";

export interface FilaMapa {
	ref: string;
	envasador: string;
}

export interface CadenaMapa {
	cadena: string;
	marca: string;
	fuente: string;
	filas: FilaMapa[];
	notas: string[];
}

export interface MarcasCopy {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	badge: string;
	h1Lead: string;
	h1Highlight: string;
	lead: string;
	heroNote: string;
	intro: string[];
	hallazgos: { title: string; text: string }[];
	cadenasTitle: string;
	cadenas: CadenaMapa[];
	cruzadaTitle: string;
	cruzadaIntro: string;
	cruzada: { grupo: string; cadenas: string; perfil: string }[];
	cruzadaCallout: string;
	origen: {
		eyebrow: string;
		title: string;
		p1: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	comprador: {
		eyebrow: string;
		title: string;
		intro: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	ctaTitle: string;
	ctaText: string;
	ctaFraude: string;
	ctaProveedores: string;
	ctaContacto: string;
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

export const marcasCopy: Record<Lang, MarcasCopy> = {
	es: {
		metaTitle: "Mapa de marcas blancas del AOVE: quién envasa qué | AOVE & Co",
		metaDescription:
			"Quién fabrica y envasa el aceite de oliva de las marcas blancas de la distribución española — Mercadona, Lidl, Aldi, Día, Alcampo, Carrefour, Eroski, Consum — con fuentes fechadas y el origen declarado en etiqueta.",
		eyebrow: "Herramienta · Marcas blancas",
		badge: "Herramienta · El mapa del envasado",
		h1Lead: "Marcas blancas del AOVE:",
		h1Highlight: "quién firma tu botella.",
		lead:
			"El AOVE de marca blanca lo firma un oligopolio de envasadores — cooperativas premiadas junto a gigantes industriales — cuyos contratos rotan cada campaña. Este mapa los documenta cadena por cadena, con fuentes fechadas, el origen declarado en etiqueta y las reglas para leerlo. Versión 1 · campaña 2026.",
		heroNote:
			"Datos de etiquetas, registros públicos y prensa sectorial fechada. Ninguna entrada califica a las empresas: documenta. Las razones sociales se citan por su papel de envasadores declarados. Próxima revisión: campaña 2027 (la rotación de contratos se anuncia en enero).",
		intro: [
			"¿Quién fabrica el aceite de tu marca blanca? Es la pregunta que ninguna cadena responde por iniciativa propia — y que esta página contesta cadena por cadena con fuentes fechadas. La regla del proyecto: solo datos verificables — la etiqueta como dato primario (envasado por, origen declarado), registros públicos y prensa sectorial documentada.",
			"El resultado tiene matices que desmontan mitos: las marcas blancas del AOVE español no las fabrica la sombra — las firma la élite envasadora del país, y varios de sus proveedores son cooperativas multipremiadas. También tiene su parte incómoda: los mismos nombres se repiten entre cadenas rivales, y el origen extranjero ya está dentro de varios lineales, camuflado en fórmulas legales."
		],
		hallazgos: [
			{
				title: "La élite firma la marca blanca",
				text: "La lista de Mercadona 2026 incluye a Oleoestepa (6.500 agricultores), Oro Bailén (multipremiado internacional) y Almazaras de la Subbética (productora del AOVE más premiado de 2025). El miedo de que la marca blanca sea «la peor» tiene matices que los datos desmontan."
			},
			{
				title: "Un oligopolio con caras distintas",
				text: "Sovena envasa para Mercadona, Lidl y Día. Acesur para Mercadona, Lidl, Día y Eroski. Maeva para cuatro cadenas. El lineal de marca blanca es un mercado de pocos envasadores con etiquetas distintas en cada supermercado."
			},
			{
				title: "Solo una cadena lo publica",
				text: "Mercadona es la única que publica su lista de proveedores y sus auditorías de trazabilidad. Las demás cadenas dependen del trabajo de campo de terceros — y esa diferencia, en sí misma, es información."
			}
		],
		cadenasTitle: "El mapa, cadena por cadena",
		cadenas: [
			{
				cadena: "Mercadona",
				marca: "Hacendado",
				fuente: "Mercadona (comunicados oficiales) · Olimerca y Las Provincias (enero–febrero 2026) · campaña 2026",
				filas: [
					{ ref: "AOVE en PET", envasador: "Jaencoop (Villanueva del Arzobispo, Jaén) · Dcoop (Málaga) · Almazaras de la Subbética (Córdoba) · Sovena (Brenes, Sevilla)" },
					{ ref: "AOVE Selección / Gran Selección Cooperativa (cristal 750 ml)", envasador: "Oleoestepa (Estepa, Sevilla) — cooperativa de ~6.500 agricultores" },
					{ ref: "Aceite de oliva virgen", envasador: "Jaencoop (Olivar de Segura, Sierra de Cazorla) · Sovena" },
					{ ref: "Aceites de oliva suave e intenso", envasador: "Dcoop · Sovena" },
					{ ref: "AOVE en spray", envasador: "Aceites Maeva (Escúzar, Granada)" },
					{ ref: "Casa Juncal — la única marca de fabricante de su lineal", envasador: "Oro Bailén Galgón 2005 (Villanueva de la Reina, Jaén)" }
				],
				notas: [
					"Es la única cadena que publica su lista de proveedores y sus auditorías de trazabilidad: DNV-GL (2015) y Neoris (2016) certificaron el origen 100 % español del Hacendado, con 72 cooperativas y 84 almazaras proveedoras."
				]
			},
			{
				cadena: "Lidl",
				marca: "Olisone · Deluxe · Vita D'or",
				fuente: "Alimarket Marca Privada (trabajo de campo, nov. 2026) · HuffPost (2023) · AS (2024) · campañas 2025–26",
				filas: [
					{ ref: "Olisone garrafa 3 L y PET 1 L", envasador: "Coosur (grupo Acesur, Jaén) · Sovena" },
					{ ref: "Olisone arbequina, picual, hojiblanca y BIO (cristal)", envasador: "Cexac (Plasencia y Alcolea), del grupo Migasa" },
					{ ref: "Olisone Selección de Almazara y gama Deluxe (monovarietales + Olivar Tradicional)", envasador: "Mueloliva y Minerva (Priego de Córdoba), del grupo Migasa" },
					{ ref: "Sprays condimentados; spray de AOVE", envasador: "Migasa · Acesur" }
				],
				notas: [
					"Sus marcas propias concentran el 82 % de las ventas en la categoría.",
					"La OCU calificó en su día sus formatos PET y cristal como «virgen» y no «extra» — degradación documentada, no fraude."
				]
			},
			{
				cadena: "Aldi",
				marca: "Pleno Sabor (antes Olearia) · Gutbio · Bellasan",
				fuente: "Alimarket Marca Privada (nov. 2026) · HuffPost (2023) · Almaceite (2016) · campañas 2025–26",
				filas: [
					{ ref: "Surtido de mayor rotación (oliva suave e intenso, garrafa 5 L)", envasador: "Urzante (Navarra)" },
					{ ref: "Envases en cristal", envasador: "Migasa" },
					{ ref: "Spray de AOVE", envasador: "Aceites Maeva (Granada)" },
					{ ref: "Histórico: AOVE Olearia, spray y Special primera cosecha", envasador: "Mueloliva y Minerva (grupo Migasa) · Maeva en las monovarietales y BIO" }
				],
				notas: [
					"En 2026 cambió su marca de aceites de Olearia a Pleno Sabor (para España y Portugal). 13 de 16 referencias son marca propia: ~85 % de ventas en la categoría."
				]
			},
			{
				cadena: "Día",
				marca: "La Almazara del Olivar · Diasol",
				fuente: "Alimarket Marca Privada (nov. 2026) · El Español (2020) · AS (2024) · campañas 2023–26",
				filas: [
					{ ref: "Todas las referencias de oliva", envasador: "F.J. Sánchez Sucesores" },
					{ ref: "Girasol (1 y 5 L) · spray", envasador: "Urzante · Acesur" },
					{ ref: "Histórico: AOVE 1 L y afrutado (cristal 750 ml) · garrafa 5 L", envasador: "Acesur · Sovena · Mueloliva (alternado)" }
				],
				notas: [
					"El caso singular: sus marcas propias son solo el 35,5 % de su oferta en aceites — la cadena con más peso del fabricante en el lineal.",
					"La OCU calificó sus formatos PET y cristal como «aceite de oliva virgen», no «extra»."
				]
			},
			{
				cadena: "Alcampo",
				marca: "Auchan · Alcampo BIO · Auchan Collection",
				fuente: "Alimarket Marca Privada (nov. 2026) · HuffPost (2023) · campaña 2026",
				filas: [
					{ ref: "Referencias de oliva de mayor rotación", envasador: "F. Faiges" },
					{ ref: "Oliva virgen y tres de girasol", envasador: "Urzante" },
					{ ref: "Virgen extra", envasador: "Grupo Migasa" },
					{ ref: "Gama premium «Auchan Collection» y BIO (arbequina, picual, hojiblanca Gourmet)", envasador: "Oleoestepa" }
				],
				notas: [
					"Sus marcas propias aportan el 17 % de sus ventas de oliva (12 % en AOVE, 46 % en girasol). Comparte envasador premium con Mercadona: Oleoestepa."
				]
			},
			{
				cadena: "Carrefour",
				marca: "Carrefour · De Nuestra Tierra",
				fuente: "Alimarket Marca Privada (nov. 2026) · 20minutos (2024) · campaña 2026 · verificación parcial",
				filas: [
					{ ref: "AOVE, virgen y spray (gama general)", envasador: "Aceites Maeva (Granada)" },
					{ ref: "Gama premium por orígenes «De Nuestra Tierra» (picual, hojiblanca, arbequina, BIO) y el resto de sus ~37 SKU de marca propia", envasador: "Pendiente de mapear" }
				],
				notas: [
					"El outlier del lineal: ~37 referencias de marca propia, con una gama premium por orígenes. El AOVE Maeva fue segundo mejor valorado por la OCU (84 puntos)."
				]
			},
			{
				cadena: "Eroski · Hipercor",
				marca: "Eroski · Aliada (El Corte Inglés)",
				fuente: "Alimarket (nov. 2026) · Ideal (2024) · verificación parcial",
				filas: [
					{ ref: "Eroski: spray de AOVE", envasador: "Acesur" },
					{ ref: "Hipercor: spray de AOVE", envasador: "Aceites Abril (gallega)" },
					{ ref: "El Corte Inglés (marca Aliada)", envasador: "Acesur (según Ideal, 2024)" }
				],
				notas: [
					"Resto de sus lineales: pendiente de trabajo de campo."
				]
			},
			{
				cadena: "Consum",
				marca: "Consum",
				fuente: "Verificación por etiqueta de AOVE & Co (diciembre 2026) · campaña 2026",
				filas: [
					{ ref: "AOVE de marca Consum", envasador: "Aires de Jaén S.L. (Finca Badenes, Jabalquinto, Jaén) — grupo Sierra Sur" }
				],
				notas: [
					"La cadena valenciana envasa su AOVE con una envasadora entre las doce mayores exportadoras de España (Alimarket, 2014), presente en 60+ países, con marca propia premium Finca Badenes (IGP Aceite de Jaén) y planta ampliada en 2026.",
					"Pendiente: foto de etiqueta con lote para el registro completo (v2)."
				]
			}
		],
		cruzadaTitle: "La vista cruzada: quién envasa para cuántas cadenas",
		cruzadaIntro:
			"El mismo nombre se repite entre cadenas rivales. Esta es la tabla que muestra el oligopolio envasador detrás de las etiquetas distintas.",
		cruzada: [
			{ grupo: "Sovena", cadenas: "Mercadona (interproveedor histórico) · Lidl · Día", perfil: "El mayor envasador de España por volumen; 14.000 ha de olivar en España, Portugal y Marruecos" },
			{ grupo: "Migasa (Cexac · Mueloliva · Minerva)", cadenas: "Lidl · Aldi · Alcampo", perfil: "16 fábricas, exporta a 120 países, ~1.150 M€; especialista en gamas y monovarietales" },
			{ grupo: "Acesur (Coosur · La Española)", cadenas: "Mercadona · Lidl · Día · Eroski", perfil: "Top-5 mundial del sector según prensa sectorial; planta también en Jabalquinto" },
			{ grupo: "Oleoestepa", cadenas: "Mercadona (Selección) · Alcampo (premium y BIO)", perfil: "Cooperativa de ~6.500 agricultores, 17 almazaras" },
			{ grupo: "Aceites Maeva", cadenas: "Mercadona · Carrefour · Aldi", perfil: "El especialista del spray (nació en Porcuna, Jaén, 1930)" },
			{ grupo: "Urzante", cadenas: "Mercadona (histórico) · Aldi · Día · Alcampo", perfil: "Navarra, fundada en 1950" },
			{ grupo: "Aires de Jaén", cadenas: "Consum", perfil: "Doce mayores exportadoras de España; marca propia Finca Badenes; planta ampliada en 2026" },
			{ grupo: "Dcoop · Jaencoop · Almazaras de la Subbética · Oro Bailén", cadenas: "Mercadona", perfil: "Cooperativas y almazaras de referencia, con medallas en los grandes concursos" }
		],
		cruzadaCallout:
			"La pregunta del comprador no es «¿es buena la marca blanca?» sino «¿quién la hace y qué te puede contar?». Un AOVE de Oleoestepa envasado para una cadena y un extra anónimo sin trazabilidad son productos distintos con el mismo precio aparente.",
	origen: {
		eyebrow: "El origen declarado",
		title: "¿Cuánto aceite de marca blanca viene del extranjero?",
		p1:
			"El Reglamento Delegado (UE) 2022/2104 obliga a declarar el origen en los AOVE y vírgenes — pero deja niebla deliberada en las mezclas: solo se permiten tres fórmulas genéricas («mezcla de aceites de oliva originarios de la Unión Europea», «no originarios de la UE» o «originarios de la UE y no originarios de la UE»), sin listar los países. Y el «aceite de oliva» —la categoría barata de refinado más virgen— no declara origen ninguno: la ley ni se lo pide.",
		items: [
			{
				title: "Mercadona: 100 % español, auditado",
				text: "DNV-GL (2015) y Neoris (2016) certificaron el origen 100 % español del Hacendado. Es la única cadena con esta garantía auditada y publicada."
			},
			{
				title: "Lidl: «mezcla de la UE»",
				text: "El análisis de etiquetas de 2026 documenta que su AOVE de marca propia habitual declara «mezcla de aceites de oliva originarios de la Unión Europea»: varios países de la UE, sin decir cuáles."
			},
			{
				title: "«UE y no UE»: preguntar rinde",
				text: "Carbonell (Deoleo) declaró públicamente que su aceite extracomunitario procede principalmente de Argentina y Chile, con una partida pequeña de Túnez — desmintiendo el bulo viral del Marruecos. Preguntar al fabricante rinde más que la ley."
			}
		],
		callout:
			"Y el agujero legal del segmento barato: la «vuelta por Portugal». España prohíbe fabricar mezclas de aceite de oliva con otros aceites para consumo interno — pero no puede vetar su venta si vienen de fuera. Caso documentado: mezclas envasadas en Portugal por un grupo español (35 % AOVE + refinados + girasol) vendidas a casi la mitad del precio del AOVE. Legal, y opaca para el comprador."
	},
	comprador: {
		eyebrow: "Herramienta",
		title: "Cómo leer este mapa en la tienda",
		intro:
			"El mapa es documentación; la etiqueta es el dato vivo. Tres gestos para convertir esta información en decisión de compra.",
		items: [
			{
				title: "Mira el reverso de la botella",
				text: "«Envasado por» y «origen declarado» son las dos líneas que responden a quién firma tu aceite y de dónde viene. Si no aparecen con claridad, la etiqueta está eligiendo no responder."
			},
			{
				title: "La fecha manda",
				text: "Los contratos rotan por campaña — este mapa es de la campaña 2026 y se revisa cada enero, cuando se anuncian las rotaciones. Un mapa sin fecha es lo mismo que una botella sin cosecha."
			},
			{
				title: "La transparencia se elige",
				text: "Una cadena publica sus proveedores y sus auditorías; las demás no. En la decisión de dónde comprar está también la decisión de qué mercado quieres: el que responde o el que no."
			}
		],
		callout: "El dato primario es la botella: «envasado por» y «origen declarado». Todo lo demás de esta página son las fuentes que lo confirman."
	},
	ctaTitle: "Quién firma, y a qué precio",
	ctaText:
		"El mapa del envasado es la mitad de la historia; la otra mitad es el precio y el fraude. Nuestra guía del fraude explica dónde se esconde el engaño — y el directorio de proveedores, quién firma su aceite con nombre propio.",
	ctaFraude: "El fraude del AOVE",
	ctaProveedores: "Directorio de proveedores",
	ctaContacto: "Hablemos",
	methodEyebrow: "Método",
	methodTitle: "Cómo se ha construido este mapa",
	methodItems: [
		"Regla de datos: solo hechos de etiqueta («envasado por», «origen declarado»), registros públicos y prensa sectorial documentada. Nada de rumores ni listados sin fuente.",
		"Fuente primaria excepcional: Mercadona publica su lista de proveedores y sus auditorías de trazabilidad (DNV-GL 2015, Neoris 2016). El reparto de contratos 2026 está documentado por Olimerca y Las Provincias (enero–febrero 2026).",
		"Trabajo de campo de terceros: Alimarket Marca Privada (noviembre de 2026) recorrió los lineales de ocho tiendas madrileñas e identificó los proveedores de cada cadena. Nota de alcance: los surtidos pueden variar por región.",
		"Verificación propia: la entrada de Consum procede de la comprobación de etiqueta por el fundador del proyecto (diciembre de 2026). Cada entrada lleva su fuente y su campaña.",
		"Marco legal del origen: Reglamento Delegado (UE) 2022/2104, artículo 8 (versión consolidada con el Reg. 2024/1401).",
		"Límites declarados: los contratos rotan por campaña y por región; los datos de Alimarket corresponden a lineales de Madrid; Eroski, Hipercor y la gama completa de Carrefour quedan pendientes de trabajo de campo. El mapa se revisa cada campaña."
	],
	sourcesTitle: "Fuentes",
	sourceBook:
		"Mercadona (info.mercadona.es, 2013–2016) · Olimerca (2026) · Las Provincias (2026) · Alimarket Marca Privada (2026) · El Español (2020 y 2022) · HuffPost (2023) · AS (2024) · 20minutos (2024) · Ideal (2024) · Extremeña21 (2019) · Revista Almaceite (2016) · Reglamento Delegado (UE) 2022/2104.",
	sourceNote:
		"Este mapa documenta quién envasa cada marca blanca según las fuentes citadas; no califica la calidad de las empresas envasadoras ni de las cadenas. Los contratos rotan por campaña: cada entrada lleva su fecha y el mapa se actualiza con cada revisión. Ninguna marca concreta se recomienda.",
	updated: "Actualizado",
	breadcrumbHome: "Inicio",
	breadcrumbHistorias: "Publicaciones",
	breadcrumbCurrent: "Mapa de marcas blancas del AOVE"
},
en: {
	metaTitle: "Private-label EVOO map: who bottles what | AOVE & Co",
	metaDescription:
		"Who makes and bottles the olive oil of Spain's supermarket private labels — Mercadona, Lidl, Aldi, Día, Alcampo, Carrefour, Eroski, Consum — with dated sources and the origin declared on the label.",
	eyebrow: "Tool · Private labels",
	badge: "Tool · The bottling map",
	h1Lead: "Private-label EVOO:",
	h1Highlight: "who signs your bottle.",
	lead:
		"Private-label olive oil is signed by a bottling oligopoly — award-winning cooperatives alongside industrial giants — whose contracts rotate every campaign. This map documents them chain by chain, with dated sources, the origin declared on the label, and the rules to read it. Version 1 · 2026 campaign.",
	heroNote:
		"Data from labels, public registries and dated sector press. No entry qualifies the companies: it documents them. Bottlers are cited in their declared role. Next review: 2027 campaign (contract rotations are announced in January).",
	intro: [
		"Who makes your private-label oil? It's the question no chain answers on its own initiative — and this page answers it chain by chain with dated sources. The project's rule: verifiable data only — the label as primary source (bottled by, declared origin), public registries and documented sector press.",
		"The result dismantles myths: Spain's private-label EVOO is not made in the shadows — it is signed by the country's bottling elite, and several of its suppliers are multi-award-winning cooperatives. It also has its uncomfortable side: the same names repeat across rival chains, and foreign origin is already inside several shelves, disguised in legal wording."
	],
	hallazgos: [
		{
			title: "The elite signs the private label",
			text: "Mercadona's 2026 list includes Oleoestepa (6,500 farmers), Oro Bailén (internationally multi-awarded) and Almazaras de la Subbética (maker of 2025's most awarded EVOO). The fear that private label is «the worst» has nuances the data dismantles."
		},
		{
			title: "An oligopoly with different faces",
			text: "Sovena bottles for Mercadona, Lidl and Día. Acesur for Mercadona, Lidl, Día and Eroski. Maeva for four chains. The private-label shelf is a small-market bottlers' game with different labels per supermarket."
		},
		{
			title: "Only one chain publishes it",
			text: "Mercadona is the only one publishing its supplier list and traceability audits. The others depend on third-party fieldwork — and that difference is, in itself, information."
		}
	],
	cadenasTitle: "The map, chain by chain",
	cadenas: [
		{
			cadena: "Mercadona",
			marca: "Hacendado",
			fuente: "Mercadona (official statements) · Olimerca and Las Provincias (Jan–Feb 2026) · 2026 campaign",
			filas: [
				{ ref: "EVOO in PET", envasador: "Jaencoop (Villanueva del Arzobispo, Jaén) · Dcoop (Málaga) · Almazaras de la Subbética (Córdoba) · Sovena (Brenes, Seville)" },
				{ ref: "AOVE Selección / Gran Selección Cooperativa (750 ml glass)", envasador: "Oleoestepa (Estepa, Seville) — a cooperative of ~6,500 farmers" },
				{ ref: "Virgin olive oil", envasador: "Jaencoop (Olivar de Segura, Sierra de Cazorla) · Sovena" },
				{ ref: "Mild and intense olive oils", envasador: "Dcoop · Sovena" },
				{ ref: "EVOO spray", envasador: "Aceites Maeva (Escúzar, Granada)" },
				{ ref: "Casa Juncal — the only manufacturer brand on its shelf", envasador: "Oro Bailén Galgón 2005 (Villanueva de la Reina, Jaén)" }
			],
			notas: [
				"It's the only chain publishing its supplier list and traceability audits: DNV-GL (2015) and Neoris (2016) certified 100% Spanish origin for Hacendado, with 72 cooperatives and 84 mills as suppliers."
			]
		},
		{
			cadena: "Lidl",
			marca: "Olisone · Deluxe · Vita D'or",
			fuente: "Alimarket Marca Privada (shelf fieldwork, Nov 2026) · HuffPost (2023) · AS (2024) · 2025–26 campaigns",
			filas: [
				{ ref: "Olisone 3 L tin and 1 L PET", envasador: "Coosur (Acesur group, Jaén) · Sovena" },
				{ ref: "Olisone arbequina, picual, hojiblanca and BIO (glass)", envasador: "Cexac (Plasencia and Alcolea), of the Migasa group" },
				{ ref: "Olisone Selección de Almazara and the Deluxe range (monovarietals + Olivar Tradicional)", envasador: "Mueloliva and Minerva (Priego de Córdoba), of the Migasa group" },
				{ ref: "Seasoned sprays; EVOO spray", envasador: "Migasa · Acesur" }
			],
			notas: [
				"Its private brands concentrate 82% of category sales.",
				"OCU once rated its PET and glass formats as «virgen», not «extra» — documented degradation, not fraud."
			]
		},
		{
			cadena: "Aldi",
			marca: "Pleno Sabor (formerly Olearia) · Gutbio · Bellasan",
			fuente: "Alimarket Marca Privada (Nov 2026) · HuffPost (2023) · Almaceite (2016) · 2025–26 campaigns",
			filas: [
				{ ref: "Highest-turnover range (mild and intense olive, 5 L tin)", envasador: "Urzante (Navarra)" },
				{ ref: "Glass formats", envasador: "Migasa" },
				{ ref: "EVOO spray", envasador: "Aceites Maeva (Granada)" },
				{ ref: "Historical: Olearia EVOO, spray and Special first harvest", envasador: "Mueloliva and Minerva (Migasa group) · Maeva on monovarietals and BIO" }
			],
			notas: [
				"In 2026 it renamed its oil brand from Olearia to Pleno Sabor (Spain and Portugal). 13 of 16 references are private label: ~85% of category sales."
			]
		},
		{
			cadena: "Día",
			marca: "La Almazara del Olivar · Diasol",
			fuente: "Alimarket Marca Privada (Nov 2026) · El Español (2020) · AS (2024) · 2023–26 campaigns",
			filas: [
				{ ref: "All olive references", envasador: "F.J. Sánchez Sucesores" },
				{ ref: "Sunflower (1 and 5 L) · spray", envasador: "Urzante · Acesur" },
				{ ref: "Historical: EVOO 1 L and fruity (750 ml glass) · 5 L tin", envasador: "Acesur · Sovena · Mueloliva (rotating)" }
			],
			notas: [
				"The singular case: its private brands are only 35.5% of its oils offer — the chain with the most manufacturer weight on the shelf.",
				"OCU rated its PET and glass formats as «olive oil virgin», not «extra»."
			]
		},
		{
			cadena: "Alcampo",
			marca: "Auchan · Alcampo BIO · Auchan Collection",
			fuente: "Alimarket Marca Privada (Nov 2026) · HuffPost (2023) · 2026 campaign",
			filas: [
				{ ref: "Highest-turnover olive references", envasador: "F. Faiges" },
				{ ref: "Virgin olive and three sunflower oils", envasador: "Urzante" },
				{ ref: "Extra virgin", envasador: "Migasa group" },
				{ ref: "Premium range «Auchan Collection» and BIO (arbequina, picual, hojiblanca Gourmet)", envasador: "Oleoestepa" }
			],
			notas: [
				"Its private brands contribute 17% of its olive oil sales (12% in EVOO, 46% in sunflower). It shares its premium bottler with Mercadona: Oleoestepa."
			]
		},
		{
			cadena: "Carrefour",
			marca: "Carrefour · De Nuestra Tierra",
			fuente: "Alimarket Marca Privada (Nov 2026) · 20minutos (2024) · 2026 campaign · partial verification",
			filas: [
				{ ref: "EVOO, virgin and spray (general range)", envasador: "Aceites Maeva (Granada)" },
				{ ref: "Premium range by origins «De Nuestra Tierra» (picual, hojiblanca, arbequina, BIO) and the rest of its ~37 private-label SKUs", envasador: "Pending mapping" }
			],
			notas: [
				"The shelf's outlier: ~37 private-label references, with a premium range by origins. Maeva's EVOO was OCU's second-best rated (84 points)."
			]
		},
		{
			cadena: "Eroski · Hipercor",
			marca: "Eroski · Aliada (El Corte Inglés)",
			fuente: "Alimarket (Nov 2026) · Ideal (2024) · partial verification",
			filas: [
				{ ref: "Eroski: EVOO spray", envasador: "Acesur" },
				{ ref: "Hipercor: EVOO spray", envasador: "Aceites Abril (Galicia)" },
				{ ref: "El Corte Inglés (Aliada brand)", envasador: "Acesur (per Ideal, 2024)" }
			],
			notas: [
				"Rest of their shelves: pending fieldwork."
			]
		},
		{
			cadena: "Consum",
			marca: "Consum",
			fuente: "Label verification by AOVE & Co (December 2026) · 2026 campaign",
			filas: [
				{ ref: "Consum-brand EVOO", envasador: "Aires de Jaén S.L. (Finca Badenes, Jabalquinto, Jaén) — Grupo Sierra Sur" }
			],
			notas: [
				"The Valencia-based chain bottles its EVOO with a bottler among Spain's twelve largest oil exporters (Alimarket, 2014), present in 60+ countries, with its own premium brand Finca Badenes (PGI Aceite de Jaén) and a plant expanded in 2026.",
				"Pending: label photo with lot code for the full record (v2)."
			]
		}
	],
	cruzadaTitle: "The cross view: who bottles for how many chains",
	cruzadaIntro:
		"The same name repeats across rival chains. This table shows the bottling oligopoly behind the different labels.",
	cruzada: [
		{ grupo: "Sovena", cadenas: "Mercadona (historical inter-supplier) · Lidl · Día", perfil: "Spain's largest bottler by volume; 14,000 ha of olive groves in Spain, Portugal and Morocco" },
		{ grupo: "Migasa (Cexac · Mueloliva · Minerva)", cadenas: "Lidl · Aldi · Alcampo", perfil: "16 plants, exports to 120 countries, ~€1,150 M turnover; specialist in ranges and monovarietals" },
		{ grupo: "Acesur (Coosur · La Española)", cadenas: "Mercadona · Lidl · Día · Eroski", perfil: "Sector top-5 worldwide per sector press; plant also in Jabalquinto" },
		{ grupo: "Oleoestepa", cadenas: "Mercadona (Selección) · Alcampo (premium and BIO)", perfil: "Cooperative of ~6,500 farmers, 17 mills" },
		{ grupo: "Aceites Maeva", cadenas: "Mercadona · Carrefour · Aldi", perfil: "The spray specialist (born in Porcuna, Jaén, 1930)" },
		{ grupo: "Urzante", cadenas: "Mercadona (historical) · Aldi · Día · Alcampo", perfil: "Navarra, founded in 1950" },
		{ grupo: "Aires de Jaén", cadenas: "Consum", perfil: "Among Spain's twelve largest oil exporters; own brand Finca Badenes; plant expanded in 2026" },
		{ grupo: "Dcoop · Jaencoop · Almazaras de la Subbética · Oro Bailén", cadenas: "Mercadona", perfil: "Reference cooperatives and mills, with medals in the major contests" }
	],
	cruzadaCallout:
		"The buyer's question isn't «is the private label good?» but «who makes it and what can they tell you?». An Oleoestepa EVOO bottled for a chain and an anonymous extra with no traceability are different products at the same apparent price.",
	origen: {
		eyebrow: "Declared origin",
		title: "How much private-label oil comes from abroad?",
		p1:
			"Delegated Regulation (EU) 2022/2104 requires origin on extra virgin and virgin oils — but leaves deliberate fog on blends: only three generic formulas are allowed («blend of olive oils originating from the European Union», «not originating from the EU» or «originating from the EU and not originating from the EU»), without listing the countries. And «olive oil» —the cheap category of refined plus virgin— declares no origin at all: the law doesn't even ask.",
		items: [
			{
				title: "Mercadona: 100% Spanish, audited",
				text: "DNV-GL (2015) and Neoris (2016) certified 100% Spanish origin for Hacendado. It's the only chain with this published, audited guarantee."
			},
			{
				title: "Lidl: «EU blend»",
				text: "2026 label analysis documents that its standard own-brand EVOO declares «blend of olive oils originating from the European Union»: several EU countries, without naming them."
			},
			{
				title: "«EU and non-EU»: asking pays off",
				text: "Carbonell (Deoleo) publicly stated its non-EU oil comes mainly from Argentina and Chile, with a small batch from Tunisia — debunking the viral Morocco rumour. Asking the manufacturer pays off more than the law."
			}
		],
		callout:
			"And the legal loophole of the cheap segment: the «detour through Portugal». Spain bans manufacturing blends of olive oil with other vegetable oils for domestic consumption — but cannot veto their sale if they come from elsewhere. Documented case: blends bottled in Portugal by a Spanish group (35% EVOO + refined oils + sunflower) sold at almost half the price of EVOO. Legal, and opaque to the buyer."
	},
	comprador: {
		eyebrow: "Tool",
		title: "How to read this map at the store",
		intro:
			"The map is documentation; the label is the live data. Three gestures to turn this information into a purchase decision.",
		items: [
			{
				title: "Look at the back of the bottle",
				text: "«Bottled by» and «declared origin» are the two lines answering who signs your oil and where it comes from. If they're not clearly there, the label is choosing not to answer."
			},
			{
				title: "The date rules",
				text: "Contracts rotate every campaign — this map is from the 2026 campaign and is reviewed each January, when rotations are announced. A map without a date is the same as a bottle without a harvest."
			},
			{
				title: "Transparency is chosen",
				text: "One chain publishes its suppliers and audits; the others don't. Deciding where to shop is also deciding which market you want: the one that answers, or the one that doesn't."
			}
		],
		callout: "The primary data is the bottle: «bottled by» and «declared origin». Everything else on this page is the sources confirming it."
	},
	ctaTitle: "Who signs it, and at what price",
	ctaText:
		"The bottling map is half the story; the other half is price and fraud. Our fraud guide explains where the deception hides — and the suppliers directory, who signs their oil under their own name.",
	ctaFraude: "EVOO fraud",
	ctaProveedores: "Suppliers directory",
	ctaContacto: "Let's talk",
	methodEyebrow: "Method",
	methodTitle: "How this map was built",
	methodItems: [
		"Data rule: label facts only («bottled by», «declared origin»), public registries and documented sector press. No rumours or sourceless lists.",
		"Exceptional primary source: Mercadona publishes its supplier list and traceability audits (DNV-GL 2015, Neoris 2016). The 2026 contract split is documented by Olimerca and Las Provincias (Jan–Feb 2026).",
		"Third-party fieldwork: Alimarket Marca Privada (November 2026) walked the shelves of eight Madrid stores and identified each chain's suppliers. Scope note: assortments may vary by region.",
		"Own verification: the Consum entry comes from the label check by the project's founder (December 2026). Every entry carries its source and campaign.",
		"Origin legal frame: Delegated Regulation (EU) 2022/2104, article 8 (consolidated with Reg. 2024/1401).",
		"Declared limits: contracts rotate by campaign and region; Alimarket's data corresponds to Madrid shelves; Eroski, Hipercor and Carrefour's full range are pending fieldwork. The map is reviewed every campaign."
	],
	sourcesTitle: "Sources",
	sourceBook:
		"Mercadona (info.mercadona.es, 2013–2016) · Olimerca (2026) · Las Provincias (2026) · Alimarket Marca Privada (2026) · El Español (2020 and 2022) · HuffPost (2023) · AS (2024) · 20minutos (2024) · Ideal (2024) · Extremeña21 (2019) · Revista Almaceite (2016) · Delegated Regulation (EU) 2022/2104.",
	sourceNote:
		"This map documents who bottles each private label according to the cited sources; it does not qualify the quality of the bottling companies or the chains. Contracts rotate by campaign: every entry carries its date and the map is updated with each review. No specific brand is recommended.",
	updated: "Updated",
	breadcrumbHome: "Home",
	breadcrumbHistorias: "Publications",
	breadcrumbCurrent: "Private-label EVOO map"
}
};
