import type { Lang } from "../i18n/config";

export interface MaridajeCopy {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	badge: string;
	h1Lead: string;
	h1Highlight: string;
	lead: string;
	heroNote: string;
	intro: string[];
	preguntas: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	intensidad: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	caminos: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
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
	seguros: {
		eyebrow: string;
		title: string;
		intro: string;
		tips: { title: string; text: string }[];
	};
	platos: {
		eyebrow: string;
		title: string;
		intro: string;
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

export const maridajeCopy: Record<Lang, MaridajeCopy> = {
	es: {
		metaTitle: "Maridar AOVE por variedad sin mito | AOVE & Co",
		metaDescription:
			"Guía llana para maridar aceite de oliva virgen extra por variedad: tres preguntas, escala delicado-medio-intenso, afinidad o contraste y mini-cata en casa.",
		eyebrow: "Publicaciones · Guía",
		badge: "Guía divulgativa · Para cocinar y catar",
		h1Lead: "Maridar con AOVE,",
		h1Highlight: "sin mito.",
		lead: "No hay un aceite perfecto para cada plato. Hay acuerdos mejores o peores según el peso del plato, lo que manda en boca y a quién se lo sirves. Esta guía adapta al aceite las ideas del maridaje de vinos, con ejemplos por variedad.",
		heroNote:
			"Contenido divulgativo original de AOVE & Co, inspirado en la bibliografía citada al final. No reproduce ningún texto del libro.",
		intro: [
			"El aceite no es vino: no limpia la boca con acidez ni tanino, porque él es la grasa. Envuelve, suma picor y amargor, y se pierde con el calor fuerte. Por eso maridar con AOVE no va de “limpiar”, va de equilibrar peso, sumar aroma y no tapar el plato.",
			"La buena noticia: con tres preguntas y una escala sencilla de intensidad aciertas casi siempre. Y cuando fallas, no pasa nada grave: el pan hace de goma de borrar, como decían los sumilleres de elBulli."
		],
		preguntas: {
			eyebrow: "01 · Método",
			title: "Tres preguntas antes de abrir la botella",
			p1: "Los sumilleres serios puntúan primero el plato y luego buscan la bebida que encaje. En casa basta con responder esto en voz alta, en este orden.",
			p2: "Si el plato falla en la primera pregunta, el aroma no lo salva. El orden importa.",
			items: [
				{
					title: "¿Cuánto pesa el plato?",
					text: "Ligero (ensalada verde, pescado blanco, verdura al vapor) pide aceite delicado. Contundente (guiso, brasa, legumbre, queso curado) pide aceite intenso. En medio, tira de medio."
				},
				{
					title: "¿Qué manda en boca?",
					text: "¿Grasa (torrezno, queso, mayonesa)? ¿Ácido (tomate, vinagre, escabeche)? ¿Amargo (alcachofa, endibia, cacao)? ¿Dulce (cebolla asada, boniato, miel)? El gusto dominante manda sobre el ingrediente principal."
				},
				{
					title: "¿Qué puente aromático buscas?",
					text: "¿Afinidad (verde con verde: alcachofa con aceite de hierba fresca) o contraste (grasa con picor que despierta: panceta con picual temprano)? Elige uno, no los dos a la vez."
				}
			],
			callout: "Peso, gusto que manda y un solo puente. En ese orden."
		},
		intensidad: {
			eyebrow: "02 · Intensidad",
			title: "Delicado, medio o intenso: elige por peso",
			p1: "Piensa en frutado, amargor y picor juntos. Un delicado acaricia; un intenso deja huella en garganta. La cosecha y el verde del fruto mueven mucho la aguja dentro de la misma variedad.",
			p2: "Ejemplos orientativos de tus fichas de variedades (cambian con cosecha y almazara, no son nota de cata):",
			items: [
				{
					title: "Delicado",
					text: "Arbequina, Blanqueta o Villalonga típicas: amargor y picor suaves, muy frutado dulce. Para pescado blanco, verdura suave, mahonesa, repostería con aceite y desayunos."
				},
				{
					title: "Medio",
					text: "Hojiblanca, Manzanilla Cacereña o Empeltre típicas: equilibrio entre verde y dulce, picor presente sin mandar. El comodín diario: ensaladas, tomate, legumbre suave, pasta."
				},
				{
					title: "Intenso",
					text: "Picual, Cornicabra o Picudo típicos: amargo y picante marcados, muy estables. Para platos que aguantan: brasa, guiso, alcachofa, queso curado, tostada que pide carácter."
				}
			],
			callout: "Plato ligero, aceite delicado. Plato potente, aceite intenso. Lo de en medio, casi todo lo perdona."
		},
		caminos: {
			eyebrow: "03 · Caminos",
			title: "Afinidad o contraste: dos formas de acertar",
			p1: "La afinidad suma lo parecido con lo parecido y es la vía segura. El contraste opone y dinamiza: más riesgo, pero cuando sale bien es memorable. No intentes las dos cosas en el mismo plato.",
			p2: "Con aceite, la afinidad suele ir por familia verde (hierba, hoja, tomate, almendra) y el contraste por picor que corta grasa o dulzor que calma amargor.",
			items: [
				{
					title: "Afinidad (segura)",
					text: "Alcachofa con hojiblanca verde; ensalada de tomate con manzanilla; pescado a la brasa con empeltre suave; pan de pueblo con arbequina fresca."
				},
				{
					title: "Contraste (memorable)",
					text: "Panceta o torrezno con picual temprano que pica y limpia la sensación grasa; lenteja terrosa con cornicabra que levanta; queso azul con picudo que aguanta el pulso."
				}
			],
			callout: "Si dudas, afinidad. Si quieres sorprender, un solo contraste."
		},
		miniCata: {
			eyebrow: "Cómo practicarlo",
			title: "Tu mini-cata en casa: mismo plato, dos aceites",
			intro: "Comparar enseña más que leer diez tablas. Prueba esto una vez y te queda el método para siempre:",
			steps: [
				{
					title: "Un plato, dos aceites",
					text: "Elige algo simple: tomate abierto, patata cocida o huevo a la plancha. Sirve dos vasitos: uno delicado (arbequina) y uno intenso (picual o cornicabra)."
				},
				{
					title: "Prueba en orden",
					text: "Primero el plato solo, luego con el delicado, pan neutro de por medio, luego con el intenso. Apunta cuál tapa y cuál acompaña."
				},
				{
					title: "Cambia una variable",
					text: "Repite otro día en caliente (misma verdura salteada) o con queso. Verás cómo el calor rebaja el picor y el intenso se vuelve más amable."
				}
			],
			callout: "Comparar es el truco: sin prueba A/B no hay maridaje, solo costumbre."
		},
		seguros: {
			eyebrow: "Para empezar",
			title: "Seis acuerdos que casi nunca fallan",
			intro: "Punto de partida, no ley. Si te gusta otro, manda tu gusto:",
			tips: [
				{
					title: "Pan y tomate",
					text: "Manzanilla o hojiblanca media: suma frescura sin tapar."
				},
				{
					title: "Ensalada verde",
					text: "Arbequina delicada en crudo; el intenso la amarga."
				},
				{
					title: "Pescado blanco o brasa suave",
					text: "Empeltre o blanqueta: acompaña sin imponerse."
				},
				{
					title: "Alcachofa o verdura amarga",
					text: "Hojiblanca verde por afinidad; el mito del “enemigo” no se sostiene."
				},
				{
					title: "Guiso, lenteja o brasa",
					text: "Picual o cornicabra: aguantan peso y suman picor limpio."
				},
				{
					title: "Queso curado o azul",
					text: "Picudo o cornicabra intensa: pulso de igual a igual."
				}
			]
		},
		platos: {
			eyebrow: "España en 12 bocados",
			title: "Platos con nombre y su aceite",
			intro: "El método aplicado a la cocina de aquí. Orientativo: manda tu cosecha, tu casa y tu gusto.",
			items: [
				{
					title: "Gazpacho y salmorejo",
					text: "Arbequina delicada de base + chorro de picual verde al final: suavidad que no amarga y remate que despierta el tomate."
				},
				{
					title: "Tortilla de patata",
					text: "Arbequina o blanqueta: plato suave que el intenso tapa y amarga."
				},
				{
					title: "Paella valenciana",
					text: "Picual medio o manzanilla: picor que limpia la grasa del socarrat sin tapar el azafrán."
				},
				{
					title: "Pulpo a la gallega",
					text: "Hojiblanca media por afinidad con el pimentón; el intenso pelearía con él."
				},
				{
					title: "Cocido madrileño",
					text: "Picual intenso: grasa y morcillo piden contraste que corte; el delicado desaparece."
				},
				{
					title: "Fabada asturiana",
					text: "Cornicabra o picual intenso: lo terroso y el compango necesitan pulso."
				},
				{
					title: "Bacalao al pil-pil",
					text: "Empeltre o blanqueta suave: la emulsión manda y el intenso la rompería en boca."
				},
				{
					title: "Cochinillo asado",
					text: "Picual temprano: piel grasa que pide picor que limpie, como la panceta."
				},
				{
					title: "Jamón ibérico",
					text: "Manzanilla o arbequina: grasa noble ya perfecta, acompañar sin competir."
				},
				{
					title: "Queso manchego curado",
					text: "Picudo o cornicabra intensa: pulso de igual a igual."
				},
				{
					title: "Escalivada con romesco",
					text: "Arbequina por afinidad: el romesco ya trae fruto seco y el verde suma sin pelear."
				},
				{
					title: "Rabo de toro",
					text: "Cornicabra intensa: guiso meloso y hondo que aguanta —y pide— carácter."
				}
			],
			callout: "Mismo plato, dos aceites, pan de por medio: compruébalo tú."
		},
		faqTitle: "Preguntas frecuentes",
		faq: [
			{
				q: "¿El mejor aceite para maridar es el más caro o premiado?",
				a: "No. Un aceite delicado bien fresco luce más en pescado que un intenso premiado que lo tapa. El premio habla de calidad en su categoría, no de que valga para todo."
			},
			{
				q: "¿Un plato picante pide aceite suave?",
				a: "Normalmente sí: si el plato ya pica (guindilla, pimienta), un intenso suma fuego. Ahí un delicado o medio acompaña mejor."
			},
			{
				q: "¿Vale cocinar con un virgen extra intenso?",
				a: "Sí, pero el calor se lleva parte del aroma y el picor. Para guisos largos, un medio cumple y reservas el intenso fresco para terminar el plato en crudo."
			},
			{
				q: "¿Hay platos enemigos del AOVE?",
				a: "Como con el vino: alcachofa, huevo o vinagre se daban por imposibles y combinan bien si ajustas intensidad. Prueba en pequeño antes de descartar."
			},
			{
				q: "¿Verde significa mejor para maridar?",
				a: "Verde significa más intenso (más amargo y picante). Mejor para platos potentes; peor para platos delicados. Madurez del fruto y gusto del plato van de la mano."
			},
			{
				q: "¿Esta guía copia el libro?",
				a: "No. Toma prestadas sus ideas (comparar, peso e intensidad, afinidad y contraste, poner a la persona primero) y las reescribe para el aceite con ejemplos por variedad. Para el detalle del vino, te remitimos al libro."
			}
		],
		ctaTitle: "Sigue probando",
		ctaText:
			"El maridaje se entrena en casa y se celebra fuera. Mira variedades para elegir bando y pásate por un encuentro para comparar tres aceites en vivo.",
		ctaPremios: "Explorar la guía de premios",
		ctaVariedades: "Ver variedades de aceituna",
		ctaEncuentros: "Ver encuentros",
		methodEyebrow: "Método y fuentes",
		methodTitle: "Cómo se ha hecho esta guía",
		methodItems: [
			"Síntesis divulgativa original: no reproduce frases del libro, solo adapta sus ideas al aceite con palabras llanas.",
			"Marco del libro: comparar para decidir, relativizar según persona y momento, jerarquía de peso y gusto, afinidad y contraste, y la intensidad del plato como límite.",
			"Niveles delicado / medio / intenso como orientación general; cada cosecha y almazara mueve el perfil dentro de la misma variedad.",
			"Ejemplos de variedades a partir de los perfiles orientativos de tus fichas (fuente secundaria) y la estabilidad como pista de carácter, no como nota de cata.",
			"Esta página es independiente y no sustituye una cata profesional."
		],
		sourcesTitle: "Bibliografía esencial",
		sourceBook:
			"Centelles, F. (2016). ¿Qué vino con este pato? Planeta Gastro.",
		sourceNote:
			"Guía original de AOVE & Co. Para el detalle de teorías, autores y maridajes de vino, consulta el libro en tu biblioteca.",
		updated: "Última actualización",
		breadcrumbHome: "Inicio",
		breadcrumbHistorias: "Publicaciones",
		breadcrumbCurrent: "Maridaje por variedad"
	},
	en: {
		metaTitle: "Pairing EVOO by variety without myths | AOVE & Co",
		metaDescription:
			"An easy guide to pairing extra virgin olive oil by variety: three questions, a delicate–medium–intense scale, affinity or contrast, and a mini-tasting at home.",
		eyebrow: "Publications · Guide",
		badge: "Plain-language guide · For cooking and tasting",
		h1Lead: "Pairing EVOO,",
		h1Highlight: "without myths.",
		lead: "There is no perfect oil for every dish. There are better or worse matches depending on the weight of the dish, what leads on the palate and who you serve. This guide brings wine-pairing ideas over to oil, with variety examples.",
		heroNote:
			"An original AOVE & Co explainer inspired by the literature quoted below. It does not reproduce any text from the book.",
		intro: [
			"Oil is not wine: it does not clean the palate with acidity or tannin, because it is the fat. It coats, adds bitterness and pungency, and fades with strong heat. So pairing EVOO is not about “cleaning”; it is about balancing weight, adding aroma and not covering the dish.",
			"The good news: three questions and a simple intensity scale get you almost all the way there. And when you miss, nothing dramatic happens: bread works as an eraser, as the elBulli sommeliers used to say."
		],
		preguntas: {
			eyebrow: "01 · Method",
			title: "Three questions before opening the bottle",
			p1: "Serious sommeliers score the dish first, then look for the drink that fits. At home, answering this out loud, in this order, is enough.",
			p2: "If the dish fails the first question, aroma will not save it. Order matters.",
			items: [
				{
					title: "How heavy is the dish?",
					text: "Light (green salad, white fish, steamed greens) asks for a delicate oil. Hearty (stew, grill, pulses, aged cheese) asks for an intense oil. In between, go medium."
				},
				{
					title: "What leads on the palate?",
					text: "Fat (pork belly, cheese, mayonnaise)? Acid (tomato, vinegar, pickle)? Bitter (artichoke, endive, cocoa)? Sweet (roast onion, sweet potato, honey)? The dominant taste beats the main ingredient."
				},
				{
					title: "Which aromatic bridge?",
					text: "Affinity (green with green: artichoke with grassy oil) or contrast (fat cut by pungency: pork belly with early picual)? Pick one, not both."
				}
			],
			callout: "Weight, leading taste, one bridge. In that order."
		},
		intensidad: {
			eyebrow: "02 · Intensity",
			title: "Delicate, medium or intense: choose by weight",
			p1: "Think fruitiness, bitterness and pungency together. A delicate oil caresses; an intense one leaves a mark on the throat. Harvest and green ripeness shift a lot within the same variety.",
			p2: "Indicative examples from your variety profiles (they change with harvest and mill; not tasting notes):",
			items: [
				{
					title: "Delicate",
					text: "Typical Arbequina, Blanqueta or Villalonga: soft bitterness and pungency, sweet fruit. For white fish, mild greens, mayonnaise, oil baking and breakfast."
				},
				{
					title: "Medium",
					text: "Typical Hojiblanca, Manzanilla Cacereña or Empeltre: balance of green and sweet, present but not bossy pungency. The daily all-rounder: salads, tomato, mild pulses, pasta."
				},
				{
					title: "Intense",
					text: "Typical Picual, Cornicabra or Picudo: marked bitterness and pungency, very stable. For dishes that can take it: grill, stew, artichoke, aged cheese, toast with character."
				}
			],
			callout: "Light dish, delicate oil. Hearty dish, intense oil. Everything in between forgives almost anything."
		},
		caminos: {
			eyebrow: "03 · Paths",
			title: "Affinity or contrast: two ways to get it right",
			p1: "Affinity pairs like with like and is the safe road. Contrast opposes and lifts: riskier, but memorable when it lands. Do not try both in the same dish.",
			p2: "With oil, affinity usually runs on green family (grass, leaf, tomato, almond) and contrast on pungency cutting fat or sweetness calming bitterness.",
			items: [
				{
					title: "Affinity (safe)",
					text: "Artichoke with green hojiblanca; tomato salad with manzanilla; grilled fish with mild empeltre; country bread with fresh arbequina."
				},
				{
					title: "Contrast (memorable)",
					text: "Pork belly with early picual that stings and lifts the fat; earthy lentils with cornicabra; blue cheese with picudo that holds its ground."
				}
			],
			callout: "When in doubt, affinity. To surprise, one contrast only."
		},
		miniCata: {
			eyebrow: "How to practise",
			title: "Your mini-tasting at home: same dish, two oils",
			intro: "Comparing teaches more than ten tables. Try this once and the method stays with you:",
			steps: [
				{
					title: "One dish, two oils",
					text: "Pick something simple: open tomato, boiled potato or a fried egg. Pour two small glasses: one delicate (arbequina) and one intense (picual or cornicabra)."
				},
				{
					title: "Taste in order",
					text: "First the dish alone, then with the delicate oil, neutral bread in between, then with the intense one. Note which covers and which accompanies."
				},
				{
					title: "Change one thing",
					text: "Repeat another day with heat (same greens sautéed) or with cheese. You will see how heat tames pungency and the intense oil turns friendlier."
				}
			],
			callout: "Comparing is the trick: with no A/B test there is no pairing, only habit."
		},
		seguros: {
			eyebrow: "To start",
			title: "Six matches that rarely miss",
			intro: "A starting point, not a law. If you like another, your taste wins:",
			tips: [
				{
					title: "Bread and tomato",
					text: "Medium manzanilla or hojiblanca: adds freshness without covering."
				},
				{
					title: "Green salad",
					text: "Delicate arbequina raw; an intense oil turns it bitter."
				},
				{
					title: "White fish or gentle grill",
					text: "Empeltre or blanqueta: accompanies without imposing."
				},
				{
					title: "Artichoke or bitter greens",
					text: "Green hojiblanca for affinity; the “enemy” myth does not hold."
				},
				{
					title: "Stew, lentils or grill",
					text: "Picual or cornicabra: hold weight and add clean pungency."
				},
				{
					title: "Aged or blue cheese",
					text: "Intense picudo or cornicabra: meets it as an equal."
				}
			]
		},
		platos: {
			eyebrow: "Spain in 12 bites",
			title: "Named dishes and their oil",
			intro: "The method applied to cooking from here. Indicative: your harvest, your kitchen and your taste rule.",
			items: [
				{
					title: "Gazpacho and salmorejo",
					text: "Delicate arbequina underneath + a green picual drizzle: softness that never turns bitter, lifted by tomato."
				},
				{
					title: "Potato omelette",
					text: "Arbequina or blanqueta: a gentle dish that intense oil covers and embitters."
				},
				{
					title: "Valencian paella",
					text: "Medium picual or manzanilla: pungency that cuts the socarrat fat without covering saffron."
				},
				{
					title: "Galician octopus",
					text: "Medium hojiblanca for affinity with pimentón; an intense oil would fight it."
				},
				{
					title: "Madrid stew",
					text: "Intense picual: fat and shin ask for cutting contrast; delicate disappears."
				},
				{
					title: "Asturian fabada",
					text: "Cornicabra or intense picual: earthy beans and pork cuts need backbone."
				},
				{
					title: "Pil-pil cod",
					text: "Gentle empeltre or blanqueta: the emulsion rules, and intense oil would break it in the mouth."
				},
				{
					title: "Roast suckling pig",
					text: "Early picual: fatty crackling asking for cleansing pungency, like pork belly."
				},
				{
					title: "Ibérico ham",
					text: "Manzanilla or arbequina: noble fat already perfect — accompany, don't compete."
				},
				{
					title: "Aged Manchego",
					text: "Intense picudo or cornicabra: meets it as an equal."
				},
				{
					title: "Escalivada with romesco",
					text: "Arbequina for affinity: romesco already brings nuts, and green notes join without fighting."
				},
				{
					title: "Oxtail stew",
					text: "Intense cornicabra: deep, silky stew that stands — and asks for — character."
				}
			],
			callout: "Same dish, two oils, bread in between: check it yourself."
		},
		faqTitle: "Frequently asked questions",
		faq: [
			{
				q: "Is the best pairing oil the priciest or most awarded?",
				a: "No. A fresh delicate oil shines more on fish than an awarded intense oil that covers it. Awards speak of quality in a category, not of fitting everything."
			},
			{
				q: "Does a spicy dish ask for a mild oil?",
				a: "Usually yes: if the dish already stings (chilli, pepper), an intense oil adds fire. A delicate or medium oil sits better there."
			},
			{
				q: "Can I cook with an intense extra virgin?",
				a: "Yes, but heat takes away aroma and pungency. For long stews a medium oil does the job; save the intense fresh oil to finish the dish raw."
			},
			{
				q: "Are there enemy dishes for EVOO?",
				a: "As with wine: artichoke, egg or vinegar were called impossible and pair well if you tune intensity. Try small before ruling out."
			},
			{
				q: "Does green mean better for pairing?",
				a: "Green means more intense (more bitter and pungent). Better for hearty dishes; worse for delicate ones. Fruit ripeness and dish taste go hand in hand."
			},
			{
				q: "Does this guide copy the book?",
				a: "No. It borrows its ideas (compare, weight and intensity, affinity and contrast, person first) and rewrites them for oil with variety examples. For wine detail, we point you to the book."
			}
		],
		ctaTitle: "Keep tasting",
		ctaText:
			"Pairing is trained at home and celebrated outside. Check varieties to pick your side and join a gathering to compare three oils live.",
		ctaPremios: "Explore the awards guide",
		ctaVariedades: "See olive varieties",
		ctaEncuentros: "See gatherings",
		methodEyebrow: "Method and sources",
		methodTitle: "How this guide was made",
		methodItems: [
			"Original plain-language synthesis: it does not reproduce sentences from the book, only adapts its ideas to oil.",
			"Book framework: compare to decide, relativise by person and moment, hierarchy of weight and taste, affinity and contrast, and dish intensity as the limit.",
			"Delicate / medium / intense as a general guide; each harvest and mill shifts the profile within a variety.",
			"Variety examples from your indicative profiles (secondary source) and stability as a character hint, not a tasting note.",
			"This page is independent and does not replace a professional tasting."
		],
		sourcesTitle: "Essential bibliography",
		sourceBook:
			"Centelles, F. (2016). ¿Qué vino con este pato? Planeta Gastro.",
		sourceNote:
			"An original AOVE & Co guide. For theories, authors and wine pairings, check the book at your library.",
		updated: "Last updated",
		breadcrumbHome: "Home",
		breadcrumbHistorias: "Publications",
		breadcrumbCurrent: "Pairing by variety"
	}
};
