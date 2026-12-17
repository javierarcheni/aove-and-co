import type { Lang } from "../i18n/config";

export interface RomaCopy {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	badge: string;
	h1Lead: string;
	h1Highlight: string;
	lead: string;
	heroNote: string;
	intro: string[];
	variedad: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		callout: string;
	};
	molienda: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	prensa: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		p3: string;
		callout: string;
	};
	viaje: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	madurez: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		callout: string;
	};
	limites: {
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

export const romaCopy: Record<Lang, RomaCopy> = {
	es: {
		metaTitle: "Qué aceite consumían los romanos | AOVE & Co",
		metaDescription:
			"Jaén molía para Roma hace 2.000 años: viveros, prensas de viga, ánforas y un emperador legislando. Lo que la arqueología dice y lo que no.",
		eyebrow: "Publicaciones · Guía",
		badge: "Guía divulgativa · Con arqueología",
		h1Lead: "Qué aceite consumían",
		h1Highlight: "los antiguos romanos.",
		lead: "Hace dos mil años Jaén ya exportaba aceite a Roma a escala industrial: viveros de 750 plantas, molinos de seis prensas y un emperador legislando sobre tu aceite. Esta guía cuenta lo que la arqueología permite afirmar… y lo que no.",
		heroNote:
			"Contenido divulgativo original de AOVE & Co, inspirado en la bibliografía citada al final. No reproduce sus textos; las interpretaciones cautelosas van marcadas.",
		intro: [
			"El escenario es la campiña de Jaén a finales del siglo I a.C.: se arrancan acequias ibéricas de riego y se plantan hileras de olivos; un siglo después, molinos de seis prensas muelen más de un millón de kilos por cosecha. Todo sale hacia Roma en ánforas.",
			"Pero ojo con la trampa nostálgica: saber hacer aceite no es saber de qué variedad era ni si se recogía verde. Aquí va cada pieza con su prueba —o con su aviso de que no la hay."
		],
		variedad: {
			eyebrow: "01 · La planta",
			title: "Variedad con nombre: no la hay",
			p1: "Los análisis paleobotánicos del vivero de Marroquíes Bajos hablan de domesticación baja, posiblemente acebuche: el silvestre local, presente desde el Neolítico solo para consumo marginal del fruto. En cambio, las aceitunas de los molinos son ya variedades desarrolladas de alta producción. Sin nombre: el libro no las bautiza ni las vincula a ningún cultivar actual.",
			p2: "Y un dato que desmonta tópicos: en los poblados ibéricos tardíos apenas aparecen aceitunas. El aceite como alimento era ajeno a la cultura local; el olivar cultivado es una implantación, no una herencia milenaria ininterrumpida.",
			callout: "Donde leas “el Picual de los romanos”, es marketing, no arqueología."
		},
		molienda: {
			eyebrow: "02 · La piedra",
			title: "Molturación: muela y debate sobre el hueso",
			p1: "Muelas oleariae, trapetum y molinos cilíndricos rompían la aceituna entera. Y hay un matiz que suena sorprendentemente moderno, con pieza en mano:",
			p2: "Dos yacimientos, dos criterios opuestos y contemporáneos:",
			items: [
				{
					title: "Sin romper el hueso",
					text: "En Cañada de las Casas, muela pequeña con perforaciones para molturar sin partir el hueso. Ya intuían que el hueso roto cambia el aceite."
				},
				{
					title: "Quitando huesos",
					text: "En Cerro Morteros, metas estriadas para eliminar los huesos en la molienda. Otra respuesta al mismo problema."
				}
			],
			callout: "Hace 2.000 años ya discutían lo que aún se discute en almazaras."
		},
		prensa: {
			eyebrow: "03 · La viga",
			title: "Prensa de viga al 10 %",
			p1: "Prensas de viga con arbores, aras y contrapesos de toneladas en fosa: tres prensadas al día de unos 100 modios cada una, como recomendaba Plinio. Rendimiento estimado: un 10 %, la mitad que hoy.",
			p2: "La escala impresiona: Cuétara y Los Robles, con seis prensas cada uno, procesaban unos 12.600 kg de aceituna al día; en una cosecha de tres meses, más de 1.134.000 kg, unos 113.000 kg de aceite. Cada molino grande necesitaba unas 1.600 hectáreas detrás.",
			p3: "Cronología del boom: plantación desde época cesariana, últimos campos entre julios-claudios y flavios, máxima expansión a finales del siglo I, máxima capacidad en el siglo III y abandono a finales del IV.",
			callout: "Seis prensas, 1.600 hectáreas, 1.620 ánforas al año por molino."
		},
		viaje: {
			eyebrow: "04 · Así viajaba",
			title: "Decantar, guardar y embarcar hacia Roma",
			p1: "Naves escalonadas en ladera con lagos, canales y balsas de decantación abajo: separar por densidad y trasvasar. Bodega fresca, granel en dolia y, para exportar, envasado en ánforas Dressel 20 junto al embarcadero. De ahí, río abajo por el Guadalquivir —la gran zona oleícola bética estaba entre Córdoba y Sevilla— y mar en temporada hasta la desembocadura del Tíber.",
			p2: "El viaje se puede seguir en la propia arcilla: sellos, rótulos pintados y, al final, una colina entera de ánforas rotas en Roma. Y quedan dos enigmas con enjundia:",
			items: [
				{
					title: "La Dressel 20, el bidón romano",
					text: "Ánfora globular de dos asas, cuerpo casi esférico y tapón de arcilla en la base: entre 40 y 80 litros (los grafitos de volumen más frecuentes dan 7–8 modios, unos 61–70 litros). Grande, pesada y poco reutilizable: por eso al vaciarla se rompía. Una mula no la movía; el río y el mar, sí."
				},
				{
					title: "Sello en el asa, etiqueta en el hombro",
					text: "En lo alto del asa solía ir un sello —alfar, hacienda o familia—; en el hombro, entre las asas, un rótulo pintado en tinta negra o roja (titulus pictus) con pesos del vaso y del aceite, nombre del comerciante o del distrito fiscal y, a veces, fecha consular. Es la trazabilidad de hace dos mil años: quién, cuánto y cuándo, escrito en barro."
				},
				{
					title: "Río abajo, mar de abril a septiembre",
					text: "La navegación antigua era costera y estacional: el grueso del tráfico corría entre abril y septiembre, y los barcos variaban mucho de tamaño. Para un producto pesado y voluminoso como el aceite, el agua era infinitamente más barata que la tierra. Cada eslabón —barcaza fluvial, bodega del puerto, nave de altura— bajaba el coste por kilo."
				},
				{
					title: "Ostia, el Tíber y el Testaccio",
					text: "Los puertos de Claudio y Trajano a la boca del Tíber recibieron el grueso del tráfico; desde allí, las ánforas subían en barcaza hasta los almacenes del puerto fluvial de Roma, al pie del Aventino. Vacías, se rompían en un vertedero ordenado que, entre los siglos I y III, se convirtió en una colina artificial: el Monte Testaccio, formado sobre todo con ánforas béticas —hay piezas marcadas del distrito fiscal de Cástulo—. Jaén está, literalmente, en esa colina."
				},
				{
					title: "Los alfares que faltan",
					text: "Con 1.620 ánforas al año por molino grande, los alfares del Alto Guadalquivir aún no han aparecido. O se envasaba abajo, en el río, o nos falta media historia. Que el eslabón más visible —la fábrica de envases— siga sin aparecer debería hacernos humildes con el resto del mapa."
				},
				{
					title: "Adriano legisla",
					text: "El Rescriptum de Re Olearia de Cástulo, atribuido a Adriano, comprometía al Estado a comprar al menos un tercio de la cosecha. Un emperador no legisla tu aceite si produces poco."
				}
			],
			callout: "Del lagar al Tíber: el aceite viajaba en ánforas selladas, se contaba en rótulos pintados, y al acabar hacía una colina."
		},
		madurez: {
			eyebrow: "05 · El punto",
			title: "¿Verde o maduro? No lo sabemos",
			p1: "El libro no dice nada del momento de cosecha: sus “verdes” son zonas verdes modernas y margas geológicas. La arqueología de Aurgi aún no habla de envero.",
			p2: "Lo que sí sabemos por los agrónomos —cultura clásica general, no este yacimiento— es que Roma conocía el aceite de aceituna sin madurar, el omphacium, cotizado como medicinal. Pudo hacerse en Jaén; probado, no está.",
			callout: "Envero romano: hipótesis razonable, prueba pendiente."
		},
		limites: {
			eyebrow: "Para no inventar",
			title: "Lo que no decimos",
			intro: "La frontera entre divulgar e inventar, en una lista:",
			tips: [
				{
					title: "Ninguna variedad con nombre",
					text: "Ni Picual ni ninguna: acebuche en vivero, alto rendimiento en molino. Punto."
				},
				{
					title: "Ningún punto de maduración",
					text: "Verde o maduro en Aurgi: sin datos. El omphacium es contexto clásico, no prueba local."
				},
				{
					title: "Ninguna categoría de calidad",
					text: "Flos, cibarium y demás no aparecen en la obra. No se las atribuyas."
				},
				{
					title: "Consumo local escaso",
					text: "Los íberos tardíos apenas consumían aceite: esto se plantó para exportar, no para la dieta de casa."
				},
				{
					title: "Rescripto con matiz",
					text: "Se conserva el encabezamiento en piedra; el articulado se reconstruye. Atribución a Adriano mayoritaria, no unánime."
				},
				{
					title: "Rendimientos orientativos",
					text: "El 10 % y las 1.600 ha son cálculos a la baja del autor, no facturas. Útiles para dimensionar, no para citar como exactos."
				},
				{
					title: "Millones de ánforas, con prudencia",
					text: "Las cifras redondas tipo «53 millones de ánforas» para el Testaccio son extrapolaciones divulgativas, no recuentos. Lo sólido es otra cosa: una colina artificial de siglos I–III, sobre todo bética, documentada por excavación."
				},
				{
					title: "La ruta tiene eslabones por documentar",
					text: "Barcaza, puerto y nave están bien atestiguados en conjunto, pero el tramo exacto entre molino y embarcadero —y dónde se fabricaban las ánforas del Alto Guadalquivir— sigue siendo reconstrucción, no fotografía."
				}
			],
			callout: "Contar solo lo probado también es contar historia."
		},
		faqTitle: "Preguntas frecuentes",
		faq: [
			{
				q: "¿Cómo llegaba el aceite de Jaén a Roma?",
				a: "En ánforas Dressel 20 (unos 60–70 litros) por el Guadalquivir hasta los puertos de la zona de Córdoba-Sevilla, luego por mar —navegación costera, sobre todo de abril a septiembre— hasta los puertos de la boca del Tíber (Ostia, y los de Claudio y Trajano), y río arriba hasta los almacenes de Roma junto al Aventino. Vacías, las ánforas acababan rotas en el Monte Testaccio."
			},
			{
				q: "¿Qué son los rótulos pintados (tituli picti)?",
				a: "Inscripciones en tinta sobre el hombro del ánfora —entre las asas— con datos del envío: pesos del vaso y del aceite, comerciante o distrito fiscal y a veces fecha consular. Junto al sello estampado en el asa, forman un sistema de trazabilidad en barro: quién produjo, cuánto llevaba y cuándo salió."
			},
			{
				q: "¿El Picual viene de los romanos?",
				a: "No se puede afirmar. Hay selección por rendimiento desde entonces, pero ninguna variedad moderna está documentada en época romana. El paisaje extensivo de secano sí es heredero de aquel modelo."
			},
			{
				q: "¿Cómo molían sin electricidad?",
				a: "Con muelas de piedra (mola, trapetum) movidas a sangre, y prensas de viga con contrapesos de toneladas. Tres prensadas al día de unos 100 modios."
			},
			{
				q: "¿Cuánto aceite sacaban?",
				a: "Cálculos a la baja: un molino grande como Los Robles, más de 1.134.000 kg de aceituna por cosecha y unos 113.000 kg de aceite al 10 % de rendimiento."
			},
			{
				q: "¿Lo consumían ellos o lo exportaban?",
				a: "Sobre todo lo exportaban: la estructura nació para la demanda exterior (annona, ciudades, ejército). El consumo local generalizado llegó después, con la romanización."
			},
			{
				q: "¿Qué es lo del emperador y el aceite?",
				a: "Un rescripto sobre aceite atribuido a Adriano, conservado en su encabezamiento en una piedra de Cástulo, que comprometía al Estado a comprar parte de la cosecha. Prueba de que la zona contaba."
			},
			{
				q: "¿Esta guía copia el libro?",
				a: "No. Resume sus hallazgos con palabras propias y marca lo interpretado. Para el detalle estratigráfico, consulta la monografía citada."
			}
		],
		ctaTitle: "Sigue explorando",
		ctaText:
			"Del lagar romano a la almazara continua: mira cómo se hace hoy el virgen extra y qué variedades guardan aquel paisaje.",
		ctaPremios: "Cómo se hace hoy",
		ctaVariedades: "Ver variedades de aceituna",
		ctaEncuentros: "Ver encuentros",
		methodEyebrow: "Método y fuentes",
		methodTitle: "Cómo se ha hecho esta guía",
		methodItems: [
			"Síntesis divulgativa original: no reproduce frases de la monografía, solo sus hallazgos, con aviso donde interpreta.",
			"Base: Serrano Peña (2021), caps. 4–5: vivero CE 519, prensas de Cuétara y Los Robles, rendimientos y cronología ss. I a.C.–IV d.C.",
			"Rescripto de Cástulo según González y Mangas (1991), Chic, Remesal y Martín (2001, ley ateniense y rescripto); omphacium como contexto clásico general.",
			"Agrónomos (Columela, Plinio) solo para marco técnico general, no como prueba local.",
			"Logística contrastada: tipología y capacidad de la Dressel 20 (Tyers, Internet Archaeology, sobre Williams & Peacock), sellos y tituli picti (Rodríguez Almeida; Remesal Rodríguez) y el proyecto Testaccio del CEIPAC (Universitat de Barcelona): colina artificial de los siglos I–III, mayoritariamente bética, y navegación estacional abril–septiembre.",
			"Página independiente, sin patrocinio."
		],
		sourcesTitle: "Bibliografía esencial",
		sourceBook:
			"Serrano Peña, J. L. (2021). Origen y desarrollo de la producción de aceite en la campiña de Jaén en época romana. UJA; Martín, F. (2001). De re olearia; Columela, De re rustica; Plinio, Nat. Hist. — Sobre el viaje: Tyers, P. Dressel 20 (Internet Archaeology, proyecto de ánforas romanas); CEIPAC, Universitat de Barcelona, proyecto Monte Testaccio; Rodríguez Almeida, E. (1984/1989), Testaccio y tituli picti; Remesal Rodríguez, J., estudios sobre sellos y exportación bética.",
		sourceNote:
			"Guía original de AOVE & Co. Para plantas, secciones y catálogos de yacimiento, consulta la monografía en tu biblioteca.",
		updated: "Última actualización",
		breadcrumbHome: "Inicio",
		breadcrumbHistorias: "Publicaciones",
		breadcrumbCurrent: "El aceite de los romanos"
	},
	en: {
		metaTitle: "What oil did the ancient Romans consume | AOVE & Co",
		metaDescription:
			"Jaén milled for Rome 2,000 years ago: nurseries, beam presses, amphorae and an emperor legislating. What archaeology says — and doesn't.",
		eyebrow: "Publications · Guide",
		badge: "Plain-language guide · With archaeology",
		h1Lead: "What oil did",
		h1Highlight: "the ancient Romans consume?",
		lead: "Two thousand years ago Jaén already exported oil to Rome at industrial scale: 750-plant nurseries, six-press mills and an emperor legislating on your oil. This guide tells what archaeology can claim… and what it can't.",
		heroNote:
			"An original AOVE & Co explainer inspired by the literature quoted below. It reproduces no texts; cautious readings are flagged.",
		intro: [
			"The scene is the Jaén countryside in the late 1st century BC: Iberian irrigation channels uprooted, rows of olives planted; a century later, six-press mills grind over a million kilos per harvest. Everything sails to Rome in amphorae.",
			"But beware the nostalgic trap: knowing how to make oil is not knowing which variety it was or whether it was picked green. Here is each piece with its proof — or its warning that there is none."
		],
		variedad: {
			eyebrow: "01 · The plant",
			title: "Named variety: there is none",
			p1: "Paleobotany at the Marroquíes Bajos nursery speaks of low domestication, possibly wild acebuche — local, present since the Neolithic for marginal fruit eating. The olives at the mills, instead, are developed high-yield varieties. Nameless: the book names none and links none to any modern cultivar.",
			p2: "And a myth-busting datum: late Iberian villages show almost no olives. Oil as food was alien to local culture; the cultivated grove is a foundation, not an unbroken millenary heritage.",
			callout: "Where you read “the Romans' Picual”, that's marketing, not archaeology."
		},
		molienda: {
			eyebrow: "02 · The stone",
			title: "Milling: millstone and the pit debate",
			p1: "Molae oleariae, trapetum and cylinder mills crushed the whole olive. With a surprisingly modern nuance, piece in hand:",
			p2: "Two sites, two opposite, contemporary criteria:",
			items: [
				{
					title: "Without breaking the pit",
					text: "At Cañada de las Casas, a small pierced millstone for grinding without splitting the pit. They already sensed the broken pit changes the oil."
				},
				{
					title: "Removing pits",
					text: "At Cerro Morteros, grooved stones for removing pits in milling. Another answer to the same problem."
				}
			],
			callout: "Two thousand years ago they already argued what mills still argue."
		},
		prensa: {
			eyebrow: "03 · The beam",
			title: "Beam press at 10%",
			p1: "Beam presses with arbores, pressing beds and tonne counterweights in pits: three pressings a day of about 100 modii each, as Pliny advised. Estimated yield: around 10% — half of today's.",
			p2: "The scale impresses: Cuétara and Los Robles, six presses each, processed some 12,600 kg of olives a day; over a three-month harvest, 1,134,000+ kg — about 113,000 kg of oil. Each big mill needed some 1,600 hectares behind it.",
			p3: "Boom timeline: planting from Caesarian times, last fields between Julio-Claudians and Flavians, peak spread late 1st century, peak capacity in the 3rd, abandonment late 4th.",
			callout: "Six presses, 1,600 hectares, 1,620 amphorae a year per mill."
		},
		viaje: {
			eyebrow: "04 · How it travelled",
			title: "Settle, store and ship to Rome",
			p1: "Stepped sheds on slopes with settling basins, channels and tanks below: separate by density and rack off. Cool cellar, bulk in dolia and, for export, packing in Dressel 20 amphorae by the wharf. From there, down the Guadalquivir — the great Baetican oil zone lay between Córdoba and Seville — and by sea in season to the mouth of the Tiber.",
			p2: "The journey can be read in the clay itself: stamps, painted labels and, at the end, a whole hill of broken amphorae in Rome. And two mysteries with substance remain:",
			items: [
				{
					title: "Dressel 20, the Roman jerry-can",
					text: "A globular two-handled amphora with a near-spherical body and a clay plug at the base: between 40 and 80 litres (the commonest volume graffiti give 7–8 modii, about 61–70 litres). Big, heavy and barely reusable: once empty, it was broken. No mule could carry it far; river and sea could."
				},
				{
					title: "Stamp on the handle, label on the shoulder",
					text: "On top of the handle usually went a stamp — kiln, estate or family; on the shoulder, between the handles, a label painted in black or red ink (titulus pictus) with the weights of vessel and oil, merchant or fiscal district and sometimes a consular date. It is traceability from two thousand years ago: who, how much and when, written in clay."
				},
				{
					title: "Downriver, sea from April to September",
					text: "Ancient sailing was coastal and seasonal: most traffic ran from April to September, and ships varied widely in size. For a heavy, bulky product like oil, water was infinitely cheaper than land. Every link — river barge, port store, high-sea ship — lowered the cost per kilo."
				},
				{
					title: "Ostia, up the Tiber, to the Testaccio",
					text: "The Claudian and Trajanic ports at the Tiber mouth took the bulk of the traffic; from there amphorae went upriver by barge to the warehouses of Rome's river port, at the foot of the Aventine. Emptied, they were broken at an orderly dump that, between the 1st and 3rd centuries, became an artificial hill: Monte Testaccio, formed chiefly of Baetican amphorae — pieces marked with the Cástulo fiscal district survive. Jaén is, literally, on that hill."
				},
				{
					title: "The missing kilns",
					text: "At 1,620 amphorae a year per big mill, the Upper Guadalquivir kilns haven't shown up. Either packing happened downriver — or half the story is missing. That the most visible link, the jar factory, is still unfound should make us humble about the rest of the map."
				},
				{
					title: "Hadrian legislates",
					text: "The De Re Olearia rescript from Cástulo, attributed to Hadrian, bound the state to buy at least a third of the harvest. No emperor legislates your oil if you produce little."
				}
			],
			callout: "From press bed to the Tiber: the oil travelled in stamped amphorae, was counted in painted labels, and at the end made a hill."
		},
		madurez: {
			eyebrow: "05 · The point",
			title: "Green or ripe? Unknown",
			p1: "The book says nothing about harvest timing: its “greens” are modern green areas and geological marls. Aurgi's archaeology does not yet speak of veraison.",
			p2: "What classical agronomists tell us — general classical culture, not this site — is that Rome knew oil from unripe olives, omphacium, prized as medicine. It may have been made in Jaén; proven, it is not.",
			callout: "Roman veraison: reasonable hypothesis, proof pending."
		},
		limites: {
			eyebrow: "So as not to invent",
			title: "What we do not say",
			intro: "The line between popularising and inventing, as a list:",
			tips: [
				{
					title: "No named variety",
					text: "Neither Picual nor any: acebuche in the nursery, high yield at the mill. Full stop."
				},
				{
					title: "No ripeness point",
					text: "Green or ripe at Aurgi: no data. Omphacium is classical context, not local proof."
				},
				{
					title: "No quality grades",
					text: "Flos, cibarium and the rest do not appear in the work. Don't pin them on it."
				},
				{
					title: "Scarce local eating",
					text: "Late Iberians barely ate oil: this was planted to export, not for the home diet."
				},
				{
					title: "Rescript with nuance",
					text: "The heading survives on stone; the articles are reconstructed. Hadrianic attribution mainstream, not unanimous."
				},
				{
					title: "Indicative yields",
					text: "The 10% and 1,600 ha are the author's low estimates, not invoices. Good for scale, not for quoting as exact."
				},
				{
					title: "Millions of amphorae, with care",
					text: "Round figures like “53 million amphorae” for the Testaccio are popular extrapolations, not counts. The solid part is elsewhere: an artificial 1st–3rd-century hill, mostly Baetican, documented by excavation."
				},
				{
					title: "The route has undocumented links",
					text: "Barge, port and ship are well attested as a whole, but the exact stretch between mill and wharf — and where Upper Guadalquivir amphorae were made — remains reconstruction, not a photograph."
				}
			],
			callout: "Telling only what is proven is also telling history."
		},
		faqTitle: "Frequently asked questions",
		faq: [
			{
				q: "How did Jaén oil reach Rome?",
				a: "In Dressel 20 amphorae (about 60–70 litres) down the Guadalquivir to the ports of the Córdoba–Seville area, then by sea — coastal sailing, mostly April to September — to the ports at the Tiber mouth (Ostia, and Claudius's and Trajan's), and upriver to Rome's warehouses by the Aventine. Emptied, the amphorae ended broken on Monte Testaccio."
			},
			{
				q: "What are the painted labels (tituli picti)?",
				a: "Ink inscriptions on the amphora's shoulder — between the handles — with shipment data: weights of vessel and oil, merchant or fiscal district and sometimes a consular date. Together with the stamp on the handle, they form a clay traceability system: who produced it, how much it carried and when it left."
			},
			{
				q: "Does Picual come from the Romans?",
				a: "It cannot be claimed. Yield selection goes back that far, but no modern variety is documented in Roman times. The extensive dry-farming landscape is the heir of that model."
			},
			{
				q: "How did they mill with no power?",
				a: "With stone mills (mola, trapetum) turned by blood, and beam presses with tonne counterweights. Three pressings a day of about 100 modii."
			},
			{
				q: "How much oil did they get?",
				a: "Low estimates: a big mill like Los Robles, 1,134,000+ kg of olives per harvest and ~113,000 kg of oil at 10% yield."
			},
			{
				q: "Did they eat it or export it?",
				a: "Mostly export: the structure was born for outside demand (annona, cities, army). Widespread local eating came later, with romanisation."
			},
			{
				q: "What about the emperor and oil?",
				a: "An oil rescript attributed to Hadrian, its heading kept on a Cástulo stone, binding the state to buy part of the harvest. Proof the area counted."
			},
			{
				q: "Does this guide copy the book?",
				a: "No. It summarises its findings in our own words and flags readings. For stratigraphic detail, see the cited monograph."
			}
		],
		ctaTitle: "Keep exploring",
		ctaText:
			"From the Roman press to the continuous mill: see how extra virgin is made today and which varieties keep that landscape.",
		ctaPremios: "How it's made today",
		ctaVariedades: "See olive varieties",
		ctaEncuentros: "See gatherings",
		methodEyebrow: "Method and sources",
		methodTitle: "How this guide was made",
		methodItems: [
			"Original plain-language synthesis: it reproduces no sentences from the monograph, only its findings, flagging readings.",
			"Base: Serrano Peña (2021), ch. 4–5: nursery CE 519, Cuétara and Los Robles presses, yields and timeline 1st c. BC–4th c. AD.",
			"Cástulo rescript per González y Mangas (1991), Chic, Remesal and Martín (2001, Athenian law and rescript); omphacium as general classical context.",
			"Agronomists (Columella, Pliny) only for general technical framing, not as local proof.",
			"Logistics checked: Dressel 20 typology and capacity (Tyers, Internet Archaeology, after Williams & Peacock), stamps and tituli picti (Rodríguez Almeida; Remesal Rodríguez), and the CEIPAC Testaccio project (University of Barcelona): an artificial 1st–3rd-century hill, mostly Baetican, and April–September sailing season.",
			"An independent page, sponsored by no one."
		],
		sourcesTitle: "Essential bibliography",
		sourceBook:
			"Serrano Peña, J. L. (2021). Roman-era oil in the Jaén countryside. UJA; Martín, F. (2001). De re olearia; Columella, De re rustica; Pliny, Nat. Hist. — On the journey: Tyers, P. Dressel 20 (Internet Archaeology Roman amphorae project); CEIPAC, University of Barcelona, Monte Testaccio project; Rodríguez Almeida, E. (1984/1989), Testaccio and tituli picti; Remesal Rodríguez, J., studies on stamps and Baetican exports.",
		sourceNote:
			"An original AOVE & Co guide. For plans, sections and site catalogues, check the monograph at your library.",
		updated: "Last updated",
		breadcrumbHome: "Home",
		breadcrumbHistorias: "Publications",
		breadcrumbCurrent: "The Romans' oil"
	}
};
