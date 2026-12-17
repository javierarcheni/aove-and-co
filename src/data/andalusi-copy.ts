import type { Lang } from "../i18n/config";

interface Seccion {
	eyebrow: string;
	title: string;
	p1: string;
	p2?: string;
	items: { title: string; text: string }[];
	callout: string;
}

export interface AndalusiCopy {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	badge: string;
	h1Lead: string;
	h1Highlight: string;
	lead: string;
	heroNote: string;
	intro: string[];
	palabras: Seccion;
	paisaje: Seccion;
	luz: Seccion;
	limites: {
		eyebrow: string;
		title: string;
		intro: string;
		tips: { title: string; text: string }[];
		callout: string;
	};
	practico: {
		eyebrow: string;
		title: string;
		intro: string;
		tips: { title: string; text: string }[];
	};
	faqTitle: string;
	faq: { q: string; a: string }[];
	ctaTitle: string;
	ctaText: string;
	ctaRoma: string;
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

export const andalusiCopy: Record<Lang, AndalusiCopy> = {
	es: {
		metaTitle: "El aceite andalusí: palabras, regadío y luz | AOVE & Co",
		metaDescription:
			"Aceite, aceituna, almazara y candil vienen del árabe andalusí. Un paseo por el léxico, las huertas de Valencia y los candiles de aceite que alumbraban al-Ándalus.",
		eyebrow: "Publicaciones · Historia",
		badge: "Historia local · Palabras, huerta y luz",
		h1Lead: "El aceite andalusí:",
		h1Highlight: "palabras, regadío y luz.",
		lead: "Cada vez que dices aceite o aceituna hablas árabe andalusí sin saberlo. Y cada vez que miras una acequia de la huerta de Valencia miras una máquina andalusí que sigue funcionando. Esta es la historia de esa herencia: la que quedó en las palabras, la que quedó en el paisaje y la que quedó en un candil de barro.",
		heroNote:
			"Contenido divulgativo original de AOVE & Co, con etimologías del Diccionario de la lengua española e historia agraria contrastada en las fuentes citadas al final. No reproduce textos ajenos.",
		intro: [
			"El olivo no llegó a la península con el islam: los romanos ya lo cultivaban a escala industrial —lo hemos contado en la guía de romanos—. Lo que sí cambió en al-Ándalus fue el mundo que rodeaba al árbol: cómo se regaba, cómo se organizaba el campo en pequeñas comunidades de labradores y cómo se nombraban las cosas. Ocho siglos después, nosotros seguimos usando esos nombres.",
			"Por eso esta historia no va de «inventos árabes» en abstracto, sino de tres herencias concretas y comprobables: un léxico que usas a diario, un paisaje hidráulico que aún riega, y una tecnología doméstica —el candil de aceite— que alumbró las casas durante siglos."
		],
		palabras: {
			eyebrow: "01 · Las palabras",
			title: "Hablas andalusí cada día sin saberlo",
			p1: "Cuatro palabras que pronuncias a diario esconden la historia entera. Sus etimologías las certifica el Diccionario de la lengua española (DLE), y cuentan algo mejor que ninguna teoría: por dónde entró cada cosa en la casa.",
			p2: "Fíjate en el patrón: el árabe hispánico pone la forma, el árabe clásico la raíz, y a veces —como en candil— el camino viene de vuelta desde el latín. Las palabras son fósiles de contacto entre culturas.",
			items: [
				{
					title: "Aceite < az-zayt",
					text: "Del árabe hispánico azzáyt, del árabe clásico azzayt, y este del arameo zaytā, según el DLE. La misma raíz da familia entera: aceituna es su diminutivo (azzaytúna). Antes de esta palabra, el castellano decía óleo, del latín oleum: el aceite cambió de apellido en la cocina."
				},
				{
					title: "Aceituna, la hija pequeña",
					text: "El DLE la deriva del árabe hispánico azzaytúna, diminutivo de zaytā. Es decir: aceituna es, etimológicamente, «la aceitita». Cuando pides aceitunas, pides el diminutivo árabe de una palabra aramea."
				},
				{
					title: "Almazara: el molino prestado",
					text: "Del árabe hispánico alma‘ṣára y del clásico ma‘ṣarah: la prensa, el lugar de prensar. La almazara no es solo «el molino»: es el andamiaje árabe de la molturación, y convive en nuestro vocabulario con lagar y trujal, sus parientes latinos. Tres palabras para decir prensa: la historia de todas las prensas que hubo."
				},
				{
					title: "Candil: un viaje de ida y vuelta",
					text: "Del árabe hispánico qandíl, del clásico qindīl… que viene del latín candēla. Es decir: una palabra latina viajó al árabe, se hizo andalusí y volvió al castellano como candil. El objeto es una lamparilla con depósito de aceite y torcida: viajó igual que su nombre."
				}
			],
			callout: "Aceite, aceituna, almazara y candil: cuatro palabras de diario que son cuatro siglos de historia condensados."
		},
		paisaje: {
			eyebrow: "02 · El paisaje",
			title: "Las huertas: la máquina andalusí que aún riega",
			p1: "La herencia más visible no está en un museo: está en el suelo que pisas. Los espacios de regadío organizado —las huertas del reino de Valencia— tienen su origen, según los balances recientes de investigación, en la época musulmana: acequias que repartían el agua entre pequeñas comunidades de labradores, las alquerías.",
			p2: "La alquería —del árabe hispánico alqaryya, y el DLE la define como casa de labor típica del levante peninsular— era a la vez casa, granja y unidad de riego: pocas casas, sus tierras y su tramo de acequia. Alrededor de cada alquería, bancales medidos al palmo y turnos de agua que se heredaban con la tierra.",
			items: [
				{
					title: "Acequias antes que ciudades",
					text: "La huerta de Valencia se organizó desde el campo hacia la ciudad: primero las acequias y sus alquerías, después su entramado urbano. El reparto tradicional del Turia entre las ocho acequias históricas —con su sistema de 138 filas— es una pieza bajomedieval montada sobre esa base andalusí: herencia viva, no ruina."
				},
				{
					title: "El olivar, en secano o con riego",
					text: "El olivo andalusí convivía con el regadío hortícola sin confundirse con él: los tratados de agricultura andalusíes describen suelos, trasplantes y cuidados del olivo con el detalle de quien lo cultiva a diario. Lo andalusí no es «traer el olivo», es ordenar el agua y el trabajo alrededor del árbol y de la huerta."
				},
				{
					title: "Continuidad con debate",
					text: "La historiografía agraria discute cuánto hay de creación andalusí y cuánto de continuidad romana o reorganización bajomedieval cristiana. La guía no lo resuelve: se queda con lo que el suelo muestra hoy —una huerta organizada con raíz musulmana, retocada durante siglos— sin convertirla en mito de origen."
				}
			],
			callout: "La acequia que riega hoy tu campo puede estar repartiendo agua con el mismo gesto de hace ocho siglos: tocada, retocada y viva."
		},
		luz: {
			eyebrow: "03 · La luz",
			title: "Candiles: el aceite antes de la electricidad",
			p1: "Antes de alumbrar la mesa para comer, el aceite alumbraba la noche para vivir. El candil andalusí —heredero de las lucernas romanas— fue durante siglos el objeto de iluminación doméstico por excelencia: cerámica popular en la mayoría de las casas, bronce ornamentado en las ricas.",
			p2: "El Museo de la Alhambra conserva una pieza excepcional, el candil de Montefrío (siglo XI): embudo para verter el aceite, cazoleta, piquera en forma de quilla y asa. Su mecha era una torcida de hilo de algodón —un cultivo introducido en al-Ándalus—, y se echaba sal gorda en el aceite para avivar la llama y se limpiaba la mecha con una despabiladera.",
			items: [
				{
					title: "De piquera y cazoleta",
					text: "El tipo más común en al-Ándalus entre los siglos VIII y XII fue el candil cerámico de cazoleta cerrada y piquera: depósito, mecha en la salida y asa para llevarlo de cuarto en cuarto. Objetos humildes que aparecen en cualquier casa excavada."
				},
				{
					title: "Un objeto con significado",
					text: "La luz no era solo práctica: en la casa hispanomusulmana el candil llevaba también un valor simbólico —el bien frente a la oscuridad— y en piezas rica podía llevar decoración epigráfica y vegetal. El candil de Montefrío lo resume: herramienta diaria y, a la vez, declaración de fe y de estatus."
				},
				{
					title: "Del candil al quinqué",
					text: "La palabra candil sobrevivió al objeto: cuando llegó el quinqué, seguimos llamando candiles a las lamparillas de aceite. Como con aceite y aceituna, la palabra andalusí se quedó a vivir en castellano aunque la tecnología cambiara."
				}
			],
			callout: "Durante siglos, la noche en al-Ándalus olía a aceite quemado en un candil de barro: era la electricidad de ocho siglos."
		},
		limites: {
			eyebrow: "Para no mitificar",
			title: "Lo que esta historia no dice",
			intro: "La herencia andalusí se estropea cuando se cuenta como mito. Cuatro cautelas:",
			tips: [
				{
					title: "El olivo no llegó con el islam",
					text: "Los romanos ya lo cultivaban a escala industrial en la Bética siglos antes. Lo andalusí es organización del agua, léxico y vida doméstica —mucho más interesante que un «lo inventaron ellos» falso—."
				},
				{
					title: "La huerta es continuidad retocada",
					text: "Origen musulmán no significa intacta: la huerta se amplió, se reconstruyó y se repartió de nuevo en época bajomedieval. Viva sí; fósil, no."
				},
				{
					title: "Las palabras no prueban cultivos",
					text: "Que digamos aceite o almazara prueba contacto lingüístico duradero, no que una variedad concreta sea andalusí ni que un olivar concreto tenga 1.000 años. Las palabras fósil no son certificados de origen."
				},
				{
					title: "Ni todo árabe ni todo romano",
					text: "Candil viene del latín vía árabe; aceite, del arameo vía árabe. La cultura material andalusí es mestizaje organizado: por eso funciona como relato, no como reivindicación de pureza."
				}
			],
			callout: "Lo andalusí no fue un milagro puntual: fue ochocientos años de regueros, palabras y candiles que aún nos alumbran."
		},
		practico: {
			eyebrow: "Para encontrarla hoy",
			title: "Dónde ver esta herencia sin salir de casa",
			intro: "No hace falta un museo para tocar esta historia: está en la boca y en el paisaje. Tres formas de encontrarla:",
			tips: [
				{
					title: "Escucha tu cocina",
					text: "Aceite, aceituna, almazara, candil, alquería: dilo despacio y estás pronunciando árabe andalusí. La próxima vez que enciendas la almazara —o aigües una acequia— ya sabes de dónde viene el nombre."
				},
				{
					title: "Camina una acequia",
					text: "En la huerta de Valencia, las acequias históricas siguen repartiendo el Turia. Caminar junto a una es la forma más directa de entender que el paisaje andalusí no está en un libro: está en uso."
				},
				{
					title: "Busca los candiles en los museos",
					text: "Los candiles de piquera y cazoleta aparecen en colecciones de arqueología andalusí de toda la península. Del barro humilde a piezas de bronce como la de Montefrío: el mismo gesto, ocho siglos de aceite convertido en luz."
				}
			]
		},
		faqTitle: "Preguntas frecuentes",
		faq: [
			{
				q: "¿Trajeron los árabes el olivo a España?",
				a: "No. El olivo cultivado ya era industrial en la Bética romana siglos antes del islam, como cuenta la guía de qué aceite consumían los romanos. Lo andalusí es otra capa: la organización del regadío, el léxico y la vida doméstica alrededor del aceite."
			},
			{
				q: "¿De verdad aceite y aceituna son palabras árabes?",
				a: "Sí, según el DLE: aceite viene del árabe hispánico azzáyt (clásico azzayt, del arameo zaytā) y aceituna es su diminutivo (azzaytúna). Son de las pocas palabras del castellano cotidiano cuyo origen árabe está certificado por el diccionario académico."
			},
			{
				q: "¿Qué es una alquería y qué tiene que ver con el aceite?",
				a: "Una explotación agraria de pocas casas con su tierra y su agua, típica del levante peninsular según el DLE. Era la unidad básica del paisaje irrigado andalusí: alrededor de cada alquería se ordenaban bancales, acequias y turnos de riego, dentro de los cuales el olivar tenía su sitio."
			},
			{
				q: "¿Para qué gastaban aceite quemándolo en candiles?",
				a: "Para ver. Durante siglos, el aceite fue combustible de iluminación doméstica y religiosa antes que condimento: el candil de piquera y cazoleta fue el sistema más común en al-Ándalus entre los siglos VIII y XII, con mecha de algodón y piezas que podían ser de cerámica popular o de bronce ornamentado."
			},
			{
				q: "¿Es cierto que la huerta de Valencia es andalusí?",
				a: "Su organización de regadío tiene origen en época musulmana, según los balances recientes de investigación, aunque la huerta se amplió y reorganizó después —el reparto tradicional entre las ocho acequias es bajomedieval sobre esa base—. Mejor decir «raíz andalusí, viva y retocada» que «intacta desde el siglo X»."
			}
		],
		ctaTitle: "Sigue explorando",
		ctaText:
			"El antes romano está en la guía de romanos; el ahora, en variedades y en los encuentros, donde estas historias se cuentan con un aceite delante.",
		ctaRoma: "Ver qué consumían los romanos",
		ctaVariedades: "Ver variedades de aceituna",
		ctaEncuentros: "Ver encuentros",
		methodEyebrow: "Método y fuentes",
		methodTitle: "Cómo se ha hecho esta guía",
		methodItems: [
			"Síntesis divulgativa original: no reproduce textos de las fuentes; explica en palabras propias lo contrastado y marca como debate lo debatido.",
			"Léxico contrastado en el Diccionario de la lengua española (RAE): aceite, aceituna, almazara, candil y alquería, con su cadena etimológica completa.",
			"Paisaje contrastado: balances recientes sobre el origen musulmán de las huertas valencianas y la organización de acequias (investigación de Guinot, Torró, Esquilache y la arqueología hidráulica de la huerta de Valencia).",
			"Candiles contrastados: tipología de piquera y cazoleta (Zozaya; Aparicio et al.) y la pieza del candil de Montefrío del Museo de la Alhambra (Patronato de la Alhambra y Generalife).",
			"Marco general: el olivar romano previo se trata en la guía de romanos enlazada; aquí no se repite ni se contradice.",
			"Página independiente, sin patrocinio."
		],
		sourcesTitle: "Bibliografía y fuentes",
		sourceBook:
			"RAE, Diccionario de la lengua española: entradas «aceite», «aceituna», «almazara», «candil» y «alquería». — Rodríguez, E. G. (2024). Continuidad y cambio en los espacios irrigados (huertas) de la Valencia medieval. — Esquilache, F., estudios sobre el reparto tradicional del Turia y las acequias de la huerta de Valencia. — Guinot, E. & Torró, J., sobre alquerías y regadío andalusí en el Sharq al-Andalus. — Patronato de la Alhambra y Generalife, «El candil de Montefrío». — Aparicio, L. et al. (2024), nuevos tipos de iluminación andalusíes-magrebíes almohades.",
		sourceNote:
			"Guía original de AOVE & Co. Consulta el DLE en dle.rae.es para las etimologías completas.",
		updated: "Última actualización",
		breadcrumbHome: "Inicio",
		breadcrumbHistorias: "Publicaciones",
		breadcrumbCurrent: "Aceite andalusí"
	},
	en: {
		metaTitle: "Andalusi olive oil: words, irrigation and light | AOVE & Co",
		metaDescription:
			"Aceite, aceituna, almazara and candil come from Andalusi Arabic. A walk through the lexicon, Valencia's irrigation landscape and the oil lamps of al-Andalus.",
		eyebrow: "Publications · Story",
		badge: "Local story · Words, huerta and light",
		h1Lead: "Andalusi olive oil:",
		h1Highlight: "words, irrigation and light.",
		lead: "Every time you say aceite or aceituna you are speaking Andalusi Arabic without knowing it. And every time you look at a huerta irrigation channel in Valencia you are looking at an Andalusi machine still working. This is the story of that heritage: what stayed in the words, what stayed in the landscape and what stayed in a clay oil lamp.",
		heroNote:
			"An original AOVE & Co explainer, with etymologies from the Royal Spanish Academy's dictionary and agrarian history checked in the sources quoted below. It reproduces no borrowed texts.",
		intro: [
			"The olive did not arrive in the peninsula with Islam: the Romans already grew it industrially — as told in our Romans guide. What did change in al-Andalus was the world around the tree: how it was watered, how the countryside was organised into small farming communities, and what things were called. Eight centuries later, we still use those names.",
			"So this story is not about abstract “Arab inventions”, but three concrete, verifiable inheritances: a lexicon you use daily, a hydraulic landscape still watering fields, and a domestic technology — the oil lamp — that lit houses for centuries."
		],
		palabras: {
			eyebrow: "01 · The words",
			title: "You speak Andalusi every day without knowing it",
			p1: "Four words you say daily hide the whole story. Their etymologies are certified by the Royal Spanish Academy's dictionary (DLE), and they tell something better than any theory: how each thing entered the home.",
			p2: "Notice the pattern: Hispano-Arabic gives the form, Classical Arabic the root, and sometimes — as with candil — the road comes back from Latin. Words are fossils of contact between cultures.",
			items: [
				{
					title: "Aceite < az-zayt",
					text: "From Hispano-Arabic azzáyt, Classical azzayt, and before that Aramaic zaytā, per the DLE. The whole family stems from that root: aceituna is its diminutive (azzaytúna). Before this word, Spanish said óleo, from Latin oleum: oil changed its surname in the kitchen."
				},
				{
					title: "Aceituna, the little daughter",
					text: "The DLE derives it from Hispano-Arabic azzaytúna, a diminutive of zaytā. Etymologically, aceituna is “the little olive”. When you ask for aceitunas, you ask for the Arabic diminutive of an Aramaic word."
				},
				{
					title: "Almazara: the borrowed mill",
					text: "From Hispano-Arabic alma‘ṣára and Classical ma‘ṣarah: the press, the pressing place. The almazara is not just “the mill”: it is the Arabic scaffolding of milling, coexisting with lagar and trujal, its Latin kin. Three words for “press”: the history of every press there was."
				},
				{
					title: "Candil: a round trip",
					text: "From Hispano-Arabic qandíl, Classical qindīl… which comes from Latin candēla. That is: a Latin word travelled into Arabic, became Andalusi, and returned to Spanish as candil. The object travelled just like its name."
				}
			],
			callout: "Aceite, aceituna, almazara and candil: four everyday words holding four centuries of history."
		},
		paisaje: {
			eyebrow: "02 · The landscape",
			title: "The huertas: the Andalusi machine still watering",
			p1: "The most visible inheritance is not in a museum: it is the ground you stand on. Organised irrigation spaces — the huertas of medieval Valencia — trace their origin, per recent research balances, to the Muslim period: channels distributing water among small farming communities, the alquerías.",
			p2: "The alquería — from Hispano-Arabic alqaryya, defined by the DLE as a farmhouse typical of the Levantine coast — was at once home, farm and irrigation unit: a few houses, their land and their stretch of channel. Around each alquería, beds measured to the palm and water turns inherited with the land.",
			items: [
				{
					title: "Channels before cities",
					text: "Valencia's huerta was organised from countryside to city: first the acequias and their alquerías, then their urban fabric. The traditional Turia distribution among the eight historic channels — with its 138-fila system — is a late-medieval piece mounted on that Andalusi base: living heritage, not a ruin."
				},
				{
					title: "The olive, dry or watered",
					text: "The Andalusi olive coexisted with irrigated horticulture without being confused with it: Andalusi agricultural treatises describe olive soils, transplants and care in daily-practitioner detail. The Andalusi part is not “bringing the olive”, but organising water and work around tree and huerta."
				},
				{
					title: "Continuity, debated",
					text: "Agrarian historians discuss how much is Andalusi creation versus Roman continuity or later Christian late-medieval reorganisation. This guide does not settle it: it keeps what the ground shows today — an organised huerta with Muslim roots, retouched for centuries — without turning it into a foundation myth."
				}
			],
			callout: "The channel watering your field today may be sharing out water with the same gesture as eight centuries ago: touched, retouched and alive."
		},
		luz: {
			eyebrow: "03 · The light",
			title: "Oil lamps: olive oil before electricity",
			p1: "Before lighting the table to eat, oil lit the night to live. The Andalusi candil — heir of Roman lucernae — was for centuries the household lighting object par excellence: popular pottery in most homes, ornamented bronze in wealthy ones.",
			p2: "The Alhambra Museum keeps an exceptional piece, the Montefrío candil (11th century): funnel for pouring oil, reservoir, keel-shaped spout and handle. Its wick was twisted cotton thread — a crop introduced into al-Andalus — and coarse salt was added to the oil to brighten the flame, cleaned with a wick trimmer.",
			items: [
				{
					title: "Spout and reservoir",
					text: "The commonest type in al-Andalus between the 8th and 12th centuries was the ceramic candil with closed reservoir and spout: tank, wick at the outlet and handle to carry from room to room. Humble objects turning up in every excavated house."
				},
				{
					title: "An object with meaning",
					text: "Light was not only practical: in the Hispano-Muslim home the candil also carried symbolic value — good against darkness — and fine pieces could bear epigraphic and vegetal decoration. The Montefrío candil sums it up: daily tool and, at once, statement of faith and status."
				},
				{
					title: "From candil to quinqué",
					text: "The word candil outlived the object: when the quinqué arrived, we kept calling oil lamps candiles. As with aceite and aceituna, the Andalusi word stayed living in Spanish even as the technology changed."
				}
			],
			callout: "For centuries, night in al-Andalus smelled of oil burning in a clay lamp: it was eight centuries' electricity."
		},
		limites: {
			eyebrow: "Not to mythologise",
			title: "What this story does not say",
			intro: "Andalusi heritage spoils when told as myth. Four cautions:",
			tips: [
				{
					title: "The olive did not arrive with Islam",
					text: "Romans already grew it industrially in Baetica centuries earlier. The Andalusi part is water organisation, lexicon and domestic life — far more interesting than a false “they invented it”."
				},
				{
					title: "The huerta is retouched continuity",
					text: "Muslim origin does not mean untouched: the huerta was enlarged, rebuilt and re-shared in late-medieval times. Alive, yes; fossil, no."
				},
				{
					title: "Words do not prove crops",
					text: "Saying aceite or almazara proves lasting linguistic contact, not that a given variety is Andalusi or a given grove a thousand years old. Fossil words are not origin certificates."
				},
				{
					title: "Neither all-Arab nor all-Roman",
					text: "Candil comes from Latin via Arabic; aceite, from Aramaic via Arabic. Andalusi material culture is organised hybridity: that is why it works as a story, not as a purity claim."
				}
			],
			callout: "The Andalusi part was no one-off miracle: it was eight centuries of channels, words and lamps still lighting us today."
		},
		practico: {
			eyebrow: "To find it today",
			title: "Where to see this heritage without leaving home",
			intro: "No museum is needed to touch this history: it is in your mouth and in the landscape. Three ways to find it:",
			tips: [
				{
					title: "Listen to your kitchen",
					text: "Aceite, aceituna, almazara, candil, alquería: say them slowly and you are pronouncing Andalusi Arabic. Next time you mill or channel water, you will know where the name comes from."
				},
				{
					title: "Walk a channel",
					text: "In Valencia's huerta, historic acequias still share out the Turia. Walking beside one is the most direct way to grasp that the Andalusi landscape is not in a book: it is in use."
				},
				{
					title: "Look for lamps in museums",
					text: "Spout-and-reservoir candiles appear in Andalusi archaeology collections across the peninsula. From humble pottery to bronzes like Montefrío's: the same gesture, eight centuries of oil turned into light."
				}
			]
		},
		faqTitle: "Frequently asked questions",
		faq: [
			{
				q: "Did the Arabs bring the olive tree to Spain?",
				a: "No. The cultivated olive was already industrial in Roman Baetica centuries before Islam, as our Romans guide tells. The Andalusi layer is something else: irrigation organisation, lexicon and domestic life around oil."
			},
			{
				q: "Are aceite and aceituna really Arabic words?",
				a: "Yes, per the DLE: aceite comes from Hispano-Arabic azzáyt (Classical azzayt, from Aramaic zaytā) and aceituna is its diminutive (azzaytúna). They are among the few everyday Spanish words whose Arabic origin the Academy dictionary certifies."
			},
			{
				q: "What is an alquería, and what has it to do with oil?",
				a: "A small farmstead with its land and water, typical of the Levantine coast per the DLE. It was the basic unit of the Andalusi irrigated landscape: around each alquería were ordered beds, channels and water turns, within which the olive grove had its place."
			},
			{
				q: "Why burn oil in lamps at all?",
				a: "To see. For centuries oil was lighting fuel, domestic and religious, before it was a condiment: the spout-and-reservoir candil was the commonest system in al-Andalus from the 8th to 12th centuries, with cotton wicks and pieces from popular pottery to ornamented bronze."
			},
			{
				q: "Is Valencia's huerta really Andalusi?",
				a: "Its organised irrigation traces to the Muslim period, per recent research balances, although the huerta was later enlarged and reorganised — the traditional eight-channel sharing is late-medieval atop that base. Better said: “Andalusi-rooted, alive and retouched” than “intact since the 10th century”."
			}
		],
		ctaTitle: "Keep exploring",
		ctaText:
			"The Roman before is in the Romans guide; the present is in varieties and in the gatherings, where these stories are told with an oil in front of you.",
		ctaRoma: "See what Romans consumed",
		ctaVariedades: "See olive varieties",
		ctaEncuentros: "See gatherings",
		methodEyebrow: "Method and sources",
		methodTitle: "How this guide was made",
		methodItems: [
			"Original plain-language synthesis: it reproduces no source text; it explains the checked material in our own words and flags debated points as debated.",
			"Lexicon checked in the Royal Spanish Academy's dictionary (DLE): aceite, aceituna, almazara, candil and alquería, with their full etymological chains.",
			"Landscape checked: recent balances on the Muslim origin of Valencian huertas and channel organisation (research by Guinot, Torró, Esquilache and huerta hydraulic archaeology).",
			"Lamps checked: spout-and-reservoir typology (Zozaya; Aparicio et al.) and the Montefrío candil piece at the Alhambra Museum (Patronato de la Alhambra y Generalife).",
			"General frame: the earlier Roman olive is treated in the linked Romans guide; it is neither repeated nor contradicted here.",
			"An independent page, sponsored by no one."
		],
		sourcesTitle: "Bibliography and sources",
		sourceBook:
			"RAE, Diccionario de la lengua española: entries “aceite”, “aceituna”, “almazara”, “candil” and “alquería”. — Rodríguez, E. G. (2024). Continuidad y cambio en los espacios irrigados (huertas) de la Valencia medieval. — Esquilache, F., studies on the Turia's traditional distribution and Valencia's huerta channels. — Guinot, E. & Torró, J., on alquerías and Andalusi irrigation in Sharq al-Andalus. — Patronato de la Alhambra y Generalife, “El candil de Montefrío”. — Aparicio, L. et al. (2024), new Almohad Andalusi-Maghribi lighting types.",
		sourceNote:
			"An original AOVE & Co guide. See the DLE at dle.rae.es for full etymologies.",
		updated: "Last updated",
		breadcrumbHome: "Home",
		breadcrumbHistorias: "Publications",
		breadcrumbCurrent: "Andalusi oil"
	}
};
