import type { Lang } from "../i18n/config";

export interface SaludCopy {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	badge: string;
	h1Lead: string;
	h1Highlight: string;
	lead: string;
	heroNote: string;
	intro: string[];
	autorizado: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	predimed: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		p3: string;
		callout: string;
	};
	paraguas: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	fenoles: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		items: { title: string; text: string }[];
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

export const saludCopy: Record<Lang, SaludCopy> = {
	es: {
		metaTitle: "AOVE y salud: lo que dice la ciencia | AOVE & Co",
		metaDescription:
			"Qué puede decirse del aceite de oliva virgen extra y la salud con respaldo real: declaraciones autorizadas, PREDIMED sin maquillaje y el papel de los fenoles.",
		eyebrow: "Publicaciones · Guía",
		badge: "Guía divulgativa · Con fuentes",
		h1Lead: "AOVE y salud:",
		h1Highlight: "lo que dice la ciencia.",
		lead: "Del aceite se promete de todo. Esta guía separa lo que tiene declaración autorizada, lo que muestran los grandes estudios y lo que nadie puede prometer de una botella, con las fuentes por delante.",
		heroNote:
			"Contenido divulgativo original de AOVE & Co, inspirado en la bibliografía citada al final. No reproduce ningún texto del libro ni sustituye consejo médico.",
		intro: [
			"Hay más de 15.000 referencias científicas sobre aceite de oliva y salud, más de dos al día solo en el último año. Con tanto ruido, lo fácil es quedarse con el titular y perderse los matices: qué se demostró, en quién, con cuánto y con qué aceite.",
			"La buena noticia es corta: hay poco autorizado, pero es sólido y apunta siempre al mismo sitio: virgen extra con fenoles, cada día, dentro de una dieta de verdad. Lo demás es contexto interesante, no promesa."
		],
		autorizado: {
			eyebrow: "01 · Lo autorizado",
			title: "Lo único que la ley deja decir",
			p1: "En la UE las declaraciones de salud están tasadas (Reglamento 432/2012). Solo valen estas, y solo con su condición. Todo lo demás —aunque tenga estudios detrás— no puede aparecer como promesa de un aceite.",
			p2: "Fíjate en que todas hablan de mantener o proteger, nunca de curar ni prevenir enfermedades. Y un dato que pone esto en valor: pocos alimentos naturales tienen una declaración autorizada con nombre propio. El aceite de oliva es uno de ellos.",
			items: [
				{
					title: "Polifenoles y lípidos",
					text: "“Los polifenoles del aceite de oliva contribuyen a la protección de los lípidos de la sangre frente al daño oxidativo”. Condición: 20 g al día de un aceite con al menos 5 mg de hidroxitirosol y derivados."
				},
				{
					title: "Oleico y colesterol",
					text: "“Sustituir grasas saturadas por insaturadas contribuye a mantener niveles normales de colesterol”. Vale para el oleico del oliva, cambiando mantequilla o palma por AOVE, no sumándolo encima."
				},
				{
					title: "Vitamina E",
					text: "“Contribuye a la protección de las células frente al daño oxidativo”. Los vírgenes la aportan de forma natural."
				},
				{
					title: "Grasas insaturadas",
					text: "El paraguas general del oleico: cambiar saturadas por insaturadas ayuda a mantener el colesterol normal. Es el cambio de grasa lo que cuenta, no el chorro extra."
				}
			],
			callout: "20 g al día (≈2 cucharadas) de un virgen con fenoles: esa es la frase completa."
		},
		predimed: {
			eyebrow: "02 · El gran estudio",
			title: "PREDIMED, sin maquillaje",
			p1: "El PREDIMED fue el mayor ensayo clínico español sobre dieta mediterránea: 7.447 personas de alto riesgo cardiovascular, dieta mediterránea + 1 L semanal de virgen extra (consumo real: ~50 g/día) frente a dieta baja en grasa. Resultado: un 30 % menos de ictus; la mortalidad cardiovascular no llegó a ser significativa salvo en diabéticos.",
			p2: "Y lo que pocos cuentan: se retractó en 2018 por fallos de aleatorización (unas 1.000 personas mal asignadas por convivir en el mismo hogar o pueblo) y se republicó corregido con las mismas conclusiones. Contarlo no debilita el estudio: es justo lo que lo hace creíble.",
			p3: "La lección honesta: demostró efecto de un patrón de dieta en gente de riesgo, no de una botella en gente sana. Quien te venda “previene infartos” con un AOVE está saltando del estudio al lineal.",
			callout: "Patrón mediterráneo + virgen extra, en población de riesgo: eso demostró."
		},
		paraguas: {
			eyebrow: "03 · El conjunto",
			title: "Qué dice la revisión de revisiones",
			p1: "En 2024 se publicó una revisión paraguas (17 revisiones sistemáticas juntas): la foto más completa hasta la fecha. Sus números, siempre como asociaciones, no como garantías:",
			p2: "El propio trabajo avisa: heterogeneidad alta, pocos ensayos clínicos y evidencia “sugerente”. Sirve para orientar, no para prometer.",
			items: [
				{
					title: "Corazón y tensión",
					text: "Riesgo cardiovascular entre un 4 y un 17 % menor; ictus entre un 24 y un 26 % menor; sistólica −2,9 mmHg con virgen rico en fenoles (20–75 ml/día)."
				},
				{
					title: "Diabetes tipo 2",
					text: "~25 g/día vinculados a un 19 % menos de riesgo. Efecto sobre glucosa menos concluyente que el cardiovascular."
				},
				{
					title: "Cáncer",
					text: "Menor riesgo global, sobre todo mama (entre 6 y 52 % según estudios) y tracto gastrointestinal; +25 g/día, 6 % menos de mortalidad por cáncer. Calidad de estudios muy variable."
				},
				{
					title: "Inflamación y oxidación",
					text: "Menor proteína C-reactiva y menos marcadores de oxidación de lípidos y ADN. El mecanismo más repetido en todos los frentes."
				}
			],
			callout: "Asociaciones consistentes, no efectos garantizados de tu botella."
		},
		fenoles: {
			eyebrow: "04 · El matiz que importa",
			title: "Los fenoles mandan (y por eso el temprano)",
			p1: "Casi todo lo protector —LDL menos oxidables, menos inflamación— viaja con los fenoles, y los fenoles viajan con el verde: aceituna en envero, recogida pronto, molturada en horas. Un maduro o un refinado no juegan en esta liga.",
			p2: "Traducción práctica para comprar:",
			items: [
				{
					title: "Verde = candidato",
					text: "Picor y amargor limpios señalan fenoles. Un temprano Picual o Cornicabra es el perfil que cumple la condición de la declaración."
				},
				{
					title: "Frescura = dosis",
					text: "Los fenoles caen con el tiempo y el calor. Cosecha del año, envase oscuro, fresco y oscuro en casa, consumo en 9–12 meses."
				},
				{
					title: "Cantidad realista",
					text: "20 g son dos cucharadas: el aliño de una ensalada grande o la tostada generosa. No hace falta beberlo a morro."
				}
			],
			callout: "Si buscas el argumento de salud, busca verde temprano y frescura."
		},
		limites: {
			eyebrow: "Para no engañarte",
			title: "Lo que no decimos",
			intro: "Tan importante como lo anterior. Desconfía de quien prometa esto con un aceite:",
			tips: [
				{
					title: "No previene infartos por sí solo",
					text: "Lo que protegió en PREDIMED fue un patrón de dieta en gente de riesgo, no una botella."
				},
				{
					title: "No adelgaza",
					text: "Frente a palma, soja o girasol no se asocia a ganar peso, pero tampoco a perderlo. Suma calorías como cualquier grasa."
				},
				{
					title: "No mejora en botella",
					text: "Al contrario que el vino: pierde aromas y fenoles. El verde de hace dos años ya no es el que cumplía la condición."
				},
				{
					title: "El “suave” no cuenta",
					text: "El refinado + virgen pierde los fenoles del virgen extra. Para este argumento, solo vale virgen extra con fenoles."
				},
				{
					title: "No sustituye medicación",
					text: "Si tomas tratamiento para tensión, colesterol o diabetes, el aceite acompaña, no sustituye. Habla con tu médico."
				},
				{
					title: "Sin filtrar, con matiz",
					text: "Más aromático al principio, menos estable después. Si lo eliges, consúmelo rápido."
				}
			],
			callout: "El aceite acompaña una dieta; no es tratamiento de nada."
		},
		faqTitle: "Preguntas frecuentes",
		faq: [
			{
				q: "¿Cuánto aceite tomar para el efecto del que habláis?",
				a: "La condición autorizada son 20 g al día de un virgen con suficientes polifenoles: unas dos cucharadas, por ejemplo en ensalada o tostada."
			},
			{
				q: "¿Vale cualquier virgen extra?",
				a: "Para la declaración de polifenoles, solo los que aportan suficientes fenoles: típicamente verdes tempranos y frescos. Un maduro suave o viejo no la cumple."
			},
			{
				q: "¿El aceite de oliva “suave” del súper vale?",
				a: "Para este argumento, no: es refinado + virgen y pierde los fenoles. Su papel es cocinar neutro, no este."
			},
			{
				q: "¿Basta con tomarlo yo solo, sin dieta mediterránea?",
				a: "Los grandes resultados vienen de un patrón completo (verduras, legumbres, pescado, aceite como grasa principal). El aceite solo es una pieza."
			},
			{
				q: "¿Un caducado hace daño o solo pierde efecto?",
				a: "No hace daño si está bien conservado, pero pierde aromas y fenoles: ya no es el aceite del que habla la evidencia. Mira cosecha, no solo consumo preferente."
			},
			{
				q: "¿Esta guía copia el libro?",
				a: "No. Sintetiza sus ideas y las de los estudios primarios con palabras propias. Para el detalle científico, te remitimos a las fuentes citadas."
			}
		],
		ctaTitle: "Sigue probando",
		ctaText:
			"La salud se juega en la cesta diaria. Mira variedades para elegir bando verde y pásate por un encuentro para catar tempranos en vivo.",
		ctaPremios: "Explorar la guía de premios",
		ctaVariedades: "Ver variedades de aceituna",
		ctaEncuentros: "Ver encuentros",
		methodEyebrow: "Método y fuentes",
		methodTitle: "Cómo se ha hecho esta guía",
		methodItems: [
			"Síntesis divulgativa original: no reproduce frases del libro ni de los estudios, solo explica sus ideas con palabras llanas.",
			"Declaraciones autorizadas según el Reglamento (UE) 432/2012, con sus condiciones de uso (20 g/día, contenido en polifenoles).",
			"Resultados del PREDIMED (Estruch et al., NEJM 2013, republicado 2018) y revisión paraguas de Fraga et al. (2024/25), citados como asociaciones con sus límites.",
			"Esta página informa y no sustituye consejo médico: si tienes tratamiento o dudas, consulta a tu profesional sanitario.",
			"Página independiente, sin patrocinio de ninguna marca."
		],
		sourcesTitle: "Bibliografía esencial",
		sourceBook:
			"Sánchez Perona, J. (2025). El aceite de oliva y la salud. CSIC-Catarata; Estruch, R. et al. (2018). PREDIMED republicado, N. Engl. J. Med.; Fraga, S. et al. (2024/25). Revisión paraguas; EFSA Panel (Reg. UE 432/2012).",
		sourceNote:
			"Guía original de AOVE & Co. Para el detalle científico, consulta las fuentes primarias en tu biblioteca o en PubMed.",
		updated: "Última actualización",
		breadcrumbHome: "Inicio",
		breadcrumbHistorias: "Publicaciones",
		breadcrumbCurrent: "AOVE y salud"
	},
	en: {
		metaTitle: "EVOO and health: what science says | AOVE & Co",
		metaDescription:
			"What can be said about extra virgin olive oil and health with real backing: authorised claims, PREDIMED without makeup and the role of phenols.",
		eyebrow: "Publications · Guide",
		badge: "Plain-language guide · With sources",
		h1Lead: "EVOO and health:",
		h1Highlight: "what science says.",
		lead: "Olive oil gets promised everything. This guide separates what carries an authorised claim, what the big studies show and what no bottle can promise — sources first.",
		heroNote:
			"An original AOVE & Co explainer inspired by the literature quoted below. It does not reproduce any text from the book and does not replace medical advice.",
		intro: [
			"There are 15,000+ scientific references on olive oil and health, more than two a day in the last year alone. With that much noise, it is easy to keep the headline and lose the nuances: what was shown, in whom, with how much and with which oil.",
			"The good news is short: little is authorised, but it is solid and always points to the same place — phenol-rich extra virgin, daily, inside a real diet. The rest is interesting context, not a promise."
		],
		autorizado: {
			eyebrow: "01 · Authorised",
			title: "The only thing the law lets us say",
			p1: "In the EU, health claims are closed-list (Regulation 432/2012). Only these count, each with its condition. Everything else — however many studies sit behind it — cannot appear as an oil's promise.",
			p2: "Note they all speak of maintaining or protecting, never of curing or preventing disease. And some perspective: few natural foods hold an authorised claim in their own name. Olive oil is one of them.",
			items: [
				{
					title: "Polyphenols and lipids",
					text: "“Olive oil polyphenols contribute to the protection of blood lipids from oxidative stress.” Condition: 20 g a day of an oil with at least 5 mg of hydroxytyrosol and derivatives."
				},
				{
					title: "Oleic acid and cholesterol",
					text: "“Replacing saturated fats with unsaturated fats contributes to the maintenance of normal cholesterol.” It works for olive oleic acid when it replaces butter or palm — not when poured on top."
				},
				{
					title: "Vitamin E",
					text: "“Contributes to the protection of cells from oxidative stress.” Virgin oils supply it naturally."
				},
				{
					title: "Unsaturated fats",
					text: "The oleic umbrella: swapping saturated for unsaturated fats helps keep cholesterol normal. It is the fat swap that counts, not the extra drizzle."
				}
			],
			callout: "20 g a day (≈2 tablespoons) of a phenol-rich virgin: that is the full sentence."
		},
		predimed: {
			eyebrow: "02 · The big trial",
			title: "PREDIMED, without makeup",
			p1: "PREDIMED was Spain's largest clinical trial on the Mediterranean diet: 7,447 people at high cardiovascular risk, Mediterranean diet + 1 L a week of extra virgin (real intake: ~50 g/day) versus a low-fat diet. Result: 30% fewer strokes; cardiovascular mortality was not significant except in diabetics.",
			p2: "And what few tell: it was retracted in 2018 over randomisation flaws (about 1,000 people misassigned through shared households or villages) and republished corrected with the same conclusions. Telling it does not weaken the trial — it is exactly what makes it believable.",
			p3: "The honest lesson: it showed a diet pattern effect in at-risk people, not a bottle effect in healthy people. Anyone selling you “prevents heart attacks” with an EVOO is jumping from trial to shelf.",
			callout: "Mediterranean pattern + extra virgin, in at-risk people: that is what it showed."
		},
		paraguas: {
			eyebrow: "03 · The big picture",
			title: "What the review of reviews says",
			p1: "In 2024 an umbrella review landed (17 systematic reviews combined): the fullest picture to date. Its numbers, always as associations, never guarantees:",
			p2: "The paper itself warns: high heterogeneity, few clinical trials, “suggestive” evidence. Good for direction, not for promises.",
			items: [
				{
					title: "Heart and pressure",
					text: "Cardiovascular risk 4–17% lower; stroke 24–26% lower; systolic −2.9 mmHg with phenol-rich virgin (20–75 ml/day)."
				},
				{
					title: "Type 2 diabetes",
					text: "~25 g/day linked to 19% lower risk. Glucose-metabolism effects less conclusive than cardiovascular ones."
				},
				{
					title: "Cancer",
					text: "Lower overall risk, above all breast (6–52% across studies) and gastrointestinal tract; +25 g/day, 6% lower cancer mortality. Very variable study quality."
				},
				{
					title: "Inflammation and oxidation",
					text: "Lower C-reactive protein and fewer lipid and DNA oxidation markers. The most repeated mechanism on every front."
				}
			],
			callout: "Consistent associations, not guaranteed effects of your bottle."
		},
		fenoles: {
			eyebrow: "04 · The nuance that matters",
			title: "Phenols rule (which is why early harvest)",
			p1: "Almost everything protective — less oxidisable LDL, less inflammation — travels with phenols, and phenols travel with green fruit: veraison olives, picked early, milled within hours. A ripe or refined oil is not in this league.",
			p2: "Practical translation for buying:",
			items: [
				{
					title: "Green = candidate",
					text: "Clean pungency and bitterness signal phenols. An early Picual or Cornicabra is the profile that meets the claim's condition."
				},
				{
					title: "Freshness = dose",
					text: "Phenols fall with time and heat. Harvest of the year, dark glass, cool dark cupboard, use within 9–12 months."
				},
				{
					title: "Realistic amount",
					text: "20 g is two tablespoons: the dressing of a big salad or a generous toast. No need to drink it neat."
				}
			],
			callout: "If you want the health argument, look for early green fruit and freshness."
		},
		limites: {
			eyebrow: "So you are not fooled",
			title: "What we do not say",
			intro: "As important as everything above. Distrust anyone promising this with an oil:",
			tips: [
				{
					title: "It does not prevent heart attacks alone",
					text: "What protected in PREDIMED was a diet pattern in at-risk people, not a bottle."
				},
				{
					title: "It does not slim",
					text: "Versus palm, soy or sunflower it is not linked to weight gain — but not to loss either. It adds calories like any fat."
				},
				{
					title: "It does not improve in the bottle",
					text: "Unlike wine: it loses aromas and phenols. The green oil from two years ago is no longer the one meeting the condition."
				},
				{
					title: "“Mild” does not count",
					text: "Refined + virgin loses the phenols of extra virgin. For this argument, only phenol-rich extra virgin qualifies."
				},
				{
					title: "It does not replace medication",
					text: "On treatment for pressure, cholesterol or diabetes, oil accompanies — never replaces. Talk to your doctor."
				},
				{
					title: "Unfiltered, with a nuance",
					text: "More aromatic at first, less stable later. If you choose it, use it quickly."
				}
			],
			callout: "Oil accompanies a diet; it treats nothing."
		},
		faqTitle: "Frequently asked questions",
		faq: [
			{
				q: "How much oil for the effect you describe?",
				a: "The authorised condition is 20 g a day of a virgin with enough polyphenols: about two tablespoons, e.g. on salad or toast."
			},
			{
				q: "Does any extra virgin qualify?",
				a: "For the polyphenol claim, only those supplying enough phenols: typically fresh early greens. A soft ripe or old oil does not meet it."
			},
			{
				q: "Does supermarket “mild” olive oil count?",
				a: "For this argument, no: it is refined + virgin and loses the phenols. Its job is neutral cooking, not this."
			},
			{
				q: "Is taking it alone enough, without a Mediterranean diet?",
				a: "The big results come from a full pattern (vegetables, pulses, fish, oil as the main fat). Oil alone is one piece."
			},
			{
				q: "Does an expired oil harm, or just lose effect?",
				a: "No harm if well kept, but it loses aromas and phenols: no longer the oil the evidence talks about. Check harvest, not just best-before."
			},
			{
				q: "Does this guide copy the book?",
				a: "No. It synthesises its ideas and the primary studies in our own words. For scientific detail, we point you to the cited sources."
			}
		],
		ctaTitle: "Keep tasting",
		ctaText:
			"Health plays out in the daily basket. See varieties to pick the green side and join a gathering to taste early harvests live.",
		ctaPremios: "Explore the awards guide",
		ctaVariedades: "See olive varieties",
		ctaEncuentros: "See gatherings",
		methodEyebrow: "Method and sources",
		methodTitle: "How this guide was made",
		methodItems: [
			"Original plain-language synthesis: it reproduces no sentences from the book or the studies, only explains their ideas.",
			"Authorised claims under EU Regulation 432/2012, with their conditions of use (20 g/day, polyphenol content).",
			"PREDIMED results (Estruch et al., NEJM 2013, republished 2018) and the Fraga et al. umbrella review (2024/25), cited as associations with their limits.",
			"This page informs and does not replace medical advice: on treatment or in doubt, ask your health professional.",
			"An independent page, sponsored by no brand."
		],
		sourcesTitle: "Essential bibliography",
		sourceBook:
			"Sánchez Perona, J. (2025). El aceite de oliva y la salud. CSIC-Catarata; Estruch, R. et al. (2018). PREDIMED republished, N. Engl. J. Med.; Fraga, S. et al. (2024/25). Umbrella review; EFSA Panel (EU Reg. 432/2012).",
		sourceNote:
			"An original AOVE & Co guide. For scientific detail, check the primary sources in your library or on PubMed.",
		updated: "Last updated",
		breadcrumbHome: "Home",
		breadcrumbHistorias: "Publications",
		breadcrumbCurrent: "EVOO and health"
	}
};
