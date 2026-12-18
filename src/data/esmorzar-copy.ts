import type { Lang } from "../i18n/config";

export interface EsmorzarCopy {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	badge: string;
	h1Lead: string;
	h1Highlight: string;
	lead: string;
	heroNote: string;
	intro: string[];
	ritual: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	clasicos: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	nuevas: {
		eyebrow: string;
		title: string;
		intro: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	miniCata: {
		eyebrow: string;
		title: string;
		intro: string;
		steps: { title: string; text: string }[];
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

export const esmorzarCopy: Record<Lang, EsmorzarCopy> = {
	es: {
		metaTitle: "Esmorzar valenciano con AOVE | AOVE & Co",
		metaDescription:
			"El esmorzar valenciano contado desde el aceite: ritual, 6 bocadillos clásicos con su AOVE y 3 propuestas nuevas con variedades valencianas.",
		eyebrow: "Publicaciones · Cata y cocina",
		badge: "Cata y cocina · De bar en bar",
		h1Lead: "Esmorzar valenciano,",
		h1Highlight: "el bocadillo manda.",
		lead: "A media mañana Valencia no almuerza: esmorza. Bocadillo grande, pan de verdad, cacaus y cremaet. Esta historia cuenta ese ritual desde el aceite: qué AOVE pide cada bocata clásico y tres propuestas nuevas para pedir en tu bar.",
		heroNote:
			"Contenido divulgativo original de AOVE & Co. Los bocadillos clásicos son cultura popular; las propuestas nuevas y las equivalencias de intensidad son lectura orientativa nuestra.",
		intro: [
			"El esmorzar nació en la huerta, cuando el campo pedía reponer fuerzas a media mañana, y sobrevivió al asfalto intacto: albañiles, notarios, abuelas y turnos de noche codo con codo en la misma mesa de fórmica. El brunch se fotografía; el esmorzar se recuerda.",
			"El aceite ya estaba ahí, pero invisible: en el pan, en el tomate restregado, en el alioli de mortero y en el chorro final en crudo. Esta historia lo nombra. No para complicar el almuerzo, sino para pedir mejor en tu bar de siempre."
		],
		ritual: {
			eyebrow: "01 · Ritual",
			title: "El esmorzar en cinco tiempos",
			p1: "Aquí no se pide a la carta sin más: el bar lleva un orden que funciona solo. Conócelo y pide con calma, que la prisa es lo único que sobra.",
			p2: "Todo cabe en una hora. Y el aceite aparece en casi todos los tiempos, aunque nadie lo anuncie.",
			items: [
				{
					title: "Para picar",
					text: "Cacau del collaret, olivas, tramussos y encurtidos que caen sin pedir. Cáscaras al montón y conversación mientras decides bocata."
				},
				{
					title: "El bocata",
					text: "El centro. Pan serio —pataqueta, roseta o barra de verdad— y dentro hasta cuatro o cinco ingredientes. Caliente, generoso y sin cubiertos."
				},
				{
					title: "La beguda",
					text: "Cerveza bien tirada, vino con gaseosa, vermut o lo que pida la mesa. Algo fresco que acompañe la grasa del bocata."
				},
				{
					title: "El cremaet",
					text: "El cierre: café con ron o brandy quemado, azúcar, limón y canela. No es un carajillo deprisa; es el postre del esmorzar."
				},
				{
					title: "El aceite",
					text: "Va en el pan, en el tomate, en el alioli y en el acabado. Pide cuál es: un bar que cuida el aceite, cuida todo lo demás."
				}
			],
			callout: "Cacaus, bocata, beguda y cremaet. Y aceite en todos los tiempos."
		},
		clasicos: {
			eyebrow: "02 · Clásicos",
			title: "Seis clásicos y el aceite que piden",
			p1: "Cada valenciano defiende su bar como patrimonio. Estos seis se repiten en casi todas las barras, con mil variantes de casa. La equivalencia de intensidad es orientativa: cambia con la cosecha y con lo cargado que vaya cada bocata.",
			p2: "Regla de bolsillo de la guía de maridaje: bocata ligero, aceite delicado; bocata potente o graso, aceite medio o intenso.",
			items: [
				{
					title: "Tortilla de patata con cebolla",
					text: "La reina. Jugosa pide delicado (arbequina, blanqueta): acompaña sin amargar. Si lleva sobrasada, chorizo o queso, sube a medio."
				},
				{
					title: "Caballo con ajos tiernos",
					text: "Carne magra + dulzor del ajo + patatas. Un medio (manzanilla, farga, empeltre) suma sin tapar. El alioli, mejor con medio que con intenso."
				},
				{
					title: "Blanco y negro con habas",
					text: "Longaniza + morcilla: fiesta grasa. Pide contraste intenso (picual, cornicabra temprano) que corta y limpia, igual que con el torrezno."
				},
				{
					title: "Sepia o calamares",
					text: "Plancha suave, sabor marino. Blanqueta o empeltre delicados, limón y poco más. El intenso aquí tapa."
				},
				{
					title: "Esgarraet y titaina",
					text: "Pimiento, bacalao, ajo, piñón: afinidad verde con hojiblanca o villalonga medias. El pan que sea bueno, que el jugo se rebaña."
				},
				{
					title: "Almussafes y chivito",
					text: "Sobrasada-queso-cebolla o lomo-huevo-bacon-queso: los más grasos y completos. Aguantan intenso (picudo, cornicabra) de igual a igual."
				}
			],
			callout: "Si dudas en barra, medio valenciano: farga, blanqueta o villalonga perdonan casi todo."
		},
		nuevas: {
			eyebrow: "Para proponer",
			title: "Tres propuestas para pedir en tu bar",
			intro: "Ideas nuestras, con ingredientes de aquí, para que las pidas o las hagas en casa:",
			items: [
				{
					title: "Tomate pasificado",
					text: "Cherrys al horno con aceite, tomillo y sal, con cebolleta y un chorro de arbequina o blanqueta en crudo al final. El verano en bocata."
				},
				{
					title: "Alcachofa verde",
					text: "Alcachofa a la plancha, tocino fino y mostaza suave, terminada con hojiblanca verde. La pesadilla del sumiller, en bocata de temporada."
				},
				{
					title: "Figatell aligerado",
					text: "Figatell a la plancha con cebolla dorada y manzana ácida, más picual temprano que despierta la grasa. Mismo espíritu, menos pesado."
				}
			],
			callout: "Pídelas tal cual o adáptalas: lo importante es el juego peso-intensidad."
		},
		miniCata: {
			eyebrow: "Cómo practicarlo",
			title: "Tu mini-cata de bar: mismo bocata, dos aceites",
			intro: "Comparar enseña más que diez tablas. Una sola prueba y el método se queda:",
			steps: [
				{
					title: "Pide mitad y mitad",
					text: "Medio bocata clásico (tortilla o caballo) con tomate y aceite de la casa, y la otra mitad con tu AOVE traído o pedido aparte."
				},
				{
					title: "Prueba en orden",
					text: "Primero el bocata solo, luego con cada aceite. Fíjate cuál tapa y cuál acompaña. El pan de por medio hace de goma de borrar."
				},
				{
					title: "Cambia un día",
					text: "Repite con un bocata graso (blanco y negro, almussafes) y verás cómo el intenso que antes mandaba ahora equilibra."
				}
			],
			callout: "Sin prueba A/B no hay maridaje, solo costumbre."
		},
		faqTitle: "Preguntas frecuentes",
		faq: [
			{
				q: "¿A qué hora se esmorza?",
				a: "Entre las 9 y las 11:30, a media mañana. Llegar a las 13 es comer; llegar a las 8, desayunar. El bar lo sabe y el bocata cambia de tamaño según la hora."
			},
			{
				q: "¿Qué pan pido?",
				a: "Pataqueta, roseta o barra de verdad, con miga que aguante el jugo. El pan de molde no es esmorzar: se deshace y no sujeta el dentro."
			},
			{
				q: "¿El mejor aceite para el bocata es el más caro?",
				a: "No. El mejor es el que equilibra ese bocata. Un delicado fresco luce más en sepia o tortilla que un intenso premiado que lo tapa."
			},
			{
				q: "¿Vale cocinar el bocata con virgen extra?",
				a: "Para plancha y fritura, un medio cumple y sale a cuenta. Reserva el intenso fresco y verde para el chorro final en crudo, donde se nota."
			},
			{
				q: "¿Qué bebo con el bocata con AOVE?",
				a: "Lo que pida la mesa: caña bien tirada, vino con gaseosa o vermut. El aceite no pide copa concreta; pide compañía y tiempo."
			},
			{
				q: "¿Esto es una guía oficial del esmorzar?",
				a: "No. Es una lectura nuestra desde el aceite, con clásicos populares y propuestas propias. Cada bar tiene su verdad y merece visita."
			}
		],
		ctaTitle: "Sigue probando",
		ctaText:
			"El esmorzar se entrena en el bar y se celebra en los encuentros: tres aceites por edición para comparar en vivo.",
		ctaPremios: "Explorar la guía de premios",
		ctaVariedades: "Ver variedades de aceituna",
		ctaEncuentros: "Ver encuentros",
		methodEyebrow: "Método y fuentes",
		methodTitle: "Cómo se ha hecho esta historia",
		methodItems: [
			"Contenido original de AOVE & Co: clásicos populares del esmorzar descritos con palabras propias; propuestas nuevas firmadas por nosotros.",
			"Marco de maridaje propio: peso del bocata, gusto que manda y escala delicado / medio / intenso como orientación general.",
			"Ejemplos de variedades a partir de los perfiles orientativos de tus fichas; cada cosecha mueve el perfil dentro de la variedad.",
			"Ritual documentado con prensa gastronómica valenciana; sin copiar textos: solo el orden cacaus-bocata-beguda-cremaet como hecho cultural.",
			"Esta página es independiente y no representa a ningún bar ni concurso."
		],
		sourcesTitle: "Bibliografía esencial",
		sourceBook:
			"Arenós, P. Bocabulario. Entradas Bocadillo y Bar; Centelles, F. (2016). ¿Qué vino con este pato? Planeta Gastro.",
		sourceNote:
			"Historia original de AOVE & Co. Para el detalle de las entradas y teorías, consulta los libros en tu biblioteca.",
		updated: "Última actualización",
		breadcrumbHome: "Inicio",
		breadcrumbHistorias: "Publicaciones",
		breadcrumbCurrent: "Esmorzar con AOVE"
	},
	en: {
		metaTitle: "Valencian esmorzar with EVOO | AOVE & Co",
		metaDescription:
			"The Valencian mid-morning feast through oil: the ritual, 6 classic bocadillos with their EVOO, and 3 new ideas with Valencian varieties.",
		eyebrow: "Publications · Tasting & kitchen",
		badge: "Tasting & kitchen · From bar to bar",
		h1Lead: "Valencian esmorzar:",
		h1Highlight: "the bocadillo rules.",
		lead: "Mid-morning, Valencia doesn't have lunch: it esmorza. A big bocadillo, real bread, peanuts and cremaet. This story tells that ritual through oil: which EVOO each classic asks for, and three new ideas to order at your bar.",
		heroNote:
			"An original AOVE & Co story. The classic bocadillos are popular culture; the new ideas and intensity matches are our indicative reading.",
		intro: [
			"Esmorzar was born in the huerta, when the fields asked for fuel mid-morning, and it survived the move to the city intact: builders, notaries, grandmothers and night shifts elbow to elbow at the same formica tables. Brunch is photographed; esmorzar is remembered.",
			"Oil was already there, invisible: in the bread, in the rubbed tomato, in the mortar alioli and in the final raw drizzle. This story names it. Not to complicate lunch, but to order better at your usual bar."
		],
		ritual: {
			eyebrow: "01 · Ritual",
			title: "Esmorzar in five acts",
			p1: "You don't just order here: the bar runs an order that works. Learn it and take your time — haste is the only thing that doesn't belong.",
			p2: "It all fits in an hour. And oil shows up in almost every act, even if nobody announces it.",
			items: [
				{
					title: "To nibble",
					text: "Cacau del collaret peanuts, olives, lupin beans and pickles that land unasked. Shells in a pile, chat while you choose the bocadillo."
				},
				{
					title: "The bocadillo",
					text: "The centre. Serious bread — pataqueta, roseta or a real baguette — with up to four or five fillings. Hot, generous, no cutlery."
				},
				{
					title: "The drink",
					text: "A well-poured beer, wine with soda, vermouth or whatever the table wants. Something fresh to sit with the fat."
				},
				{
					title: "The cremaet",
					text: "The closing: coffee with burnt rum or brandy, sugar, lemon and cinnamon. Not a rushed carajillo; the dessert of esmorzar."
				},
				{
					title: "The oil",
					text: "In the bread, the tomato, the alioli and the finish. Ask which one it is: a bar that cares about oil cares about everything else."
				}
			],
			callout: "Peanuts, bocadillo, drink and cremaet. With oil in every act."
		},
		clasicos: {
			eyebrow: "02 · Classics",
			title: "Six classics and the oil they ask for",
			p1: "Every Valencian defends their bar like heritage. These six repeat on almost every counter, with a thousand house versions. Intensity matches are indicative: harvest and how loaded each bocadillo is shift everything.",
			p2: "Pocket rule from the pairing guide: light bocadillo, delicate oil; hearty or fatty bocadillo, medium or intense oil.",
			items: [
				{
					title: "Potato omelette with onion",
					text: "The queen. Juicy asks for delicate (arbequina, blanqueta): accompanies without turning bitter. With sobrasada, chorizo or cheese, go medium."
				},
				{
					title: "Horse meat with tender garlic",
					text: "Lean meat + sweet garlic + potatoes. A medium (manzanilla, farga, empeltre) adds without covering. Alioli works better medium than intense."
				},
				{
					title: "Blanco y negro with broad beans",
					text: "Longaniza + morcilla: a fat feast. Asks for intense contrast (early picual, cornicabra) that cuts and cleans, as with torrezno."
				},
				{
					title: "Cuttlefish or squid",
					text: "Gentle grill, sea flavour. Delicate blanqueta or empeltre, lemon and little else. Intense oil covers it here."
				},
				{
					title: "Esgarraet and titaina",
					text: "Pepper, salt cod, garlic, pine nuts: green affinity with medium hojiblanca or villalonga. Bread must be good — the juices get mopped."
				},
				{
					title: "Almussafes and chivito",
					text: "Sobrasada-cheese-onion or loin-egg-bacon-cheese: the fattiest and fullest. They meet intense oil (picudo, cornicabra) as equals."
				}
			],
			callout: "When in doubt at the counter, a Valencian medium: farga, blanqueta or villalonga forgive almost everything."
		},
		nuevas: {
			eyebrow: "To propose",
			title: "Three ideas to order at your bar",
			intro: "Our ideas, with local ingredients, to order or make at home:",
			items: [
				{
					title: "Slow tomato",
					text: "Oven cherry tomatoes with oil, thyme and salt, with spring onion and a raw arbequina or blanqueta drizzle. Summer in a bocadillo."
				},
				{
					title: "Green artichoke",
					text: "Griddled artichoke, thin pork belly and soft mustard, finished with green hojiblanca. The sommelier's nightmare, as a seasonal bocadillo."
				},
				{
					title: "Lighter figatell",
					text: "Griddled figatell with golden onion and sharp apple, plus early picual to lift the fat. Same spirit, less heavy."
				}
			],
			callout: "Order them as they are or adapt: what matters is the weight-intensity game."
		},
		miniCata: {
			eyebrow: "How to practise",
			title: "Your bar mini-tasting: same bocadillo, two oils",
			intro: "Comparing teaches more than ten tables. One try and the method stays:",
			steps: [
				{
					title: "Order half and half",
					text: "Half a classic bocadillo (omelette or horse) with the house tomato and oil, and the other half with your own EVOO on the side."
				},
				{
					title: "Taste in order",
					text: "First the bocadillo alone, then with each oil. Notice which covers and which accompanies. Bread in between works as an eraser."
				},
				{
					title: "Change one day",
					text: "Repeat with a fatty bocadillo (blanco y negro, almussafes) and see how the intense oil that led before now balances."
				}
			],
			callout: "With no A/B test there is no pairing, only habit."
		},
		faqTitle: "Frequently asked questions",
		faq: [
			{
				q: "When is esmorzar?",
				a: "Between 9 and 11:30, mid-morning. At 13:00 it is lunch; at 8:00 it is breakfast. The bar knows, and the bocadillo changes size with the hour."
			},
			{
				q: "Which bread do I ask for?",
				a: "Pataqueta, roseta or real bread with a crumb that holds the juices. Sliced white bread is not esmorzar: it falls apart and cannot hold the filling."
			},
			{
				q: "Is the best bocadillo oil the priciest?",
				a: "No. The best is the one that balances that bocadillo. A fresh delicate oil shines more on cuttlefish or omelette than an awarded intense oil that covers them."
			},
			{
				q: "Can I cook the bocadillo with extra virgin?",
				a: "For griddle and frying, a medium oil does the job well. Save the fresh green intense oil for the final raw drizzle, where it shows."
			},
			{
				q: "What do I drink with an EVOO bocadillo?",
				a: "Whatever the table wants: a well-poured beer, wine with soda or vermouth. Oil asks for no special glass; it asks for company and time."
			},
			{
				q: "Is this an official esmorzar guide?",
				a: "No. It is our reading through oil, with popular classics and our own proposals. Every bar holds its own truth and deserves a visit."
			}
		],
		ctaTitle: "Keep tasting",
		ctaText:
			"Esmorzar is trained at the bar and celebrated at the gatherings: three oils per edition to compare live.",
		ctaPremios: "Explore the awards guide",
		ctaVariedades: "See olive varieties",
		ctaEncuentros: "See gatherings",
		methodEyebrow: "Method and sources",
		methodTitle: "How this story was made",
		methodItems: [
			"Original AOVE & Co content: popular esmorzar classics described in our own words; new proposals signed by us.",
			"Our pairing framework: bocadillo weight, leading taste and a delicate / medium / intense scale as a general guide.",
			"Variety examples from your indicative profiles; each harvest shifts the profile within a variety.",
			"Ritual documented from Valencian food press; no texts copied: only the peanuts-bocadillo-drink-cremaet order as cultural fact.",
			"This page is independent and represents no bar or contest."
		],
		sourcesTitle: "Essential bibliography",
		sourceBook:
			"Arenós, P. Bocabulario. Bocadillo and Bar entries; Centelles, F. (2016). ¿Qué vino con este pato? Planeta Gastro.",
		sourceNote:
			"An original AOVE & Co story. For entry and theory detail, check the books at your library.",
		updated: "Last updated",
		breadcrumbHome: "Home",
		breadcrumbHistorias: "Publications",
		breadcrumbCurrent: "Esmorzar with EVOO"
	}
};
