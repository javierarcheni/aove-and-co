import type { Lang, PageId } from "../i18n/config";

export interface HomeCopy {
	whatEyebrow: string;
	whatTitle: string;
	whatText: string;
	projectCta: string;
	levels: { title: string; text: string }[];
	servicesEyebrow: string;
	servicesTitle: string;
	servicesText: string;
	servicesCta: string;
	services: { id: string; verb: string; title: string; text: string }[];
	audienceEyebrow: string;
	audienceTitle: string;
	audienceText: string;
	audiences: { title: string; text: string }[];
	activitiesEyebrow: string;
	activitiesTitle: string;
	activitiesText: string;
	activitiesCta: string;
	contentsEyebrow: string;
	contentsTitle: string;
	contentsText: string;
	contentsCta: string;
	contents: { pageId: PageId; label: string; title: string; text: string }[];
	contactEyebrow: string;
	contactTitle: string;
	contactText: string;
	contactCta: string;
}

export interface ProyectoCopy {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	h1Lead: string;
	h1Highlight: string;
	lead: string;
	intro: string[];
	howTitle: string;
	how: { title: string; text: string }[];
	manifestoTitle: string;
	manifesto: string[];
	founderTitle: string;
	founder: string[];
	statusTitle: string;
	statusText: string;
	ctaTitle: string;
	ctaText: string;
	ctaServicios: string;
	ctaContacto: string;
}

export interface ServicioItem {
	id: string;
	verb: string;
	title: string;
	text: string;
	bullets: string[];
}

export interface ServiciosCopy {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	h1Lead: string;
	h1Highlight: string;
	lead: string;
	intro: string;
	servicesTitle: string;
	services: ServicioItem[];
	audienceTitle: string;
	audiences: { title: string; text: string }[];
	processTitle: string;
	process: { title: string; text: string }[];
	modelTitle: string;
	model: string[];
	faqTitle: string;
	faq: { q: string; a: string }[];
	ctaTitle: string;
	ctaText: string;
	cta: string;
}

export interface ActividadesCopy {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	h1Lead: string;
	h1Highlight: string;
	lead: string;
	encuentros: { eyebrow: string; title: string; text: string; cta: string };
	oliva: { eyebrow: string; title: string; text: string; cta: string };
	customTitle: string;
	customText: string;
	customBullets: string[];
	customCta: string;
	nextTitle: string;
	nextText: string;
	nextCta: string;
}

export interface ContactoCopy {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	h1Lead: string;
	h1Highlight: string;
	lead: string;
	profiles: { value: string; label: string }[];
	formTitle: string;
	formSubtitle: string;
	name: string;
	namePlaceholder: string;
	email: string;
	emailPlaceholder: string;
	profile: string;
	message: string;
	messagePlaceholder: string;
	privacyBefore: string;
	privacyLink: string;
	privacyAfter: string;
	submit: string;
	emailTitle: string;
	emailText: string;
	nextTitle: string;
	next: { title: string; text: string }[];
}

export interface MarketingCopy {
	home: HomeCopy;
	proyecto: ProyectoCopy;
	servicios: ServiciosCopy;
	actividades: ActividadesCopy;
	contacto: ContactoCopy;
}

