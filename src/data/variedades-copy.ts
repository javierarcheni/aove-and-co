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
		patio: string;
		temprana: string;
		tardia: string;
		facil: string;
		dificil: string;
	};
	tipsEyebrow: string;
	tipsTitle: string;
	tips: { title: string; text: string }[];
	estabilidadGrafico: {
		title: string;
		unit: string;
		highlightLabel: string;
		otherLabel: string;
		source: string;
	};
	patioEyebrow: string;
	patioTitle: string;
	patioText: string;
	patioItems: { title: string; text: string }[];
	patioNote: string;
	cosechaEyebrow: string;
	cosechaTitle: string;
	cosechaText: string;
	cosechaScale: { title: string; text: string }[];
	cosechaNote: string;
	pajarera: {
		eyebrow: string;
		title: string;
		lead: string;
		items: { title: string; text: string }[];
		note: string;
		premiosLink: string;
	};
	faqTitle: string;
	faq: { q: string; a: string }[];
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
			"24 variedades de aceituna para AOVE | AOVE & Co",
		metaDescription:
			"Guía de 24 variedades españolas de aceituna para AOVE, ordenadas por hectáreas destinadas a aceite, con datos de origen, perfil sensorial, estabilidad y DOP.",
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
			"Picual sola concentra el 55% de la superficie para aceite. Las barras representan la cuota de cada variedad sobre el total para aceite; la superficie total de cada variedad puede incluir otros usos.",
		mapCta: "Ver las 24 fichas",
		guideEyebrow: "Fichas",
		guideTitle: "Las 24 variedades, una a una",
		guideText:
			"Ordenadas por hectáreas destinadas a aceite. Cada ficha mezcla datos verificados (superficie, origen COI) con notas sensoriales orientativas. Al final sumamos una ficha extra fuera del ranking: la Pajarera.",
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
			hours: "h",
			patio: "En patio",
			temprana: "temprana",
			tardia: "tardía",
			facil: "suelta fácil",
			dificil: "suelta difícil"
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
				text: "Certifica un origen y un pliego. Muchos aceites son coupages: una variedad dominante da la base y las secundarias ajustan el perfil. La variedad es una pista, no una garantía — y ahora tienes el mapa de las 33 DOPs y 3 IGPs en la guía de denominaciones de origen."
			}
		],
		estabilidadGrafico: {
			title: "Estabilidad medida: horas Rancimat en las variedades con dato",
			unit: "Horas de Rancimat · 11 de 24 variedades",
			highlightLabel: "Alta (100+ h)",
			otherLabel: "Media o baja (<100 h)",
			source:
				"Solo 11 de las 24 variedades tienen una cifra de estabilidad publicada en las fuentes consultadas; las 13 restantes no se representan. Cifras orientativas de fuentes secundarias: cambian con la cosecha, el suelo y la extracción. Cuanto más aguanta el aceite frente a la oxidación, mayor es el número."
		},
		patioEyebrow: "La variedad en el patio",
		patioTitle: "La misma variedad no entra igual en almazara",
		patioText:
			"Cuando el remolque descarga en la tolva, la variedad ya ha decidido casi todo: si el fruto vendrá limpio o con barro, si soltará fácil o habrá que forzarlo, si rendirá mucho o poco y si la pasta será dócil o difícil. Por eso la almazara separa vuelo de suelo y calidades antes de moler.",
		patioItems: [
			{
				title: "Cuándo madura",
				text: "Arbequina y Empeltre maduran pronto; Cornicabra, Picudo y Hojiblanca van tarde. Las veceras como Hojiblanca o Picudo dan mucho un año y poco al siguiente: la campaña cambia el patio."
			},
			{
				title: "Cómo se suelta",
				text: "Picual y Manzanilla Cacereña sueltan bien y facilitan la recolección mecánica. Hojiblanca y Cornicabra se agarran fuerte: más tiempo de vareo, más magulladuras y más limpieza después."
			},
			{
				title: "Cuánto rinde y para qué vale",
				text: "Picual y Picudo suelen dar rendimientos altos; Hojiblanca y Lechín, más justos. Hojiblanca y Manzanilla Cacereña tienen doble aptitud mesa y aceite: el destino se decide en recepción."
			},
			{
				title: "Qué fruto trae",
				text: "Lechín, Empeltre o Verdial aguantan suelos pobres y frío mejor que otras. Y cada variedad tiene sus puntos débiles —repilo, mosca, tuberculosis o verticilosis— que luego se ven en forma de fruto picado o fermentado."
			}
		],
		patioNote:
			"Síntesis divulgativa inspirada en el capítulo 1 de Elaboración de aceites de oliva vírgenes (Mundi-Prensa, 2017). No reproduce sus textos. En las fichas, la etiqueta “En patio” aparece solo donde hay agronomía COI verificada; el resto no inventa nada.",
		cosechaEyebrow: "Cosecha",
		cosechaTitle: "Verde, envero o negro: cuándo cosechar",
		cosechaText:
			"El Consejo Oleícola Internacional propone un índice de 0 a 7 según color de piel y pulpa en 100 aceitunas. El punto orientativo para aceite está en torno al 5: piel negra con pulpa aún verde o violeta hasta la mitad. Antes sale más verde y picante; después, más dulce pero con menos frescura.",
		cosechaScale: [
			{
				title: "0–1 · Verde",
				text: "Piel verde o amarilla. Aceite más verde, amargo y picante, con más polifenoles y menos kilos."
			},
			{
				title: "2–3 · Envero",
				text: "Manchas rojizas y violeta claro. Equilibrio entre frescura y rendimiento: la ventana favorita de muchos AOVEs tempranos."
			},
			{
				title: "4–5 · Negro óptimo",
				text: "Piel negra, pulpa verde o violeta hasta la mitad. Aquí se sitúa el óptimo orientativo para almazara."
			},
			{
				title: "6–7 · Muy maduro",
				text: "Pulpa violeta hasta el hueso o totalmente oscura. Más dulce y fluido, pero con riesgo de fermentación y acidez si espera."
			}
		],
		cosechaNote:
			"En patio se separa vuelo —del árbol, más limpio— de suelo —con tierra y piedras, necesita lavado fuerte—. Y se evita el atrojado: amontonar y tardar en moler fermenta el fruto y sube la acidez.",
		pajarera: {
			eyebrow: "Ficha extra · Fuera del ranking",
			title: "Pajarera, la autóctona que vuelve",
			lead: "No entra en el ranking por superficie: ESYRCE 2024 no la desglosa entre las 24 principales. Aun así merece ficha propia. Es una variedad cordobesa minoritaria, en recuperación, que ha vuelto a los primeros planos tras ganar la Guía EVOOLEUM 2026 con un monovarietal de Carcabuey.",
			items: [
				{
					title: "Origen y nombre",
					text: "Nace en la Subbética y la Campiña de Córdoba, en tierras calizas como las de Castro del Río. Su nombre cuenta el resto: en la tradición local, los zorzales y otros pájaros buscan este fruto antes que otros del campo, quizá por su dulzor al madurar."
				},
				{
					title: "El fruto",
					text: "Aceituna de calibre relativamente pequeño frente a las variedades vecinas, ovalada y algo alargada, con maduración progresiva del verde al negro. Da aceites más que mesa: su relación pulpa-hueso es baja y su rentabilidad agronómica, escasa. Por eso retrocedió desde mediados del siglo XX y hoy se conserva en explotaciones concretas que la han recuperado."
				},
				{
					title: "El aceite",
					text: "Frutado verde de intensidad media, con notas herbáceas y de almendra, y en algunos aceites manzana, plátano maduro o frutos secos. Entrada dulce, amargor y picor moderados y equilibrados. El perfil baila con la cosecha: una recolección muy temprana puede sonar mucho más verde e intensa."
				},
				{
					title: "Un premio que la sacó del olvido",
					text: "Oleum Hispania Nature Premium Pajarera, elaborado en Carcabuey (Córdoba), logró 96 puntos en la Guía EVOOLEUM 2026: mejor aceite de España y mejor de su variedad en esa edición. Es un dato de ese aceite y esa cosecha, no una promesa para cualquier botella de la variedad."
				}
			],
			note: "Sin hectáreas ESYRCE desglosadas, sin cifra de estabilidad Rancimat publicada y sin DOP documentada en esta guía: por eso va fuera del ranking de superficie, no mezclada con las 24. Perfil orientativo, como en el resto de fichas.",
			premiosLink: "Verla en la guía de premios"
		},
		faqTitle: "Dudas de patio y cosecha",
		faq: [
			{
				q: "¿Verde significa mejor?",
				a: "No siempre. Verde temprano da más picor y estabilidad, pero menos kilos y a veces más amargor. Negro maduro da dulzor y fluidez. El punto 5 busca el equilibrio."
			},
			{
				q: "¿Vuelo o suelo?",
				a: "Vuelo es fruto del árbol, más sano y limpio: da el mejor virgen extra. Suelo trae tierra, piedras y fermentaciones: necesita limpieza y lavado intensos y rara vez da extra."
			},
			{
				q: "¿Por qué corre prisa moler?",
				a: "Porque la aceituna amontonada se calienta y fermenta —atrojado— y eso sube la acidez y deja defectos como atrojado o avinado en cata."
			},
			{
				q: "¿Una variedad tardía es peor?",
				a: "No. Cornicabra o Picudo tardíos dan aceites muy estables y aromáticos si se recogen a tiempo. Tardío solo significa vigilar más la meteorología y la suelta."
			},
			{
				q: "¿Esto sale del libro?",
				a: "Es una explicación original de AOVE & Co a partir del capítulo 1 del libro citado y del criterio del COI. Para fichas varietales completas, consulta el catálogo del COI y el libro en biblioteca."
			}
		],
		ctaEyebrow: "Sigue explorando",
		ctaTitle: "De la variedad a la botella",
		ctaText:
			"La guía de premios reúne todos los aceites premiados con buscador por variedad. Y en Publicaciones cruzamos las listas para ver qué territorios y variedades ganan.",
		ctaPremios: "Ver aceites premiados",
		ctaHistorias: "Leer publicaciones",
		methodEyebrow: "Método",
		methodTitle: "Cómo se ha hecho esta guía",
		method: [
			"Partimos de 24 variedades cultivadas mayoritariamente en España para aceite. Quedan fuera las internacionales y las de mesa pura. La Pajarera se suma como ficha extra fuera del ranking, sin superficie ESYRCE desglosada.",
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
			"24 olive varieties for EVOO | AOVE & Co",
		metaDescription:
			"A guide to 24 Spanish olive varieties for EVOO, ordered by area used for oil, with origin, sensory profile, stability and PDO information.",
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
			"Picual alone holds 55% of the oil area. Bars show each variety's share of the total oil area; each variety's total area may include other uses.",
		mapCta: "See all 24",
		guideEyebrow: "Profiles",
		guideTitle: "The 24 varieties, one by one",
		guideText:
			"Ordered by hectares destined for oil. Each profile mixes verified data (area, COI origin) with indicative sensory notes. At the end we add an extra profile outside the ranking: Pajarera.",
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
			hours: "h",
			patio: "In the yard",
			temprana: "early",
			tardia: "late",
			facil: "easy drop",
			dificil: "hard drop"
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
				text: "It certifies an origin and a set of rules. Many oils are blends: a dominant variety gives the base and the others adjust the profile. Variety is a clue, not a guarantee — and you now have the full map of Spain's 33 PDOs and 3 PGIs in the designations of origin guide."
			}
		],
		estabilidadGrafico: {
			title: "Measured stability: Rancimat hours for varieties with data",
			unit: "Rancimat hours · 11 of 24 varieties",
			highlightLabel: "High (100+ h)",
			otherLabel: "Medium or low (<100 h)",
			source:
				"Only 11 of the 24 varieties have a published stability figure in the sources consulted; the other 13 are not shown. Indicative figures from secondary sources: they shift with harvest, soil and extraction. The higher the number, the longer the oil withstands oxidation."
		},
		patioEyebrow: "Variety in the mill yard",
		patioTitle: "The same variety does not arrive equal at the mill",
		patioText:
			"When the trailer unloads into the hopper, the variety has already decided almost everything: whether the fruit arrives clean or muddy, whether it detaches easily or needs force, whether it yields much or little, and whether the paste will be easy or difficult. That is why mills separate tree-picked from ground-picked fruit and sort qualities before milling.",
		patioItems: [
			{
				title: "When it ripens",
				text: "Arbequina and Empeltre ripen early; Cornicabra, Picudo and Hojiblanca are late. Alternate-bearing varieties like Hojiblanca or Picudo crop heavily one year and little the next: the season changes the yard."
			},
			{
				title: "How it detaches",
				text: "Picual and Manzanilla Cacereña detach well and suit mechanical harvesting. Hojiblanca and Cornicabra hold on tight: more shaking time, more bruises and more cleaning afterwards."
			},
			{
				title: "How much it yields and what it is for",
				text: "Picual and Picudo usually give high oil yields; Hojiblanca and Lechín are more modest. Hojiblanca and Manzanilla Cacereña are dual-purpose for table and oil: the destination is decided at reception."
			},
			{
				title: "What fruit it brings",
				text: "Lechín, Empeltre or Verdial cope with poor soils and cold better than others. And each variety has weak spots —peacock spot, fly, tuberculosis or verticillium— later seen as damaged or fermented fruit."
			}
		],
		patioNote:
			"Plain-language synthesis inspired by chapter 1 of Elaboración de aceites de oliva vírgenes (Mundi-Prensa, 2017). It does not reproduce its texts. On the cards, the “In the yard” tag appears only where verified COI agronomy exists.",
		cosechaEyebrow: "Harvest",
		cosechaTitle: "Green, turning or black: when to pick",
		cosechaText:
			"The International Olive Council proposes a 0-to-7 index by skin and flesh colour on 100 olives. The indicative point for oil sits around 5: black skin with flesh still green or violet halfway. Earlier means greener and more pungent; later, sweeter but less fresh.",
		cosechaScale: [
			{
				title: "0–1 · Green",
				text: "Green or yellow skin. Greener, more bitter and pungent oil, with more polyphenols and fewer kilos."
			},
			{
				title: "2–3 · Turning",
				text: "Reddish spots and light violet. Balance between freshness and yield: the favourite window for many early oils."
			},
			{
				title: "4–5 · Black optimum",
				text: "Black skin, green flesh or violet halfway. This is the indicative optimum for the mill."
			},
			{
				title: "6–7 · Very ripe",
				text: "Flesh violet to the stone or fully dark. Sweeter and more fluid, but with fermentation and acidity risk if delayed."
			}
		],
		cosechaNote:
			"In the yard, tree-picked fruit —cleaner— is kept apart from ground-picked fruit —with soil and stones, needing strong washing—. And piling up and delaying milling is avoided: it ferments the fruit and raises acidity.",
		pajarera: {
			eyebrow: "Extra profile · Outside the ranking",
			title: "Pajarera, the native variety making a comeback",
			lead: "It does not enter the area ranking: ESYRCE 2024 does not break it out among the 24 main varieties. It still deserves its own profile. A minor Cordoban variety, now being recovered, brought back into the spotlight after a single-variety oil from Carcabuey won the 2026 EVOOLEUM Guide.",
			items: [
				{
					title: "Origin and name",
					text: "It comes from the Subbética and Campiña districts of Córdoba, on limestone soils such as those of Castro del Río. The name tells the rest: in local tradition, thrushes and other birds seek this fruit before others in the field, perhaps for its sweetness as it ripens."
				},
				{
					title: "The fruit",
					text: "A relatively small olive compared with neighbouring varieties, oval and slightly elongated, ripening progressively from green to black. It gives oil more than table olives: its flesh-to-stone ratio is low and its agronomic profitability scarce. That is why it receded from the mid-twentieth century and is now kept by specific estates that have recovered it."
				},
				{
					title: "The oil",
					text: "Green fruitiness of medium intensity, with herbaceous and almond notes, and in some oils apple, ripe banana or nuts. A sweet entry, moderate balanced bitterness and pungency. The profile shifts with the harvest: a very early picking can sound much greener and more intense."
				},
				{
					title: "An award that revived it",
					text: "Oleum Hispania Nature Premium Pajarera, made in Carcabuey (Córdoba), scored 96 points in the 2026 EVOOLEUM Guide: best oil in Spain and best in its variety in that edition. That describes that oil and that harvest, not a promise for every bottle of the variety."
				}
			],
			note: "No broken-out ESYRCE hectares, no published Rancimat stability figure and no DOP documented in this guide: that is why it sits outside the area ranking, not mixed in with the 24. Indicative profile, as in the other profiles.",
			premiosLink: "See it in the awards guide"
		},
		faqTitle: "Yard and harvest questions",
		faq: [
			{
				q: "Does green mean better?",
				a: "Not always. Early green gives more pungency and stability, but fewer kilos and sometimes more bitterness. Ripe black gives sweetness and fluidity. Point 5 looks for balance."
			},
			{
				q: "Tree-picked or ground-picked?",
				a: "Tree-picked is healthier and cleaner: it makes the best extra virgin. Ground-picked brings soil, stones and fermentations: it needs intense cleaning and rarely makes extra."
			},
			{
				q: "Why mill quickly?",
				a: "Because piled olives heat up and ferment —long storage— raising acidity and leaving fusty or winey defects in tasting."
			},
			{
				q: "Is a late variety worse?",
				a: "No. Late Cornicabra or Picudo give very stable, aromatic oils if picked on time. Late only means watching weather and detachment more closely."
			},
			{
				q: "Does this come from the book?",
				a: "It is an original AOVE & Co explainer based on chapter 1 of the quoted book and COI criteria. For full varietal profiles, check the COI catalogue and the book at your library."
			}
		],
		ctaEyebrow: "Keep exploring",
		ctaTitle: "From variety to bottle",
		ctaText:
			"The awards guide brings together every awarded oil with a variety filter. And in Publications we cross the lists to see which regions and varieties win.",
		ctaPremios: "See awarded oils",
		ctaHistorias: "Read publications",
		methodEyebrow: "Method",
		methodTitle: "How this guide was made",
		method: [
			"We started from 24 varieties grown mainly in Spain for oil. International and purely table varieties are excluded. Pajarera joins as an extra profile outside the ranking, with no broken-out ESYRCE area.",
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
