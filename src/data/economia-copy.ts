import type { Lang } from "../i18n/config";

export interface Cifra {
	valor: string;
	etiqueta: string;
	nota: string;
	fuente: string;
	url: string;
}

export interface FilaPrecio {
	categoria: string;
	precio: string;
	haceMes: string;
	interanual: string;
	destacada?: boolean;
}

export interface DatoInternacional {
	origen: string;
	dato: string;
	nota: string;
}

export interface BalanceItem {
	etiqueta: string;
	valor: string;
	nota: string;
}

export interface ItemTexto {
	titulo: string;
	texto: string;
}

export interface Posicion {
	org: string;
	texto: string;
}

export interface Faq {
	q: string;
	a: string;
}

export interface Fuente {
	nombre: string;
	nota: string;
	url: string;
}

export interface EconomiaCopy {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	badge: string;
	h1Lead: string;
	h1Highlight: string;
	lead: string;
	heroNote: string;
	intro: string[];
	cifras: {
		eyebrow: string;
		title: string;
		items: Cifra[];
		callout: string;
	};
	contexto: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		callout: string;
	};
	precios: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		tablaHead: {
			categoria: string;
			precio: string;
			haceMes: string;
			interanual: string;
		};
		tabla: FilaPrecio[];
		tablaNota: string;
		internacionalTitle: string;
		internacionalP1: string;
		internacional: DatoInternacional[];
		callout: string;
	};
	balance: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		items: BalanceItem[];
		callout: string;
	};
	problemas: {
		eyebrow: string;
		title: string;
		intro: string;
		items: ItemTexto[];
		callout: string;
	};
	medidas: {
		eyebrow: string;
		title: string;
		intro: string;
		items: ItemTexto[];
		posicionesTitle: string;
		posiciones: Posicion[];
		callout: string;
	};
	escenarios: {
		eyebrow: string;
		title: string;
		intro: string;
		items: ItemTexto[];
		callout: string;
	};
	historia?: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		p3?: string;
		grafico: {
			title: string;
			unit: string;
			highlightLabel: string;
			otherLabel: string;
			source: string;
			filas: { nombre: string; valorLabel: string }[];
		};
		graficoReciente: {
			title: string;
			unit: string;
			highlightLabel: string;
			otherLabel: string;
			source: string;
			filas: { nombre: string; valorLabel: string }[];
		};
		derrumbesTitle: string;
		derrumbes: ItemTexto[];
		distintoTitle: string;
		distinto: ItemTexto[];
		callout: string;
	};
	graficos: {
		precio: {
			title: string;
			unit: string;
			highlightLabel: string;
			otherLabel: string;
			source: string;
			filas: { nombre: string; valorLabel: string }[];
		};
		internacional: {
			title: string;
			unit: string;
			highlightLabel: string;
			otherLabel: string;
			source: string;
			filas: { nombre: string; valorLabel: string }[];
		};
		produccion: {
			title: string;
			unit: string;
			highlightLabel: string;
			otherLabel: string;
			source: string;
			filas: { nombre: string; valorLabel: string }[];
		};
	};
	faqTitle: string;
	faq: Faq[];
	ctaTitle: string;
	ctaText: string;
	ctaPrecios: string;
	ctaMundo: string;
	ctaEncuentros: string;
	methodEyebrow: string;
	methodTitle: string;
	methodItems: string[];
	sourcesTitle: string;
	sourcesNote: string;
	fuentes: Fuente[];
	updated: string;
	breadcrumbHome: string;
	breadcrumbHistorias: string;
	breadcrumbCurrent: string;
}