export const marketingCopy: Record<Lang, MarketingCopy> = {
	es: {
		home: {
			whatEyebrow: "La idea",
			whatTitle: "Un buen aceite no siempre encuentra a quien lo busca.",
			whatText:
				"A muchos productores pequeños con un gran aceite les cuesta llegar al consumidor. A veces faltan canales; otras, que la gente sepa qué está probando. Me interesa trabajar justo en ese tramo.",
			projectCta: "Conocer el proyecto",
			levels: [
				{
					title: "Descubrir",
					text: "Una guía ayuda a elegir. Una conversación puede hacer que te fijes en quién lo ha producido."
				},
				{
					title: "Conectar",
					text: "Sentar a productores, tiendas y gente curiosa a la misma mesa, sin demasiada ceremonia."
				},
				{
					title: "Acercar",
					text: "Ojalá una cata, una presentación o un contacto abra una posibilidad de venta o colaboración."
				}
			],
			servicesEyebrow: "Qué hacemos",
			servicesTitle: "¿Por dónde empezamos?",
			servicesText:
				"A veces basta con poner una botella en la mesa. Otras, con pensar a qué tienda tendría sentido llamar.",
			servicesCta: "Ver servicios",
			services: [
				{
					id: "promocion",
					verb: "Que lo prueben",
					title: "Promoción y activación",
					text: "Catas y presentaciones para que el aceite salga de la etiqueta y llegue al paladar."
				},
				{
					id: "desarrollo",
					verb: "Tocar otra puerta",
					title: "Desarrollo comercial",
					text: "Buscar tiendas y restaurantes donde ese aceite pueda encajar. La primera tarea es encontrar a quién llamar."
				},
				{
					id: "actividades",
					verb: "Sentarse a la mesa",
					title: "Actividades y eventos",
					text: "Catas y encuentros para probar el aceite, conocer a quien lo hace y conversar sin prisa."
				},
				{
					id: "contenidos",
					verb: "Contar quién lo hace",
					title: "Contenidos y divulgación",
					text: "Visitas, conversaciones y textos sobre el trabajo y las decisiones detrás de una marca."
				}
			],
			audienceEyebrow: "Punto de partida",
			audienceTitle: "¿Te suena alguna de estas situaciones?",
			audienceText:
				"Unas veces hace falta encontrar un canal; otras, contar mejor lo que hace distinto al aceite.",
			audiences: [
				{
					title: "Tengo un buen aceite, pero me cuesta llegar al consumidor.",
					text: "Podemos mirar qué tiendas, restaurantes o colaboraciones tendría sentido tantear."
				},
				{
					title: "Quiero contar mejor qué distingue a mi aceite.",
					text: "Busquemos qué contar y cómo presentarlo sin perder lo que lo hace tuyo."
				},
				{
					title: "Quiero elegir un AOVE para mi tienda o restaurante.",
					text: "Hablemos de productores, aceites y de lo que encaja con tus clientes."
				},
				{
					title: "Quiero que la gente pruebe y entienda el aceite.",
					text: "Podemos pensar una cata o una actividad hecha para tu público."
				}
			],
			activitiesEyebrow: "En preparación",
			activitiesTitle: "Una mesa en Valencia. Un market en el horizonte.",
			activitiesText: "Estoy preparando nuevas fechas para Encuentros y dando forma a Oli va! para 2027.",
			activitiesCta: "Ver actividades",
			contentsEyebrow: "Lecturas",
			contentsTitle: "Aceites, preguntas y datos que dan para conversar.",
			contentsText: "Guías útiles y preguntas que merece la pena hacerse sobre el AOVE.",
			contentsCta: "Ver todos los contenidos",
			contents: [
				{
					pageId: "historiaPalmares",
					label: "Datos",
					title: "Lo que un palmarés no te cuenta",
					text: "¿Qué aparece al cruzar seis fuentes, en vez de sumar medallas?"
				},
				{
					pageId: "historiaEspana",
					label: "Publicaciones",
					title: "Los AOVEs más premiados de España",
					text: "Una selección basada en premios, con enlaces para consultar cada fuente."
				},
				{
					pageId: "premios",
					label: "Guía",
					title: "Guía de premios 2025/26",
					text: "Busca por país, variedad, categoría o premio; y comprueba la fuente."
				}
			],
			contactEyebrow: "Hablemos",
			contactTitle: "¿Hay un aceite que te gustaría mover?",
			contactText:
				"Cuéntame qué aceite haces, qué puerta te gustaría abrir o qué idea tienes en mente. Te respondo en 48 horas.",
			contactCta: "Cuéntame tu proyecto"
		},
		proyecto: {
			metaTitle: "Por qué nace AOVE & Co. — AOVE & Co.",
			metaDescription:
				"Soy Javier. Quiero crecer en el mundo del aceite de oliva y ayudar a productores pequeños a contar su trabajo y llegar a más consumidores.",
			eyebrow: "La razón de ser",
			h1Lead: "AOVE & Co. empezó con una pregunta:",
			h1Highlight: "¿cómo llega el buen aceite más lejos?",
			lead: "Quiero crecer profesionalmente en el mundo del aceite de oliva. Y quiero hacerlo aprendiendo junto a quienes lo producen.",
			intro: [
				"Un gran aceite no se abre camino solo. A muchos productores pequeños les cuesta encontrar canales y explicar qué distingue su producto.",
				"Me gustaría trabajar ahí: contar el aceite y el buen hacer que hay detrás, y buscar con cada marca una forma realista de llegar a más gente."
			],
			howTitle: "Primero, entender dónde se atasca",
			how: [
				{
					title: "Me cuentas",
					text: "Qué aceite haces, quién lo compra hoy y en qué tienda o mesa te gustaría verlo."
				},
				{
					title: "Elegimos una prueba",
					text: "Una cata, una presentación o una lista de establecimientos por explorar. Acordamos antes el alcance y el coste."
				},
				{
					title: "Vemos qué pasó",
					text: "Revisamos la respuesta antes de decidir si vale la pena dar otro paso."
				}
			],
			manifestoTitle: "Lo que quiero cuidar mientras crece",
			manifesto: [
				"Empezar ligero: probar si una idea interesa antes de invertir en una estructura.",
				"Poner en primer plano el conocimiento y el trabajo de cada productor.",
				"Acordar el trabajo y su coste antes de empezar, sin esperar que nadie trabaje gratis.",
				"Cuidar las relaciones antes de perseguir el volumen."
			],
			founderTitle: "Lo que me mueve",
			founder: [
				"Estoy empezando y todavía no tengo todas las respuestas. Prefiero preguntar, escuchar a quienes producen y construir relaciones con tiempo."
			],
			statusTitle: "Desde Valencia, en construcción",
			statusText:
				"Estoy construyendo esto paso a paso. Las fechas y colaboraciones se anunciarán aquí a medida que se concreten.",
			ctaTitle: "¿Tienes un aceite que merece encontrar más mesas?",
			ctaText: "Cuéntame qué haces y dónde te gustaría que llegara.",
			ctaServicios: "Ver servicios",
			ctaContacto: "Hablemos"
		},
		servicios: {
			metaTitle: "Servicios para productores y marcas de AOVE — AOVE & Co.",
			metaDescription:
				"Promoción, desarrollo comercial, actividades y contenidos para ayudar a productores y marcas de AOVE a llegar a más gente.",
			eyebrow: "Manos a la obra",
			h1Lead: "Un buen aceite no se abre camino",
			h1Highlight: "solo.",
			lead: "Quiero ayudar a que más personas lo prueben, conozcan a quien lo produce y sepan dónde encontrarlo.",
			intro:
				"No hay paquete cerrado. Primero vemos dónde se atasca; luego elegimos una acción y acordamos su alcance y presupuesto.",
			servicesTitle: "Cosas que podemos probar juntos",
			services: [
				{
					id: "promocion",
					verb: "Que lo prueben",
					title: "Promoción y activación comercial",
					text: "Una cata o presentación para que el aceite salga de la etiqueta y llegue al paladar. El formato depende de a quién queremos llegar.",
					bullets: [
						"Catas y presentaciones",
						"Acciones con tiendas o restaurantes",
						"Promociones pensadas para una marca concreta"
					]
				},
				{
					id: "desarrollo",
					verb: "Tocar otra puerta",
					title: "Desarrollo comercial",
					text: "Buscar tiendas y restaurantes donde ese aceite pueda encajar y preparar una presentación clara para iniciar el contacto.",
					bullets: [
						"Buscar tiendas y restaurantes compatibles",
						"Preparar materiales y presentación de producto",
						"Contactar y hacer seguimiento, sin prometer distribución"
					]
				},
				{
					id: "actividades",
					verb: "Sentarse a la mesa",
					title: "Actividades y eventos",
					text: "Catas y encuentros para probar el aceite, conocer a quien lo hace y conversar sin prisa.",
					bullets: [
						"Catas divulgativas y jornadas",
						"Presentaciones de cosecha",
						"Experiencias para equipos y clientes"
					]
				},
				{
					id: "contenidos",
					verb: "Contar quién lo hace",
					title: "Contenidos y divulgación",
					text: "Ir a la almazara, hacer preguntas y contar las decisiones que terminan dentro de la botella.",
					bullets: [
						"Entrevistas y visitas a almazaras",
						"Reportajes y vídeos",
						"Contenidos para webs y redes"
					]
				},
				{
					id: "canales",
					verb: "Probar otros caminos",
					title: "Ideas por validar",
					text: "Selecciones, regalos o turismo del aceite todavía están por probar. Mejor empezar pequeño y ver si hay interés.",
					bullets: [
						"Selecciones de varios productores",
						"Lotes y regalos corporativos",
						"Colaboraciones gastronómicas y turismo del aceite"
					]
				}
			],
			audienceTitle: "¿Te suena alguna de estas situaciones?",
			audiences: [
				{
					title: "Tengo un buen aceite, pero me cuesta llegar al consumidor.",
					text: "Podemos tantear qué tiendas, restaurantes o colaboraciones podrían encajar."
				},
				{
					title: "Quiero contar mejor qué distingue a mi aceite.",
					text: "Busquemos qué contar y cómo presentarlo sin perder lo que lo hace tuyo."
				},
				{
					title: "Quiero elegir un AOVE para mi tienda o restaurante.",
					text: "Hablemos de productores, aceites y de lo que encaja con tus clientes."
				},
				{
					title: "Quiero que la gente pruebe y entienda el aceite.",
					text: "Podemos pensar una cata o actividad para tu público."
				}
			],
			processTitle: "Primero, entender dónde se atasca",
			process: [
				{
					title: "Me cuentas",
					text: "Qué aceite haces, quién lo compra hoy y en qué tienda o mesa te gustaría verlo."
				},
				{
					title: "Elegimos una prueba",
					text: "Una cata, una presentación o una lista de establecimientos por explorar."
				},
				{
					title: "Vemos qué pasó",
					text: "Revisamos la respuesta antes de decidir si damos otro paso."
				}
			],
			modelTitle: "Sin letra pequeña",
			model: [
				"Acordamos alcance, tiempos y coste antes de empezar.",
				"Empiezo por acciones pequeñas; no hace falta montar una estructura nueva.",
				"Revisamos contactos, interés y respuesta; no solo visitas o likes.",
				"Si algo todavía no lo sé hacer, prefiero decirlo claro."
			],
			faqTitle: "Preguntas que suelen salir",
			faq: [
				{
					q: "¿Trabajas solo en Valencia?",
					a: "La base está en Valencia, pero puedo trabajar con productores de otras zonas y acompañar acciones online o en destino."
				},
				{
					q: "¿Hace falta tener una marca grande?",
					a: "No. Podemos empezar con un producto y una pregunta concreta: quién podría probarlo o dónde podría encajar."
				},
				{
					q: "¿Puedes garantizar que venderé más?",
					a: "No sería honesto prometerlo. Sí podemos definir una acción, probarla y revisar qué respuesta genera."
				},
				{
					q: "¿Qué cuesta?",
					a: "Depende de lo que hagamos. Antes de empezar, te paso una propuesta con alcance, tiempos y presupuesto."
				}
			],
			ctaTitle: "Cuéntame tu proyecto",
			ctaText: "Si tienes un aceite, una marca o una idea, escríbeme.",
			cta: "Hablemos"
		},
		actividades: {
			metaTitle: "Catas y actividades de AOVE en Valencia — AOVE & Co.",
			metaDescription:
				"Encuentros AOVE y Compañía, el futuro Oli va! Market y actividades a medida. Próximas fechas en preparación.",
			eyebrow: "Quedamos alrededor del aceite",
			h1Lead: "Una cata en Valencia.",
			h1Highlight: "Un market en el horizonte.",
			lead: "Encuentros prepara nuevas fechas y Oli va! va tomando forma para 2027. También diseño actividades por encargo para marcas y entidades.",
			encuentros: {
				eyebrow: "Próximas fechas en preparación",
				title: "Aove y Compañía",
				text: "Quiero que cada encuentro empiece probando un aceite y termine con una conversación. Las nuevas fechas se anunciarán aquí.",
				cta: "Ver encuentros"
			},
			oliva: {
				eyebrow: "Idea en desarrollo · Valencia 2027",
				title: "Oli va! Market de AOVE",
				text: "Me gustaría reunir productores de distintas zonas y gente con ganas de probar. Todavía estoy dando forma al proyecto; fecha y lugar, por confirmar.",
				cta: "Descubrir Oli va!"
			},
			customTitle: "¿Tienes una idea para tu público?",
			customText:
				"Una cata para clientes, una presentación de cosecha o una actividad para un equipo: la pensamos contigo y ajustamos el formato.",
			customBullets: [
				"Catas y degustaciones guiadas",
				"Presentaciones de producto",
				"Experiencias para equipos y clientes",
				"Colaboraciones con tiendas y hostelería"
			],
			customCta: "Diseñar una actividad",
			nextTitle: "¿Quieres enterarte de la próxima?",
			nextText:
				"Las fechas todavía se están preparando. En la página de Encuentros puedes dejar tu correo y te aviso cuando publiquemos una.",
			nextCta: "Ver próximos encuentros"
		},
		contacto: {
			metaTitle: "Contacto — AOVE & Co.",
			metaDescription:
				"Cuéntame tu proyecto de AOVE: promoción, desarrollo comercial, eventos o colaboraciones.",
			eyebrow: "Un primer mensaje",
			h1Lead: "Cuéntame qué tienes",
			h1Highlight: "entre manos.",
			lead: "No hace falta llegar con un plan cerrado. Cuéntame qué aceite haces, qué puerta te gustaría abrir o qué te gustaría probar. Te respondo en 48 horas.",
			profiles: [
				{ value: "productor", label: "Productor/a o almazara" },
				{ value: "marca", label: "Marca o empresa" },
				{ value: "tienda", label: "Tienda o comercio" },
				{ value: "hosteleria", label: "Hostelería o restauración" },
				{ value: "entidad", label: "Entidad o colectivo" },
				{ value: "prensa", label: "Prensa o medio" },
				{ value: "otro", label: "Otro" }
			],
			formTitle: "Cuéntame",
			formSubtitle: "Con un poco de contexto basta.",
			name: "Nombre",
			namePlaceholder: "Tu nombre",
			email: "Email",
			emailPlaceholder: "tu@email.com",
			profile: "Perfil",
			message: "Mensaje",
			messagePlaceholder:
				"Cuéntame qué aceite haces, dónde te gustaría que llegara o qué idea tienes en mente.",
			privacyBefore: "He leído y acepto la",
			privacyLink: "política de privacidad",
			privacyAfter: ".",
			submit: "Enviar mensaje",
			emailTitle: "O si prefieres",
			emailText: "Escríbeme directamente a",
			nextTitle: "Qué pasa después",
			next: [
				{
					title: "Me llega a mí",
					text: "No hay respuesta automática. Leo qué haces y qué necesitas."
				},
				{
					title: "Te contesto en 48 horas",
					text: "Puede que te haga una pregunta antes de proponer nada."
				},
				{
					title: "Si hay encaje, lo vemos",
					text: "Y si no lo hay, también te lo diré con claridad."
				}
			]
		}
	},
	en: {
		home: {
			whatEyebrow: "The idea",
			whatTitle: "A great oil can still go undiscovered.",
			whatText:
				"Small producers can make a brilliant oil and still struggle to reach consumers: channels are not always easy to find, and many people do not yet know what makes one oil different from another. That is the gap I want to work on.",
			projectCta: "Get to know the project",
			levels: [
				{
					title: "Discover",
					text: "Guides to help you choose. Stories to show who made the oil."
				},
				{
					title: "Connect",
					text: "Tastings and conversations that bring producers, shops and curious people to the same table."
				},
				{
					title: "Bring closer",
					text: "Look for shops, hospitality venues and collaborations where an oil might find its place."
				}
			],
			servicesEyebrow: "What we do",
			servicesTitle: "Where could I lend a hand?",
			servicesText:
				"Sometimes it starts with a tasting; sometimes with a conversation about which shop to call.",
			servicesCta: "See services",
			services: [
				{
					id: "promocion",
					verb: "Let them taste it",
					title: "Promotion and activation",
					text: "Tastings and presentations that take the oil off the label and onto the palate."
				},
				{
					id: "desarrollo",
					verb: "Try another door",
					title: "Commercial development",
					text: "Look for shops and restaurants where the oil might fit, then start a conversation."
				},
				{
					id: "actividades",
					verb: "Around the table",
					title: "Activities and events",
					text: "Tastings and gatherings to try the oil, meet its maker and talk without rushing."
				},
				{
					id: "contenidos",
					verb: "Tell the maker's story",
					title: "Content and storytelling",
					text: "Visit the mill, ask questions and share the decisions that end up in the bottle."
				}
			],
			audienceEyebrow: "Who it is for",
			audienceTitle: "Do any of these situations sound familiar?",
			audienceText:
				"Maybe you’re looking for the right shop. Maybe you want people to understand what makes your oil different.",
			audiences: [
				{
					title: "I make a good oil, but I’m struggling to reach consumers.",
					text: "We can sound out which shops, restaurants or collaborations might be a fit."
				},
				{
					title: "I want to explain what makes my oil different.",
					text: "Let’s find what to tell and how to say it without losing what makes it yours."
				},
				{
					title: "I’m choosing EVOO for my shop or restaurant.",
					text: "Let’s talk producers, oils and what fits your customers."
				},
				{
					title: "I want people to taste and understand the oil.",
					text: "We can shape a tasting or activity for your audience."
				}
			],
			activitiesEyebrow: "In the works",
			activitiesTitle: "A table in Valencia. A market on the horizon.",
			activitiesText: "I’m preparing new dates for Encuentros and shaping Oli va! for 2027.",
			activitiesCta: "See activities",
			contentsEyebrow: "Content",
			contentsTitle: "Oils, questions and data to chew over.",
			contentsText: "Useful guides and questions worth asking about EVOO.",
			contentsCta: "See all content",
			contents: [
				{
					pageId: "historiaPalmares",
					label: "Data",
					title: "What an awards list doesn't tell you",
					text: "What changes when you cross-reference six sources instead of adding medals?"
				},
				{
					pageId: "historiaEspana",
					label: "Publications",
					title: "The most awarded Spanish EVOOs",
					text: "An award-based selection, with links to check every source."
				},
				{
					pageId: "premios",
					label: "Guide",
					title: "2025/26 awards guide",
					text: "Search by country, variety, category or award — and check the source."
				}
			],
			contactEyebrow: "Let's talk",
			contactTitle: "Is there an oil you’d like to move forward?",
			contactText:
				"Tell me what oil you make, which door you’d like to open or what idea you have in mind. I’ll reply within 48 hours.",
			contactCta: "Tell me about your project"
		},
		proyecto: {
			metaTitle: "Why AOVE & Co. began — AOVE & Co.",
			metaDescription:
				"I’m Javier. I want to grow professionally in the olive oil world and help more people discover its richness and the work behind it.",
			eyebrow: "Why it began",
			h1Lead: "AOVE & Co. began with a question:",
			h1Highlight: "how does a good oil travel further?",
			lead: "I want to grow professionally in olive oil by learning alongside the people who make it.",
			intro: [
				"In conversations with small producers, the same difficulty comes up: a great product doesn’t guarantee that it will reach consumers. Sometimes channels are missing; sometimes people don’t know what makes that oil distinctive.",
				"I want to help tell the story and care behind the product, and explore realistic ways for each brand to reach more people."
			],
			howTitle: "First, find where it gets stuck",
			how: [
				{
					title: "You tell me",
					text: "What oil you make, who buys it now and which shop or table you’d like it to reach."
				},
				{
					title: "We choose a small test",
					text: "A tasting, a presentation or a list of shops to explore. We agree on the scope and cost first."
				},
				{
					title: "We see what happened",
					text: "Review the response before deciding whether another step is worthwhile."
				}
			],
			manifestoTitle: "What I want to keep in view as this grows",
			manifesto: [
				"Start light: test whether an idea has interest before investing in infrastructure.",
				"Put each producer’s knowledge and work at the centre.",
				"Agree on the work and its cost before getting started.",
				"Look after relationships before chasing volume."
			],
			founderTitle: "What keeps me at it",
			founder: [
				"I’m drawn to the oil in the bottle, but also to the choices behind it: the variety, the harvest, the work and the route to market.",
				"I’m just getting started and don’t have all the answers. I’d rather ask, listen to producers and build relationships over time."
			],
			statusTitle: "From Valencia, still taking shape",
			statusText:
				"I’m building this step by step. New dates and collaborations will appear here as they take shape.",
			ctaTitle: "Do you have an oil that deserves more tables?",
			ctaText: "Tell me what you make and where you’d like it to reach.",
			ctaServicios: "See services",
			ctaContacto: "Let's talk"
		},
		servicios: {
			metaTitle: "EVOO promotion and commercial services — AOVE & Co.",
			metaDescription:
				"Promotion, commercial development, activities and content to help EVOO producers and brands reach more people.",
			eyebrow: "Let’s get to work",
			h1Lead: "A great oil doesn’t find its way",
			h1Highlight: "on its own.",
			lead: "I want to help more people taste it, meet its maker and know where to find it.",
			intro:
				"There’s no fixed package. We start with the part that’s getting stuck and shape the work around it.",
			servicesTitle: "Ways to get things moving",
			services: [
				{
					id: "promocion",
					verb: "Let them taste it",
					title: "Promotion and commercial activation",
					text: "A tasting or presentation that takes the oil off the label and onto the palate. The format depends on who we want to reach.",
					bullets: [
						"Tastings and presentations",
						"Actions with shops or restaurants",
						"Promotions shaped around a particular brand"
					]
				},
				{
					id: "desarrollo",
					verb: "Try another door",
					title: "Commercial development",
					text: "Find shops and restaurants where the oil might fit, then prepare a clear introduction to start a conversation.",
					bullets: [
						"Finding shops",
						"Contact with hospitality and retail",
						"Follow up without promising distribution"
					]
				},
				{
					id: "actividades",
					verb: "Around the table",
					title: "Activities and events",
					text: "Tastings and gatherings to try the oil, meet its maker and talk without rushing.",
					bullets: [
						"Educational tastings and sessions",
						"Harvest presentations",
						"Experiences for teams and customers"
					]
				},
				{
					id: "contenidos",
					verb: "Tell the maker's story",
					title: "Content and storytelling",
					text: "Visit the mill, ask questions and share the decisions that end up in the bottle.",
					bullets: [
						"Interviews and mill visits",
						"Reports and videos",
						"Content for websites and social media"
					]
				},
				{
					id: "canales",
					verb: "Try another route",
					title: "Ideas to validate",
					text: "Curated selections, gifts or olive oil tourism are still to be tested. Better to start small and see if there’s interest.",
					bullets: [
						"Selections from several producers",
						"Lots and corporate gifts",
						"Gastronomic collaborations and olive oil tourism"
					]
				}
			],
			audienceTitle: "Do any of these sound familiar?",
			audiences: [
				{
					title: "I make a good oil, but I’m struggling to reach consumers.",
					text: "We can sound out which shops, restaurants or collaborations might be a fit."
				},
				{
					title: "I want to explain what makes my oil different.",
					text: "Let’s find what to tell and how to say it without losing what makes it yours."
				},
				{
					title: "I’m choosing EVOO for my shop or restaurant.",
					text: "Let’s talk producers, oils and what fits your customers."
				},
				{
					title: "I want people to taste and understand the oil.",
					text: "We can shape a tasting or activity for your audience."
				}
			],
			processTitle: "First, find where things get stuck",
			process: [
				{
					title: "You tell me",
					text: "What oil you make, who buys it now and where you would like to see it."
				},
				{
					title: "We choose a small test",
					text: "A tasting, a presentation or a list of shops to explore. We agree on the scope and cost first."
				},
				{
					title: "We see what happened",
					text: "Review the response before deciding whether another step is worthwhile."
				}
			],
			modelTitle: "No small print",
			model: [
				"We agree on scope, timing and cost before starting.",
				"Start with small actions; there’s no need to build new infrastructure.",
				"Review contacts, interest and response — not just visits or likes.",
				"If something is outside my experience, I’ll say so."
			],
			faqTitle: "Questions that tend to come up",
			faq: [
				{
					q: "Do you only work in Valencia?",
					a: "Valencia is my base, but I can work with producers elsewhere and support actions online or on site."
				},
				{
					q: "Do I need to be a big brand?",
					a: "No. We can start with one product and one clear question: who might taste it, or where could it fit?"
				},
				{
					q: "Can you guarantee I’ll sell more?",
					a: "It wouldn’t be honest to promise that. We can define an action, try it and see what response it gets."
				},
				{
					q: "What does it cost?",
					a: "It depends on the work. Before we start, I’ll send a proposal with scope, timing and budget."
				}
			],
			ctaTitle: "Tell me about your project",
			ctaText: "If you have an oil, a brand or an idea, write to me.",
			cta: "Let's talk"
		},
		actividades: {
			metaTitle: "Activities — AOVE & Co.",
			metaDescription:
				"Gatherings, Oli va! Market 2027 and custom activities around extra virgin olive oil.",
			eyebrow: "Get together around olive oil",
			h1Lead: "A tasting table in Valencia.",
			h1Highlight: "A market on the horizon.",
			lead: "Encuentros is preparing new dates, and Oli va! is taking shape for 2027. I also design activities to order for brands and organisations.",
			encuentros: {
				eyebrow: "Next dates in preparation",
				title: "Aove y Compañía",
				text: "I want each gathering to start with tasting an oil and end with a conversation. I’ll share the new dates here.",
				cta: "See gatherings"
			},
			oliva: {
				eyebrow: "In development · Valencia 2027",
				title: "Oli va! EVOO Market",
				text: "I’d like to bring producers from different regions together with people keen to taste. The idea is taking shape; date and venue are still to be confirmed.",
				cta: "Discover Oli va!"
			},
			customTitle: "Have an idea for your audience?",
			customText:
				"A customer tasting, a harvest presentation or an activity for your team: we can shape it together and find a format that fits.",
			customBullets: [
				"Guided tastings",
				"Product presentations",
				"Experiences for teams and customers",
				"Collaborations with shops and hospitality"
			],
			customCta: "Design an activity",
			nextTitle: "Want to hear about the next one?",
			nextText:
				"Dates are still being prepared. Leave your email on the Encuentros page and I’ll let you know when one is announced.",
			nextCta: "See upcoming gatherings"
		},
		contacto: {
			metaTitle: "Contact — AOVE & Co.",
			metaDescription:
				"Tell me about your EVOO project: promotion, commercial development, events or collaborations.",
			eyebrow: "A first note",
			h1Lead: "Tell me what you’re",
			h1Highlight: "working on.",
			lead: "No need to have it all figured out. Tell me what oil you make, which door you’d like to open or what you’d like to try. I’ll reply within 48 hours.",
			profiles: [
				{ value: "productor", label: "Producer or mill" },
				{ value: "marca", label: "Brand or company" },
				{ value: "tienda", label: "Shop or retailer" },
				{ value: "hosteleria", label: "Hospitality or restaurant" },
				{ value: "entidad", label: "Organisation or group" },
				{ value: "prensa", label: "Press or media" },
				{ value: "otro", label: "Other" }
			],
			formTitle: "Tell me",
			formSubtitle: "A little context is plenty.",
			name: "Name",
			namePlaceholder: "Your name",
			email: "Email",
			emailPlaceholder: "you@email.com",
			profile: "Profile",
			message: "Message",
			messagePlaceholder:
				"Tell me what oil you make, where you’d like it to reach or what idea you have in mind.",
			privacyBefore: "I have read and accept the",
			privacyLink: "privacy policy",
			privacyAfter: ".",
			submit: "Send message",
			emailTitle: "Or if you prefer",
			emailText: "Write to me directly at",
			nextTitle: "What happens after you write",
			next: [
				{
					title: "It comes straight to me",
					text: "No auto-reply. I read what you do and what you’d like to move forward."
				},
				{
					title: "I’ll reply within 48 hours",
					text: "I may ask a question before suggesting anything."
				},
				{
					title: "If it fits, we’ll take it from there",
					text: "And if it doesn’t, I’ll tell you that too."
				}
			]
		}
	}
};
