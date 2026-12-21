import type { Lang } from "../i18n/config";
import type {
	PresenciaId,
	PrepId,
	RatoId,
	SaborId
} from "./maridaje-asistente";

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
	miniCata: {
		eyebrow: string;
		title: string;
		intro: string;
		steps: { title: string; text: string }[];
		callout: string;
	};
	preparacion: {
		eyebrow: string;
		title: string;
		intro: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	buscador: {
		eyebrow: string;
		title: string;
		intro: string;
		searchLabel: string;
		searchPlaceholder: string;
		allGroups: string;
		profileLabel: string;
		frutado: string;
		amargo: string;
		picante: string;
		levels: Record<string, string>;
		noResults: string;
		reset: string;
		countOf: string;
		dishes: string;
		note: string;
		profilesTitle: string;
		profilesIntro: string;
		typicalVar: string;
		aromas: string;
		callout: string;
	};
	asistente: {
		modeLabel: string;
		tabs: { buscar: string; guiar: string };
		stepLabel: string;
		stepOf: string;
		back: string;
		restart: string;
		bandas: Record<"delicado" | "medio" | "intenso", string>;
		questions: {
			prep: {
				title: string;
				options: Record<PrepId, { title: string; hint: string }>;
			};
			sabor: {
				title: string;
				options: Record<SaborId, { title: string; hint: string }>;
			};
			presencia: {
				title: string;
				options: Record<PresenciaId, { title: string; hint: string }>;
			};
			rato: {
				title: string;
				options: Record<RatoId, { title: string; hint: string }>;
			};
		};
		motivos: {
			prep: Record<PrepId, string>;
			sabor: Record<SaborId, string>;
		};
		result: {
			heading: string;
			fryHeading: string;
			fryFinish: string;
			why: string;
			how: string;
			also: string;
			softer: string;
			stronger: string;
			examples: string;
			exampleAction: string;
			note: string;
			fryNote: string;
			fryLink: string;
			profilesLink: string;
		};
	};
	platos: {
		eyebrow: string;
		title: string;
		intro: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	atrevidos: {
		eyebrow: string;
		title: string;
		intro: string;
		grupos: { titulo: string; items: { title: string; text: string }[] }[];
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
		metaTitle: "Maridar AOVE por variedad: busca tu plato | AOVE & Co",
		metaDescription:
			"Guía práctica de maridaje de AOVE: responde tres preguntas o busca tu plato y descubre si pide un aceite suave, medio o intenso, con el porqué y variedades típicas de cada perfil.",
		eyebrow: "Publicaciones · Cata y cocina",
		badge: "Cata y cocina · Busca tu plato",
		h1Lead: "Maridar con AOVE,",
		h1Highlight: "sin mito.",
		lead: "No hay un aceite perfecto para cada plato. Hay acuerdos mejores o peores según el peso del plato y lo que manda en boca. Esta guía se recorre en una sola dirección: tres preguntas para pesar el plato, tres bandas de intensidad para elegir el aceite y dos formas de encontrar el tuyo —un asistente de tres preguntas y un buscador con 35 platos ya cruzados, con el porqué de cada cruce en palabras llanas—.",
		heroNote:
			"Guía divulgativa original de AOVE & Co, contrastada con la bibliografía citada al final. No reproduce textos ajenos.",
		intro: [
			"El aceite no es vino: no limpia la boca con acidez ni tanino, porque él es la grasa. Envuelve, suma picor y amargor, y se pierde con el calor fuerte. Por eso maridar con AOVE no va de “limpiar”, va de pesar: encontrar el aceite que acompaña sin tapar el plato.",
			"Toda la guía cuelga de una regla: plato ligero, aceite delicado; plato contundente, aceite intenso; y en el medio, la preparación decide. Tres preguntas para pesar el plato, tres bandas para elegir el aceite, un buscador para tu plato de hoy y doce platos de aquí con su aceite. Y cuando fallas, no pasa nada: el pan hace de goma de borrar, como recordaba el sumiller de elBulli."
		],
		preguntas: {
			eyebrow: "01 · Método",
			title: "Tres preguntas antes de abrir la botella",
			p1: "Antes de tocar la estantería, responde esto en voz alta, en este orden. Los sumilleres puntúan primero el plato y después buscan la bebida que encaje.",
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
					title: "¿Afinidad o contraste?",
					text: "La afinidad suma lo parecido: verde con verde, alcachofa con aceite de hierba. El contraste opone: picor que corta la grasa de un torrezno. Afinidad es la vía segura; contraste, la memorable. Una sola por plato: si dudas, afinidad."
				}
			],
			callout: "Peso, gusto que manda y un solo puente. Todo lo que sigue es este método aplicado."
		},
		intensidad: {
			eyebrow: "02 · Intensidad",
			title: "Delicado, medio o intenso: la respuesta al peso",
			p1: "Piensa en frutado, amargor y picor juntos —y en la astringencia, esa sequedad leve que en los delicados casi no aparece—. Un delicado acaricia; un intenso deja huella en garganta. La cosecha y el verde del fruto mueven mucho la aguja dentro de la misma variedad.",
			p2: "Los ejemplos son orientativos: la misma variedad cambia con la cosecha y la almazara. Huele la botella antes de decidir; el aroma ya dice el perfil.",
			items: [
				{
					title: "Delicado",
					text: "Arbequina, Blanqueta o Villalonga típicas: amargor y picor suaves, muy frutado dulce. Huele a fruto seco, almendra y manzana verde. Para pescado blanco, verdura suave, mahonesa, repostería con aceite y desayunos."
				},
				{
					title: "Medio",
					text: "Hojiblanca, Manzanilla Cacereña o Empeltre típicas: equilibrio entre verde y dulce, picor presente sin mandar. Huele a hierba cortada y hoja de tomatera. El comodín diario: ensaladas, tomate, legumbre suave, pasta."
				},
				{
					title: "Intenso",
					text: "Picual, Cornicabra o Picudo típicos: amargo y picante marcados, muy estables. Huele a hoja verde intensa, con matices que van de la alcachofa al fruto rojo. Para platos que aguantan: brasa, guiso, alcachofa, queso curado, tostada que pide carácter."
				}
			],
			callout: "Plato ligero, aceite delicado. Plato potente, aceite intenso. Lo de en medio, casi todo lo perdona."
		},
		miniCata: {
			eyebrow: "Para acabarlo de aprender",
			title: "Mismo plato, dos aceites: la prueba que lo enseña todo",
			intro: "Comparar enseña más que leer. Hazlo una vez y el método se te queda para siempre:",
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
			callout: "Sin prueba A/B no hay maridaje: solo costumbre."
		},
		preparacion: {
			eyebrow: "03 · El matiz",
			title: "La preparación manda tanto como el plato",
			intro:
				"El mismo ingrediente cambia de aceite según cómo lo cocines. Cuatro reglas cortas que ordenan casi todos los cruces del buscador:",
			items: [
				{
					title: "Plancha sencilla, amargor bajo",
					text: "Pescado blanco, ave o vacuno a la plancha con sal: busca un ligero o medio amable de hierba cortada o tomatera, y evita los aceites de amargor alto, que se imponen y achicharran el sabor fino. La misma pieza en cazuela ya admite —y pide— un intenso redondo."
				},
				{
					title: "A la cazuela, manda el condimento",
					text: "Un estofado poco especiado se queda en un medio amable; a medida que sumas salsa, especias y guarnición, sube al intenso redondo. No es el ingrediente: es lo que lo acompaña."
				},
				{
					title: "Caza y carnes profundas: equilibrio o bajar",
					text: "En caza y piezas de sabor hondo, el aceite debe tener el amargor equilibrado para suavizar la textura y realzar los aromas sin tapar la carne. Si notas que el amargo manda sobre la pieza, baja sin dudar a un ligero."
				},
				{
					title: "Frío que no debe dominar (con excepciones)",
					text: "Ensaladilla, ensaladas de patata, arroz o pasta frías y legumbre hervida en frío piden un delicado que no domine el plato. Las excepciones también tienen nombre: tomate con cebolla, berros y alioli aguantan —y piden— un chorro intenso y fresco."
				}
			],
			callout: "Primero la preparación —plancha, cazuela, crudo—, luego el ingrediente. Ahí se decide el aceite."
		},
		buscador: {
			eyebrow: "04 · Asistente de maridaje",
			title: "¿Qué aceite le va a tu plato?",
			intro:
				"Dos formas de llegar. Escribe tu plato o ingrediente y mira qué perfiles le van, o responde tres preguntas y te digo qué aceite pide. Orientación de cocina y de acabado en crudo, no leyes.",
			searchLabel: "Busca un plato",
			searchPlaceholder: "Prueba: alcachofa, paella, risotto…",
			allGroups: "Todos los grupos",
			profileLabel: "Le va bien",
			frutado: "Frutado",
			amargo: "Amargo",
			picante: "Picante",
			levels: { "0": "nulo", "1": "bajo", "2": "medio", "3": "alto" },
			noResults: "Sin resultados con ese término. Prueba con otro plato o limpia el filtro.",
			reset: "Limpiar",
			countOf: "de",
			dishes: "platos",
			note: "Si un plato admite dos o tres perfiles, no es indecisión: el aceite de cocina y el del acabado pueden ser distintos, o la preparación cambia el cruce. Cocina con el más amable de la lista y termina, si quieres, con el intenso.",
			profilesTitle: "Los seis perfiles, en tres bandas",
			profilesIntro:
				"El asistente y el buscador trabajan con seis perfiles según frutado, amargo y picante. Se leen en tres bandas: suave + ligero = delicado; medio amable + medio con carácter = medio; intenso redondo + intenso picante = intenso. La cosecha mueve cada variedad dentro de su banda, y el aroma de la botella te adelanta el perfil antes de catarlo.",
			typicalVar: "Variedades típicas",
			aromas: "Huele a",
			callout: "Busca el plato que vas a cocinar hoy. Empieza por ahí, no por la estantería."
		},
		asistente: {
			modeLabel: "Cómo quieres elegir el aceite",
			tabs: { buscar: "Busco un plato", guiar: "Guíame en 3 preguntas" },
			stepLabel: "Paso",
			stepOf: "de 3",
			back: "Atrás",
			restart: "Volver a empezar",
			bandas: { delicado: "Delicado", medio: "Medio", intenso: "Intenso" },
			questions: {
				prep: {
					title: "¿Cómo lo preparas?",
					options: {
						crudo: {
							title: "En crudo o aliñado",
							hint: "ensalada, tomate, pan, acabado"
						},
						frio: {
							title: "Frío de nevera",
							hint: "ensaladilla, pasta o arroz fríos, legumbre hervida"
						},
						plancha: {
							title: "Plancha, brasa o salteado corto",
							hint: "cocción sencilla, sin salsa"
						},
						guiso: {
							title: "Guiso, cazuela u horno",
							hint: "con salsa y condimento"
						},
						fritura: {
							title: "Fritura o rebozado",
							hint: "sartén"
						},
						dulce: {
							title: "Dulce o postre",
							hint: "fruta, helado, chocolate, yogur"
						},
						tapa: {
							title: "Queso, tapa o embutido",
							hint: "mesa, picoteo, aliños fuertes"
						}
					}
				},
				sabor: {
					title: "¿Qué manda en boca?",
					options: {
						neutro: { title: "Neutro", hint: "arroz, pasta, patata, pan" },
						dulce: {
							title: "Dulce",
							hint: "calabaza, boniato, miel, cebolla asada"
						},
						acido: { title: "Ácido", hint: "tomate, vinagre, escabeche" },
						amargo: { title: "Amargo", hint: "alcachofa, endibia, cacao" },
						graso: {
							title: "Graso",
							hint: "queso, embutido, fritura, torrezno"
						}
					}
				},
				presencia: {
					title: "¿Cuánto quieres que se note el aceite?",
					options: {
						poco: { title: "Poco", hint: "que acompañe sin más" },
						punto: { title: "En su punto", hint: "lo justo para el plato" },
						mucho: { title: "Mucho", hint: "que tenga carácter" }
					}
				},
				rato: {
					title: "¿Cuánto rato en la sartén?",
					options: {
						larga: {
							title: "Tanda larga o rebozado",
							hint: "patatas, croquetas, buñuelos"
						},
						corto: {
							title: "Salteado corto o plancha",
							hint: "poco rato en la sartén"
						}
					}
				}
			},
			motivos: {
				prep: {
					crudo: "En crudo el aceite se percibe entero: manda el sabor del plato.",
					frio: "En frío de nevera el aceite debe acompañar sin dominar; si el plato lleva tomate o cebolla, trátalo como crudo.",
					plancha:
						"A la plancha, la brasa o el salteado corto manda la cocción sencilla: mejor un aceite que no imponga amargor.",
					guiso:
						"El guiso con salsa y condimento pide cuerpo para sostener el conjunto.",
					fritura:
						"La fritura pide un aceite estable y que no se imponga en la sartén; el carácter, en crudo al final.",
					dulce:
						"En el postre el aceite es la grasa: redondea sin tapar lo dulce.",
					tapa: "El queso, la tapa o el embutido ya traen grasa y sal: el aceite acompaña o corta según lo que pese."
				},
				sabor: {
					neutro:
						"Un sabor neutro deja hablar al plato: mejor un aceite sin estridencias.",
					dulce: "Lo dulce pide un aceite amable, que no amargue.",
					acido:
						"El ácido (tomate, vinagre, escabeche) pide un aceite con cuerpo que aguante.",
					amargo:
						"El amargo se entiende con un aceite verde y con pulso, en la misma dirección.",
					graso: "La grasa pide contraste: un aceite con picor que corte."
				}
			},
			result: {
				heading: "Tu aceite",
				fryHeading: "En la sartén",
				fryFinish: "En crudo, al final",
				why: "Por qué",
				how: "Cómo es",
				also: "También le va",
				softer: "más suave",
				stronger: "más intenso",
				examples: "Platos de la guía con este perfil",
				exampleAction: "Buscar este plato en la lista",
				note: "La variedad orienta, no manda: la cosecha y la almazara mueven el perfil. Huele la botella antes de decidir.",
				fryNote:
					"Para la tanda larga, mejor un aceite medio y estable en la sartén; el carácter, en crudo al final. Si buscas algo muy neutro, un suave o refinado también sirve para freír.",
				fryLink: "Freír sin miedo: qué aceite para cada fritura",
				profilesLink: "Ver los seis perfiles"
			}
		},
		platos: {
			eyebrow: "05 · España en 12 bocados",
			title: "Platos con nombre y su aceite",
			intro: "El método aplicado a la cocina de aquí. Manda tu cosecha, tu casa y tu gusto.",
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
					text: "Para cocinar, medio amable o con carácter; un chorro de cornicabra intensa en crudo al servir, si te gusta el pulso."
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
					text: "Picudo o cornicabra intensa: pulso de igual a igual. El azul, en cambio, se ablanda con un ligero dulce."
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
		atrevidos: {
			eyebrow: "06 · Postres y fronteras",
			title: "Los atrevidos: postres, copas y desayunos",
			intro:
				"El aceite deja de ser un tema de sartén cuando cruza a lo dulce. El método no cambia —peso, gusto que manda, un solo puente—: cambia la frontera. Tres bandas de aceite, tres caminos y quince cruces para sorprender sin montar un plato raro.",
			grupos: [
				{
					titulo: "Verde, amargo y picante: picual temprano o coratina",
					items: [
						{
							title: "Fresas con aceite picante",
							text: "La grasa verde rodea la fruta, la pimienta rosa suma aroma y unas gotas de vinagre afinan la acidez. Un postre de carta que se monta en dos minutos."
						},
						{
							title: "Sandía y queso fresco",
							text: "Plato de verano con contraste muy visual: el picor despierta el agua de la sandía y el feta aporta la sal que el fruto pide."
						},
						{
							title: "Pomelo o naranja sanguina, con sal en escamas",
							text: "Ligero, ácido y de aire muy actual: la fruta cítrica aguanta el amargo del aceite mejor que ninguna dulce."
						},
						{
							title: "Ostras y ceviche con aceite verde",
							text: "El picor del aceite sustituye al limón —y a la guindilla— en buena parte del trabajo. Es un gesto de alta cocina que cualquiera puede probar en casa."
						},
						{
							title: "Alcachofa, espárrago y tomate de temporada",
							text: "El maridaje eco: verde con verde, afinidad pura. Las notas herbáceas del aceite y las del vegetal se refuerzan sin pelearse."
						},
						{
							title: "Gin-tonic o martini «lavado» con aceite",
							text: "Fat washing de verdad: el aceite aporta textura sedosa y un eco herbáceo al cóctel. Técnica real de coctelería, y cada vez más barras la practican y la cuentan."
						}
					]
				},
				{
					titulo: "Maduro, dulce y afrutado: arbequina u hojiblanca madura",
					items: [
						{
							title: "Helado de vainilla con aceite y sal",
							text: "El más fácil y el más fotogénico: se hace en diez segundos y se entiende a la primera. El dulzor del aceite abraza y la sal afina."
						},
						{
							title: "Chocolate negro con aceite y sal",
							text: "Trufas, mousse o ganache con un hilo de aceite. Y la versión retro más potente: la merienda española de pan con aceite y chocolate, puro registro de nostalgia."
						},
						{
							title: "Palomitas con aceite y sal",
							text: "Barato, popular y compartible: el aceite entra en el cine. El maduro dulce sustituye a la mantequilla sin saturar."
						},
						{
							title: "Yogur griego con aceite, miel y frutos secos",
							text: "El desayuno es el momento casi virgen de la categoría: yogur, miel y un chorro de aceite afrutado encima."
						},
						{
							title: "Pancakes o tortitas con aceite en lugar de mantequilla",
							text: "Un guiño a la cultura del brunch: mismo gesto, mejor grasa."
						},
						{
							title: "Manzana o pera asada con aceite, canela y queso",
							text: "Otoño e invierno, a un paso de la repostería tradicional: la fruta asada pide grasa dulce y un punto de sal."
						}
					]
				},
				{
					titulo: "Suave y delicado: presente, sin tapar",
					items: [
						{
							title: "Huevo frito y patatas",
							text: "El clásico casero: un aceite que acompañe sin tapar el huevo ni la patata. Aquí el intenso estorba."
						},
						{
							title: "Pescado crudo, carpaccio y tartar",
							text: "Con el pescado crudo, delicadeza: textura y un frutado que no manda sobre la pieza."
						},
						{
							title: "Burrata, mozzarella y quesos cremosos",
							text: "Quesos de paleta blanca: el aceite suave rodea la nata sin competir con ella."
						}
					]
				}
			],
			callout: "Con lo dulce, el atajo es el contraste: grasa verde que corta el azúcar, o dulzor que abraza. Una cucharada, prueba, ajusta."
		},
		faqTitle: "Preguntas frecuentes",
		faq: [
			{
				q: "¿Por dónde empiezo si no quiero leer mucho?",
				a: "Con las tres bandas: delicado para platos ligeros, intenso para contundentes, medio para el resto. Y con el asistente: escribe tu plato de hoy o responde tres preguntas y mira qué perfil le va y por qué."
			},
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
				a: "Alcachofa, huevo o vinagre se daban por imposibles y combinan bien si ajustas intensidad. Prueba en pequeño antes de descartar."
			},
			{
				q: "¿Verde significa mejor para maridar?",
				a: "Verde significa más intenso (más amargo y picante). Mejor para platos potentes; peor para platos delicados. Madurez del fruto y peso del plato van de la mano."
			},
			{
				q: "¿De verdad el AOVE va con postres?",
				a: "Va, y con historia: pan con aceite y chocolate fue la merienda de media España. La clave es la misma que en lo salado: peso y contraste. Empieza con un maduro dulce sobre helado de vainilla con sal y sube desde ahí; con lo dulce y el picante, la sorpresa es el plato."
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
			"Síntesis divulgativa original de AOVE & Co, escrita en palabras propias; no reproduce textos ajenos.",
			"Marco conceptual del libro de Centelles (2016): comparar para decidir, jerarquía de peso y gusto, afinidad y contraste, y la intensidad del plato como límite.",
			"Asistente de tres preguntas y buscador de 35 platos consolidados por equivalencia y ordenados por peso, gusto que manda y preparación; cada acuerdo lleva su porqué en una frase.",
			"Seis perfiles (frutado, amargo y picante bajos, medios o altos) leídos en tres bandas —delicado, medio, intenso—; cada cosecha y almazara mueve el perfil dentro de la misma variedad.",
			"Variedades citadas como ejemplos orientativos, no como notas de cata de una marca concreta.",
			"Página independiente, sin patrocinio; no sustituye una cata profesional."
		],
		sourcesTitle: "Bibliografía esencial",
		sourceBook:
			"Centelles, F. (2016). ¿Qué vino con este pato? Planeta Gastro.",
		sourceNote:
			"Guía original de AOVE & Co. Para teorías, autores y maridajes de vino en detalle, consulta el libro en tu biblioteca.",
		updated: "Última actualización",
		breadcrumbHome: "Inicio",
		breadcrumbHistorias: "Publicaciones",
		breadcrumbCurrent: "Maridaje por variedad"
	},
	en: {
		metaTitle: "Pairing EVOO by variety: find your dish | AOVE & Co",
		metaDescription:
			"A practical EVOO pairing guide: answer three questions or search your dish and see whether it asks for a soft, medium or intense oil, with the why and typical varieties for each profile.",
		eyebrow: "Publications · Tasting & kitchen",
		badge: "Tasting & kitchen · Find your dish",
		h1Lead: "Pairing EVOO,",
		h1Highlight: "without myths.",
		lead: "There is no perfect oil for every dish. There are better or worse matches depending on the weight of the dish and what leads on the palate. This guide runs in one direction: three questions to weigh the dish, three intensity bands to pick the oil, and two ways to find yours — a three-question assistant and a search tool with 35 dishes already crossed, each crossing's why in plain words.",
		heroNote:
			"An original AOVE & Co explainer, checked against the bibliography quoted below. It reproduces no borrowed texts.",
		intro: [
			"Oil is not wine: it does not clean the palate with acidity or tannin, because it is the fat. It coats, adds bitterness and pungency, and fades with strong heat. So pairing EVOO is not about “cleaning”; it is about weighing: finding the oil that accompanies without covering the dish.",
			"Everything here hangs on one rule: light dish, delicate oil; hearty dish, intense oil; and in between, preparation decides. Three questions to weigh the dish, three bands to pick the oil, a finder for today's dish and twelve dishes from here with their oil. And when you miss, nothing happens: bread works as an eraser, as the elBulli sommelier used to say."
		],
		preguntas: {
			eyebrow: "01 · Method",
			title: "Three questions before opening the bottle",
			p1: "Before touching the shelf, answer this out loud, in this order. Sommeliers score the dish first and only then look for the drink that fits.",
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
					title: "Affinity or contrast?",
					text: "Affinity adds like to like: green with green, artichoke with grassy oil. Contrast opposes: pungency cutting the fat of pork belly. Affinity is the safe road; contrast, the memorable one. One per dish: when in doubt, affinity."
				}
			],
			callout: "Weight, leading taste, one bridge. Everything that follows is this method applied."
		},
		intensidad: {
			eyebrow: "02 · Intensity",
			title: "Delicate, medium or intense: the answer to weight",
			p1: "Think fruitiness, bitterness and pungency together — and astringency, that light dryness that barely appears in delicate oils. A delicate oil caresses; an intense one leaves a mark on the throat. Harvest and green ripeness shift a lot within the same variety.",
			p2: "The examples are indicative: the same variety changes with harvest and mill. Smell the bottle before deciding; the aroma already tells you the profile.",
			items: [
				{
					title: "Delicate",
					text: "Typical Arbequina, Blanqueta or Villalonga: soft bitterness and pungency, sweet fruit. It smells of nuts, almond and green apple. For white fish, mild greens, mayonnaise, oil baking and breakfast."
				},
				{
					title: "Medium",
					text: "Typical Hojiblanca, Manzanilla Cacereña or Empeltre: balance of green and sweet, present but not bossy pungency. It smells of cut grass and tomato leaf. The daily all-rounder: salads, tomato, mild pulses, pasta."
				},
				{
					title: "Intense",
					text: "Typical Picual, Cornicabra or Picudo: marked bitterness and pungency, very stable. It smells of intense green leaf, with nuances from artichoke to red fruit. For dishes that can take it: grill, stew, artichoke, aged cheese, toast with character."
				}
			],
			callout: "Light dish, delicate oil. Hearty dish, intense oil. Everything in between forgives almost anything."
		},
		miniCata: {
			eyebrow: "To finish learning it",
			title: "Same dish, two oils: the test that teaches everything",
			intro: "Comparing teaches more than reading. Do it once and the method stays with you for good:",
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
			callout: "With no A/B test there is no pairing: only habit."
		},
		preparacion: {
			eyebrow: "03 · The nuance",
			title: "Preparation matters as much as the dish",
			intro:
				"The same ingredient changes oil depending on how you cook it. Four short rules that order almost every crossing in the finder:",
			items: [
				{
					title: "Simple grill, low bitterness",
					text: "White fish, poultry or beef grilled with salt: go for a light or gentle-medium oil of cut grass or tomato leaf, and avoid high-bitterness oils, which impose themselves and scorch the fine flavour. The same piece in a casserole already takes — and asks for — a round intense."
				},
				{
					title: "In the casserole, seasoning leads",
					text: "A lightly spiced stew stays with a gentle medium; as you add sauce, spices and garnish, step up to round intense. It is not the ingredient: it is what comes with it."
				},
				{
					title: "Game and deep meats: balance, or step down",
					text: "For game and deep-flavoured cuts, the oil needs balanced bitterness to soften the texture and lift the aromas without covering the meat. If bitterness seems to lead over the piece, step down to a light oil without hesitation."
				},
				{
					title: "Cold food that must not dominate (with exceptions)",
					text: "Ensaladilla, cold potato, rice or pasta salads and boiled pulses served cold ask for a delicate oil that does not dominate the dish. The exceptions also have names: tomato with onion, watercress and alioli stand — and ask for — an intense, fresh drizzle."
				}
			],
			callout: "Preparation first — grill, casserole, raw — then the ingredient. That is where the oil is decided."
		},
		buscador: {
			eyebrow: "04 · Pairing assistant",
			title: "Which oil suits your dish?",
			intro:
				"Two ways in. Type your dish or ingredient and see which profiles suit it, or answer three questions and I will tell you which oil it asks for. Cooking and raw-finishing guidance, not laws.",
			searchLabel: "Search a dish",
			searchPlaceholder: "Try: artichoke, paella, risotto…",
			allGroups: "All groups",
			profileLabel: "Pairs well with",
			frutado: "Fruitiness",
			amargo: "Bitterness",
			picante: "Pungency",
			levels: { "0": "none", "1": "low", "2": "medium", "3": "high" },
			noResults: "No results for that term. Try another dish or clear the filter.",
			reset: "Clear",
			countOf: "of",
			dishes: "dishes",
			note: "If a dish allows two or three profiles, it is not indecision: the cooking oil and the raw finishing oil may differ, or preparation changes the crossing. Cook with the gentlest on the list and finish, if you like, with the intense one.",
			profilesTitle: "The six profiles, in three bands",
			profilesIntro:
				"The assistant and the finder work with six profiles by fruitiness, bitterness and pungency. You read them in three bands: soft + light = delicate; gentle medium + medium with character = medium; round intense + pungent intense = intense. The harvest moves each variety within its band, and the bottle's aroma tells you the profile before you taste it.",
			typicalVar: "Typical varieties",
			aromas: "Smells of",
			callout: "Search for the dish you are cooking today. Start there, not at the shelf."
		},
		asistente: {
			modeLabel: "How do you want to choose the oil",
			tabs: { buscar: "Find a dish", guiar: "Guide me in 3 questions" },
			stepLabel: "Step",
			stepOf: "of 3",
			back: "Back",
			restart: "Start over",
			bandas: { delicado: "Delicate", medio: "Medium", intenso: "Intense" },
			questions: {
				prep: {
					title: "How are you preparing it?",
					options: {
						crudo: {
							title: "Raw or dressed",
							hint: "salad, tomato, bread, finishing"
						},
						frio: {
							title: "Cold from the fridge",
							hint: "ensaladilla, cold pasta or rice, boiled pulses"
						},
						plancha: {
							title: "Grill, sear or quick sauté",
							hint: "simple cooking, no sauce"
						},
						guiso: {
							title: "Stew, casserole or oven",
							hint: "with sauce and seasoning"
						},
						fritura: {
							title: "Frying or batter",
							hint: "pan"
						},
						dulce: {
							title: "Sweet or dessert",
							hint: "fruit, ice cream, chocolate, yoghurt"
						},
						tapa: {
							title: "Cheese, tapas or cured meat",
							hint: "table, nibbles, strong dressings"
						}
					}
				},
				sabor: {
					title: "What leads on the palate?",
					options: {
						neutro: { title: "Neutral", hint: "rice, pasta, potato, bread" },
						dulce: {
							title: "Sweet",
							hint: "pumpkin, sweet potato, honey, roast onion"
						},
						acido: { title: "Acidic", hint: "tomato, vinegar, pickle" },
						amargo: { title: "Bitter", hint: "artichoke, endive, cocoa" },
						graso: {
							title: "Fatty",
							hint: "cheese, cured meat, fried food, pork belly"
						}
					}
				},
				presencia: {
					title: "How much should the oil show?",
					options: {
						poco: { title: "Subtle", hint: "just accompany" },
						punto: { title: "Just right", hint: "enough for the dish" },
						mucho: { title: "Bold", hint: "let it show" }
					}
				},
				rato: {
					title: "How long in the pan?",
					options: {
						larga: {
							title: "Long batch or battered",
							hint: "potatoes, croquettes, fritters"
						},
						corto: {
							title: "Quick sauté or grill",
							hint: "a short time in the pan"
						}
					}
				}
			},
			motivos: {
				prep: {
					crudo: "Raw, the oil is tasted in full: the dish's flavour leads.",
					frio: "Served cold from the fridge, the oil should accompany without dominating; if the dish has tomato or onion, treat it as raw.",
					plancha:
						"Grilled, seared or briefly sautéed, simple cooking leads: better an oil that does not impose bitterness.",
					guiso:
						"A stew with sauce and seasoning asks for body to hold the whole together.",
					fritura:
						"Frying asks for a stable oil that does not impose itself in the pan; character goes on raw at the end.",
					dulce:
						"In dessert, oil is the fat: it rounds things off without covering the sweetness.",
					tapa: "Cheese, tapas or cured meat already bring fat and salt: the oil accompanies or cuts depending on what weighs most."
				},
				sabor: {
					neutro:
						"A neutral flavour lets the dish speak: best an oil without sharp edges.",
					dulce: "Sweet food asks for a gentle oil that does not turn bitter.",
					acido:
						"Acid (tomato, vinegar, pickle) asks for an oil with body to stand up to it.",
					amargo:
						"Bitterness gets on with a green oil with backbone, in the same direction.",
					graso: "Fat asks for contrast: an oil with pungency to cut through it."
				}
			},
			result: {
				heading: "Your oil",
				fryHeading: "In the pan",
				fryFinish: "Raw, to finish",
				why: "Why",
				how: "What it's like",
				also: "Also works",
				softer: "softer",
				stronger: "more intense",
				examples: "Dishes in the guide with this profile",
				exampleAction: "Find this dish in the list",
				note: "Variety guides, it does not rule: harvest and mill shift the profile. Smell the bottle before deciding.",
				fryNote:
					"For a long batch, better a medium, stable oil in the pan; character goes on raw at the end. If you want something very neutral, a mild or refined oil also works for frying.",
				fryLink: "Frying without fear: which oil for each fry",
				profilesLink: "See the six profiles"
			}
		},
		platos: {
			eyebrow: "05 · Spain in 12 bites",
			title: "Named dishes and their oil",
			intro: "The method applied to cooking from here. Your harvest, your kitchen and your taste rule.",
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
					text: "For cooking, gentle medium or with character; a drizzle of intense cornicabra raw at serving, if you like backbone."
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
					text: "Intense picudo or cornicabra: meets it as an equal. Blue cheese, instead, softens with a light sweet oil."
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
		atrevidos: {
			eyebrow: "06 · Desserts and frontiers",
			title: "The daring ones: desserts, glasses and breakfasts",
			intro:
				"Oil stops being a pan thing the moment it crosses into sweet. The method does not change — weight, leading taste, one bridge: what changes is the frontier. Three oil bands, three roads and fifteen crossings to surprise without plating something weird.",
			grupos: [
				{
					titulo: "Green, bitter and pungent: early picual or coratina",
					items: [
						{
							title: "Strawberries with pungent oil",
							text: "Green fat wraps the fruit, pink pepper adds aroma and a few drops of vinegar fine-tune the acidity. A dessert-cart dish built in two minutes."
						},
						{
							title: "Watermelon and fresh cheese",
							text: "A summer plate with striking visual contrast: pungency wakes up the watermelon and feta brings the salt the fruit asks for."
						},
						{
							title: "Grapefruit or blood orange, with flaky salt",
							text: "Light, acidic and very current: citrus stands up to the oil's bitterness better than any sweet fruit."
						},
						{
							title: "Oysters and ceviche with green oil",
							text: "The oil's pungency takes over from lemon — and from chilli — for much of the job. A fine-dining gesture anyone can try at home."
						},
						{
							title: "Artichoke, asparagus and in-season tomato",
							text: "The eco pairing: green with green, pure affinity. The herbaceous notes of oil and vegetable reinforce each other without fighting."
						},
						{
							title: "Gin-and-tonic or oil-washed martini",
							text: "Real fat washing: the oil lends silky texture and a herbaceous echo to the cocktail. A real bar technique, practised and talked about by more and more bars."
						}
					]
				},
				{
					titulo: "Ripe, sweet and fruity: arbequina or ripe hojiblanca",
					items: [
						{
							title: "Vanilla ice cream with oil and salt",
							text: "The easiest and the most photogenic: done in ten seconds and understood at first bite. The oil's sweetness hugs and the salt sharpens."
						},
						{
							title: "Dark chocolate with oil and salt",
							text: "Truffles, mousse or ganache with a thread of oil. And the strongest retro version: the Spanish after-school snack of bread with oil and chocolate, pure nostalgia."
						},
						{
							title: "Popcorn with oil and salt",
							text: "Cheap, popular and shareable: oil enters the cinema. The sweet ripe oil replaces butter without saturating."
						},
						{
							title: "Greek yoghurt with oil, honey and nuts",
							text: "Breakfast is the category's almost-raw moment: yoghurt, honey and a fruity drizzle on top."
						},
						{
							title: "Pancakes with oil instead of butter",
							text: "A nod to brunch culture: same gesture, better fat."
						},
						{
							title: "Roasted apple or pear with oil, cinnamon and cheese",
							text: "Autumn and winter, one step from traditional baking: roasted fruit asks for sweet fat and a pinch of salt."
						}
					]
				},
				{
					titulo: "Soft and delicate: present, never covering",
					items: [
						{
							title: "Fried egg and potatoes",
							text: "The homemade classic: an oil that accompanies without covering egg or potato. Intense oils get in the way here."
						},
						{
							title: "Raw fish, carpaccio and tartare",
							text: "With raw fish, delicacy: texture and a fruitiness that never leads over the fish."
						},
						{
							title: "Burrata, mozzarella and creamy cheeses",
							text: "White-rind cheeses: the soft oil wraps the cream without competing with it."
						}
					]
				}
			],
			callout: "With sweet food, contrast is the shortcut: green fat cutting the sugar, or sweetness hugging it. One spoonful, taste, adjust."
		},
		faqTitle: "Frequently asked questions",
		faq: [
			{
				q: "Where do I start if I don't want to read much?",
				a: "With the three bands: delicate for light dishes, intense for hearty ones, medium for the rest. And with the assistant: type today's dish or answer three questions and see which profile suits it, and why."
			},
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
				a: "Artichoke, egg or vinegar were called impossible and pair well if you tune intensity. Try small before ruling out."
			},
			{
				q: "Does green mean better for pairing?",
				a: "Green means more intense (more bitter and pungent). Better for hearty dishes; worse for delicate ones. Fruit ripeness and dish weight go hand in hand."
			},
			{
				q: "Does EVOO really go with desserts?",
				a: "It does, and with history: bread with oil and chocolate was the after-school snack of half of Spain. The key is the same as with savoury: weight and contrast. Start with a sweet ripe oil over salted vanilla ice cream and climb from there; with sweet and pungent, the surprise is the dish."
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
			"An original plain-language synthesis by AOVE & Co, written in our own words; it reproduces no borrowed texts.",
			"Conceptual framework from Centelles (2016): compare to decide, hierarchy of weight and taste, affinity and contrast, and dish intensity as the limit.",
			"A three-question assistant and a finder of 35 dishes consolidated by equivalence and ordered by weight, leading taste and preparation; every match carries its why in one sentence.",
			"Six profiles (low, medium or high fruitiness, bitterness and pungency) read in three bands —delicate, medium, intense—; each harvest and mill shifts the profile within a variety.",
			"Varieties cited as indicative examples, not as tasting notes for any specific brand.",
			"An independent page, sponsored by no one; it does not replace a professional tasting."
		],
		sourcesTitle: "Essential bibliography",
		sourceBook:
			"Centelles, F. (2016). ¿Qué vino con este pato? Planeta Gastro.",
		sourceNote:
			"An original AOVE & Co guide. For theories, authors and wine pairings in detail, check the book at your library.",
		updated: "Last updated",
		breadcrumbHome: "Home",
		breadcrumbHistorias: "Publications",
		breadcrumbCurrent: "Pairing by variety"
	}
};
