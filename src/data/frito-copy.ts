import type { Lang } from "../i18n/config";

export interface FritoCopy {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	badge: string;
	h1Lead: string;
	h1Highlight: string;
	lead: string;
	heroNote: string;
	intro: string[];
	humo: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		p3: string;
		callout: string;
	};
	sarten: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	cual: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	practica: {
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

export const fritoCopy: Record<Lang, FritoCopy> = {
	es: {
		metaTitle: "Freír con AOVE sin miedo | AOVE & Co",
		metaDescription:
			"El punto de humo no manda: datos abiertos sobre virgen extra en fritura, qué aceite usar para cada fritura y cómo reutilizarlo bien.",
		eyebrow: "Publicaciones · Guía",
		badge: "Guía divulgativa · Con datos abiertos",
		h1Lead: "Freír con AOVE,",
		h1Highlight: "sin miedo.",
		lead: "Dicen que el virgen extra no vale para freír porque humea antes. Los datos abiertos dicen otra cosa: humea antes y aun así se degrada menos. Esta guía traduce el laboratorio a tu sartén, con enlaces a los estudios.",
		heroNote:
			"Contenido divulgativo original de AOVE & Co. Resume estudios de acceso abierto citados al final, sin reproducir sus textos.",
		intro: [
			"El mito nace de confundir humo con daño. El humo avisa de que la grasa se descompone en superficie; el daño real se mide en compuestos polares y productos de oxidación. Y ahí el virgen extra sale sorprendentemente bien parado.",
			"La otra mitad de la verdad: el calor se come los fenoles con el tiempo. Por eso freír con virgen extra es seguro, pero no siempre es la opción más lista. Aquí va cuándo sí, cuándo no y con cuál."
		],
		humo: {
			eyebrow: "01 · El mito",
			title: "El humo no manda",
			p1: "Un laboratorio acreditado calentó 10 aceites de súper hasta 240 ºC y mantuvo otros a 180 ºC durante 6 horas, midiendo de todo (De Alzaa, Guillaume y Ravetti, 2018). El virgen extra generó los niveles más bajos de compuestos polares: 8,5 %, frente al 15,6 % del girasol o el 22,4 % de la canola. El coco quedó cerca (9,3 %).",
			p2: "Y la conclusión que desmonta el mito: el punto de humo correlacionó al revés —a más humo inicial, más polares al final—. Lo que predice el comportamiento son la estabilidad oxidativa, el nivel de poliinsaturadas y los índices K232/K270. Un trabajo de 2025 confirma que el punto de humo es una medida subjetiva y poco fiable como criterio.",
			p3: "Matiz honesto: el ensayo calentó aceite solo, sin comida (el vapor del alimento cambia la hidrólisis), y lo financió el mayor productor australiano. Aun así, el método es ISO17025 y los números son los que son.",
			callout: "Humea antes y se degrada menos: el humo no es el marcador."
		},
		sarten: {
			eyebrow: "02 · Lo que pasa",
			title: "Qué le hace la sartén al virgen extra",
			p1: "La gran revisión de Santos y su equipo (Oporto, 2013) reunió lo publicado hasta entonces: el virgen rinde igual o mejor que los refinados de semilla en fritura, también prolongada, por su equilibrio entre oleico y antioxidantes. Pero avisa de lo importante: los fenoles se pierden poco a poco con el calor.",
			p2: "Consecuencia práctica, sin trampas:",
			items: [
				{
					title: "Calentón corto: vía libre",
					text: "Plancha, salteado, huevo, tostada a la sartén: el virgen extra aguanta de sobra y aporta sabor. Aquí el intenso luce."
				},
				{
					title: "Fritura larga: piensa en euros",
					text: "Si fríes mucho rato, los fenoles se van igualando con los de grados más bajos. La revisión lo dice claro: sale a cuenta un grado menor y reponer a menudo."
				},
				{
					title: "Tiempo mínimo, siempre",
					text: "Para conservar bioactivos, calienta lo justo: 170–180 ºC, piezas secas, tanda sin amontonar y fuera en cuanto dore."
				}
			],
			callout: "Seguro siempre; listo siempre que elijas el grado según el rato."
		},
		cual: {
			eyebrow: "03 · Elige",
			title: "Qué aceite para cada fritura",
			p1: "Conecta esto con tu escala delicado / medio / intenso y con tus datos de estabilidad (un Picual de 115 h Rancimat no juega en la misma liga que una Arbequina de 38 h):",
			p2: "Regla de bolsillo: cuanto más rato a fuego, más neutro y estable; el carácter, en crudo al final.",
			items: [
				{
					title: "Intenso (Picual, Cornicabra)",
					text: "Plancha, brasa suave y salteados cortos donde el picor suma. Para freír a diario, mejor su versión media o el acabado en crudo."
				},
				{
					title: "Medio (Hojiblanca, Manzanilla)",
					text: "El comodín de la sartén diaria: estable, sin imponer. Tortilla, verdura, rebozado de primero."
				},
				{
					title: "Suave / refinado",
					text: "Fritura larga y neutra (patatas para muchos, croquetas en tanda): aguanta, no tapa y cuesta menos. Su papel es este."
				},
				{
					title: "Reutilizar, con cabeza",
					text: "Filtra en caliente suave, guarda en oscuro y fresco, no mezcles tandas viejas con nuevas. En hostelería el límite de referencia son 25 % de compuestos polares: en casa, si huele rancio o espumea, fuera."
				}
			],
			callout: "El intenso para lucir; el medio para el día a día; el suave para la gran fritura."
		},
		practica: {
			eyebrow: "Cómo hacerlo",
			title: "Tu fritura en 5 pasos",
			intro: "El método corto que resume los estudios:",
			steps: [
				{
					title: "170–180 ºC",
					text: "Temperatura de fritura, no más. Si sale humo continuo, baja el fuego: no es drama, es aviso."
				},
				{
					title: "Seco y sin masa",
					text: "Seca el producto y no amontones: el agua baja la temperatura y alarga el rato. Peor fritura, más degradación."
				},
				{
					title: "Tanda justa",
					text: "Poco aceite muchas veces es peor que el suficiente una vez. Cubre bien y saca en cuanto dore."
				},
				{
					title: "Filtra y guarda",
					text: "Cuela los restos, deja enfriar tapado y guarda en oscuro y fresco. Nunca junto al fuego."
				},
				{
					title: "Huele antes de reusar",
					text: "Rancio, espuma o color muy oscuro: a reciclar. El aceite no avisa dos veces."
				}
			],
			callout: "Temperatura justa, tanda justa y nariz atenta."
		},
		faqTitle: "Preguntas frecuentes",
		faq: [
			{
				q: "Si humea antes, ¿no es peor para la salud?",
				a: "No necesariamente. En el ensayo de 2018 el virgen extra humeó antes que varios refinados y aun así produjo menos compuestos polares. El humo avisa; los polares miden el daño."
			},
			{
				q: "¿Pierde lo saludable al calentarse?",
				a: "Los fenoles caen con el tiempo de calor, así que un frito largo ya no es el aceite de la declaración de polifenoles. La grasa oleica, en cambio, sigue siendo estable. Por eso: intenso en crudo, medio para diario."
			},
			{
				q: "¿Cuántas veces puedo reutilizarlo?",
				a: "Depende de qué frías y cómo. Filtra, guarda en oscuro y fíate de la nariz: rancio o espuma, fuera. En hostelería el límite de referencia son 25 % de compuestos polares."
			},
			{
				q: "¿Y la freidora de aire?",
				a: "Calienta con menos aceite, así que degradas menos por tanda. El consejo no cambia: medio para cocinar, intenso en crudo al terminar si quieres carácter."
			},
			{
				q: "¿Puedo mezclar aceites en la freidora?",
				a: "Mejor no: mezclas estabilidades y pierdes la cuenta de usos. Un solo aceite por tanda, y anota cuántas lleva."
			},
			{
				q: "¿De dónde salen estos datos?",
				a: "De estudios de acceso abierto enlazados en la bibliografía: De Alzaa et al. 2018 (PDF libre), la revisión de Santos et al. 2013 y el trabajo de 2025 sobre el punto de humo. Los resumimos con palabras propias."
			}
		],
		ctaTitle: "Sigue probando",
		ctaText:
			"La teoría se comprueba en sartén. Mira variedades para elegir tu bando y pásate por un encuentro para catar intensos y medios lado a lado.",
		ctaPremios: "Explorar la guía de premios",
		ctaVariedades: "Ver variedades de aceituna",
		ctaEncuentros: "Ver encuentros",
		methodEyebrow: "Método y fuentes",
		methodTitle: "Cómo se ha hecho esta guía",
		methodItems: [
			"Síntesis divulgativa original: resume estudios abiertos con palabras propias, sin reproducir sus textos ni sus tablas.",
			"Dato central: De Alzaa, Guillaume y Ravetti (2018), laboratorio acreditado ISO17025, 10 aceites, 180 ºC/6 h y rampa hasta 240 ºC; financiado por Boundary Bend, declarado en el propio artículo.",
			"Contexto: revisión de Santos et al. (Food Research International, 2013) y trabajo sobre punto de humo en Foods (2025); temperaturas y tiempos de fritura doméstica estándar.",
			"Estabilidad varietal con tus datos orientativos Rancimat; límite de polares del 25 % como referencia de hostelería española.",
			"Página independiente, sin patrocinio de ninguna marca."
		],
		sourcesTitle: "Bibliografía esencial",
		sourceBook:
			"De Alzaa, F., Guillaume, C. & Ravetti, L. (2018). Acta Sci. Nutr. Health (PDF abierto); Santos, C. et al. (2013). Food Res. Int. 54; Foods (2025), punto de humo; Moreno Vega & López Gálvez (2017), cap. de batido y temperatura.",
		sourceNote:
			"Guía original de AOVE & Co. Los enlaces a los PDF abiertos están en el texto de la guía y en las notas del método.",
		updated: "Última actualización",
		breadcrumbHome: "Inicio",
		breadcrumbHistorias: "Publicaciones",
		breadcrumbCurrent: "Freír sin miedo"
	},
	en: {
		metaTitle: "Frying with EVOO without fear | AOVE & Co",
		metaDescription:
			"Smoke point doesn't rule: open data on extra virgin in the fryer, which oil for each fry and how to reuse it well.",
		eyebrow: "Publications · Guide",
		badge: "Plain-language guide · With open data",
		h1Lead: "Frying with EVOO,",
		h1Highlight: "without fear.",
		lead: "They say extra virgin is no good for frying because it smokes first. Open data says otherwise: it smokes first and still degrades less. This guide translates the lab to your pan, with links to the studies.",
		heroNote:
			"An original AOVE & Co explainer. It summarises open-access studies quoted below, without reproducing their texts.",
		intro: [
			"The myth confuses smoke with harm. Smoke warns that fat is breaking down at the surface; real harm is measured in polar compounds and oxidation products. And there, extra virgin comes out surprisingly well.",
			"The other half of the truth: heat eats phenols over time. So frying with extra virgin is safe, but not always the smartest option. Here's when yes, when no, and with which one."
		],
		humo: {
			eyebrow: "01 · The myth",
			title: "Smoke doesn't rule",
			p1: "An accredited lab heated 10 supermarket oils to 240 ºC and held others at 180 ºC for 6 hours, measuring everything (De Alzaa, Guillaume & Ravetti, 2018). Extra virgin produced the lowest polar compounds: 8.5%, versus 15.6% for sunflower or 22.4% for canola. Coconut came close (9.3%).",
			p2: "And the myth-busting conclusion: smoke point correlated the wrong way — higher initial smoke, more polars at the end. What predicts behaviour is oxidative stability, polyunsaturated level and K232/K270 indices. A 2025 paper confirms smoke point is a subjective, unreliable criterion.",
			p3: "Honest nuance: the trial heated oil alone, with no food (food steam changes hydrolysis), and was funded by Australia's largest producer. Still, the method is ISO17025 and the numbers are what they are.",
			callout: "Smokes first and degrades less: smoke is not the marker."
		},
		sarten: {
			eyebrow: "02 · What happens",
			title: "What the pan does to extra virgin",
			p1: "The big review by Santos' team (Porto, 2013) gathered everything published: virgin performs equal or better than refined seed oils in frying, even prolonged frying, thanks to its oleic–antioxidant balance. But it warns what matters: phenols fade little by little with heat.",
			p2: "Practical consequence, no tricks:",
			items: [
				{
					title: "Short hot blast: green light",
					text: "Griddle, stir-fry, eggs, pan toast: extra virgin handles it easily and adds flavour. Intense oils shine here."
				},
				{
					title: "Long fry: think in euros",
					text: "With long frying, phenols level down towards lower grades. The review says it plainly: a lower grade plus frequent top-ups pays off."
				},
				{
					title: "Minimum time, always",
					text: "To keep bioactives, heat just enough: 170–180 ºC, dry pieces, uncrowded pan, out as soon as golden."
				}
			],
			callout: "Safe always; smart whenever you match grade to time."
		},
		cual: {
			eyebrow: "03 · Choose",
			title: "Which oil for each fry",
			p1: "Connect this to your delicate / medium / intense scale and your stability data (a 115 h Rancimat Picual is not in the same league as a 38 h Arbequina):",
			p2: "Pocket rule: the longer over fire, the more neutral and stable; character goes raw at the end.",
			items: [
				{
					title: "Intense (Picual, Cornicabra)",
					text: "Griddle, gentle grill and short sautés where pungency adds. For daily frying, prefer its medium version or a raw finish."
				},
				{
					title: "Medium (Hojiblanca, Manzanilla)",
					text: "The daily-pan all-rounder: stable, never bossy. Omelette, greens, first-batch batters."
				},
				{
					title: "Mild / refined",
					text: "Long neutral frying (potatoes for many, batch croquettes): holds up, never covers, costs less. This is its job."
				},
				{
					title: "Reusing, with sense",
					text: "Filter gently while warm, store dark and cool, never mix old batches with new. In hospitality the reference limit is 25% polar compounds: at home, if it smells rancid or foams, out."
				}
			],
			callout: "Intense to show off; medium for every day; mild for the big fry."
		},
		practica: {
			eyebrow: "How to do it",
			title: "Your fry in 5 steps",
			intro: "The short method the studies boil down to:",
			steps: [
				{
					title: "170–180 ºC",
					text: "Frying temperature, no more. Continuous smoke means turn it down: not drama, just a warning."
				},
				{
					title: "Dry and uncrowded",
					text: "Dry the food and don't pile up: water drops the temperature and stretches the time. Worse fry, more degradation."
				},
				{
					title: "Right batch",
					text: "Too little oil many times is worse than enough oil once. Cover well and lift as soon as golden."
				},
				{
					title: "Filter and store",
					text: "Strain the bits, cool covered, store dark and cool. Never next to the hob."
				},
				{
					title: "Smell before reusing",
					text: "Rancid, foamy or very dark: recycle it. Oil never warns twice."
				}
			],
			callout: "Right temperature, right batch, watchful nose."
		},
		faqTitle: "Frequently asked questions",
		faq: [
			{
				q: "If it smokes first, isn't it worse for health?",
				a: "Not necessarily. In the 2018 trial extra virgin smoked before several refined oils and still produced fewer polar compounds. Smoke warns; polars measure harm."
			},
			{
				q: "Does it lose the healthy part when heated?",
				a: "Phenols fall with heating time, so a long fry is no longer the polyphenol-claim oil. Oleic fat, though, stays stable. Hence: intense raw, medium for daily cooking."
			},
			{
				q: "How many times can I reuse it?",
				a: "Depends what you fry and how. Filter, store dark and trust your nose: rancid or foamy means out. In hospitality the reference limit is 25% polar compounds."
			},
			{
				q: "What about the air fryer?",
				a: "Less oil heated, so less degraded per batch. Advice stands: medium for cooking, intense raw at the end if you want character."
			},
			{
				q: "Can I mix oils in the fryer?",
				a: "Better not: you mix stabilities and lose count of uses. One oil per batch, and note how many it has done."
			},
			{
				q: "Where do these data come from?",
				a: "From open-access studies linked in the bibliography: De Alzaa et al. 2018 (free PDF), the Santos et al. 2013 review and the 2025 smoke-point paper. We summarise them in our own words."
			}
		],
		ctaTitle: "Keep tasting",
		ctaText:
			"Theory proves itself in the pan. See varieties to pick your side and join a gathering to taste intense and medium side by side.",
		ctaPremios: "Explore the awards guide",
		ctaVariedades: "See olive varieties",
		ctaEncuentros: "See gatherings",
		methodEyebrow: "Method and sources",
		methodTitle: "How this guide was made",
		methodItems: [
			"Original plain-language synthesis: it summarises open studies in our own words, reproducing neither texts nor tables.",
			"Core datum: De Alzaa, Guillaume & Ravetti (2018), ISO17025 lab, 10 oils, 180 ºC/6 h and ramp to 240 ºC; funded by Boundary Bend, as declared in the paper.",
			"Context: Santos et al. review (Food Research International, 2013) and the Foods (2025) smoke-point paper; standard home-frying times and temperatures.",
			"Varietal stability from your indicative Rancimat data; 25% polars as the Spanish hospitality reference.",
			"An independent page, sponsored by no brand."
		],
		sourcesTitle: "Essential bibliography",
		sourceBook:
			"De Alzaa, F., Guillaume, C. & Ravetti, L. (2018). Acta Sci. Nutr. Health (open PDF); Santos, C. et al. (2013). Food Res. Int. 54; Foods (2025), smoke point; Moreno Vega & López Gálvez (2017), malaxing and temperature chapter.",
		sourceNote:
			"An original AOVE & Co guide. Links to the open PDFs sit in the guide text and method notes.",
		updated: "Last updated",
		breadcrumbHome: "Home",
		breadcrumbHistorias: "Publications",
		breadcrumbCurrent: "Frying without fear"
	}
};