export const economiaCopy: Record<Lang, EconomiaCopy> = {
	es: {
		metaTitle:
			"La economía del aceite de oliva 2026/27: precios, medidas y escenarios | AOVE & Co",
		metaDescription:
			"Campaña 2026/27 del sector del aceite de oliva: precios en origen en mínimos desde 2021, cosecha récord de 1,6 Mt en España, la retirada obligatoria del 12 %, aranceles y escenarios, con fuentes oficiales contrastadas.",
		eyebrow: "Publicaciones · Mercado",
		badge: "Mercado · Campaña 2026/27",
		h1Lead: "Cosecha récord,",
		h1Highlight: "precio mínimo.",
		lead: "La campaña 2026/27 del aceite de oliva se ha vuelto a escribir en dos columnas: la mayor cosecha prevista de la historia reciente y los precios en origen más bajos desde la primavera de 2021. Entre las dos, una medida regulatoria inédita, un comercio internacional en retroceso y un sector partido en dos. Esta página reúne los datos, las medidas y los escenarios, con fuentes abiertas y fechadas.",
		heroNote:
			"Trabajo de investigación original de AOVE & Co, cortado a 21 de diciembre de 2026. Cada dato lleva su fuente; la bibliografía completa cierra la página. No reproduce textos ajenos.",
		intro: [
			"Esta página mira al sector del aceite de oliva con la disciplina de un informe: datos oficiales, fechas y fuentes públicas, cruzadas entre sí para explicar lo que está pasando y lo que puede venir. El corte es del 21 de diciembre de 2026, con la campaña 2026/27 en su semana 11–12 de comercialización.",
			"El titular es incómodo: una cosecha récord convive con los precios en origen más bajos en casi cinco años. Alrededor de esa paradoja gira todo lo demás —la retirada obligatoria del 12 % de la producción, los aranceles de Estados Unidos, la competencia de Túnez y Turquía, el informe del Tribunal de Cuentas Europeo sobre los controles— y el debate abierto entre productores, industria y regulador.",
			"Nada aquí es una recomendación de compra ni una opinión de mercado. Cada cifra lleva su fuente al pie y la lista completa cierra la página: si un dato no estaba publicado, no está en la página."
		],
		cifras: {
			eyebrow: "El boletín, en cuatro cifras",
			title: "El estado del sector, a 21 de diciembre de 2026",
			items: [
				{
					valor: "2,59 €/kg",
					etiqueta: "AOVE en origen",
					nota: "Media de operaciones de POOLred, 12–18 de diciembre. Un mes antes cotizaba a 3,26 €/kg: −21 % en cinco semanas. El boletín del MAPA recoge un −31,9 % frente a la misma semana de la campaña anterior.",
					fuente: "POOLred vía AgroCLM",
					url: "https://www.agroclm.com/2026/12/18/precio-medio-en-origen-del-aceite-de-oliva-18-diciembre-2026/"
				},
				{
					valor: "1,60 Mt",
					etiqueta: "Cosecha prevista en España",
					nota: "Aforo del MAPA a 1 de octubre, +23 % sobre la campaña anterior: la cuarta mayor de la historia. La Junta de Andalucía cifra 1,26 Mt solo en Andalucía (+29,3 %).",
					fuente: "MAPA",
					url: "https://www.mapa.gob.es/es/agricultura/temas/producciones-agricolas/aceite-oliva-y-aceituna-mesa/avances"
				},
				{
					valor: "3,74 Mt",
					etiqueta: "Producción mundial prevista",
					nota: "Estimación del COI (24-nov) frente a un consumo mundial de 3,42 Mt: superávit de unas 320.000 t y existencias mundiales en reconstrucción.",
					fuente: "Consejo Oleícola Internacional",
					url: "https://www.internationaloliveoil.org/la-produccion-mundial-de-aceite-de-oliva-crecera-un-64-en-2026-27-y-alcanzara-los-374-millones-de-toneladas?lang=es"
				},
				{
					valor: "12 %",
					etiqueta: "Retirada obligatoria de la producción",
					nota: "Unas 188.000 t almacenadas sin compensación pública hasta el 30 de septiembre de 2027. El MAPA puede revisarla a la baja desde el 31 de diciembre; nunca se había activado.",
					fuente: "BOE, 6-nov-2026",
					url: "https://www.boe.es/buscar/doc.php?id=BOE-A-2026-23330"
				}
			],
			callout:
				"Cosecha récord, precio mínimo y una herramienta regulatoria estrenada: la campaña 2026/27 es una clase de economía del aceite, no solo un precio."
		},
		contexto: {
			eyebrow: "00 · El contexto",
			title: "Cómo llegamos aquí",
			p1: "El ciclo reciente tiene forma de descenso escalonado. La campaña 2023/24, de cosecha corta (855.600 t según el MAPA), pagó medias de AOVE en origen por encima de 8 €/kg; 2024/25 volvió a 1,42 Mt y 2025/26 se cerró provisionalmente en 1,31 Mt, ya en descenso de precio: en diciembre de 2025 el AOVE cotizaba a 4,02 €/kg. Detrás, un consumo que no despega.",
			p2: "La primavera de 2026 cambió el guion. Temperaturas suaves y lluvias generosas dieron buena floración y cuajado, y el aforo del MAPA (1 de octubre) anticipó 1,6 Mt en España —la cuarta mayor de la historia— con existencias de enlace de 357.000 t. La suma superó el umbral del 120 % que la Orden APA/1145/2026 fija para activar la retirada obligatoria. Ahí arrancó el estreno del mecanismo… y el descenso del precio.",
			callout:
				"La sobreoferta se escribió en primavera; la retirada, en octubre; el desplome del precio, en noviembre y diciembre."
		},
		precios: {
			eyebrow: "01 · El precio",
			title: "El precio en origen: cinco semanas de caída, con aceleración en diciembre",
			p1: "La campaña arrancó en octubre con el AOVE en torno a 3,1–3,2 €/kg y tocó techo a mediados de noviembre: 3,26 €/kg en la serie semanal de POOLred que difunde COAG Jaén; el boletín del MAPA llegó a recoger 3,43 €/kg como máximo de campaña. Desde finales de noviembre la caída es continua y en diciembre se aceleró: Oleista cuantifica −11,7 % de AOVE, −17,6 % de virgen y −18,2 % de lampante en los diez días previos al 21 de diciembre.",
			p2: "La foto de cierre, con tres termómetros que coinciden: el boletín del MAPA sitúa la media de todas las categorías en 2,82 €/kg —el nivel más bajo desde abril de 2021—, POOLred cierra la semana del 12–18 de diciembre con el AOVE a 2,59 €/kg y la cotización de referencia de INFAOLIVA bajaba a 2,35 €/kg, un −41 % interanual.",
			tablaHead: {
				categoria: "Categoría",
				precio: "Precio (12–18 dic)",
				haceMes: "Hace un mes",
				interanual: "Vs. campaña anterior"
			},
			tabla: [
				{
					categoria: "AOVE",
					precio: "2,59 €/kg",
					haceMes: "3,26 €/kg",
					interanual: "−31,9 %",
					destacada: true
				},
				{
					categoria: "Aceite de oliva virgen",
					precio: "2,34 €/kg",
					haceMes: "2,91 €/kg",
					interanual: "−25,9 %"
				},
				{
					categoria: "Lampante",
					precio: "2,18 €/kg",
					haceMes: "2,73 €/kg",
					interanual: "−24,4 %"
				},
				{
					categoria: "Media de todas las categorías (MAPA, 7–13 dic)",
					precio: "2,82 €/kg",
					haceMes: "—",
					interanual: "−25,0 % · mínimo desde abril de 2021"
				}
			],
			tablaNota:
				"Series distintas con la misma curva: POOLred mide operaciones reales a granel (difusión semanal de COAG Jaén vía AgroCLM), el boletín del MAPA promedia mercados representativos y la variación interanual es de la semana 49 del boletín. No son exactamente el mismo indicador; coinciden en la dirección.",
			internacionalTitle: "Y frente al resto del Mediterráneo",
			internacionalP1:
				"El desplome no es solo español, pero España marca el suelo del mercado. Con datos del COI a 19 de noviembre, el AOVE de Jaén cotizaba a 342 €/100 kg, frente a 455 de Bari (−25 %) y 370 de Chania (−8 %). A cierre de diciembre, Oleista deja el AOVE español a 2,65 €/kg frente al italiano a 4,31 €/kg.",
			internacional: [
				{
					origen: "Italia",
					dato: "4,31 €/kg de AOVE",
					nota: "ISMEA, 2.ª semana de diciembre: −39,6 % interanual. El granel español va un 25 % por debajo."
				},
				{
					origen: "Grecia",
					dato: "3,20 €/kg de AOVE",
					nota: "Oleista, 15-dic. En el Peloponeso el granel cotiza 2,75–2,80 €/kg y los costes de producción se estiman en 3,70–4,00 €/kg."
				},
				{
					origen: "Portugal",
					dato: "3,07 €/kg de AOVE",
					nota: "Oleista, cierre de noviembre: también por debajo de costes, según el sector."
				},
				{
					origen: "Túnez",
					dato: "3,33 €/kg de AOVE",
					nota: "7-dic. Entra en EE. UU. sin arancel: sus envíos crecen un 64 % en un año, presionando el segundo mercado del AOVE español."
				}
			],
			callout:
				"El desplome es mediterráneo, pero el comprador a granel mira primero a España: primera productora mundial y precio más bajo. El resto cotiza con ella como referencia."
		},
		balance: {
			eyebrow: "02 · El balance",
			title: "Producción, existencias y comercio: la aritmética de la sobreoferta",
			p1: "La campaña parte de existencias iniciales de 357.000 t y una producción estimada de 1,60 Mt (+23 %), la cuarta mayor de la historia. A 30 de noviembre ya se habían molturado 403.800 t (+32,5 % sobre el mismo periodo de la campaña anterior, y un 50 % sobre la media de las cuatro últimas), con 332.300 t solo en noviembre: el pico de molturación, tal y como se temía.",
			p2: "El resto del balance acompaña: salidas totales al mercado de 256.200 t acumuladas (exportaciones 164.500 t, +9,2 %; consumo interior aparente 91.600 t, +8,2 %) y existencias finales de 535.600 t, un 37,8 % por encima de la media de las cuatro últimas campañas. El consumo, eso sí, es el eslabón flojo: ANIERAC cerró la campaña 2025/26 con las ventas envasadas de aceites de oliva un 6,18 % abajo (el AOVE, −8 %), y el COI prevé 510.000 t para España este año. El cuadro mundial agrava la lectura: 3,74 Mt de producción frente a 3,42 Mt de consumo, y un comercio internacional en retroceso (importaciones −10,5 %, exportaciones −11,4 %).",
			items: [
				{
					etiqueta: "Producción prevista · España",
					valor: "1,60 Mt (+23 %)",
					nota: "Aforo del MAPA a 1 de octubre. Andalucía concentra 1,26 Mt (+29 %) y Jaén hasta 575.000 t."
				},
				{
					etiqueta: "Producción acumulada · 30 de noviembre",
					valor: "403.800 t (+32,5 %)",
					nota: "Solo en noviembre, 332.300 t. La campaña va un 50 % por encima de la media de las cuatro últimas (MAPA/SIMO)."
				},
				{
					etiqueta: "Superávit mundial",
					valor: "≈ 320.000 t",
					nota: "3,74 Mt de producción frente a 3,42 Mt de consumo estimados por el COI."
				},
				{
					etiqueta: "Existencias · España, fin de noviembre",
					valor: "535.600 t",
					nota: "+37,8 % sobre la media de cuatro campañas. Incluso descontada la retirada del 12 %, hay 27.600 t más disponibles que en noviembre de 2025."
				},
				{
					etiqueta: "Salidas al mercado · oct+nov",
					valor: "256.200 t (+8,9 %)",
					nota: "Exportaciones 164.500 t (+9,2 %) y consumo interior aparente 91.600 t (+8,2 %): mucho volumen, poco precio."
				},
				{
					etiqueta: "Exportación española · campaña 2025/26",
					valor: "1,01 Mt y 4.527 M€ (−11 %)",
					nota: "Volumen −3 % y valor unitario −12 %: se exporta casi lo mismo, a 4,47 €/kg de media. España sigue siendo el primer exportador mundial (41,9 % de cuota, dato 2025)."
				}
			],
			callout:
				"La sobreoferta no es un titular: está en los depósitos. Y con ella, el precio."
		},
		problemas: {
			eyebrow: "04 · Los problemas",
			title: "Cinco grietas del sector en esta campaña",
			intro:
				"Del balance a la factura. Estos son los problemas que las fuentes documentan ahora mismo:",
			items: [
				{
					titulo: "Precios por debajo de costes",
					texto: "Los costes de explotación por kilo subieron un 45–54 % desde 2020, según AEMO: producir un kilo cuesta hoy entre 3,08 € en superintensivo y 5,31 € en olivar de montaña. Con el AOVE en origen a 2,59 €/kg, ni el modelo más eficiente cubre costes. Las Cuentas Económicas de la Agricultura recogen para 2026 una caída del 11,5 % del valor de la producción de aceite y un −7,3 % de la renta agraria. COAG pide a AICA que actúe de oficio contra las ventas a pérdidas."
				},
				{
					titulo: "Sobreoferta y pico de molturación",
					texto: "Noviembre puso en el mercado unas 130.000 t de salidas, un 9,2 % más y el mayor volumen de un noviembre en cinco campañas (Cooperativas Agro-alimentarias): en total había 27.600 t más disponibles que un año antes pese a la retirada. Los envasadores esperan precios aún más bajos y ralentizan compras, lo que añade presión sobre el origen."
				},
				{
					titulo: "Comercio exterior en reverso",
					texto: "El arancel del 15 % en EE. UU. —en vigor desde agosto de 2025, con propuesta de subir la tarifa al 20 %— y el 0 % de Túnez han cambiado la partida: los envíos tunecinos a EE. UU. crecen un 64 % y España ha perdido el liderazgo de su segundo mercado tras quince años. La exportación española facturó un 11 % menos en la campaña 2025/26."
				},
				{
					titulo: "Controles desiguales en la UE",
					texto: "El Tribunal de Cuentas Europeo (SR 01/2026) encuentra un marco jurídico exhaustivo pero una aplicación incompleta: el 32 % de los controles detecta no conformidad de categoría, los controles de importaciones son «inexistentes o esporádicos» en los países visitados y la trazabilidad es complicada. España figura entre las mejores prácticas, pero con sanciones lentas."
				},
				{
					titulo: "Una medida con grietas",
					texto: "La retirada del 12 % se activó sin compensación, no computa el aceite de octubre y obliga a almacenar sin asegurar precio. El origen la celebra como histórica pero corta; la industria la recurre por alterar la oferta y la demanda. Y la revisión del 31 de diciembre solo puede ajustarla a la baja."
				}
			],
			callout:
				"Ninguna de las cinco grietas se cierra con una sola medida: esta campaña las agrava todas a la vez."
		},
		medidas: {
			eyebrow: "05 · Las respuestas",
			title: "Las medidas de 2026, en orden de aparición",
			intro: "Cronología con fecha y alcance. Qué cambia y a quién obliga:",
			items: [
				{
					titulo: "Orden APA/1145/2026 · BOE 30-oct",
					texto: "La norma de comercialización de la campaña. Fija la activación (existencias + producción ≥ 120 % de la media de seis campañas), el techo del 20 % de retirada y quién está obligado: solo las almazaras, no los envasadores. Se aprobó con informe previo de la CNMC."
				},
				{
					titulo: "Resolución de activación · BOE 6-nov",
					texto: "Retirada obligatoria del 12 % de la producción declarada desde noviembre, almacenada sin compensación hasta el 30 de septiembre de 2027: unas 188.000 t. Vía SIMO se comprueba que las existencias no bajen del umbral; los controles corren a cargo de las comunidades autónomas."
				},
				{
					titulo: "Reglamentos UE 2026/2358 y 2026/2342 · en vigor 24-oct",
					texto: "Variedad obligatoria en la etiqueta de los AOVE monovarietales de koroneiki y nocellara del Belice, con límite de esteroles adaptado (≥ 800 mg/kg) y trazabilidad obligatoria de la almazara al envasado. Más información para el consumidor y mejor control de los monovarietales auténticos."
				},
				{
					titulo: "Tribunal de Cuentas · 14-ene",
					texto: "El informe SR 01/2026 recomienda a la Comisión reforzar la supervisión de los sistemas nacionales, aclarar las normas de mezclas, mejorar los controles de contaminantes —incluido el aceite importado— y estandarizar la trazabilidad."
				},
				{
					titulo: "Revisión del 31-dic · pendiente",
					texto: "El MAPA debe revisar la retirada a partir del 31 de diciembre y solo puede ajustarla a la baja. Con precios en mínimos y más de medio centenar de almazaras recurrentes, la revisión llega cargada de expectación."
				}
			],
			posicionesTitle: "Y quién está a favor y en contra",
			posiciones: [
				{
					org: "COAG",
					texto: "A favor: «hito histórico» y medida exigida durante casi una década. Pide a AICA que investigue las ventas a pérdidas y avisa de la cosecha turca prevista (~550.000 t)."
				},
				{
					org: "UPA",
					texto: "A favor: estabilidad frente a los «dientes de sierra». Denuncia que las importaciones superan el propio 12 % retirado y que el litro en tienda ronda los 3 €."
				},
				{
					org: "ASAJA",
					texto: "A favor con matices: «no es una solución definitiva». Pide frenar las importaciones y suspender el perfeccionamiento activo mientras dure la retirada."
				},
				{
					org: "Cooperativas Agro-alimentarias",
					texto: "A favor, pidiendo revisar la excepción de octubre, que puede generar tratos desiguales dentro de la misma campaña."
				},
				{
					org: "Unión de Uniones",
					texto: "El 12 % se queda corto: apuntaba al techo del 20 % de la norma."
				},
				{
					org: "ANIERAC",
					texto: "En contra y con recurso: «altera la ley de la oferta y la demanda». Apuesta por abrir nuevos mercados y recuerda que la medida solo rige en España."
				},
				{
					org: "ASOLIVA",
					texto: "En contra: supone «una pérdida de competitividad para el aceite español». Prefiere promoción, consumo y gestión diplomática con Washington."
				},
				{
					org: "INFAOLIVA",
					texto: "Crítica: más de 50 almazaras recurren y la medida «no está frenando la tendencia bajista». Pide almacenamiento privado voluntario remunerado y abordar importaciones y nuevas plantaciones."
				},
				{
					org: "CNMC",
					texto: "No discute el diagnóstico de sobreoferta, pero advierte: restringir la oferta puede afectar a precios, calidad y variedad, «especialmente para los consumidores de menor renta»."
				}
			],
			callout:
				"El mapa de posiciones parte al sector por el eje de siempre: origen a favor, industria en contra, y Competencia mirando de cerca."
		},
		escenarios: {
			eyebrow: "06 · Escenarios",
			title: "Qué puede pasar en 2027",
			intro:
				"Nadie tiene la bola de cristal, pero las fuentes marcan las bisagras del año. Tres preguntas lo deciden:",
			items: [
				{
					titulo: "La oferta, y cuánta queda fuera",
					texto: "La revisión del 31 de diciembre solo puede bajar el 12 %. Si la cosecha confirma el aforo y Turquía y Túnez mantienen volumen, la oferta seguirá holgada; si el frío o la sequía recortan la molienda, la medida ganaría margen. El COI insiste en la volatilidad estructural del mercado."
				},
				{
					titulo: "El precio, anclado abajo",
					texto: "Con costes de 3,08–5,31 €/kg y AOVE en 2,59 €/kg, la recuperación exigiría menos oferta, importaciones controladas o más demanda. La referencia a la baja es 2020/21 (2,88 €/kg de media); a la alta, el aceite en depósito hasta septiembre de 2027."
				},
				{
					titulo: "El exterior, en revisión permanente",
					texto: "EE. UU. aplica un arancel del 15 % al aceite de la UE desde agosto de 2025 —Túnez entra con 0 %— y debate una tarifa de hasta el 20 % con audiencias desde el 25 de enero; la propuesta de tasa por buque de la FMC está en periodo de comentarios; China anuncia rebajar sus aranceles a la mitad y se abre la vía India y Mercosur. El segundo mercado del AOVE español es la incógnita del año."
				},
				{
					titulo: "La industria, en movimiento",
					texto: "Mientras el origen pierde valor, el envasado se concentra: Acesur y Dcoop se hacen con Deoleo por 520 millones de euros en plena crisis de precios, y aparecen nuevas almazaras y proyectos de refinería y marca blanca. La consolidación también es una respuesta de mercado a la sobreoferta."
				}
			],
			callout:
				"La campaña de los mínimos no se cierra en diciembre: se resuelve en los depósitos, en Bruselas y en Washington."
		},
		historia: {
			eyebrow: "03 · La mirada larga",
			title: "¿Cambia algo respecto a otros años? El ciclo, contado desde 1997",
			p1: "El vaivén no es nuevo. Entre 1997 y 2022, el AOVE de Jaén no salió de la banda de 1,79 a 3,74 €/kg de media anual (serie de POOLred difundida por el Instituto de Estudios Giennenses), con mínimos en 2011 (1,91) y máximos en 2017 (3,74), y con dos derrumbes tras cosechas récord: 2014 y 2019. El ciclo de 2021–2024 rompió la banda al doble —media de 8,00 €/kg en la campaña 2023/24, con máximo semanal de 9,03 €/kg en enero de 2024— y la campaña actual vuelve a la banda por abajo, tras dos cosechas holgadas y una tercera prevista de récord.",
			p2: "Los derrumbes anteriores se trataron con la caja de herramientas de entonces: ayudas europeas al almacenamiento privado, voluntarias y remuneradas, activadas en 2011/12 y en 2019/20. La de 2019, tras la cosecha récord de 1,78 Mt de 2018/19, acogió 213.445 t en la UE en cuatro licitaciones, con más de 27 M€ de ayuda en España; las dos primeras rondas se quedaron en 21.279 t y Cooperativas Agro-alimentarios las llamó «fracaso». En 2015, tras la cosecha grande de 2013/14, no hubo ayuda para el aceite —la que abrió la Comisión en enero fue para el porcino— y la recuperación la trajo el hundimiento de la cosecha italiana por la Xylella: el AOVE de Jaén pasó de 2,25 €/kg de media en 2014 a 3,34 en 2015, con máximo de 4,23 en agosto.",
			p3: "La lección que repite la hemeroteca: ninguna medida de mercado detuvo una caída por sí sola. El giro siempre lo dio la cosecha siguiente —corta, como la sequía de 2015 o las 666.000 t de 2022/23— o el agotamiento de existencias. Con esa lente, la pregunta de 2026/27 no es si el vaivén volverá: es qué gana el sector guardando hoy el 12 % para la próxima campaña corta.",
			grafico: {
				title: "El precio anual en origen, Jaén (2011–2025)",
				unit: "€/kg · media anual, AOVE",
				highlightLabel: "El pico de la crisis de sequía",
				otherLabel: "El resto de la serie",
				source:
					"POOLred, serie anual difundida por el Observatorio económico de la provincia de Jaén (IEG, Diputación de Jaén), que la publica como «precio medio actualizado»; media de cada año natural.",
				filas: [
					{ nombre: "2011", valorLabel: "1,91 €/kg" },
					{ nombre: "2012", valorLabel: "1,99 €/kg" },
					{ nombre: "2013", valorLabel: "2,51 €/kg" },
					{ nombre: "2014", valorLabel: "2,25 €/kg" },
					{ nombre: "2015", valorLabel: "3,34 €/kg" },
					{ nombre: "2016", valorLabel: "3,19 €/kg" },
					{ nombre: "2017", valorLabel: "3,74 €/kg" },
					{ nombre: "2018", valorLabel: "2,90 €/kg" },
					{ nombre: "2019", valorLabel: "2,27 €/kg" },
					{ nombre: "2020", valorLabel: "2,11 €/kg" },
					{ nombre: "2021", valorLabel: "3,02 €/kg" },
					{ nombre: "2022", valorLabel: "3,63 €/kg" },
					{ nombre: "2023", valorLabel: "6,80 €/kg" },
					{ nombre: "2024", valorLabel: "6,73 €/kg" },
					{ nombre: "2025", valorLabel: "3,92 €/kg" }
				]
			},
			graficoReciente: {
				title: "El ciclo reciente, por campañas",
				unit: "€/kg · media de campaña, España (MAPA)",
				highlightLabel: "Pico de la crisis y campaña en curso",
				otherLabel: "Otras campañas",
				source:
					"MAPA, boletines semanales de precios: media de las semanas de cada campaña. 2026/27: media de las 11 primeras semanas.",
				filas: [
					{ nombre: "2019/20", valorLabel: "2,10 €/kg" },
					{ nombre: "2020/21", valorLabel: "2,88 €/kg" },
					{ nombre: "2021/22", valorLabel: "3,44 €/kg" },
					{ nombre: "2022/23", valorLabel: "5,93 €/kg" },
					{ nombre: "2023/24", valorLabel: "8,00 €/kg" },
					{ nombre: "2024/25", valorLabel: "4,48 €/kg" },
					{ nombre: "2025/26", valorLabel: "4,10 €/kg" },
					{ nombre: "2026/27 · parcial", valorLabel: "3,19 €/kg" }
				]
			},
			derrumbesTitle: "Los derrumbes anteriores, y qué se hizo entonces",
			derrumbes: [
				{
					titulo: "2011/12 · La primera ayuda al almacenamiento",
					texto: "Con el virgen en 1,691 €/kg, la Comisión abrió por primera vez el almacenamiento privado con este producto: hasta 100.000 t españolas a seis meses. La primera acogida fue de 44.338 t y una segunda ronda siguió en febrero de 2012. Voluntaria y remunerada."
				},
				{
					titulo: "2015 · Cosecha récord, sin ayuda y con recuperación importada",
					texto: "Tras la cosecha grande de 2013/14, el lampante de Jaén promedió 1,57 €/kg en el año y la ayuda que se abrió en enero de 2015 fue para el porcino, no para el aceite. La subida la trajo la Xylella italiana: de 2,25 €/kg de media en 2014 a 3,34 en 2015, con máximo de 4,23 en agosto."
				},
				{
					titulo: "2019/20 · El comparando más directo",
					texto: "Tras la cosecha récord de 1,78 Mt de 2018/19, el AOVE andaluz promedió 2,53 €/kg y el lampante de Jaén llegó a 1,47 en diciembre. La UE pagó almacenamiento privado en cuatro licitaciones: 213.445 t acogidas —149.630 españolas en la tercera— y más de 27 M€ de ayuda. Y el precio siguió cayendo hasta diciembre de 2019."
				},
				{
					titulo: "2021–2024 · El pico que rompió la banda",
					texto: "Sequía, cosechas de 666.000 y 855.000 t y existencias en mínimos: el AOVE promedió 8,00 €/kg en 2023/24, con máximo semanal de 9,03 €/kg. En el lineal, botellas de 9,90 € y marca blanca por encima de 10 €/litro. El consumo interior se hundió de 542.900 t a 348.700 t."
				}
			],
			distintoTitle: "Y qué es distinto esta vez",
			distinto: [
				{
					titulo: "La herramienta ya no es voluntaria",
					texto: "El almacenamiento privado de 2019 fue voluntario y pagado; esta vez la retirada del 12 % es obligatoria, sin compensación y con revisión solo a la baja. Es el estreno del RD 84/2021, concebido para esto hace cinco años."
				},
				{
					titulo: "La oferta ya no depende solo del clima",
					texto: "Las cosechas de 1,3–1,5 Mt se han vuelto recurrentes y el aforo anticipa 1,6 Mt: la capacidad estructural del olivar ha crecido. La recuperación de 2027 no puede quedar supeditada a esperar una sequía."
				},
				{
					titulo: "El consumo ya conoció el techo",
					texto: "El pico de precios cortó un tercio del consumo interior español y tres campañas después aún no lo ha recuperado del todo (475.000 t en 2025/26). Una demanda frágil modera los rebotes que el ciclo suele traer."
				},
				{
					titulo: "El tablero exterior cambió",
					texto: "En 2019 el arancel de EE. UU. golpeaba a España e Italia por igual; ahora España paga un 15 % y Túnez entra con 0 %, con sus envíos a EE. UU. subiendo un 64 %. La cosecha mundial récord prevista (3,74 Mt) remata la sobreoferta."
				}
			],
			callout:
				"Dos lecciones de la hemeroteca: ninguna medida de mercado detuvo una caída por sí sola, y el giro lo dio siempre la cosecha siguiente. La novedad de 2026/27 es que el sector, por primera vez, guarda su propio aceite esperándola."
		},
		graficos: {
			precio: {
				title: "El AOVE en origen, semana a semana",
				unit: "€/kg · cosecha nueva, POOLred",
				highlightLabel: "Última semana disponible",
				otherLabel: "Semanas anteriores",
				source:
					"Serie semanal de POOLred (cosecha 2026/27) difundida por COAG Jaén vía AgroCLM. El máximo semanal recogido por el boletín del MAPA fue de 3,43 €/kg.",
				filas: [
					{ nombre: "31 oct – 6 nov", valorLabel: "3,10 €/kg" },
					{ nombre: "7 – 13 nov", valorLabel: "3,18 €/kg" },
					{ nombre: "14 – 20 nov", valorLabel: "3,26 €/kg" },
					{ nombre: "21 – 27 nov", valorLabel: "3,15 €/kg" },
					{ nombre: "28 nov – 4 dic", valorLabel: "2,99 €/kg" },
					{ nombre: "4 – 10 dic", valorLabel: "2,86 €/kg" },
					{ nombre: "12 – 18 dic", valorLabel: "2,59 €/kg" }
				]
			},
			internacional: {
				title: "El AOVE en origen, por países",
				unit: "€/kg · diciembre de 2026",
				highlightLabel: "España",
				otherLabel: "Resto de orígenes",
				source:
					"Oleista, que agrega observatorios públicos: España a 21-dic, Italia a 13-dic, Grecia a 15-dic, Portugal a 30-nov y Túnez a 7-dic.",
				filas: [
					{ nombre: "España", valorLabel: "2,65 €/kg" },
					{ nombre: "Italia", valorLabel: "4,31 €/kg" },
					{ nombre: "Grecia", valorLabel: "3,20 €/kg" },
					{ nombre: "Portugal", valorLabel: "3,07 €/kg" },
					{ nombre: "Túnez", valorLabel: "3,33 €/kg" }
				]
			},
			produccion: {
				title: "Cinco campañas de vaivén en España",
				unit: "millones de toneladas",
				highlightLabel: "Cosecha prevista (aforo)",
				otherLabel: "Campañas cerradas",
				source:
					"MAPA, informes de situación de mercado (SIMO), datos provisionales. 2026/27: aforo oficial a 1 de octubre de 2026, sujeto a revisión.",
				filas: [
					{ nombre: "2022/23", valorLabel: "0,67 Mt" },
					{ nombre: "2023/24", valorLabel: "0,86 Mt" },
					{ nombre: "2024/25", valorLabel: "1,42 Mt" },
					{ nombre: "2025/26", valorLabel: "1,31 Mt" },
					{ nombre: "2026/27 · aforo", valorLabel: "1,60 Mt" }
				]
			}
		},
		faqTitle: "Preguntas frecuentes",
		faq: [
			{
				q: "¿Por qué baja el precio si hay retirada obligatoria?",
				a: "Porque la medida retira aceite futuro y el mercado está en el pico de molturación: en noviembre había 27.600 t más disponibles que un año antes pese al 12 %. Además, el aceite de octubre no computa y las importaciones no se han frenado. La retirada actúa con retardo; el precio, a diario."
			},
			{
				q: "¿Qué es exactamente la retirada obligatoria?",
				a: "Un mecanismo del Real Decreto 84/2021 activado por primera vez: cada almazara debe almacenar el 12 % de su producción declarada desde noviembre —el de octubre no computa—, sin compensación pública, hasta el 30 de septiembre de 2027. Unas 188.000 t en total."
			},
			{
				q: "¿Quién está obligado a retirar?",
				a: "Solo las almazaras. Los envasadores no, y por eso ANIERAC —la industria envasadora— ha recurrido la resolución y pide un tratamiento igualitario de toda la cadena."
			},
			{
				q: "¿El precio actual cubre los costes de producción?",
				a: "No. Con el AOVE en origen a 2,59 €/kg y costes que van de 3,08 €/kg en superintensivo a 5,31 €/kg en montaña, ninguna explotación cubre costes. El sector agrario pide que se controle de oficio la venta por debajo de costes."
			},
			{
				q: "¿Lo nota quien compra aceite en el súper?",
				a: "Sí, pero en el otro sentido: el litro ronda los 3 € en tienda mientras el origen cotiza por debajo de los costes. La CNMC advierte de que restringir la oferta podría encarecer el producto y reducir variedad, especialmente para los consumidores de menor renta."
			},
			{
				q: "¿El informe del Tribunal de Cuentas habla de fraude?",
				a: "De calidad de los controles, no de fraude generalizado: el 93 % de los análisis fisicoquímicos resultan conformes. El problema detectado es la aplicación desigual entre Estados miembros y controles de importaciones casi inexistentes en los países auditados."
			},
			{
				q: "¿Y los aranceles de Estados Unidos?",
				a: "Un 15 % sobre el aceite de la UE en vigor desde el 7 de agosto de 2025 —Túnez entra con 0 %—, con propuestas para subir la tarifa al 20 % (audiencias desde el 25 de enero de 2027) y una tasa por buque en periodo de comentarios. A cierre de esta página, ningún recargo nuevo estaba en vigor."
			},
			{
				q: "¿Ya hubo desplomes así? ¿Qué se hizo entonces?",
				a: "Sí: tras las cosechas récord de 2014 y de 2018/19 (1,78 Mt). En 2011/12 y en 2019/20 la UE pagó almacenamiento privado voluntario —44.338 t y 213.445 t acogidas—; en 2015 no hubo ayuda para el aceite y el precio se recuperó con la cosecha corta italiana. En ningún caso constan medidas que frenasen la caída por sí solas: el giro vino siempre con la cosecha siguiente."
			},
			{
				q: "¿Qué mirar a partir de ahora?",
				a: "La revisión del 31 de diciembre (solo a la baja), el ritmo de salidas y existencias del SIMO, el volumen de importaciones y las audiencias de aranceles en Washington. La página se actualizará cuando se mueva algo de esto."
			}
		],
		ctaTitle: "Si vendes aceite, esto también es tu mercado",
		ctaText:
			"El precio en origen marca los márgenes de todos los eslabones. Para entenderlo por dentro: cómo se forma el precio de una botella, el mapa mundial del aceite español y los encuentros para probarlo en persona.",
		ctaPrecios: "Por qué un AOVE cuesta 8 € y otro 30 €",
		ctaMundo: "El aceite español en el mundo",
		ctaEncuentros: "Ver encuentros",
		methodEyebrow: "Método y fuentes",
		methodTitle: "Cómo se ha hecho esta investigación",
		methodItems: [
			"Síntesis original de AOVE & Co, escrita en palabras propias; no reproduce textos ajenos.",
			"Corte a 21 de diciembre de 2026, con la campaña 2026/27 en su semana 11–12 de comercialización.",
			"Fuentes primarias: COI, MAPA (boletines y coyuntura), POOLred, AICA, CNMC, BOE, Tribunal de Cuentas Europeo, Oleista y prensa del sector; cada dato lleva su fuente y la bibliografía completa cierra la página.",
			"La mirada histórica usa la serie anual de POOLred difundida por el Instituto de Estudios Giennenses (Diputación de Jaén), los boletines del MAPA y los informes de campaña del Observatorio andaluz; las medidas anteriores se contrastan con FEGA y la Comisión Europea.",
			"Los precios de categoría proceden de series distintas (POOLred, boletín del MAPA, INFAOLIVA, ISMEA): en cada caso se indica qué mide cada una.",
			"Cifras provisionales donde corresponde: los balances de campaña se cierran con datos definitivos y las previsiones (COI, aforos) pueden revisarse.",
			"Página independiente y sin patrocinio; no es asesoría financiera ni comercial."
		],
		sourcesTitle: "Bibliografía",
		sourcesNote:
			"Lista de fuentes abiertas y contrastadas usadas en esta página, en el orden en que aparecen los datos. El punto de partida fue una lista de recursos del sector enlazados y verificables.",
		fuentes: [
			{
				nombre: "Fuentes para investigar el sector del aceite de oliva (lista de partida)",
				nota: "Repositorio enlazado de precios, estadística, comercio, competencia y normativa que ha servido de mapa para esta investigación.",
				url: "https://fuentes-aceite-oliva-js.app.pally.site/"
			},
			{
				nombre: "COI · Estimaciones del mercado 2026/27 (24-nov-2026)",
				nota: "Producción mundial 3,74 Mt (+6,4 %), consumo 3,42 Mt, comercio internacional en retroceso.",
				url: "https://www.internationaloliveoil.org/la-produccion-mundial-de-aceite-de-oliva-crecera-un-64-en-2026-27-y-alcanzara-los-374-millones-de-toneladas?lang=es"
			},
			{
				nombre: "COI · Precios en los mercados de origen (Jaén, Bari, Chania, 19-nov-2026)",
				nota: "AOVE: 342 €/100 kg en Jaén, 455 en Bari, 370 en Chania.",
				url: "https://www.internationaloliveoil.org/wp-content/uploads/2025/03/IOC-prices-rev-0-1.html"
			},
			{
				nombre: "MAPA · Boletín semanal de precios de aceite de oliva (semana 49, 2026)",
				nota: "Series semanales por categoría y comparativas con campañas anteriores.",
				url: "https://www.mapa.gob.es/dam/mapa/contenido/agricultura/temas/producciones-agricolas/frutas-y-hortalizas/aceite-de-oliva-y-aceituna-de-mesa/precios/49-2026-bolet-n-semanal-precios-aceite-de-oliva.pdf"
			},
			{
				nombre: "MAPA · Informe semanal de coyuntura (S-49, 30-nov–6-dic)",
				nota: "Comentario de tendencia de los aceites de oliva y orujos.",
				url: "https://www.mapa.gob.es/es/estadistica/temas/publicaciones/informe-semanal-coyuntura/2026"
			},
			{
				nombre: "MAPA · Avances e informes de situación de mercado",
				nota: "Producción, existencias y salidas mensuales; aforo 2026/27 e informe con datos de noviembre (emisión 17-dic-2026).",
				url: "https://www.mapa.gob.es/es/agricultura/temas/producciones-agricolas/aceite-oliva-y-aceituna-mesa/avances"
			},
			{
				nombre: "MAPA · Informe final de la campaña 2025/26 (27-oct-2026)",
				nota: "Balance provisional 2025/26: 1.305.800 t de producción, 475.000 t de consumo interior y 1.008.900 t de exportaciones.",
				url: "https://www.mapa.gob.es/dam/mapa/contenido/agricultura/temas/producciones-agricolas/frutas-y-hortalizas/aceite-de-oliva-y-aceituna-de-mesa/avances-e-informes-de-situacion-de-mercado/informe-mensual-de-la-situaci-n-de-mercado-del-sector-del-aceite-de-oliva-y-la-aceituna-de-mesa_septiembre-2026.pdf"
			},
			{
				nombre: "MAPA · Boletín de comercio exterior, campaña 2025/26",
				nota: "Exportaciones 1.012.021 t (−3 %) y 4.527 M€ (−11 %); importaciones 243.980 t (+18 %), Túnez y Portugal a la cabeza.",
				url: "https://www.mapa.gob.es/dam/mapa/contenido/agricultura/temas/producciones-agricolas/frutas-y-hortalizas/aceite-de-oliva-y-aceituna-de-mesa/boletin-comercio-exterior/boletin-comercio-exterior-ao-oct-2025-may-2026.pdf"
			},
			{
				nombre: "MAPA · Análisis del comercio exterior, informe de producto: aceite de oliva 2025",
				nota: "Año 2025: 4.838 M€ exportados (−21,6 %), precio medio 4,51 €/kg y cuota mundial del 41,9 %.",
				url: "https://www.mapa.gob.es/dam/mapa/contenido/ministerio/servicios/servicios-de-informacion/analisis-y-prospectiva/comercio-exterior/informes-de-productos/informes-productos-agroalimentarios-y-pesqueros/productos-2025/aceite-de-oliva-2025.pdf"
			},
			{
				nombre: "Cooperativas Agro-alimentarias · Avance de situación de mercado, noviembre 2026 (11-dic)",
				nota: "Salidas de noviembre ~130.340 t (+9,2 %), existencias y lectura de campaña.",
				url: "https://www.agro-alimentarias.coop/posts/situacion-mercado-sector-aceite-de-oliva-y-aceituna-de-mesa-noviembre-2026"
			},
			{
				nombre: "AICA · Datos mensuales del mercado",
				nota: "Producción acumulada, existencias y salidas; base de los balances oficiales.",
				url: "https://aica.gob.es/"
			},
			{
				nombre: "POOLred (Fundación del Olivar), difusión COAG Jaén vía AgroCLM (18-dic y 21-dic)",
				nota: "Operaciones reales a granel: AOVE 2,59 €/kg (12–18 dic); caída en picado a 2,58 €/kg (15–21 dic).",
				url: "https://www.agroclm.com/2026/12/18/precio-medio-en-origen-del-aceite-de-oliva-18-diciembre-2026/"
			},
			{
				nombre: "INFAOLIVA · Cotización de referencia (21-dic-2026)",
				nota: "AOVE picual de diciembre a 2,396 €/kg; −41 % interanual según RTVE.",
				url: "https://www.infaoliva.com/"
			},
			{
				nombre: "RTVE · El precio del aceite se desploma en origen (21-dic-2026)",
				nota: "Infaoliva: 2,35 €/kg de AOVE, −41,25 % interanual; denuncias del sector agrario.",
				url: "https://www.rtve.es/noticias/20261221/precio-del-aceite-oliva-desploma-origen-agricultores-denuncian-producen-perdidas/17368498.shtml"
			},
			{
				nombre: "Oleista · Precios y comercio",
				nota: "Precios España/Italia/Grecia/Portugal/Túnez y variaciones; exportaciones UE.",
				url: "https://oleista.com/es/precios"
			},
			{
				nombre: "Junta de Andalucía · Observatorio de Precios y Mercados",
				nota: "Serie semanal andaluza por campaña y provincia.",
				url: "https://juntadeandalucia.es/agriculturaypesca/observatorio/servlet/FrontController?action=List&table=12030&page=1&ec=default"
			},
			{
				nombre: "BOE · Orden APA/1145/2026, de 29 de octubre",
				nota: "Norma de comercialización de la campaña 2026/27: criterio de activación, techo del 20 % y obligados.",
				url: "https://boe.es/diario_boe/txt.php?id=BOE-A-2026-22717"
			},
			{
				nombre: "BOE · Resolución de 4 de noviembre de 2026",
				nota: "Activación de la retirada obligatoria del 12 %: 188.000 t, hasta el 30-9-2027, sin compensación.",
				url: "https://www.boe.es/buscar/doc.php?id=BOE-A-2026-23330"
			},
			{
				nombre: "MAPA · Preguntas frecuentes sobre la norma de comercialización (27-nov-2026)",
				nota: "Funcionamiento práctico de la retirada vía SIMO y controles.",
				url: "https://www.mapa.gob.es/dam/mapa/contenido/agricultura/temas/producciones-agricolas/frutas-y-hortalizas/aceite-de-oliva-y-aceituna-de-mesa/pmf-orden-comercializacion-aceitedeoliva/pmf-orden-comercializacion-aceiteoliva-2026-2027.pdf"
			},
			{
				nombre: "CNMC · Informe IPN/CNMC/035/26 (Consejo, 14-sep-2026)",
				nota: "Advertencias sobre competencia y consumidores, con seis recomendaciones.",
				url: "https://www.cnmc.es/sites/default/files/6792097.pdf"
			},
			{
				nombre: "Reglamento Delegado (UE) 2026/2358",
				nota: "Etiquetado de variedad en koroneiki y nocellara del Belice y nuevo límite de esteroles.",
				url: "https://www.boe.es/buscar/doc.php?id=DOUE-L-2026-81639"
			},
			{
				nombre: "Reglamento de Ejecución (UE) 2026/2342",
				nota: "Controles de conformidad y trazabilidad de los AOVE monovarietales.",
				url: "https://www.boe.es/buscar/doc.php?id=DOUE-L-2026-81638"
			},
			{
				nombre: "Tribunal de Cuentas Europeo · Informe Especial 01/2026 (14-ene-2026)",
				nota: "Evaluación de los controles del aceite de oliva en la UE: constataciones y cinco recomendaciones.",
				url: "https://www.eca.europa.eu/ECAFactsAndFindings/SR-2026-01/FactsAndFindings-SR-2026-01_ES.pdf"
			},
			{
				nombre: "El Conciso · El aceite, en el precio más bajo desde 2021 (21-dic-2026)",
				nota: "Costes de producción AEMO (3,08–5,31 €/kg), existencias y lectura del desplome.",
				url: "https://www.elconciso.es/agricultura/aceite-oliva-precio-retirada_0_2008774029.html"
			},
			{
				nombre: "Agrodigital · Reacciones a la retirada (10-nov-2026)",
				nota: "Posiciones de COAG, UPA, ASAJA, Cooperativas, Unión de Uniones, ANIERAC y ASOLIVA.",
				url: "https://www.agrodigital.com/2026/11/10/reacciones-retirada-aceite-oliva"
			},
			{
				nombre: "Europa Press · INFAOLIVA pide revisar la retirada (14-dic-2026)",
				nota: "Recursos de almazaras y petición de almacenamiento privado voluntario remunerado.",
				url: "https://www.europapress.es/andalucia/noticia-infaoliva-pide-revisar-retirada-obligatoria-12-aceite-oliva-urge-medidas-caida-precios-20261214164557.html"
			},
			{
				nombre: "ICEX · El aceite de oliva español en Estados Unidos",
				nota: "Arancel del 15 % en vigor desde el 7 de agosto de 2025 y contexto del segundo mercado del AOVE español.",
				url: "https://www.icex.es/es/radar-icex-mercados-y-oportunidades-internacionales/actualidad-geopolitica-impacto-empresa/aranceles-estados-unidos/aceite-oliva"
			},
			{
				nombre: "Intrastat · Comercio exterior del aceite de oliva (14-dic-2026)",
				nota: "Últimos 12 meses: 1,12 Mt, 4.809,6 M€ (−11,2 %), 4,29 €/kg (−9,5 %); a EE. UU. −14,8 % en valor.",
				url: "https://www.intrastat.com/publicaciones/aceite-de-oliva-exportacion-volumen-precio"
			},
			{
				nombre: "Mercacei · Ventas ANIERAC, campaña 2025/26 (3-nov-2026)",
				nota: "Aceites de oliva envasados: 281,1 Ml (−6,18 %); AOVE 131,0 Ml (−8 %).",
				url: "https://www.mercacei.com/noticia/66058/actualidad/las-ventas-de-aceites-de-oliva-de-las-empresas-de-anierac-cayeron-un-618-en-la-campana-2025/26.html"
			},
			{
				nombre: "Óleo Revista · Deoleo, Acesur y Dcoop; Cuentas Económicas de la Agricultura (dic-2026)",
				nota: "Concentración del envasado (520 M€) y −11,5 % del valor de producción del aceite en 2026.",
				url: "https://www.oleorevista.com/texto-diario/mostrar/6137697/deoleo-preve-liquidacion-vender-negocio-acesur-dcoop"
			},
			{
				nombre: "ICEX · Seguimiento de aranceles de EE. UU. (2-dic-2026)",
				nota: "Section 301 propuesta del 15 % (posible 20 %); audiencias desde el 25-ene-2027; nada en vigor.",
				url: "https://www.icex.es/es/radar-icex-mercados-y-oportunidades-internacionales/actualidad-geopolitica-impacto-empresa/aranceles-estados-unidos/noticias-01-diciembre"
			},
			{
				nombre: "Dosya Haber · Túnez amenaza el liderazgo español en EE. UU. (21-dic-2026)",
				nota: "+64 % de exportaciones tunecinas a EE. UU.; posiciones de ASOLIVA e Interprofesional.",
				url: "https://dosyahaber.com/post/tunez-amenaza-el-liderazgo-espanol-del-aceite-de-oliva-en-ee-uu-17537384617436"
			},
			{
				nombre: "Instituto de Estudios Giennenses · Serie anual POOLred de Jaén (1997–2026)",
				nota: "Observatorio económico de la provincia de Jaén (Diputación): base de la sección histórica.",
				url: "https://www.dipujaen.es/hemerotecadigital/pdf.raw?query=id:0001736364&page=19&lang=es&view=prensa"
			},
			{
				nombre: "Comisión Europea · Ayudas al almacenamiento privado de aceite de oliva",
				nota: "Las cuatro licitaciones de 2019/20 (213.445 t) y los umbrales de activación vigentes.",
				url: "https://agriculture.ec.europa.eu/farming/crops/olive-oil/psa-olive-oil_es"
			},
			{
				nombre: "FEGA · Almacenamiento privado",
				nota: "Histórico de activaciones: aceite de oliva solo en 2019 (y 2011/12); la ayuda abierta en enero de 2015 fue para el porcino.",
				url: "https://www.fega.gob.es/es/otras-ayudas-no-incluidas-pepac/almacenamiento/almacenamiento-privado"
			},
			{
				nombre: "Junta de Andalucía · Informe final de campaña 2018/19 (Observatorio de Precios y Mercados)",
				nota: "Cosecha récord de 1,78 Mt, precios de campaña e histórico del mecanismo de almacenamiento privado.",
				url: "https://ws142.juntadeandalucia.es/agriculturaypesca/observatorio/servlet/FrontController?ec=default&action=DownloadS&table=12030&element=3084656&field=DOCUMENTO"
			},
			{
				nombre: "AgroMerka · Serie semanal del MAPA por campañas",
				nota: "Medias, mínimos y máximos semanales del AOVE, 2018/19–2026/27.",
				url: "https://agromerka.com/observatorio/precio/virgen-extra-aove/campanas/"
			},
			{
				nombre: "Olive Oil Times · El almacenamiento privado de 2011/12",
				nota: "Anuncio de la Comisión (100.000 t, seis meses) y primera acogida de 44.338 t.",
				url: "https://www.oliveoiltimes.com/es/business/europe/eu-storage-aid-olive-oil-prices/24645"
			},
			{
				nombre: "Comisión Europea · Observatorio del mercado del aceite de oliva (11-nov-2024)",
				nota: "Señal institucional de que la volatilidad del sector se trata como estructural.",
				url: "https://agriculture.ec.europa.eu/media/news/european-commission-launches-market-observatory-olive-oil-and-table-olives-sector-2024-11-11_es"
			},
			{
				nombre: "Almaceite · Campañas de más de 500.000 t en Jaén y precios (mar-2025)",
				nota: "Los derrumbes de cosecha grande: mínimos históricos por debajo de 4 €/kg.",
				url: "https://revistaalmaceite.com/2025/03/17/cuando-las-campanas-en-jaen-superan-las-500-000-tn-como-en-la-actual-los-precios-caen-siempre-por-debajo-de-los-4-euros-kilo/"
			}
		],
		updated: "21 de diciembre de 2026",
		breadcrumbHome: "Inicio",
		breadcrumbHistorias: "Publicaciones",
		breadcrumbCurrent: "La economía del sector del aceite de oliva"
	},
	en: {
		metaTitle:
			"The olive oil economy 2026/27: prices, measures and scenarios | AOVE & Co",
		metaDescription:
			"The 2026/27 olive oil campaign: origin prices at lows not seen since 2021, a record 1.6 Mt Spanish harvest, the mandatory 12 % set-aside, tariffs and scenarios — checked against official sources.",
		eyebrow: "Publications · Market",
		badge: "Market · 2026/27 campaign",
		h1Lead: "Record harvest,",
		h1Highlight: "floor price.",
		lead: "The 2026/27 olive oil campaign is being written in two columns: the biggest harvest forecast in recent history and the lowest origin prices since spring 2021. In between, an unprecedented regulatory measure, international trade in retreat and a sector split in two. This page brings together the data, the measures and the scenarios, with open, dated sources.",
		heroNote:
			"Original research by AOVE & Co, cut-off 21 December 2026. Every figure carries its source; the full bibliography closes the page. It reproduces no borrowed texts.",
		intro: [
			"This page looks at the olive oil sector with the discipline of a report: official data, dates and public sources, cross-checked to explain what is happening and what may come. The cut-off is 21 December 2026, with the 2026/27 campaign in its 11th–12th selling week.",
			"The headline is uncomfortable: a record harvest coexists with origin prices at their lowest in almost five years. Everything else revolves around that paradox — the mandatory 12 % set-aside of production, US tariffs, Tunisian and Turkish competition, the European Court of Auditors report on controls — and the open debate among producers, industry and the regulator.",
			"Nothing here is a market opinion or a buying recommendation. Every figure carries its source at the foot and the full list closes the page: if a number was not published, it is not on the page."
		],
		cifras: {
			eyebrow: "The report, in four figures",
			title: "Where the sector stands, as of 21 December 2026",
			items: [
				{
					valor: "€2.59/kg",
					etiqueta: "EVOO at origin",
					nota: "POOLred average of operations, 12–18 December. A month earlier it traded at €3.26/kg: −21 % in five weeks. The MAPA bulletin records −31.9 % against the same week of the previous campaign.",
					fuente: "POOLred via AgroCLM",
					url: "https://www.agroclm.com/2026/12/18/precio-medio-en-origen-del-aceite-de-oliva-18-diciembre-2026/"
				},
				{
					valor: "1.60 Mt",
					etiqueta: "Forecast harvest in Spain",
					nota: "MAPA aforo as of 1 October, +23 % on the previous campaign: the fourth largest in history. The regional government puts Andalusia alone at 1.26 Mt (+29.3 %).",
					fuente: "MAPA",
					url: "https://www.mapa.gob.es/es/agricultura/temas/producciones-agricolas/aceite-oliva-y-aceituna-mesa/avances"
				},
				{
					valor: "3.74 Mt",
					etiqueta: "Forecast world production",
					nota: "IOC estimate (24 Nov) against world consumption of 3.42 Mt: a surplus of some 320,000 t and world stocks being rebuilt.",
					fuente: "International Olive Council",
					url: "https://www.internationaloliveoil.org/la-produccion-mundial-de-aceite-de-oliva-crecera-un-64-en-2026-27-y-alcanzara-los-374-millones-de-toneladas?lang=es"
				},
				{
					valor: "12 %",
					etiqueta: "Mandatory set-aside of production",
					nota: "Some 188,000 t stored with no public compensation until 30 September 2027. MAPA may revise it downwards from 31 December; it had never been triggered before.",
					fuente: "BOE, 6 Nov 2026",
					url: "https://www.boe.es/buscar/doc.php?id=BOE-A-2026-23330"
				}
			],
			callout:
				"Record harvest, floor price and a regulatory tool used for the first time: the 2026/27 campaign is a lesson in olive oil economics, not just a price."
		},
		contexto: {
			eyebrow: "00 · The context",
			title: "How we got here",
			p1: "The recent cycle has stepped down like a staircase. The 2023/24 campaign, with a short harvest (855,600 t per MAPA), paid origin averages for EVOO above €8/kg; 2024/25 returned to 1.42 Mt and 2025/26 provisionally closed at 1.31 Mt, with prices already falling: in December 2025 EVOO traded at €4.02/kg. Behind it, consumption that will not take off.",
			p2: "Spring 2026 changed the script. Mild temperatures and generous rains brought good flowering and fruit set, and the MAPA aforo (1 October) forecast 1.6 Mt in Spain — the fourth largest in history — with carry-in stocks of 357,000 t. The total crossed the 120 % threshold that Order APA/1145/2026 sets to trigger the mandatory set-aside. There began the tool's debut… and the price slide.",
			callout:
				"Oversupply was written in spring; the set-aside, in October; the price collapse, in November and December."
		},
		precios: {
			eyebrow: "01 · The price",
			title: "Origin prices: five weeks of decline, accelerating in December",
			p1: "The campaign opened in October with EVOO around €3.1–3.2/kg and peaked in mid-November: €3.26/kg on the weekly POOLred series published by COAG Jaén; the MAPA bulletin recorded €3.43/kg as the campaign's high. Since late November the decline has been continuous and it accelerated in December: Oleista quantifies −11.7 % for EVOO, −17.6 % for virgin and −18.2 % for lampante in the ten days up to 21 December.",
			p2: "The closing picture, with three thermometers that agree: the MAPA bulletin puts the average of all categories at €2.82/kg — the lowest level since April 2021 —, POOLred closes the week of 12–18 December with EVOO at €2.59/kg, and INFAOLIVA's reference quote fell to €2.35/kg, down 41 % year on year.",
			tablaHead: {
				categoria: "Category",
				precio: "Price (12–18 Dec)",
				haceMes: "A month ago",
				interanual: "Vs. previous campaign"
			},
			tabla: [
				{
					categoria: "EVOO",
					precio: "€2.59/kg",
					haceMes: "€3.26/kg",
					interanual: "−31.9 %",
					destacada: true
				},
				{
					categoria: "Virgin olive oil",
					precio: "€2.34/kg",
					haceMes: "€2.91/kg",
					interanual: "−25.9 %"
				},
				{
					categoria: "Lampante",
					precio: "€2.18/kg",
					haceMes: "€2.73/kg",
					interanual: "−24.4 %"
				},
				{
					categoria: "Average of all categories (MAPA, 7–13 Dec)",
					precio: "€2.82/kg",
					haceMes: "—",
					interanual: "−25.0 % · lowest since April 2021"
				}
			],
			tablaNota:
				"Different series, same curve: POOLred measures real bulk operations (weekly release by COAG Jaén via AgroCLM), the MAPA bulletin averages representative markets and the year-on-year change is from week 49 of the bulletin. They are not exactly the same indicator; they agree on direction.",
			internacionalTitle: "And against the rest of the Mediterranean",
			internacionalP1:
				"The collapse is not only Spanish, but Spain sets the market floor. With IOC data as of 19 November, Jaén EVOO traded at €342/100 kg, against 455 in Bari (−25 %) and 370 in Chania (−8 %). At the December close, Oleista puts Spanish EVOO at €2.65/kg against the Italian at €4.31/kg.",
			internacional: [
				{
					origen: "Italy",
					dato: "€4.31/kg EVOO",
					nota: "ISMEA, second week of December: −39.6 % year on year. Spanish bulk trades 25 % below."
				},
				{
					origen: "Greece",
					dato: "€3.20/kg EVOO",
					nota: "Oleista, 15 Dec. In the Peloponnese bulk trades at €2.75–2.80/kg and production costs are estimated at €3.70–4.00/kg."
				},
				{
					origen: "Portugal",
					dato: "€3.07/kg EVOO",
					nota: "Oleista, November close: also below cost, according to the sector."
				},
				{
					origen: "Tunisia",
					dato: "€3.33/kg EVOO",
					nota: "7 Dec. It enters the US tariff-free: shipments up 64 % in a year, pressing the second market of Spanish EVOO."
				}
			],
			callout:
				"The slide is Mediterranean, but bulk buyers look at Spain first: the world's largest producer and the lowest price. The rest quote against it."
		},
		balance: {
			eyebrow: "02 · The balance",
			title: "Production, stocks and trade: the arithmetic of oversupply",
			p1: "The campaign starts from carry-in stocks of 357,000 t and an estimated production of 1.60 Mt (+23 %), the fourth largest in history. By 30 November, 403,800 t had already been milled (+32.5 % on the same period of the previous campaign, and 50 % above the four-campaign average), with 332,300 t in November alone: the milling peak, exactly as feared.",
			p2: "The rest of the balance follows: total market outflows of 256,200 t accumulated (exports 164,500 t, +9.2 %; apparent domestic consumption 91,600 t, +8.2 %) and closing stocks of 535,600 t, 37.8 % above the four-campaign average. Consumption, though, is the weak link: ANIERAC closed the 2025/26 campaign with packaged olive oil sales down 6.18 % (EVOO −8 %), and the IOC forecasts 510,000 t for Spain this year. The world picture makes it worse: 3.74 Mt of production against 3.42 Mt of consumption, and international trade in retreat (imports −10.5 %, exports −11.4 %).",
			items: [
				{
					etiqueta: "Forecast production · Spain",
					valor: "1.60 Mt (+23 %)",
					nota: "MAPA aforo as of 1 October. Andalusia concentrates 1.26 Mt (+29 %) and Jaén up to 575,000 t."
				},
				{
					etiqueta: "Cumulative production · 30 November",
					valor: "403,800 t (+32.5 %)",
					nota: "November alone, 332,300 t. The campaign runs 50 % above the four-campaign average (MAPA/SIMO)."
				},
				{
					etiqueta: "World surplus",
					valor: "≈ 320,000 t",
					nota: "3.74 Mt of production against 3.42 Mt of consumption estimated by the IOC."
				},
				{
					etiqueta: "Stocks · Spain, end of November",
					valor: "535,600 t",
					nota: "+37.8 % on the four-campaign average. Even net of the 12 % set-aside, there are 27,600 t more available than in November 2025."
				},
				{
					etiqueta: "Market outflows · Oct+Nov",
					valor: "256,200 t (+8.9 %)",
					nota: "Exports 164,500 t (+9.2 %) and apparent domestic consumption 91,600 t (+8.2 %): plenty of volume, little price."
				},
				{
					etiqueta: "Spanish exports · 2025/26 campaign",
					valor: "1.01 Mt and €4,527 M (−11 %)",
					nota: "Volume −3 % and unit value −12 %: almost the same exported, at an average of €4.47/kg. Spain remains the world's largest exporter (41.9 % share, 2025 figure)."
				}
			],
			callout:
				"Oversupply is not a headline: it is in the tanks. And with it, the price."
		},
		problemas: {
			eyebrow: "04 · The problems",
			title: "Five cracks in the sector this campaign",
			intro: "From the balance to the bill. These are the problems the sources document right now:",
			items: [
				{
					titulo: "Prices below production costs",
					texto: "Operating costs per kilo rose 45–54 % since 2020, per AEMO: producing a kilo today costs between €3.08 in super-high-density groves and €5.31 in mountain olive growing. With EVOO at origin at €2.59/kg, not even the most efficient model covers costs. Spain's Economic Accounts of Agriculture record an 11.5 % fall in the value of oil production in 2026 and agricultural income down 7.3 %. COAG asks AICA to act on sales below cost."
				},
				{
					titulo: "Oversupply and the milling peak",
					texto: "November put some 130,000 t of outflows on the market, up 9.2 % and the largest November volume in five campaigns (Cooperativas Agro-alimentarias): in total there were 27,600 t more available than a year earlier despite the set-aside. Packers expect even lower prices and slow down purchases, adding pressure at origin."
				},
				{
					titulo: "Foreign trade in reverse",
					texto: "The 15 % tariff in the US — in force since August 2025, with a proposal to raise it to 20 % — and Tunisia's 0 % have changed the game: Tunisian shipments to the US are up 64 % and Spain has lost the leadership of its second market after fifteen years. Spanish exports billed 11 % less in the 2025/26 campaign."
				},
				{
					titulo: "Uneven controls across the EU",
					texto: "The European Court of Auditors (SR 01/2026) finds an exhaustive legal framework but incomplete application: 32 % of checks detect category non-conformity, import controls are \"non-existent or sporadic\" in the countries visited and traceability is complicated. Spain ranks among the best practices, but with slow sanctions."
				},
				{
					titulo: "A measure with cracks",
					texto: "The 12 % set-aside was triggered with no compensation, does not count October oil and forces storage without a guaranteed price. Producers celebrate it as historic but short; industry appeals it for altering supply and demand. And the 31 December review can only adjust it downwards."
				}
			],
			callout:
				"None of the five cracks closes with a single measure: this campaign aggravates them all at once."
		},
		medidas: {
			eyebrow: "05 · The responses",
			title: "The 2026 measures, in order of appearance",
			intro: "A chronology with dates and scope. What changes and who it binds:",
			items: [
				{
					titulo: "Order APA/1145/2026 · BOE 30 Oct",
					texto: "The marketing standard for the campaign. It sets the trigger (stocks + production ≥ 120 % of the six-campaign average), the 20 % set-aside cap and who is bound: only mills, not packers. It was approved with a prior CNMC report."
				},
				{
					titulo: "Activation resolution · BOE 6 Nov",
					texto: "Mandatory set-aside of 12 % of the production declared from November, stored with no compensation until 30 September 2027: some 188,000 t. SIMO checks that stocks never fall below the threshold; controls are run by the regional governments."
				},
				{
					titulo: "EU Regulations 2026/2358 and 2026/2342 · in force 24 Oct",
					texto: "Mandatory variety on the label of koroneiki and nocellara del Belice monovarietal EVOOs, with an adapted sterol limit (≥ 800 mg/kg) and mandatory traceability from mill to bottling. More information for the consumer and better control of authentic monovarietals."
				},
				{
					titulo: "Court of Auditors · 14 Jan",
					texto: "Report SR 01/2026 recommends the Commission strengthen oversight of national systems, clarify blending rules, improve contaminant controls — including imported oil — and standardise traceability."
				},
				{
					titulo: "The 31 Dec review · pending",
					texto: "MAPA must review the set-aside from 31 December and may only adjust it downwards. With prices at lows and more than fifty mills on appeal, the review arrives loaded with expectation."
				}
			],
			posicionesTitle: "And who is for it and against it",
			posiciones: [
				{
					org: "COAG",
					texto: "For: a \"historic milestone\" demanded for almost a decade. It asks AICA to investigate below-cost sales and warns about the forecast Turkish harvest (~550,000 t)."
				},
				{
					org: "UPA",
					texto: "For: stability against the feared \"sawtooth\". It denounces that imports exceed the 12 % set aside and that the litre in shops hovers around €3."
				},
				{
					org: "ASAJA",
					texto: "For, with reservations: \"not a definitive solution\". It asks to curb imports and suspend active processing while the set-aside lasts."
				},
				{
					org: "Cooperativas Agro-alimentarias",
					texto: "For, asking to review the October exception, which may create unequal treatment within the same campaign."
				},
				{
					org: "Unión de Uniones",
					texto: "12 % is not enough: it pointed to the 20 % cap of the standard."
				},
				{
					org: "ANIERAC",
					texto: "Against, with an appeal: it \"alters the law of supply and demand\". It pushes for new markets and recalls the measure only applies in Spain."
				},
				{
					org: "ASOLIVA",
					texto: "Against: it means \"a loss of competitiveness for Spanish oil\". It prefers promotion, consumption and diplomacy with Washington."
				},
				{
					org: "INFAOLIVA",
					texto: "Critical: more than 50 mills appeal and the measure \"is not stopping the downward trend\". It asks for remunerated voluntary private storage and for imports and new plantings to be addressed."
				},
				{
					org: "CNMC",
					texto: "It does not dispute the oversupply diagnosis, but warns: restricting supply may affect prices, quality and variety, \"especially for lower-income consumers\"."
				}
			],
			callout:
				"The map of positions splits the sector along the usual axis: origin for, industry against, and Competition watching closely."
		},
		escenarios: {
			eyebrow: "06 · Scenarios",
			title: "What may happen in 2027",
			intro: "Nobody has a crystal ball, but the sources mark the year's hinges. Three questions decide it:",
			items: [
				{
					titulo: "Supply, and how much stays out",
					texto: "The 31 December review can only lower the 12 %. If the harvest confirms the aforo and Turkey and Tunisia hold their volume, supply stays comfortable; if cold or drought cut milling, the measure would gain room. The IOC insists on the market's structural volatility."
				},
				{
					titulo: "Prices, anchored low",
					texto: "With costs of €3.08–5.31/kg and EVOO at €2.59/kg, recovery would require less supply, controlled imports or more demand. The low reference is 2020/21 (€2.88/kg average); on the upside, the oil in storage until September 2027."
				},
				{
					titulo: "Abroad, under permanent review",
					texto: "The US applies a 15 % tariff on EU oil since August 2025 — Tunisia enters at 0 % — and debates raising it to 20 % with hearings from 25 January; the FMC's per-ship fee proposal is in comments; China announces halving its tariffs and the India and Mercosur route opens. The second market of Spanish EVOO is the year's question mark."
				},
				{
					titulo: "The industry, on the move",
					texto: "While origin loses value, bottling consolidates: Acesur and Dcoop take over Deoleo for €520 million in the middle of the price crisis, and new mills plus refining and private-label projects appear. Consolidation is also a market answer to oversupply."
				}
			],
			callout:
				"The campaign of lows does not close in December: it is resolved in the tanks, in Brussels and in Washington."
		},
		historia: {
			eyebrow: "03 · The long view",
			title: "Does anything change compared with other years? The cycle, told since 1997",
			p1: "The swing is not new. Between 1997 and 2022, Jaén EVOO never left the band of €1.79 to €3.74 per kilo as an annual average (POOLred series released by the Instituto de Estudios Giennenses), with lows in 2011 (€1.91) and highs in 2017 (€3.74), plus two collapses after record harvests: 2014 and 2019. The 2021–2024 cycle broke the band to double — an average of €8.00/kg in the 2023/24 campaign, with a weekly high of €9.03/kg in January 2024 — and the current campaign is back under the band, after two comfortable harvests and a third forecast as a record.",
			p2: "The earlier collapses were handled with the toolbox of the time: European private storage aid, voluntary and paid, triggered in 2011/12 and 2019/20. The 2019 one, after the record 1.78 Mt harvest of 2018/19, took in 213,445 t across the EU in four tenders, with more than €27 M of Spanish aid; the first two rounds only gathered 21,279 t and Cooperativas Agro-alimentarios called them a \"failure\". In 2015, after the big 2013/14 harvest, there was no aid for oil — the one the Commission opened in January was for pork — and the recovery came from the Italian harvest collapse caused by Xylella: Jaén EVOO went from an average of €2.25/kg in 2014 to €3.34 in 2015, with a high of €4.23 in August.",
			p3: "The lesson the archive repeats: no market measure stopped a slide on its own. The turnaround always came from the next harvest — a short one, like the 2015 drought or the 666,000 t of 2022/23 — or from stocks running out. Through that lens, the question of 2026/27 is not whether the swing will return: it is what the sector gains by storing 12 % today for the next short campaign.",
			grafico: {
				title: "Annual price at origin, Jaén (2011–2025)",
				unit: "€/kg · annual average, EVOO",
				highlightLabel: "The drought-crisis peak",
				otherLabel: "The rest of the series",
				source:
					"POOLred annual series released by the Observatorio económico de la provincia de Jaén (IEG, Diputación de Jaén), which publishes it as an \"updated average price\"; average of each calendar year.",
				filas: [
					{ nombre: "2011", valorLabel: "€1.91/kg" },
					{ nombre: "2012", valorLabel: "€1.99/kg" },
					{ nombre: "2013", valorLabel: "€2.51/kg" },
					{ nombre: "2014", valorLabel: "€2.25/kg" },
					{ nombre: "2015", valorLabel: "€3.34/kg" },
					{ nombre: "2016", valorLabel: "€3.19/kg" },
					{ nombre: "2017", valorLabel: "€3.74/kg" },
					{ nombre: "2018", valorLabel: "€2.90/kg" },
					{ nombre: "2019", valorLabel: "€2.27/kg" },
					{ nombre: "2020", valorLabel: "€2.11/kg" },
					{ nombre: "2021", valorLabel: "€3.02/kg" },
					{ nombre: "2022", valorLabel: "€3.63/kg" },
					{ nombre: "2023", valorLabel: "€6.80/kg" },
					{ nombre: "2024", valorLabel: "€6.73/kg" },
					{ nombre: "2025", valorLabel: "€3.92/kg" }
				]
			},
			graficoReciente: {
				title: "The recent cycle, campaign by campaign",
				unit: "€/kg · campaign average, Spain (MAPA)",
				highlightLabel: "Crisis peak and current campaign",
				otherLabel: "Other campaigns",
				source:
					"MAPA weekly price bulletins: average of the weeks of each campaign. 2026/27: average of the first 11 weeks.",
				filas: [
					{ nombre: "2019/20", valorLabel: "€2.10/kg" },
					{ nombre: "2020/21", valorLabel: "€2.88/kg" },
					{ nombre: "2021/22", valorLabel: "€3.44/kg" },
					{ nombre: "2022/23", valorLabel: "€5.93/kg" },
					{ nombre: "2023/24", valorLabel: "€8.00/kg" },
					{ nombre: "2024/25", valorLabel: "€4.48/kg" },
					{ nombre: "2025/26", valorLabel: "€4.10/kg" },
					{ nombre: "2026/27 · partial", valorLabel: "€3.19/kg" }
				]
			},
			derrumbesTitle: "The earlier collapses, and what was done then",
			derrumbes: [
				{
					titulo: "2011/12 · The first storage aid",
					texto: "With virgin oil at €1.691/kg, the Commission opened private storage for this product for the first time: up to 100,000 Spanish tonnes for six months. The first round took 44,338 t, with a second tender following in February 2012. Voluntary and paid."
				},
				{
					titulo: "2015 · Record harvest, no aid, an imported recovery",
					texto: "After the big 2013/14 harvest, Jaén lampante averaged €1.57/kg for the year, and the aid opened in January 2015 was for pork, not for oil. The rise came from Italian Xylella: from €2.25/kg average in 2014 to €3.34 in 2015, with a high of €4.23 in August."
				},
				{
					titulo: "2019/20 · The closest comparison",
					texto: "After the record 1.78 Mt harvest of 2018/19, Andalusian EVOO averaged €2.53/kg and Jaén lampante reached €1.47 in December. The EU paid for private storage in four tenders: 213,445 t taken in — 149,630 Spanish in the third — and more than €27 M of aid. And the price kept falling until December 2019."
				},
				{
					titulo: "2021–2024 · The peak that broke the band",
					texto: "Drought, harvests of 666,000 and 855,000 t and stocks at historic lows: EVOO averaged €8.00/kg in 2023/24, with a weekly high of €9.03/kg. On the shelf, €9.90 bottles and private-label oil above €10/litre. Domestic consumption collapsed from 542,900 t to 348,700 t."
				}
			],
			distintoTitle: "And what is different this time",
			distinto: [
				{
					titulo: "The tool is no longer voluntary",
					texto: "The 2019 private storage was voluntary and paid; this time the 12 % set-aside is mandatory, unpaid, and can only be revised downwards. It is the debut of RD 84/2021, designed for this five years ago."
				},
				{
					titulo: "Supply no longer depends only on the weather",
					texto: "Harvests of 1.3–1.5 Mt have become recurrent and the aforo forecasts 1.6 Mt: the structural capacity of olive growing has grown. The 2027 recovery cannot hinge on waiting for a drought."
				},
				{
					titulo: "Consumption already met the ceiling",
					texto: "The price peak cut a third of Spanish domestic consumption and three campaigns on it is still not fully recovered (475,000 t in 2025/26). A fragile demand moderates the rebounds the cycle usually brings."
				},
				{
					titulo: "The external board changed",
					texto: "In 2019 the US tariff hit Spain and Italy equally; now Spain pays 15 % and Tunisia enters at 0 %, with its US shipments up 64 %. The record world harvest forecast (3.74 Mt) tops off the oversupply."
				}
			],
			callout:
				"Two lessons from the archive: no market measure stopped a slide on its own, and the turnaround always came from the next harvest. The novelty of 2026/27 is that, for the first time, the sector is storing its own oil while waiting for it."
		},
		graficos: {
			precio: {
				title: "EVOO at origin, week by week",
				unit: "€/kg · new crop, POOLred",
				highlightLabel: "Latest available week",
				otherLabel: "Previous weeks",
				source:
					"POOLred weekly series (2026/27 new crop) released by COAG Jaén via AgroCLM. The highest weekly average in the MAPA bulletin was €3.43/kg.",
				filas: [
					{ nombre: "31 Oct – 6 Nov", valorLabel: "€3.10/kg" },
					{ nombre: "7 – 13 Nov", valorLabel: "€3.18/kg" },
					{ nombre: "14 – 20 Nov", valorLabel: "€3.26/kg" },
					{ nombre: "21 – 27 Nov", valorLabel: "€3.15/kg" },
					{ nombre: "28 Nov – 4 Dec", valorLabel: "€2.99/kg" },
					{ nombre: "4 – 10 Dec", valorLabel: "€2.86/kg" },
					{ nombre: "12 – 18 Dec", valorLabel: "€2.59/kg" }
				]
			},
			internacional: {
				title: "EVOO at origin, by country",
				unit: "€/kg · December 2026",
				highlightLabel: "Spain",
				otherLabel: "Other origins",
				source:
					"Oleista, aggregating public observatories: Spain 21 Dec, Italy 13 Dec, Greece 15 Dec, Portugal 30 Nov and Tunisia 7 Dec.",
				filas: [
					{ nombre: "Spain", valorLabel: "€2.65/kg" },
					{ nombre: "Italy", valorLabel: "€4.31/kg" },
					{ nombre: "Greece", valorLabel: "€3.20/kg" },
					{ nombre: "Portugal", valorLabel: "€3.07/kg" },
					{ nombre: "Tunisia", valorLabel: "€3.33/kg" }
				]
			},
			produccion: {
				title: "Five campaigns of swings in Spain",
				unit: "million tonnes",
				highlightLabel: "Forecast harvest (aforo)",
				otherLabel: "Closed campaigns",
				source:
					"MAPA market situation reports (SIMO), provisional data. 2026/27: official aforo as of 1 October 2026, subject to revision.",
				filas: [
					{ nombre: "2022/23", valorLabel: "0.67 Mt" },
					{ nombre: "2023/24", valorLabel: "0.86 Mt" },
					{ nombre: "2024/25", valorLabel: "1.42 Mt" },
					{ nombre: "2025/26", valorLabel: "1.31 Mt" },
					{ nombre: "2026/27 · aforo", valorLabel: "1.60 Mt" }
				]
			}
		},
		faqTitle: "Frequently asked questions",
		faq: [
			{
				q: "Why is the price falling if there is a mandatory set-aside?",
				a: "Because the measure holds back future oil while the market is at its milling peak: in November there were 27,600 t more available than a year earlier despite the 12 %. October oil does not count either, and imports have not been curbed. The set-aside works with a delay; the price, daily."
			},
			{
				q: "What exactly is the mandatory set-aside?",
				a: "A mechanism of Royal Decree 84/2021 used for the first time: each mill must store 12 % of the production it declares from November — October does not count —, with no public compensation, until 30 September 2027. Some 188,000 t in total."
			},
			{
				q: "Who is bound to set aside oil?",
				a: "Only the mills. Packers are not, which is why ANIERAC — the packing industry — has appealed the resolution and asks for equal treatment across the chain."
			},
			{
				q: "Does the current price cover production costs?",
				a: "No. With EVOO at origin at €2.59/kg and costs ranging from €3.08/kg in super-high-density groves to €5.31/kg in mountain olive growing, no farm covers costs. The farm sector asks for below-cost sales to be controlled."
			},
			{
				q: "Does the shopper notice it?",
				a: "Yes, but the other way round: the litre hovers around €3 in shops while origin trades below cost. The CNMC warns that restricting supply could raise the price and reduce variety, especially for lower-income consumers."
			},
			{
				q: "Does the Court of Auditors report talk about fraud?",
				a: "About the quality of controls, not about widespread fraud: 93 % of physico-chemical analyses turn out conforming. The problem found is uneven application across member states and import controls that are almost non-existent in the audited countries."
			},
			{
				q: "What about US tariffs?",
				a: "A 15 % tariff on EU oil in force since 7 August 2025 — Tunisia enters at 0 % —, with proposals to raise it to 20 % (hearings from 25 January 2027) and a per-ship fee in comments. At the close of this page, no new charge was in force."
			},
			{
				q: "Have there been collapses like this before? What was done then?",
				a: "Yes: after the record harvests of 2014 and 2018/19 (1.78 Mt). In 2011/12 and 2019/20 the EU paid for voluntary private storage — 44,338 t and 213,445 t taken in; in 2015 there was no aid for oil and the price recovered with the short Italian harvest. No measure on record stopped a slide on its own: the turnaround always came with the next harvest."
			},
			{
				q: "What to watch from now on?",
				a: "The 31 December review (downwards only), the pace of outflows and stocks in SIMO, import volumes and the tariff hearings in Washington. The page will be updated when any of this moves."
			}
		],
		ctaTitle: "If you sell olive oil, this is your market too",
		ctaText:
			"The origin price sets the margins of every link in the chain. To understand it from the inside: how a bottle's price is built, the world map of Spanish oil and the gatherings to taste it in person.",
		ctaPrecios: "Why one EVOO costs €8 and another €30",
		ctaMundo: "Spanish oil in the world",
		ctaEncuentros: "See gatherings",
		methodEyebrow: "Method and sources",
		methodTitle: "How this research was made",
		methodItems: [
			"An original synthesis by AOVE & Co, written in our own words; it reproduces no borrowed texts.",
			"Cut-off 21 December 2026, with the 2026/27 campaign in its 11th–12th selling week.",
			"Primary sources: IOC, MAPA (bulletins and situation reports), POOLred, AICA, CNMC, BOE, European Court of Auditors, Oleista and sector press; every figure carries its source and the full bibliography closes the page.",
			"The long view uses the POOLred annual series released by the Instituto de Estudios Giennenses (Diputación de Jaén), the MAPA bulletins and the Andalusian Observatory campaign reports; earlier measures are checked against FEGA and the European Commission.",
			"Category prices come from different series (POOLred, MAPA bulletin, INFAOLIVA, ISMEA): in each case we state what each one measures.",
			"Figures are provisional where applicable: campaign balances close with final data and forecasts (IOC, aforos) may be revised.",
			"An independent, unsponsored page; it is not financial or commercial advice."
		],
		sourcesTitle: "Bibliography",
		sourcesNote:
			"List of open, cross-checked sources used on this page, in the order the data appear. The starting point was a linked, verifiable list of sector resources.",
		fuentes: [
			{
				nombre: "Fuentes para investigar el sector del aceite de oliva (starting list)",
				nota: "Linked repository of prices, statistics, trade, competition and regulation that mapped this research.",
				url: "https://fuentes-aceite-oliva-js.app.pally.site/"
			},
			{
				nombre: "IOC · Market estimates 2026/27 (24 Nov 2026)",
				nota: "World production 3.74 Mt (+6.4 %), consumption 3.42 Mt, trade in retreat.",
				url: "https://www.internationaloliveoil.org/la-produccion-mundial-de-aceite-de-oliva-crecera-un-64-en-2026-27-y-alcanzara-los-374-millones-de-toneladas?lang=es"
			},
			{
				nombre: "IOC · Prices at origin markets (Jaén, Bari, Chania, 19 Nov 2026)",
				nota: "EVOO: €342/100 kg in Jaén, 455 in Bari, 370 in Chania.",
				url: "https://www.internationaloliveoil.org/wp-content/uploads/2025/03/IOC-prices-rev-0-1.html"
			},
			{
				nombre: "MAPA · Weekly olive oil price bulletin (week 49, 2026)",
				nota: "Weekly series by category and comparisons with previous campaigns.",
				url: "https://www.mapa.gob.es/dam/mapa/contenido/agricultura/temas/producciones-agricolas/frutas-y-hortalizas/aceite-de-oliva-y-aceituna-de-mesa/precios/49-2026-bolet-n-semanal-precios-aceite-de-oliva.pdf"
			},
			{
				nombre: "MAPA · Weekly situation report (S-49, 30 Nov–6 Dec)",
				nota: "Trend commentary on olive and pomace oils.",
				url: "https://www.mapa.gob.es/es/estadistica/temas/publicaciones/informe-semanal-coyuntura/2026"
			},
			{
				nombre: "MAPA · Advances and market situation reports",
				nota: "Monthly production, stocks and outflows; 2026/27 aforo and the report with November data (issued 17 Dec 2026).",
				url: "https://www.mapa.gob.es/es/agricultura/temas/producciones-agricolas/aceite-oliva-y-aceituna-mesa/avances"
			},
			{
				nombre: "MAPA · Final report of the 2025/26 campaign (27 Oct 2026)",
				nota: "Provisional 2025/26 balance: 1,305,800 t of production, 475,000 t of domestic consumption and 1,008,900 t of exports.",
				url: "https://www.mapa.gob.es/dam/mapa/contenido/agricultura/temas/producciones-agricolas/frutas-y-hortalizas/aceite-de-oliva-y-aceituna-de-mesa/avances-e-informes-de-situacion-de-mercado/informe-mensual-de-la-situaci-n-de-mercado-del-sector-del-aceite-de-oliva-y-la-aceituna-de-mesa_septiembre-2026.pdf"
			},
			{
				nombre: "MAPA · Foreign trade bulletin, 2025/26 campaign",
				nota: "Exports 1,012,021 t (−3 %) and €4,527 M (−11 %); imports 243,980 t (+18 %), led by Tunisia and Portugal.",
				url: "https://www.mapa.gob.es/dam/mapa/contenido/agricultura/temas/producciones-agricolas/frutas-y-hortalizas/aceite-de-oliva-y-aceituna-de-mesa/boletin-comercio-exterior/boletin-comercio-exterior-ao-oct-2025-may-2026.pdf"
			},
			{
				nombre: "MAPA · Foreign trade analysis, product report: olive oil 2025",
				nota: "Year 2025: €4,838 M exported (−21.6 %), average price €4.51/kg and a 41.9 % world share.",
				url: "https://www.mapa.gob.es/dam/mapa/contenido/ministerio/servicios/servicios-de-informacion/analisis-y-prospectiva/comercio-exterior/informes-de-productos/informes-productos-agroalimentarios-y-pesqueros/productos-2025/aceite-de-oliva-2025.pdf"
			},
			{
				nombre: "Cooperativas Agro-alimentarias · Market situation update, November 2026 (11 Dec)",
				nota: "November outflows ~130,340 t (+9.2 %), stocks and campaign reading.",
				url: "https://www.agro-alimentarias.coop/posts/situacion-mercado-sector-aceite-de-oliva-y-aceituna-de-mesa-noviembre-2026"
			},
			{
				nombre: "AICA · Monthly market data",
				nota: "Cumulative production, stocks and outflows; the basis of official balances.",
				url: "https://aica.gob.es/"
			},
			{
				nombre: "POOLred (Fundación del Olivar), released by COAG Jaén via AgroCLM (18 Dec and 21 Dec)",
				nota: "Real bulk operations: EVOO €2.59/kg (12–18 Dec); a nose-dive to €2.58/kg (15–21 Dec).",
				url: "https://www.agroclm.com/2026/12/18/precio-medio-en-origen-del-aceite-de-oliva-18-diciembre-2026/"
			},
			{
				nombre: "INFAOLIVA · Reference quote (21 Dec 2026)",
				nota: "December picual EVOO at €2.396/kg; −41 % year on year per RTVE.",
				url: "https://www.infaoliva.com/"
			},
			{
				nombre: "RTVE · Olive oil price plummets at origin (21 Dec 2026)",
				nota: "INFAOLIVA: €2.35/kg EVOO, −41.25 % year on year; farm-sector complaints.",
				url: "https://www.rtve.es/noticias/20261221/precio-del-aceite-oliva-desploma-origen-agricultores-denuncian-producen-perdidas/17368498.shtml"
			},
			{
				nombre: "Oleista · Prices and trade",
				nota: "Spain/Italy/Greece/Portugal/Tunisia prices and changes; EU exports.",
				url: "https://oleista.com/es/precios"
			},
			{
				nombre: "Junta de Andalucía · Observatory of Prices and Markets",
				nota: "Andalusian weekly series by campaign and province.",
				url: "https://juntadeandalucia.es/agriculturaypesca/observatorio/servlet/FrontController?action=List&table=12030&page=1&ec=default"
			},
			{
				nombre: "BOE · Order APA/1145/2026, of 29 October",
				nota: "Marketing standard for the 2026/27 campaign: trigger, 20 % cap and who is bound.",
				url: "https://boe.es/diario_boe/txt.php?id=BOE-A-2026-22717"
			},
			{
				nombre: "BOE · Resolution of 4 November 2026",
				nota: "Triggering of the mandatory 12 % set-aside: 188,000 t, until 30 Sep 2027, with no compensation.",
				url: "https://www.boe.es/buscar/doc.php?id=BOE-A-2026-23330"
			},
			{
				nombre: "MAPA · FAQ on the marketing standard (27 Nov 2026)",
				nota: "Practical workings of the set-aside via SIMO and controls.",
				url: "https://www.mapa.gob.es/dam/mapa/contenido/agricultura/temas/producciones-agricolas/frutas-y-hortalizas/aceite-de-oliva-y-aceituna-de-mesa/pmf-orden-comercializacion-aceitedeoliva/pmf-orden-comercializacion-aceiteoliva-2026-2027.pdf"
			},
			{
				nombre: "CNMC · Report IPN/CNMC/035/26 (Board, 14 Sep 2026)",
				nota: "Warnings on competition and consumers, with six recommendations.",
				url: "https://www.cnmc.es/sites/default/files/6792097.pdf"
			},
			{
				nombre: "Delegated Regulation (EU) 2026/2358",
				nota: "Variety labelling for koroneiki and nocellara del Belice and the new sterol limit.",
				url: "https://www.boe.es/buscar/doc.php?id=DOUE-L-2026-81639"
			},
			{
				nombre: "Implementing Regulation (EU) 2026/2342",
				nota: "Conformity controls and traceability of monovarietal EVOOs.",
				url: "https://www.boe.es/buscar/doc.php?id=DOUE-L-2026-81638"
			},
			{
				nombre: "European Court of Auditors · Special Report 01/2026 (14 Jan 2026)",
				nota: "Assessment of EU olive oil controls: findings and five recommendations.",
				url: "https://www.eca.europa.eu/ECAFactsAndFindings/SR-2026-01/FactsAndFindings-SR-2026-01_ES.pdf"
			},
			{
				nombre: "El Conciso · Olive oil at its lowest price since 2021 (21 Dec 2026)",
				nota: "AEMO production costs (€3.08–5.31/kg), stocks and a reading of the slide.",
				url: "https://www.elconciso.es/agricultura/aceite-oliva-precio-retirada_0_2008774029.html"
			},
			{
				nombre: "Agrodigital · Reactions to the set-aside (10 Nov 2026)",
				nota: "Positions of COAG, UPA, ASAJA, Cooperativas, Unión de Uniones, ANIERAC and ASOLIVA.",
				url: "https://www.agrodigital.com/2026/11/10/reacciones-retirada-aceite-oliva"
			},
			{
				nombre: "Europa Press · INFAOLIVA asks to review the set-aside (14 Dec 2026)",
				nota: "Mill appeals and the request for remunerated voluntary private storage.",
				url: "https://www.europapress.es/andalucia/noticia-infaoliva-pide-revisar-retirada-obligatoria-12-aceite-oliva-urge-medidas-caida-precios-20261214164557.html"
			},
			{
				nombre: "ICEX · Spanish olive oil in the United States",
				nota: "15 % tariff in force since 7 August 2025 and context of the second market for Spanish EVOO.",
				url: "https://www.icex.es/es/radar-icex-mercados-y-oportunidades-internacionales/actualidad-geopolitica-impacto-empresa/aranceles-estados-unidos/aceite-oliva"
			},
			{
				nombre: "Intrastat · Olive oil foreign trade (14 Dec 2026)",
				nota: "Last 12 months: 1.12 Mt, €4,809.6 M (−11.2 %), €4.29/kg (−9.5 %); to the US −14.8 % in value.",
				url: "https://www.intrastat.com/publicaciones/aceite-de-oliva-exportacion-volumen-precio"
			},
			{
				nombre: "Mercacei · ANIERAC sales, 2025/26 campaign (3 Nov 2026)",
				nota: "Packaged olive oils: 281.1 Ml (−6.18 %); EVOO 131.0 Ml (−8 %).",
				url: "https://www.mercacei.com/noticia/66058/actualidad/las-ventas-de-aceites-de-oliva-de-las-empresas-de-anierac-cayeron-un-618-en-la-campana-2025/26.html"
			},
			{
				nombre: "Óleo Revista · Deoleo, Acesur and Dcoop; Economic Accounts of Agriculture (Dec 2026)",
				nota: "Bottling concentration (€520 M) and −11.5 % in the value of oil production in 2026.",
				url: "https://www.oleorevista.com/texto-diario/mostrar/6137697/deoleo-preve-liquidacion-vender-negocio-acesur-dcoop"
			},
			{
				nombre: "Dosya Haber · Tunisia threatens the Spanish leadership in the US (21 Dec 2026)",
				nota: "+64 % of Tunisian exports to the US; positions of ASOLIVA and the Interprofessional.",
				url: "https://dosyahaber.com/post/tunez-amenaza-el-liderazgo-espanol-del-aceite-de-oliva-en-ee-uu-17537384617436"
			},
			{
				nombre: "Instituto de Estudios Giennenses · POOLred annual series for Jaén (1997–2026)",
				nota: "Provincial economic observatory (Diputación): the basis of the historical section.",
				url: "https://www.dipujaen.es/hemerotecadigital/pdf.raw?query=id:0001736364&page=19&lang=es&view=prensa"
			},
			{
				nombre: "European Commission · Private storage aid for olive oil",
				nota: "The four 2019/20 tenders (213,445 t) and the current activation thresholds.",
				url: "https://agriculture.ec.europa.eu/farming/crops/olive-oil/psa-olive-oil_es"
			},
			{
				nombre: "FEGA · Private storage",
				nota: "Activation history: olive oil only in 2019 (and 2011/12); the aid opened in January 2015 was for pork.",
				url: "https://www.fega.gob.es/es/otras-ayudas-no-incluidas-pepac/almacenamiento/almacenamiento-privado"
			},
			{
				nombre: "Junta de Andalucía · Final report of the 2018/19 campaign (Prices and Markets Observatory)",
				nota: "Record 1.78 Mt harvest, campaign prices and the history of the private storage mechanism.",
				url: "https://ws142.juntadeandalucia.es/agriculturaypesca/observatorio/servlet/FrontController?ec=default&action=DownloadS&table=12030&element=3084656&field=DOCUMENTO"
			},
			{
				nombre: "AgroMerka · MAPA weekly series by campaign",
				nota: "EVOO weekly averages, lows and highs, 2018/19–2026/27.",
				url: "https://agromerka.com/observatorio/precio/virgen-extra-aove/campanas/"
			},
			{
				nombre: "Olive Oil Times · The 2011/12 private storage",
				nota: "Commission announcement (100,000 t, six months) and first round of 44,338 t.",
				url: "https://www.oliveoiltimes.com/es/business/europe/eu-storage-aid-olive-oil-prices/24645"
			},
			{
				nombre: "European Commission · Olive oil market observatory (11 Nov 2024)",
				nota: "An institutional signal that sector volatility is treated as structural.",
				url: "https://agriculture.ec.europa.eu/media/news/european-commission-launches-market-observatory-olive-oil-and-table-olives-sector-2024-11-11_es"
			},
			{
				nombre: "Almaceite · Jaén campaigns above 500,000 t and prices (Mar 2025)",
				nota: "The big-harvest collapses: historic lows below €4/kg.",
				url: "https://revistaalmaceite.com/2025/03/17/cuando-las-campanas-en-jaen-superan-las-500-000-tn-como-en-la-actual-los-precios-caen-siempre-por-debajo-de-los-4-euros-kilo/"
			}
		],
		updated: "21 December 2026",
		breadcrumbHome: "Home",
		breadcrumbHistorias: "Publications",
		breadcrumbCurrent: "The economy of the olive oil sector"
	}
};
