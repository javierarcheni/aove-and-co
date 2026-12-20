import type { Lang } from "../i18n/config";

export interface MundoGrafico {
	title: string;
	unit: string;
	highlightLabel: string;
	otherLabel: string;
	source: string;
	tickStep?: number;
	axisMax?: number;
	rows: { nombre: string; valor: number; valorMax?: number; valorLabel?: string; destacado?: boolean }[];
}

export interface MundoCopy {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	badge: string;
	h1Lead: string;
	h1Highlight: string;
	lead: string;
	heroNote: string;
	intro: string[];
	tablero: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		items: { title: string; text: string }[];
		grafico: MundoGrafico;
		callout: string;
	};
	compran: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	usa: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		p3: string;
		callout: string;
	};
	competencia: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	marca: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		p3: string;
		callout: string;
	};
	emergentes: {
		eyebrow: string;
		title: string;
		intro: string;
		items: { title: string; text: string }[];
		grafico: MundoGrafico;
		callout: string;
	};
	balanza: {
		eyebrow: string;
		title: string;
		intro: string;
		tips: { title: string; text: string }[];
		callout: string;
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

export const mundoCopy: Record<Lang, MundoCopy> = {
	es: {
		metaTitle: "El aceite español en el mundo | AOVE & Co",
		metaDescription:
			"Quién compra el AOVE español, la amenaza de EEUU, Túnez y la competencia, emergentes y el reto de la marca España. Con datos COI y MAPA 2024-2026.",
		eyebrow: "Publicaciones · Historia",
		badge: "Historia · Con datos 2024-2026",
		h1Lead: "El aceite español",
		h1Highlight: "en el mundo.",
		lead: "España produce 4 de cada 10 litros del planeta y exporta a 157 países, pero cobra menos por kilo que Italia y tiene su segundo mercado bajo amenaza. Esta guía pone números, nombres y amenazas sobre la mesa, con fuentes abiertas.",
		heroNote:
			"Contenido divulgativo original de AOVE & Co con datos del COI, MAPA y prensa sectorial citados al final. Foto de diciembre de 2026.",
		intro: [
			"La campaña 2024/25 fue récord mundial: 3,57 millones de toneladas (+38 %) y exportaciones españolas por encima del millón de toneladas (+37 % en volumen). Pero el valor cayó un 16 %: vendimos mucho más, cobramos menos por kilo. Esa tensión —volumen récord, precio a la baja— lo explica casi todo.",
			"Y mientras lees esto, Estados Unidos debate limitar nuestro aceite y Túnez firma su mayor cosecha. El tablero se mueve cada campaña; aquí está el de hoy."
		],
		tablero: {
			eyebrow: "01 · El tablero",
			title: "El mundo produce récord y exporta el 40 %",
			p1: "La producción mundial se ha triplicado en 60 años. Tras dos campañas cortas por sequía, la 2024/25 rebotó a 3,57 Mt; para 2025/26 el COI prevé 3,44 Mt (−4 %) con consumo estable en 3,25 Mt. Entre el 35 y el 40 % de lo producido se exporta (en 2003 era el 20 %): el aceite ya es global.",
			p2: "Reparto 2024/25: España 1.419.000 t (+66 %), Turquía 505.000 (+135 %), Túnez 340.000 (+55 %), Grecia 250.000 (+30 %), Italia 248.000 (−25 %), Portugal 177.000 (+10 %). Para 2025/26: España 1.372.000 (−3 %), Túnez 450.000 (+32 %, récord), Turquía 290.000 (−43 %), Marruecos 160.000 (+78 %). La volatilidad es la norma: Turquía pasa de récord a caída en un año.",
			items: [
				{
					title: "3,57 Mt récord 24/25",
					text: "Récord histórico mundial (+38 %). Precios normalizándose hacia ~4 €/kg tras los 7–9 de la sequía."
				},
				{
					title: "3,44 Mt previstas 25/26",
					text: "Vuelta a la normalidad alta. El consumo (3,25 Mt) aguanta: la demanda no se rompió ni con precios de récord."
				},
				{
					title: "España, 4 de cada 10",
					text: "37 % del volumen mundial de media y 42 % de la cuota exportadora. Nadie mueve la aguja como Jaén."
				}
			],
			grafico: {
				title: "Producción mundial 2024/25: España, cuatro de cada diez",
				unit: "Miles de toneladas",
				highlightLabel: "España",
				otherLabel: "Otros grandes productores",
				source:
					"Producción 2024/25 en miles de toneladas (COI). España (1.419) multiplica por ~2,8 a Turquía (505). La previsión 2025/26 —España 1.372; Túnez 450; Turquía 290; Marruecos 160— está en el texto.",
				tickStep: 250,
				axisMax: 1500,
				rows: [
					{ nombre: "España", valor: 1419, destacado: true },
					{ nombre: "Turquía", valor: 505 },
					{ nombre: "Túnez", valor: 340 },
					{ nombre: "Grecia", valor: 250 },
					{ nombre: "Italia", valor: 248 },
					{ nombre: "Portugal", valor: 177 }
				]
			},
			callout: "Récord de volumen, precio a la baja: vender mucho no es cobrar bien."
		},
		compran: {
			eyebrow: "02 · Los que compran",
			title: "Italia primero, EEUU después, 157 países",
			p1: "Campaña 2024/25 (MAPA): 1.041.571 t exportadas (+37 %) por 5.105 M € (−16 %); el AOVE ya es el 69 % del volumen y el 73 % del valor. El 60 % va a la UE y el 40 % a terceros; el Top20 concentra el 88 % del valor.",
			p2: "En volumen crecieron Italia (+69 %, 322.000 t), EEUU (+16 %), Portugal (+54 %), Francia, China (+50 %), Australia (+36 %), Corea (+107 %), Japón y Bélgica. Bajaron Reino Unido, Alemania, México (−15 %) y Brasil (−11 %).",
			items: [
				{
					title: "Italia, 28 % del valor",
					text: "1.419 M €. Nuestro primer cliente y nuestro gran debate: compra mucho, paga el kilo de virgen extra por debajo de la mayoría."
				},
				{
					title: "EEUU, 15 % del valor",
					text: "779 M € y el que mejor paga de media (5,07 €/kg, +12 % sobre la media de destinos). Segundo mercado y en el alambre."
				},
				{
					title: "El pelotón",
					text: "Portugal, Francia, Reino Unido, Australia, China, Corea, Japón, Alemania, México. Asia-Pacífico es donde están casi todos los crecimientos de dos dígitos."
				}
			],
			callout: "157 destinos, pero 2 se llevan el 43 % del valor."
		},
		usa: {
			eyebrow: "03 · En el alambre",
			title: "EEUU debate limitar nuestro aceite",
			p1: "El 15 de octubre de 2026 la Comisión Marítima Federal propuso tasa de 200.000 $ por buque español y límites a cinco capítulos, incluido aceites y grasas (1.150 M $, de los que 837 M $ son oliva). Origen: la negativa española a buques con carga militar para Israel. No está en vigor: hay comentarios hasta el 14 de diciembre de 2026 y la última palabra es de la Administración Trump.",
			p2: "El sector lo vive como la mayor incertidumbre junto al arancel del 10 %: Dcoop habla de “gran riesgo” para el 15 % de los ingresos exportadores (735 M € en 2025). En enero–agosto de 2026 ya caímos allí un 10,5 % en volumen. Y ojo al matiz: la propuesta solo afecta a mercancía desde España, no a la italiana — Italia vende a EEUU a 6,75 €/kg de media.",
			p3: "La resistencia viene de dentro de EEUU: importadores, envasadores (Mooney Farms y sus 85 empleos) y la NAOOA (98 % del consumo americano es importado) alegan que encarecerá y escasezará. La patronal pide que el aceite no sea arma diplomática.",
			callout: "Nuestro mejor pagador, en el aire: el aceite como moneda de otro conflicto."
		},
		competencia: {
			eyebrow: "04 · Los rivales",
			title: "Túnez récord, Turquía montaña rusa",
			p1: "La arquitectura real del Mediterráneo: Italia destina el 96 % a mercados finales (marca); Portugal y Grecia venden materia prima a España e Italia (70 % y 66 %); España exporta directo el 60 % y redistribuye el 40 % (a Italia); Túnez entra por España e Italia como plataformas (35,6 % y 18,4 % de lo suyo).",
			p2: "Precios USA del envasado: Italia 7,27 $/kg, España 6,20, Túnez 3,87 (−38 % vs España). Esa escalera lo resume todo.",
			items: [
				{
					title: "Túnez: el proveedor",
					text: "Récord 450.000 t, 87,5 % a granel. Cuota UE de 56.700 t a cero + perfeccionamiento activo (la vía grande, sin límite si se reexporta). Hoy cotiza como España o más: este año no hunde precios, pero su granel alimenta a todos."
				},
				{
					title: "Turquía: el ciclo",
					text: "De 505.000 a 210.000 t (−49 %) por vecería: desaparece del mercado USA este semestre. Lampante competitivo; extras poco fiables. No se puede contar con ella… ni contra ella."
				},
				{
					title: "Marruecos: el que sube",
					text: "De 103 t a 10.400 t hacia España (+10.000 %, acceso a tipo cero sin cuota). Aún <1 % de nuestra producción, interesante en lampante. Vigilar, sin alarmismo: parte se reexporta."
				},
				{
					title: "Portugal y Grecia",
					text: "Portugal ~200.000 t estables; Grecia, buena campaña (220.000 t) y calidad que ya compra Italia a 3,4–3,5 €/t. Proveedores, no marcas rivales… por ahora."
				}
			],
			callout: "Todos venden a todos: competir ya no es solo producir más."
		},
		marca: {
			eyebrow: "05 · El reto",
			title: "Marca España: el granel que enriquece a otro",
			p1: "El dato incómodo: mandamos 322.000 t a Italia y cobra el kilo de virgen extra por debajo de la mayoría de destinos; Italia reexporta a 6,35 €/kg de media (7,27 en EEUU envasado). Hacemos el aceite, otros firman la botella.",
			p2: "La salida existe y ya pesa: el envasado <18 kg es el 43 % del valor; EEUU paga 5,21–6,20 $/kg el envasado español porque valora calidad; Corea, China y Japón crecen a doble dígito comprando marca. El camino es envasar más y mejor, no producir más barato.",
			p3: "Y la tensión de casa: en origen se ronda 3,40 €/l con umbrales de rentabilidad por encima de 5 €/l en muchas explotaciones. La guerra de precios la pierde siempre el agricultor.",
			callout: "Producir el 42 % y capturar menos valor: ese es el partido."
		},
		emergentes: {
			eyebrow: "06 · Dónde crecer",
			title: "Los que sí tiran",
			intro: "Crecimientos 2024/25 en volumen desde España, y qué son:",
			items: [
				{
					title: "Corea del Sur +107 %",
					text: "19.000 t y subiendo en valor: consumidor nuevo, urbano, que paga calidad (6,05 €/kg). El emergente modelo."
				},
				{
					title: "China +50 %",
					text: "26.000 t y +98 % de importaciones totales. Mercado inmenso desde base pequeña: marca y pedagogía."
				},
				{
					title: "Australia +36 %",
					text: "26.000 t con valor unitario alto (6,09 €/kg). Exigente y fiel una vez que entra."
				},
				{
					title: "Canadá +50 %",
					text: "Duplica volumen español; +42 % de importaciones totales. Puerta norteamericana si EEUU se complica."
				},
				{
					title: "Japón +9 %, Bélgica +61 %",
					text: "Japón paga bien (5,5 €/kg) aunque Italia nos gane allí por poco; Bélgica, hub logístico europeo al alza."
				},
				{
					title: "Los que caen: aviso",
					text: "Brasil −11 %, México −15 %, Reino Unido −2 %, Alemania −1 %: precio y competencia muerden donde íbamos cómodos."
				}
			],
			grafico: {
				title: "Dónde crece (y dónde cae) el aceite español",
				unit: "Variación 2024/25 · volumen exportado (%)",
				highlightLabel: "Crece",
				otherLabel: "Baja",
				source:
					"Variación 2024/25 del volumen exportado desde España por destino (MAPA). El signo se lee desde el cero: a la derecha crece, a la izquierda cae. Corea del Sur más que duplica; México y Brasil retroceden a doble dígito.",
				rows: [
					{ nombre: "Corea del Sur", valor: 107, valorLabel: "+107", destacado: true },
					{ nombre: "Bélgica", valor: 61, valorLabel: "+61", destacado: true },
					{ nombre: "China", valor: 50, valorLabel: "+50", destacado: true },
					{ nombre: "Canadá", valor: 50, valorLabel: "+50", destacado: true },
					{ nombre: "Australia", valor: 36, valorLabel: "+36", destacado: true },
					{ nombre: "Japón", valor: 9, valorLabel: "+9", destacado: true },
					{ nombre: "Alemania", valor: -1, valorLabel: "−1" },
					{ nombre: "Reino Unido", valor: -2, valorLabel: "−2" },
					{ nombre: "Brasil", valor: -11, valorLabel: "−11" },
					{ nombre: "México", valor: -15, valorLabel: "−15" }
				]
			},
			callout: "Asia-Pacífico + Canadá: ahí está el crecimiento, y paga envasado."
		},
		balanza: {
			eyebrow: "Balanza",
			title: "Oportunidades y amenazas, en una tabla",
			intro: "Lectura realista a diciembre de 2026:",
			tips: [
				{
					title: "Oportunidad: Asia que paga",
					text: "Corea, China, Japón, Australia, Canadá: crecen a doble dígito y compran envasado de valor."
				},
				{
					title: "Oportunidad: récord con demanda",
					text: "El consumo aguantó (+15 %) hasta con precios altos: hay mercado para bueno si se cuenta bien (fenoles, temprano, origen)."
				},
				{
					title: "Oportunidad: Túnez caro este año",
					text: "Con Túnez a precios de España o más, hay ventana para colocar envasado español sin guerra de precios."
				},
				{
					title: "Amenaza: EEUU",
					text: "FMC + arancel del 10 % sobre nuestro segundo mercado y mejor pagador. Sin plan B, el golpe es directo al valor."
				},
				{
					title: "Amenaza: granelización",
					text: "322.000 t a Italia cobrando poco el kilo: cada punto de granel es margen que firma otro."
				},
				{
					title: "Amenaza: volatilidad",
					text: "Turquía −49 %, Túnez +32 %, sequías bienales: el que compra solo por precio cambia de origen cada año. Fidelizar es envasar y contar."
				}
			],
			callout: "Envasar, contar y diversificar: no hay otro plan."
		},
		faqTitle: "Preguntas frecuentes",
		faq: [
			{
				q: "¿A dónde va sobre todo el aceite español?",
				a: "A Italia (28 % del valor) y EEUU (15 %), luego Portugal, Francia y Reino Unido. 157 países en total, 60 % dentro de la UE."
			},
			{
				q: "¿Por qué Italia si produce menos?",
				a: "Porque compra granel (mucho español), envasa y reexporta con prima de marca: exporta a 6,35 €/kg de media. Es hub comercial, no solo productor."
			},
			{
				q: "¿Qué pasa con EEUU ahora mismo?",
				a: "Propuesta de tasa por buque y límites a aceites (octubre 2026), comentarios hasta el 14 de diciembre y decisión de la Administración Trump. No está en vigor; el sector lo ve como el mayor riesgo junto al arancel del 10 %."
			},
			{
				q: "¿Túnez nos hunde el precio?",
				a: "Este año no: cotiza como España o por encima y su granel alimenta las plataformas (incluida la española, que reexporta). Su riesgo es estructural (volumen + RPA), no coyuntural."
			},
			{
				q: "¿Dónde hay que vender más?",
				a: "Donde crece y paga envasado: Corea, China, Japón, Australia, Canadá. Y defender EEUU, que paga el kilo un 12 % sobre la media."
			},
			{
				q: "¿De dónde salen estos datos?",
				a: "COI (diciembre 2025), boletines MAPA de comercio exterior (fin de campaña 24/25 y 2º cuatrimestre 25/26), Plataforma Tierra, Olimerca, Asoliva y prensa (Wikifarmer, EFEAgro, Mercacei). Enlaces en la bibliografía."
			}
		],
		ctaTitle: "Sigue explorando",
		ctaText:
			"El mundo compra; la tierra produce. Mira variedades para saber qué hay detrás de cada origen y pásate a catarlo.",
		ctaPremios: "Explorar la guía de premios",
		ctaVariedades: "Ver variedades de aceituna",
		ctaEncuentros: "Ver encuentros",
		methodEyebrow: "Método y fuentes",
		methodTitle: "Cómo se ha hecho esta guía",
		methodItems: [
			"Síntesis divulgativa original con datos públicos: no reproduce tablas ni textos, solo sus conclusiones con cifras redondeadas y citadas.",
			"Base: COI (estadísticas diciembre 2025 y dossier WOD noviembre 2025), MAPA (boletín fin de campaña 24/25 y 2º cuatrimestre 25/26), informe MAPA año 2025.",
			"Arquitectura comercial y precios: Plataforma Tierra (balance 25/26), Olimerca (precios orígenes nov 2026), Wikifarmer/Zeytin (FMC y cadenas de valor), Asoliva/EFEAgro, Mercacei/Cajamar.",
			"Foto de diciembre de 2026: la propuesta FMC vence a comentarios el 14 de diciembre; cifras sujetas a revisión (Eurostat/COI).",
			"Página independiente, sin patrocinio."
		],
		sourcesTitle: "Bibliografía y enlaces",
		sourceBook:
			"COI, Estadísticas dic-2025 y dossier WOD nov-2025; MAPA, Boletines comercio exterior 24/25 y 25/26; Plataforma Tierra, Balance 25/26; Olimerca nov-2026; informe Cajamar/Mercacei; Asoliva; Wikifarmer, Zeytin.net, EFEAgro, Mercacei, El Confidencial, El Español.",
		sourceNote:
			"Guía original de AOVE & Co. Datos verificados en las fuentes; consulta los documentos originales para series completas.",
		updated: "Última actualización",
		breadcrumbHome: "Inicio",
		breadcrumbHistorias: "Publicaciones",
		breadcrumbCurrent: "España en el mundo"
	},
	en: {
		metaTitle: "Spanish oil in the world | AOVE & Co",
		metaDescription:
			"Who buys Spanish EVOO, the US threat, Tunisia and rivals, emerging markets and the Marca España challenge. With 2024–2026 COI and MAPA data.",
		eyebrow: "Publications · History",
		badge: "History · With 2024–2026 data",
		h1Lead: "Spanish oil",
		h1Highlight: "in the world.",
		lead: "Spain makes 4 of every 10 litres on the planet and exports to 157 countries, yet earns less per kilo than Italy while its second market hangs in the balance. This guide lays out numbers, names and threats, with open sources.",
		heroNote:
			"An original AOVE & Co explainer with COI, MAPA and trade-press data quoted below. Snapshot of December 2026.",
		intro: [
			"2024/25 was a world record: 3.57 million tonnes (+38%) and Spanish exports above a million tonnes (+37% volume). But value fell 16%: we sold far more and charged less per kilo. That tension — record volume, soft price — explains almost everything.",
			"And as you read this, the US is debating limits on our oil while Tunisia signs its biggest harvest. The board moves every campaign; here is today's."
		],
		tablero: {
			eyebrow: "01 · The board",
			title: "Record world output, 40% exported",
			p1: "World output tripled in 60 years. After two short drought campaigns, 2024/25 rebounded to 3.57 Mt; for 2025/26 the IOC sees 3.44 Mt (−4%) with steady consumption at 3.25 Mt. Between 35 and 40% of output is exported (20% in 2003): oil is global now.",
			p2: "2024/25 split: Spain 1,419,000 t (+66%), Turkey 505,000 (+135%), Tunisia 340,000 (+55%), Greece 250,000 (+30%), Italy 248,000 (−25%), Portugal 177,000 (+10%). For 2025/26: Spain 1,372,000 (−3%), Tunisia 450,000 (+32%, record), Turkey 290,000 (−43%), Morocco 160,000 (+78%). Volatility is the norm: Turkey swings from record to slump in a year.",
			items: [
				{
					title: "3.57 Mt record 24/25",
					text: "All-time world record (+38%). Prices normalising near €4/kg after the €7–9 drought years."
				},
				{
					title: "3.44 Mt seen 25/26",
					text: "Back to a high normal. Consumption (3.25 Mt) held: demand never broke, even at record prices."
				},
				{
					title: "Spain, 4 in 10",
					text: "37% of world volume on average, 42% export share. Nobody moves the needle like Jaén."
				}
			],
			grafico: {
				title: "World production 2024/25: Spain, four in ten",
				unit: "Thousand tonnes",
				highlightLabel: "Spain",
				otherLabel: "Other major producers",
				source:
					"2024/25 production in thousand tonnes (IOC). Spain (1,419) is ~2.8× Turkey (505). The 2025/26 forecast —Spain 1,372; Tunisia 450; Turkey 290; Morocco 160— is in the text above.",
				tickStep: 250,
				axisMax: 1500,
				rows: [
					{ nombre: "Spain", valor: 1419, destacado: true },
					{ nombre: "Turkey", valor: 505 },
					{ nombre: "Tunisia", valor: 340 },
					{ nombre: "Greece", valor: 250 },
					{ nombre: "Italy", valor: 248 },
					{ nombre: "Portugal", valor: 177 }
				]
			},
			callout: "Record volume, soft price: selling lots is not earning well."
		},
		compran: {
			eyebrow: "02 · The buyers",
			title: "Italy first, US next, 157 countries",
			p1: "2024/25 campaign (MAPA): 1,041,571 t exported (+37%) for €5,105m (−16%); EVOO already 69% of volume and 73% of value. 60% goes to the EU, 40% to third countries; the Top20 holds 88% of value.",
			p2: "Volume growth went to Italy (+69%, 322,000 t), the US (+16%), Portugal (+54%), France, China (+50%), Australia (+36%), Korea (+107%), Japan and Belgium. The UK, Germany, Mexico (−15%) and Brazil (−11%) fell.",
			items: [
				{
					title: "Italy, 28% of value",
					text: "€1,419m. Our top customer and our big debate: it buys lots and pays below most for extra virgin kilos."
				},
				{
					title: "USA, 15% of value",
					text: "€779m and the best average payer (€5.07/kg, +12% above destination average). Second market — and on a wire."
				},
				{
					title: "The pack",
					text: "Portugal, France, the UK, Australia, China, Korea, Japan, Germany, Mexico. Asia-Pacific holds nearly every double-digit gain."
				}
			],
			callout: "157 destinations, but 2 take 43% of value."
		},
		usa: {
			eyebrow: "03 · On a wire",
			title: "The US debates limiting our oil",
			p1: "On 15 October 2026 the Federal Maritime Commission proposed a $200,000 fee per Spanish vessel plus limits on five chapters, including oils and fats ($1.15bn, of which $836.9m olive oil). Root: Spain turning away ships with military cargo for Israel. Not in force: comments run to 14 December 2026, Trump administration decides.",
			p2: "The sector reads it as the top uncertainty alongside the 10% tariff: Dcoop warns of “major risk” to 15% of export income (€735m in 2025). Jan–Aug 2026 already fell 10.5% in volume there. Note the nuance: the proposal only hits goods from Spain, not Italian ones — Italy sells to the US at €6.75/kg average.",
			p3: "Pushback comes from inside the US: importers, packers (Mooney Farms and its 85 jobs) and NAOOA (98% of US consumption is imported) argue it raises prices and risks shortages. The lobby asks that oil not be a diplomatic weapon.",
			callout: "Our best payer, up in the air: oil as currency in someone else's dispute."
		},
		competencia: {
			eyebrow: "04 · The rivals",
			title: "Record Tunisia, roller-coaster Turkey",
			p1: "The real Mediterranean wiring: Italy sends 96% to final markets (brand); Portugal and Greece sell raw material to Spain and Italy (70% and 66%); Spain exports 60% direct and redistributes 40% (to Italy); Tunisia enters via Spain and Italy as platforms (35.6% and 18.4% of its own).",
			p2: "US packed prices tell it: Italy $7.27/kg, Spain $6.20, Tunisia $3.87 (−38% vs Spain). That ladder says it all.",
			items: [
				{
					title: "Tunisia: the supplier",
					text: "Record 450,000 t, 87.5% bulk. EU 56,700 t zero-duty quota + inward processing (the big route, uncapped if re-exported). Today it quotes at or above Spain: no price crash this year, but its bulk feeds everyone."
				},
				{
					title: "Turkey: the cycle",
					text: "From 505,000 to 210,000 t (−49%) on the biennial swing: gone from the US market this half. Competitive lampante, shaky extras. Neither countable-on nor countable-against."
				},
				{
					title: "Morocco: the riser",
					text: "From 103 t to 10,400 t into Spain (+10,000%, zero-duty no quota). Still <1% of our output, interesting in lampante. Watch, no panic: part is re-exported."
				},
				{
					title: "Portugal and Greece",
					text: "Portugal ~200,000 t steady; Greece a good 220,000 t campaign with quality Italy already buys at €3.4–3.5/t. Suppliers, not rival brands… for now."
				}
			],
			callout: "Everyone sells to everyone: competing is no longer just outgrowing."
		},
		marca: {
			eyebrow: "05 · The challenge",
			title: "Marca España: the bulk that enriches others",
			p1: "The awkward datum: we ship 322,000 t to Italy charging below most destinations per extra virgin kilo; Italy re-exports at €6.35/kg average (€7.27 packed in the US). We make the oil, others sign the bottle.",
			p2: "The way out already weighs: sub-18 kg packed is 43% of value; the US pays €5.21–6.20/kg for packed Spanish because it values quality; Korea, China and Japan grow double digits buying brand. The path is packing more and better, not producing cheaper.",
			p3: "And the home tension: origin hovers near €3.40/l with profitability thresholds above €5/l on many farms. Price wars are always lost by the farmer.",
			callout: "Producing 42% and capturing less value: that is the match."
		},
		emergentes: {
			eyebrow: "06 · Where to grow",
			title: "The ones pulling",
			intro: "2024/25 volume growth from Spain, and what they are:",
			items: [
				{
					title: "South Korea +107%",
					text: "19,000 t and rising in value: new, urban consumers who pay quality (€6.05/kg). The model emerging market."
				},
				{
					title: "China +50%",
					text: "26,000 t with +98% total imports. Huge market from a small base: brand and schooling."
				},
				{
					title: "Australia +36%",
					text: "26,000 t at high unit value (€6.09/kg). Demanding and loyal once in."
				},
				{
					title: "Canada +50%",
					text: "Doubling Spanish volume; +42% total imports. A North American door if the US gets thorny."
				},
				{
					title: "Japan +9%, Belgium +61%",
					text: "Japan pays well (€5.5/kg) though Italy edges us there; Belgium, a rising European logistics hub."
				},
				{
					title: "The fallers: warning",
					text: "Brazil −11%, Mexico −15%, UK −2%, Germany −1%: price and rivals bite where we sat comfortable."
				}
			],
			grafico: {
				title: "Where Spanish oil grows (and where it falls)",
				unit: "2024/25 change · exported volume (%)",
				highlightLabel: "Growing",
				otherLabel: "Falling",
				source:
					"2024/25 change in volume exported from Spain by destination (MAPA). Read the sign from zero: right means growth, left means decline. South Korea more than doubles; Mexico and Brazil fall by double digits.",
				rows: [
					{ nombre: "South Korea", valor: 107, valorLabel: "+107", destacado: true },
					{ nombre: "Belgium", valor: 61, valorLabel: "+61", destacado: true },
					{ nombre: "China", valor: 50, valorLabel: "+50", destacado: true },
					{ nombre: "Canada", valor: 50, valorLabel: "+50", destacado: true },
					{ nombre: "Australia", valor: 36, valorLabel: "+36", destacado: true },
					{ nombre: "Japan", valor: 9, valorLabel: "+9", destacado: true },
					{ nombre: "Germany", valor: -1, valorLabel: "−1" },
					{ nombre: "United Kingdom", valor: -2, valorLabel: "−2" },
					{ nombre: "Brazil", valor: -11, valorLabel: "−11" },
					{ nombre: "Mexico", valor: -15, valorLabel: "−15" }
				]
			},
			callout: "Asia-Pacific + Canada: growth lives there, and it buys packed."
		},
		balanza: {
			eyebrow: "Balance",
			title: "Opportunities and threats, in one table",
			intro: "A realistic December 2026 read:",
			tips: [
				{
					title: "Chance: Asia that pays",
					text: "Korea, China, Japan, Australia, Canada: double-digit growth buying packed value."
				},
				{
					title: "Chance: record with demand",
					text: "Consumption held (+15%) even through dear years: there is room for good oil told well (phenols, early, origin)."
				},
				{
					title: "Chance: Tunisia dear this year",
					text: "With Tunisia at Spanish prices or above, there is a window for packed Spanish without a price war."
				},
				{
					title: "Threat: the US",
					text: "FMC plus 10% tariff on our second market and best payer. With no plan B, value takes the hit."
				},
				{
					title: "Threat: bulking out",
					text: "322,000 t to Italy charging little per kilo: every bulk point is margin signed by another."
				},
				{
					title: "Threat: volatility",
					text: "Turkey −49%, Tunisia +32%, biennial droughts: price-only buyers switch origin yearly. Loyalty means packing and telling."
				}
			],
			callout: "Pack, tell and diversify: there is no other plan."
		},
		faqTitle: "Frequently asked questions",
		faq: [
			{
				q: "Where does Spanish oil mostly go?",
				a: "To Italy (28% of value) and the US (15%), then Portugal, France and the UK. 157 countries total, 60% inside the EU."
			},
			{
				q: "Why Italy if it produces less?",
				a: "Because it buys bulk (much of it Spanish), packs and re-exports with a brand premium: €6.35/kg average exports. A trade hub, not just a producer."
			},
			{
				q: "What is happening with the US right now?",
				a: "Vessel-fee and oils-limit proposal (October 2026), comments to 14 December, Trump administration decides. Not in force; the sector calls it the top risk alongside the 10% tariff."
			},
			{
				q: "Is Tunisia crashing our price?",
				a: "Not this year: it quotes at or above Spain and its bulk feeds platforms (including Spain's, which re-exports). Its risk is structural (volume + inward processing), not this season's."
			},
			{
				q: "Where should we sell more?",
				a: "Where it grows and buys packed: Korea, China, Japan, Australia, Canada. And defend the US, which pays 12% above average per kilo."
			},
			{
				q: "Where do these data come from?",
				a: "IOC (December 2025), MAPA trade bulletins (24/25 year-end and 25/26 second quarter), Plataforma Tierra, Olimerca, Asoliva and trade press (Wikifarmer, EFEAgro, Mercacei). Links in the bibliography."
			}
		],
		ctaTitle: "Keep exploring",
		ctaText:
			"The world buys; the land produces. See varieties to know what sits behind each origin — and come taste it.",
		ctaPremios: "Explore the awards guide",
		ctaVariedades: "See olive varieties",
		ctaEncuentros: "See gatherings",
		methodEyebrow: "Method and sources",
		methodTitle: "How this guide was made",
		methodItems: [
			"Original plain-language synthesis of public data: it reproduces no tables or texts, only cited, rounded conclusions.",
			"Base: IOC (December 2025 stats, Nov 2025 WOD dossier), MAPA (24/25 year-end and 25/26 Q2 bulletins), MAPA year-2025 report.",
			"Trade wiring and prices: Plataforma Tierra (25/26 balance), Olimerca (Nov 2026 origins), Wikifarmer/Zeytin (FMC and value chains), Asoliva/EFEAgro, Mercacei/Cajamar.",
			"December 2026 snapshot: the FMC proposal closes comments 14 December; figures subject to revision (Eurostat/IOC).",
			"An independent page, sponsored by no one."
		],
		sourcesTitle: "Bibliography and links",
		sourceBook:
			"IOC, Dec-2025 stats & Nov-2025 WOD dossier; MAPA, 24/25 & 25/26 trade bulletins; Plataforma Tierra, 25/26 balance; Olimerca Nov-2026; Cajamar/Mercacei report; Asoliva; Wikifarmer, Zeytin.net, EFEAgro, Mercacei, El Confidencial, El Español.",
		sourceNote:
			"An original AOVE & Co guide. Data checked against sources; see the original documents for full series.",
		updated: "Last updated",
		breadcrumbHome: "Home",
		breadcrumbHistorias: "Publications",
		breadcrumbCurrent: "Spain in the world"
	}
};
