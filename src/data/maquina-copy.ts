import type { Lang } from "../i18n/config";

export interface MaquinaCopy {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	badge: string;
	h1Lead: string;
	h1Highlight: string;
	lead: string;
	heroNote: string;
	intro: string[];
	taller: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		p3: string;
		callout: string;
	};
	otros: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	razones: {
		eyebrow: string;
		title: string;
		intro: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	fases: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	tu: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		items: { title: string; text: string }[];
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

export const maquinaCopy: Record<Lang, MaquinaCopy> = {
	es: {
		metaTitle: "Por qué tu almazara habla italiano | AOVE & Co",
		metaDescription:
			"Pieralisi, Alfa Laval y GEA: quién hizo las máquinas del AOVE, por qué pesa Italia y qué significan dos o tres fases para tu aceite.",
		eyebrow: "Publicaciones · Guía",
		badge: "Guía divulgativa · Con referencias",
		h1Lead: "Por qué tu almazara",
		h1Highlight: "habla italiano.",
		lead: "La mitad de los decánteres de España llevan una marca de Jesi. Esta es la historia de cómo un taller de 1888, un sueco de 1927 y un alemán afincado en Úbeda inventaron la almazara continua — y qué te dice eso del aceite que compras.",
		heroNote:
			"Contenido divulgativo original de AOVE & Co, con datos de las fuentes abiertas citadas al final. Sin patrocinio de ninguna marca.",
		intro: [
			"España produce el aceite, pero las máquinas que lo sacan hablan italiano, sueco y alemán. No es casualidad ni conspiración: es una historia de quién inventó el paradigma, quién lo vendió puerta a puerta y quién puso el servicio técnico en Jaén.",
			"Entenderla sirve para comprar mejor: la máquina decide temperatura, agua, tiempo y polifenoles. Y todo eso acaba en tu botella."
		],
		taller: {
			eyebrow: "01 · Jesi",
			title: "El taller que cambió todo",
			p1: "En 1888 Adeodato Pieralisi abre un taller mecánico en Monsano, junto a Jesi. Tras la guerra se especializa en maquinaria de almazara y en los 60 su hijo Gennaro introduce el primer decánter horizontal para aceituna: se acababa la prensa por lotes y nacía el continuo — más higiene, automatización y calidad.",
			p2: "En 1966 cruza a España y monta fábrica en Zaragoza: la primera instalación continua se monta en Arjona (Jaén), con dos decánteres. “Ya se apostaba más por el virgen extra que por el lampante”, recordaría. Hoy: 1.690 decánteres Pieralisi en España — el 46 % del parque — en 1.390 almazaras, y 40.000 instalaciones en el mundo.",
			p3: "La saga sigue: Leopard (2012, dos fases que recupera el paté), Protoreattore (2016, menos batido, más polifenoles y menos ésteres etílicos para cumplir Europa). Quien inventa el paradigma vende cada actualización.",
			callout: "Quien inventó el continuo vendió la transición entera."
		},
		otros: {
			eyebrow: "02 · El podio",
			title: "No solo Italia: el sueco y el alemán",
			p1: "Sería injusto contar solo una bandera. El podio real es triple, y cada uno puso una pieza:",
			p2: "Los tres compiten y se copian; el beneficiario eres tú, que mueles mejor que hace 60 años.",
			items: [
				{
					title: "Alfa Laval (Suecia)",
					text: "Separadora vertical en almazara desde 1927; primera línea continua con decánter en los 60. Su lectura es lúcida: hubo un modelo español (continuo industrial, Andalucía) y un modelo italiano (más ligado al lote)."
				},
				{
					title: "GEA (Alemania)",
					text: "En aceite desde 1930; su 2 fases ahorra hasta un 95 % de agua frente al 3 fases. Y el dato que descoloca: su Centro de Excelencia de Aceite de Oliva está en Úbeda, Jaén."
				}
			],
			callout: "Tres banderas, un mismo paradigma: el continuo."
		},
		razones: {
			eyebrow: "03 · Por qué",
			title: "Cinco razones del peso italiano",
			intro: "Resumidas y verificables:",
			items: [
				{
					title: "Llegó primero",
					text: "Quien patenta el decánter en los 60 vende la reconversión de miles de prensas. Ventaja del primero que aún dura."
				},
				{
					title: "Distrito mecánico",
					text: "Marcas y Emilia-Romaña son valle de maquinaria alimentaria: la centrífuga se recicló de lácteos, vino y depuración de aguas. Misma física, otro líquido."
				},
				{
					title: "Máquina para cada tamaño",
					text: "De 250 a 20.000 kg/h, modular y “llave en mano” con servicio en Jaén. La cooperativa compra fiabilidad, no bandera."
				},
				{
					title: "El medioambiente vende",
					text: "El alpechín es el gran problema del sector; el 2 fases (sin agua) y el Leopard (paté valorizable) convirtieron la norma en argumento."
				},
				{
					title: "Italia compra mucho aceite",
					text: "Primer envasador mundial con producción insuficiente: muele de todo y de todos. Su industria vive volcada al exterior desde siempre."
				}
			],
			callout: "Paradigma + distrito + servicio: así se domina un sector."
		},
		fases: {
			eyebrow: "04 · En llano",
			title: "Dos fases o tres: qué cambia en tu aceite",
			p1: "El decánter separa por fuerza centrífuga. En 3 fases salen tres chorros (aceite, agua de vegetación y orujo seco) añadiendo agua; en 2 fases salen dos (aceite y orujo húmedo + agua juntos) sin añadir agua.",
			p2: "Consecuencias que sí notas o sí importan:",
			items: [
				{
					title: "Menos agua, más carácter",
					text: "El 2 fases no diluye: ahorra agua (hasta 95 % menos que el 3 fases, según GEA) y conserva mejor aromas y polifenoles. Dominante en España y Portugal."
				},
				{
					title: "El orujo cuenta",
					text: "El 3 fases deja orujo seco, fácil de llevar a orujera; el 2 fases, húmedo, pide gestión (energía, compost). El Leopard intenta lo mejor de ambos: orujo seco + paté aprovechable."
				},
				{
					title: "El batido manda",
					text: "Antes del decánter va la termobatidora: menos tiempo y menos grados, más polifenoles. El Protoreattore nació para eso y para bajar ésteres etílicos."
				}
			],
			callout: "Pregunta en tu almazara: ¿dos fases? ¿a cuántos grados batís?"
		},
		tu: {
			eyebrow: "05 · En tu cesta",
			title: "Y esto a ti qué",
			p1: "La máquina no sale en la etiqueta, pero decide tres cosas que sí salen: temperatura (frío real o no), agua (dilución o no) y tiempo (fenoles que llegan vivos).",
			p2: "Al comprar, traduce así:",
			items: [
				{
					title: "“Extracción en frío”",
					text: "Por debajo de 27 ºC por ley; las buenas andan en 20–24 ºC. Si la almazara lo cuenta, es que controla proceso."
				},
				{
					title: "Cosecha + variedad",
					text: "Verde temprano de picual o cornicabra + continuo bien llevado = el perfil que aguanta y pica. La máquina no crea lo que el fruto no trae."
				},
				{
					title: "Origen con nombre",
					text: "Almazara identificada, pueblo, campaña. Quien invierte en decánter suele contarlo: es su orgullo y tu garantía."
				}
			],
			callout: "La etiqueta no nombra la máquina; la almazara que la cuida, sí se nombra."
		},
		faqTitle: "Preguntas frecuentes",
		faq: [
			{
				q: "¿Todas las almazaras españolas usan máquinas italianas?",
				a: "No: el 46 % de los decánteres son Pieralisi; el resto, suecos, alemanes y otros fabricantes. Pero el paradigma continuo lo impuso Italia en los 60."
			},
			{
				q: "¿Dos fases es siempre mejor?",
				a: "Para calidad y agua, sí en general; para gestión del orujo, el 3 fases es más cómodo. Por eso existen el Leopard y los decánter combi: cada almazara elige."
			},
			{
				q: "¿El decánter quita lo artesano al aceite?",
				a: "Al contrario: el continuo bien llevado (frío, rápido, limpio) da aceites más aromaticos y estables que la prensa con capachos. Artesano es cuidar el fruto, no la máquina vieja."
			},
			{
				q: "¿Por qué GEA está en Úbeda si es alemana?",
				a: "Porque Jaén es el centro mundial del volumen: el I+D se pone donde se muele. Otra prueba de que producir mucho y decidir la tecnología no siempre van juntos."
			},
			{
				q: "¿Esta guía la patrocina alguna marca?",
				a: "No. Usa datos públicos de los tres fabricantes y prensa sectorial, con enlaces. Ninguna marca ha intervenido."
			}
		],
		ctaTitle: "Sigue explorando",
		ctaText:
			"Del decánter a tu sartén: mira cómo freír con criterio y qué variedades piden cada plato.",
		ctaPremios: "Freír sin miedo",
		ctaVariedades: "Ver variedades de aceituna",
		ctaEncuentros: "Ver encuentros",
		methodEyebrow: "Método y fuentes",
		methodTitle: "Cómo se ha hecho esta guía",
		methodItems: [
			"Síntesis divulgativa original con datos de fuentes abiertas de fabricantes y prensa, sin reproducir sus textos.",
			"Historia Pieralisi: web oficial (1888, años 60, 1966 Zaragoza, Leopard, Protoreattore) y Diario Jaén / Interempresas (46 % del parque español, Arjona).",
			"Alfa Laval (1927, años 60, modelos español e italiano) y GEA (desde 1930, 2 fases −95 % agua, centro de Úbeda), webs oficiales.",
			"Cambio de propiedad 2026 (fondo Ver Capital) según prensa económica italiana.",
			"Página independiente, sin patrocinio de ninguna marca."
		],
		sourcesTitle: "Bibliografía y enlaces",
		sourceBook:
			"pieralisi.com/es/historia; alfalaval.es (historia de la almazara); gea.com (aceite de oliva); Diario Jaén (2017); Interempresas (2016, 2022).",
		sourceNote:
			"Guía original de AOVE & Co. Datos verificados en las fuentes enlazadas; cifras de parque referidas a sus fechas de publicación.",
		updated: "Última actualización",
		breadcrumbHome: "Inicio",
		breadcrumbHistorias: "Publicaciones",
		breadcrumbCurrent: "La máquina italiana"
	},
	en: {
		metaTitle: "Why your mill speaks Italian | AOVE & Co",
		metaDescription:
			"Pieralisi, Alfa Laval and GEA: who built EVOO machines, why Italy weighs so much, and what two or three phases mean for your oil.",
		eyebrow: "Publications · Guide",
		badge: "Plain-language guide · With references",
		h1Lead: "Why your mill",
		h1Highlight: "speaks Italian.",
		lead: "Half of Spain's decanters wear a badge from Jesi. This is the story of how an 1888 workshop, a 1927 Swede and a German based in Úbeda invented the continuous mill — and what that tells you about the oil you buy.",
		heroNote:
			"An original AOVE & Co explainer built on the open sources quoted below. Sponsored by no brand.",
		intro: [
			"Spain makes the oil, but the machines speak Italian, Swedish and German. No conspiracy: a story of who invented the paradigm, who sold it door to door, and who put service engineers in Jaén.",
			"Understanding it helps you buy better: the machine decides temperature, water, time and polyphenols. All of that ends in your bottle."
		],
		taller: {
			eyebrow: "01 · Jesi",
			title: "The workshop that changed everything",
			p1: "In 1888 Adeodato Pieralisi opens a machine shop in Monsano, by Jesi. After the war it specialises in mill machinery, and in the 60s his son Gennaro introduces the first horizontal olive decanter: batch pressing was over, continuous was born — more hygiene, automation, quality.",
			p2: "In 1966 he crosses into Spain and builds in Zaragoza: the first continuous plant goes up in Arjona (Jaén) with two decanters. Today: 1,690 Pieralisi decanters in Spain — 46% of installations — across 1,390 mills, and 40,000 worldwide.",
			p3: "The saga continues: Leopard (2012, two-phase recovering paté), Protoreattore (2016, less malaxing, more polyphenols, fewer ethyl esters for EU rules). Who invents the paradigm sells every upgrade.",
			callout: "Who invented continuous sold the whole transition."
		},
		otros: {
			eyebrow: "02 · The podium",
			title: "Not only Italy: the Swede and the German",
			p1: "One flag alone would be unfair. The real podium has three, each contributing a piece:",
			p2: "All three compete and copy each other; the winner is you, milling better than 60 years ago.",
			items: [
				{
					title: "Alfa Laval (Sweden)",
					text: "Vertical separator in mills since 1927; first continuous decanter line in the 60s. Their reading is lucid: a Spanish model (industrial continuous, Andalusia) and an Italian model (closer to batch)."
				},
				{
					title: "GEA (Germany)",
					text: "In oil since 1930; its 2-phase saves up to 95% water versus 3-phase. And the disarming datum: its Olive Oil Centre of Excellence sits in Úbeda, Jaén."
				}
			],
			callout: "Three flags, one paradigm: continuous."
		},
		razones: {
			eyebrow: "03 · Why",
			title: "Five reasons for Italy's weight",
			intro: "Summarised and checkable:",
			items: [
				{
					title: "First mover",
					text: "Patenting the decanter in the 60s sells the reconversion of thousands of presses. First-mover edge that still lasts."
				},
				{
					title: "Mechanical district",
					text: "Marche and Emilia-Romagna are food-machinery valleys: the centrifuge was recycled from dairy, wine and water treatment. Same physics, different liquid."
				},
				{
					title: "A machine for every size",
					text: "250 to 20,000 kg/h, modular turnkey with service in Jaén. Cooperatives buy reliability, not flags."
				},
				{
					title: "Environment sells",
					text: "Pomace water is the sector's headache; 2-phase (no water) and Leopard (usable paté) turned regulation into argument."
				},
				{
					title: "Italy buys a lot of oil",
					text: "Top world packer with short home production: it mills everything from everywhere. Its industry always faced outward."
				}
			],
			callout: "Paradigm + district + service: how to own a sector."
		},
		fases: {
			eyebrow: "04 · Plainly",
			title: "Two phases or three: what changes in your oil",
			p1: "The decanter separates by centrifugal force. In 3-phase three streams leave (oil, vegetation water, dry pomace) with added water; in 2-phase two streams leave (oil plus wet pomace-water) with no added water.",
			p2: "Consequences you notice or that matter:",
			items: [
				{
					title: "Less water, more character",
					text: "2-phase never dilutes: saves water (up to 95% less than 3-phase, per GEA) and keeps aromas and polyphenols better. Dominant in Spain and Portugal."
				},
				{
					title: "Pomace counts",
					text: "3-phase leaves dry pomace, easy to send on; 2-phase wet pomace needs managing (energy, compost). Leopard tries the best of both: dry pomace + usable paté."
				},
				{
					title: "Malaxing rules",
					text: "Before the decanter comes the thermo-malaxer: less time and degrees, more polyphenols. The Protoreattore was born for that — and for lower ethyl esters."
				}
			],
			callout: "Ask your mill: two phases? At how many degrees do you malax?"
		},
		tu: {
			eyebrow: "05 · In your basket",
			title: "What this means for you",
			p1: "The machine never appears on the label, but it decides three things that do: temperature (real cold or not), water (dilution or not) and time (phenols arriving alive).",
			p2: "Translate when buying:",
			items: [
				{
					title: "“Cold extraction”",
					text: "Below 27 ºC by law; good ones run 20–24 ºC. If the mill tells you, it controls the process."
				},
				{
					title: "Harvest + variety",
					text: "Early green picual or cornicabra + well-run continuous = the profile that holds and stings. No machine creates what the fruit lacks."
				},
				{
					title: "Named origin",
					text: "Named mill, village, campaign. Whoever invests in a decanter usually says so: pride — and your guarantee."
				}
			],
			callout: "The label never names the machine; a mill that cares names itself."
		},
		faqTitle: "Frequently asked questions",
		faq: [
			{
				q: "Do all Spanish mills use Italian machines?",
				a: "No: 46% of decanters are Pieralisi; the rest Swedish, German and others. But Italy set the continuous paradigm in the 60s."
			},
			{
				q: "Is two-phase always better?",
				a: "For quality and water, generally yes; for pomace handling, 3-phase is handier. Hence Leopard and combi decanters: each mill chooses."
			},
			{
				q: "Does the decanter remove the artisan side?",
				a: "Quite the opposite: well-run continuous (cold, fast, clean) gives more aromatic, stable oils than mat presses. Artisan is caring for fruit, not old iron."
			},
			{
				q: "Why is GEA in Úbeda if German?",
				a: "Because Jaén is the world's volume hub: R&D sits where milling happens. More proof that bulk production and technology calls don't always coincide."
			},
			{
				q: "Is this guide sponsored by a brand?",
				a: "No. It uses makers' public data and trade press, with links. No brand intervened."
			}
		],
		ctaTitle: "Keep exploring",
		ctaText:
			"From decanter to your pan: see how to fry with judgement and which varieties each dish asks for.",
		ctaPremios: "Frying without fear",
		ctaVariedades: "See olive varieties",
		ctaEncuentros: "See gatherings",
		methodEyebrow: "Method and sources",
		methodTitle: "How this guide was made",
		methodItems: [
			"Original plain-language synthesis from makers' open sources and trade press, reproducing no texts.",
			"Pieralisi history: official site (1888, 1960s, 1966 Zaragoza, Leopard, Protoreattore) and Diario Jaén / Interempresas (46% of Spanish installations, Arjona).",
			"Alfa Laval (1927, 1960s, Spanish and Italian models) and GEA (since 1930, 2-phase −95% water, Úbeda centre), official sites.",
			"2026 ownership change (Ver Capital fund) per Italian business press.",
			"An independent page, sponsored by no brand."
		],
		sourcesTitle: "Bibliography and links",
		sourceBook:
			"pieralisi.com/en/history; alfalaval.es (mill history); gea.com (olive oil); Diario Jaén (2017); Interempresas (2016, 2022).",
		sourceNote:
			"An original AOVE & Co guide. Data checked against the linked sources; fleet figures refer to their publication dates.",
		updated: "Last updated",
		breadcrumbHome: "Home",
		breadcrumbHistorias: "Publications",
		breadcrumbCurrent: "The Italian machine"
	}
};
