import type { Lang } from "../i18n/config";

interface Seccion {
	eyebrow: string;
	title: string;
	p1: string;
	p2?: string;
	items: { title: string; text: string }[];
	callout: string;
}

export interface PanelCopy {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	badge: string;
	h1Lead: string;
	h1Highlight: string;
	lead: string;
	heroNote: string;
	intro: string[];
	equipo: Seccion;
	seleccion: Seccion;
	sesion: Seccion;
	vocabulario: Seccion;
	defectos: Seccion;
	clasificacion: Seccion;
	precision: Seccion;
	enCasa: {
		eyebrow: string;
		title: string;
		intro: string;
		tips: { title: string; text: string }[];
	};
	faqTitle: string;
	faq: { q: string; a: string }[];
	ctaTitle: string;
	ctaText: string;
	ctaControles: string;
	ctaMaridaje: string;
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

export const panelCopy: Record<Lang, PanelCopy> = {
	es: {
		metaTitle: "Así trabaja un panel de cata de AOVE (método COI) | AOVE & Co",
		metaDescription:
			"Cómo cata un panel oficial según el método del COI: 8–12 catadores entrenados, copa a 28 °C, medianas de defectos y frutado, y qué decide que un aceite sea virgen extra.",
		eyebrow: "Publicaciones · Guía",
		badge: "Guía divulgativa · Método COI verificado",
		h1Lead: "Así trabaja",
		h1Highlight: "un panel de cata.",
		lead: "Que un aceite sea “virgen extra” no lo decide una sola nariz famosa ni el laboratorio solo. Lo decide un panel: entre 8 y 12 catadores entrenados que puntúan a ciegas, en silencio, y dejan que hable la mediana. Así funciona, paso a paso.",
		heroNote:
			"Contenido divulgativo original de AOVE & Co, explicado con palabras propias a partir de los métodos oficiales del Consejo Oleícola Internacional (COI) y la normativa europea vigentes, citados al final. No reproduce sus textos ni sustituye a un panel reconocido.",
		intro: [
			"En la guía de controles de almazara viste la mitad química de la calidad: acidez, peróxidos, absorbancia UV. Esta es la otra mitad, la que se huele y se saborea, pero hecha con protocolo: muestras codificadas, temperatura fija, vocabulario común y estadística. Sin ese protocolo, catar es opinar; con él, catar es medir.",
			"El método lo fijan dos documentos del COI que siguen vigentes: la valoración organoléptica de los vírgenes (COI/T.20/Doc.15, revisión 11 de 2024) y la selección, entrenamiento y control de los catadores (COI/T.20/Doc.14, revisión 7 de 2021). Son los sucesores de las revisiones de 1996 que pululan en bibliografías viejas: si un dato de esta guía no sale de ahí o del Reglamento Delegado (UE) 2022/2104, no lo leerás aquí."
		],
		equipo: {
			eyebrow: "01 · El equipo",
			title: "Un equipo entrenado, no un olfato suelto",
			p1: "El panel es un instrumento de medida con personas dentro. Por eso el método regula quién entra, cómo se entrena y quién manda durante la sesión.",
			p2: "La idea clave: el catador deja fuera su gusto personal. No puntúa si le gusta el aceite; puntúa la intensidad de lo que percibe, en silencio y sin prisa.",
			items: [
				{
					title: "Entre 8 y 12 catadores por sesión",
					text: "Cada análisis oficial reúne a un mínimo de ocho catadores —voluntarios, seleccionados y entrenados— y el método recomienda tener reservas para cubrir ausencias. Ocho narices entrenadas, no una prodigiosa."
				},
				{
					title: "Una jefa o jefe de panel",
					text: "Dirige la sesión, revisa las fichas, puede pedir que se repita una cata y firma el resultado. Para serlo se exigen, como norma, al menos dos años de experiencia relevante en análisis sensorial, además de formación específica en estadística y gestión del panel."
				},
				{
					title: "Entrenamiento de unas 40 horas",
					text: "El COI recomienda en torno a 40 horas de formación —teoría y práctica con materiales de referencia— para que un catador nuevo se considere competente y dé resultados fiables. Después, el panel sigue rindiendo examen en cada sesión."
				}
			],
			callout: "Un panel no suma opiniones: promedia percepciones entrenadas con la mediana, que es justo el valor que tumba a los extremos."
		},
		seleccion: {
			eyebrow: "02 · Selección",
			title: "Primero se comprueba el instrumento: tu nariz",
			p1: "Antes de entrenar, se criba. El método busca personas capaces de detectar diferencias pequeñas en atributos típicos del aceite, porque no todo el mundo los percibe igual.",
			p2: "El ejemplo extremo que da el propio COI: quien no detecta el rancio a concentraciones bajas no sirve como catador de vírgenes, aunque le encante el aceite. Es la anosmia específica —ciego para un olor concreto—, y se detecta con diluciones.",
			items: [
				{
					title: "Umbral de detección, con diluciones",
					text: "Se preparan diluciones decrecientes de aceites con atributos claros (atrojado, avinagrado, rancio y amargo, por ejemplo) en un aceite refinado neutro. El candidato huele pares —muestra y blanco— y su umbral es la concentración más baja que distingue del blanco."
				},
				{
					title: "Reconocer y puntuar, no solo oler",
					text: "Superado el umbral, viene el entrenamiento en identificar cada atributo, ponerle nombre común y asignarle una intensidad en la escala. Ahí se aprende el vocabulario oficial y a usar la ficha sin improvisar."
				},
				{
					title: "Materiales de referencia",
					text: "Se entrena comparando con muestras ya caracterizadas por paneles acreditados o reconocidos por el COI, o con resultados de ensayos de aptitud. Sin referencia, cada catador calibra a su aire y el panel no mide: conversa."
				}
			],
			callout: "Selección por umbral, entrenamiento con referencias y control continuo: así se fabrica un catador."
		},
		sesion: {
			eyebrow: "03 · La sesión",
			title: "Ciegos, en silencio y a 28 °C",
			p1: "La sesión está diseñada para que no cuente ni la marca, ni el vecino, ni la hora del café. Cada detalle que sigue sale del método, no del ritual.",
			p2: "Los catadores huelen primero y catan después, y marcan la intensidad de cada atributo en una escala no estructurada de 10 cm en la ficha del panel. Si un defecto negativo les golpea tan fuerte en nariz que deciden no catar, lo anotan y no pasa nada: está previsto.",
			items: [
				{
					title: "Copa normalizada y código al azar",
					text: "La muestra va en la copa oficial de cata del COI, con 14–16 ml de aceite tapada con un vidrio de reloj. La copa lleva un código aleatorio escrito sin olores: nadie sabe qué aceite es, ni siquiera el catador de enfrente."
				},
				{
					title: "28 °C en la copa, 20–25 °C en la sala",
					text: "El aceite se cata a 28 ± 2 °C porque ahí los aromas se expresan mejor: más frío y volatilizan poco; más caliente, aparecen compuestos de aceite calentado que no están buscando. La sala se mantiene entre 20 y 25 °C."
				},
				{
					title: "Por la mañana, en silencio",
					text: "El método recomienda catar por la mañana, cuando la sensibilidad olfato-gustativa está alta antes de las comidas. Cada catador trabaja solo, en silencio y sin prisa, apartado de su gusto personal."
				}
			],
			callout: "Temperatura fija, código secreto y silencio: tres aburrimientos que convierten una opinión en una medida."
		},
		vocabulario: {
			eyebrow: "04 · Vocabulario",
			title: "Tres atributos positivos y una escala de 0 a 10",
			p1: "Todo lo bueno que se puede decir de un virgen extra cabe en tres palabras oficiales. Todo lo demás es poesía —útil en una etiqueta comercial, inútil en una ficha de panel—.",
			p2: "Para la terminología opcional de etiqueta, el panel puede certificar la intensidad de cada atributo: delicado (mediana ≤ 3,0), medio (> 3,0 y ≤ 6,0) y robusto (> 6,0). También existen dos expresiones de equilibrio: «bien equilibrado» cuando amargo y picante no superan en más de dos puntos al frutado, y «suave» cuando ambos median en 2,0 o menos.",
			items: [
				{
					title: "Frutado",
					text: "El conjunto de sensaciones olfativas que viene de aceitunas sanas y frescas, verdes o maduras. Si predomina el verde, se habla de frutado verde; si recuerda fruta madura, frutado maduro. Es el atributo que el virgen extra no puede perder."
				},
				{
					title: "Amargo",
					text: "El gusto primario típico del aceite de aceitunas verdes o que viran de color. Se percibe en la parte posterior de la lengua, en las papilas circunvaladas. Sin amargor apenas, casi seguro que no hay verde."
				},
				{
					title: "Picante",
					text: "La sensación táctil que pica o muerde, típica de aceites de aceituna aún verde, sobre todo al inicio de campaña. Se nota en toda la boca y, sobre todo, en la garganta. Es el picor bueno del que hablamos en la guía de maridaje."
				}
			],
			callout: "Frutado, amargo y picante: si una nota de cata no se puede traducir a estos tres, el panel no la puntúa."
		},
		defectos: {
			eyebrow: "05 · Defectos",
			title: "El vocabulario de lo que fue mal",
			p1: "Cada defecto principal tiene nombre oficial y una historia detrás: casi todos cuentan un descuido en el campo, en la almazara o en el almacén. Aprenderlos es aprender dónde se rompe la calidad.",
			p2: "El método reconoce además otros negativos —calentado o quemado, a heno-leñoso, áspero, grasiento, a agua de vegetación, en salmuera, metálico, a esparto, a gusano y a pepino— que no clasifican por sí solos, pero que el catador anota en «otros»: si al menos la mitad del panel percibe el mismo defecto nuevo, el jefe de panel calcula su mediana y clasifica con él.",
			items: [
				{
					title: "Atrojado (a posos)",
					text: "Aceite de aceitunas amontonadas o almacenadas hasta fermentar sin aire, o del aceite dejado en contacto con los sedimentos del depósito. Es el olor a aceituna que esperó demasiado."
				},
				{
					title: "Moho-húmedo-terroso",
					text: "De fruta donde han crecido hongos y levaduras por guarda húmeda de varios días, o de aceituna recogida con tierra y sin lavar. Huele a bodega cerrada y a patio mojado."
				},
				{
					title: "Avinagrado / ácido-agrio",
					text: "Recuerda al vino o al vinagre. Nace de fermentaciones —aerobias en la aceituna o en la pasta sobre capachos sucios— que generan ácido acético y compuestos hermanos. El defecto más «de almazara» de la lista."
				},
				{
					title: "Rancio",
					text: "El sabor de los aceites muy oxidados. No es un accidente de elaboración: es el tiempo y el aire pasando por encima del aceite, en el depósito o en tu propia cocina."
				},
				{
					title: "A madera mojada (aceituna helada)",
					text: "Característico de aceites de aceitunas dañadas por la helada en el árbol. Un defecto de cosecha, no de almazara: el fruto llegó roto y el aceite lo cuenta."
				},
				{
					title: "Y el resto, en «otros»",
					text: "Calentado en la gramolación, metálico por contacto prolongado con superficies, a pepino por envases herméticos viejos, a esparto por capachos nuevos… Cada uno con su causa. El panel los nombra igual: con nombre y mediana."
				}
			],
			callout: "Un defecto con nombre es una causa localizada: el panel no solo clasifica, también diagnostica dónde se torció la partida."
		},
		clasificacion: {
			eyebrow: "06 · Clasificación",
			title: "Dos medianas deciden la categoría",
			p1: "Con las fichas de todos los catadores, el jefe de panel calcula dos medianas: la del defecto percibido con mayor intensidad y la del atributo frutado. Con esos dos números —a un decimal— se clasifica el aceite.",
			p2: "Ojo a la lectura: para ser virgen extra no basta con «no saber mal». Hacen falta las dos cosas a la vez, defecto cero y frutado presente. Y la parte química manda igual: un aceite con defecto sensorial cero pero acidez de 0,9 no es virgen extra, porque la categoría exige pasar ambos filtros.",
			items: [
				{
					title: "Virgen extra",
					text: "Mediana de defectos = 0,0 y mediana de frutado > 0,0. Ni un solo defecto puntuado en mediana, y el frutado tiene que estar ahí, aunque sea leve."
				},
				{
					title: "Virgen",
					text: "Mediana de defectos > 0,0 y ≤ 3,5, con frutado > 0,0. Es el antiguo «virgen» a secas: huele a aceite, pero con un defecto que el panel sí detecta."
				},
				{
					title: "Ordinario (en la escala COI)",
					text: "Defectos > 3,5 y ≤ 6,0, o defectos ≤ 3,5 pero frutado = 0,0. Existe como categoría en el comercio internacional del COI; no es una categoría de venta al público en la UE."
				},
				{
					title: "Lampante",
					text: "Mediana de defectos > 6,0. Aceite no apto para consumo tal cual: su destino es el refinado. Que nadie te lo venda para aliñar; y si un «virgen extra» lo huele, no lo es."
				}
			],
			callout: "Defecto cero + frutado mayor que cero: esa es la frontera del virgen extra en boca. Todo lo demás es bajar de categoría."
		},
		precision: {
			eyebrow: "07 · Precisión",
			title: "La estadística pone el freno a las ocurrencias",
			p1: "Un panel serio no se fía ni de sí mismo. El método impone controles numéricos antes de aceptar un resultado, y los impone también sobre los catadores.",
			p2: "En un contraanálisis —cuando alguien impugna el resultado— la cata se repite por duplicado en sesiones distintas. Si los dos resultados no son estadísticamente homogéneos, se repite dos veces más y la mediana final es la media de ambas. Nada de «pues yo creo que sí».",
			items: [
				{
					title: "Mediana del peor defecto",
					text: "La mediana de defectos es la del defecto percibido con mayor intensidad, no una media de todos. Basta un defecto fuerte y consistente para mover la categoría, aunque el resto de la ficha sea limpio."
				},
				{
					title: "Dispersión máxima del 20 %",
					text: "El coeficiente de variación robusto de los atributos que deciden la clasificación (el peor defecto y el frutado) no puede superar el 20 %. Si lo supera, la sesión se repite; si se repite a menudo, toca reentrenar al panel."
				},
				{
					title: "«Otros» solo con consenso",
					text: "Un defecto fuera de la lista oficial solo entra en la clasificación si al menos la mitad del panel lo percibe y lo anota. Una nariz rara no hunde una partida; media docena, sí."
				}
			],
			callout: "Si el panel se dispersa, no se clasifica: se repite la sesión. La precisión también se entrena."
		},
		enCasa: {
			eyebrow: "Para practicar",
			title: "Tu versión casera (sin valor oficial)",
			intro: "No vas a certificar nada desde la cocina, y el método no pretende que lo hagas. Pero su lógica sí se puede copiar en pequeño, y es exactamente lo que hacemos en las catas de los encuentros:",
			tips: [
				{
					title: "Copa tapada y a mano",
					text: "Sirve 15 ml en un vaso pequeño, tápalo y caliéntalo unos segundos con la palma. Huele primero sin destapar del todo la historia: el aroma es la primera ficha."
				},
				{
					title: "Ciego y en silencio",
					text: "Que otra persona sirva sin decir marca ni variedad y nada de comentar durante. El COI tarda 40 horas en entrenar un catador; tú ganas mucho solo con quitar las etiquetas y el ruido."
				},
				{
					title: "Nombra antes de puntuar",
					text: "Frutado (¿verde o maduro?), amargo y picante, del 0 al 10. Y si algo huele mal, ponle nombre de la lista: ¿a posos?, ¿avinagrado?, ¿rancio? Nombrar es la mitad de catar."
				},
				{
					title: "Compara dos a dos",
					text: "El mismo ejercicio de la mini-cata de maridaje: un delicado y un intenso sobre el mismo tomate. Verás el picor bajar con el calor y el defecto, si lo hay, quedarse igual de claro."
				}
			]
		},
		faqTitle: "Preguntas frecuentes",
		faq: [
			{
				q: "¿De verdad hacen falta entre 8 y 12 catadores para decir si es virgen extra?",
				a: "Para la clasificación oficial, sí: el método del COI exige ese mínimo por análisis y quedarse con la mediana, precisamente para que ninguna nariz mande sola. En una cata divulgativa basta con comparar bien; en una certificación, el equipo es el instrumento."
			},
			{
				q: "¿Por qué se cata a 28 °C y no a temperatura ambiente?",
				a: "Porque a 28 ± 2 °C los compuestos aromáticos del aceite se expresan mejor y las diferencias entre muestras se perciben con más claridad. Más frío, los aromas se quedan dentro; más caliente, aparecen notas propias del aceite calentado que nada tienen que ver con el producto."
			},
			{
				q: "¿Qué significa que un virgen extra necesite frutado mayor que cero?",
				a: "Que no basta con estar «limpio»: tiene que oler y saber a aceituna sana y fresca. Un aceite sin defectos pero sin frutado no llega a virgen extra en la escala del COI, porque le falta justo lo que define al virgen extra."
			},
			{
				q: "¿La química puede tumbar a un aceite que en boca parece perfecto?",
				a: "Sí. La categoría exige pasar los dos filtros: el organoléptico (defecto cero y frutado presente) y el químico de la norma europea (acidez, peróxidos, absorbancia UV, ésteres etílicos… en el caso del virgen extra, por ejemplo, acidez ≤ 0,80 %). Un solo suspenso baja la categoría."
			},
			{
				q: "¿Un catador entrenado deja de tener gustos?",
				a: "No, los aparca durante la sesión: el método le obliga a reportar sensaciones, no preferencias, y trabaja en silencio para que ni su gusto ni el de los demás contaminen la ficha. El entrenamiento, además, le da referencias comunes para puntuar igual que el resto del panel."
			},
			{
				q: "¿Puedo decir que mi cata casera certifica un virgen extra?",
				a: "No. La clasificación oficial la hace un panel reconocido aplicando el método COI completo, con catadores seleccionados y controlados estadísticamente. Tu cata en casa sirve para aprender y comparar —que es mucho—, pero no emite certificados."
			}
		],
		ctaTitle: "Sigue catando",
		ctaText:
			"El panel pone el método; tú pones la práctica. Mira controles para la mitad química, maridaje para llevar el frutado al plato y pásate por un encuentro para catar en grupo.",
		ctaControles: "Ver controles de almazara",
		ctaMaridaje: "Ver maridaje por variedad",
		ctaEncuentros: "Ver encuentros",
		methodEyebrow: "Método y fuentes",
		methodTitle: "Cómo se ha hecho esta guía",
		methodItems: [
			"Síntesis divulgativa original: no reproduce textos del método del COI ni de la normativa; los explica con palabras propias y los datos contrastados uno a uno.",
			"Fuente primaria: COI/T.20/Doc.15 Rev.11 (junio 2024), método de valoración organoléptica — copa y temperatura, vocabulario, escala, medianas y clasificación —.",
			"Fuente primaria: COI/T.20/Doc.14 Rev.7 (2021), selección, entrenamiento (≈40 h recomendadas) y control de catadores, umbrales de detección y materiales de referencia.",
			"Criterios de categoría contrastados con el Reglamento Delegado (UE) 2022/2104, Anexo I (virgen extra: mediana de defectos = 0,0 y frutado > 0,0, además de los límites químicos). Las revisiones de 1996 de la bibliografía antigua están superadas por estas.",
			"Los nombres de defectos se dan en su equivalente llano en español; la equivalencia oficial plena (p. ej. «frostbitten» = aceituna helada) se resume, no se cita como norma.",
			"Esta página es independiente, no es un panel reconocido y no sustituye la clasificación oficial de ningún aceite."
		],
		sourcesTitle: "Bibliografía y normativa",
		sourceBook:
			"Consejo Oleícola Internacional. COI/T.20/Doc.15/Rev.11 (2024). Method for the Organoleptic Assessment of Virgin Olive Oil; COI/T.20/Doc.14/Rev.7 (2021). Guide for the Selection, Training and Monitoring of Skilled Virgin Olive Oil Tasters. — Reglamento Delegado (UE) 2022/2104, Anexos I y II.",
		sourceNote:
			"Guía original de AOVE & Co. Consulta los documentos del COI en internationaloliveoil.org y el reglamento en EUR-Lex para el texto oficial completo.",
		updated: "Última actualización",
		breadcrumbHome: "Inicio",
		breadcrumbHistorias: "Publicaciones",
		breadcrumbCurrent: "Panel de cata"
	},
	en: {
		metaTitle: "How an olive oil tasting panel works (IOC method) | AOVE & Co",
		metaDescription:
			"How an official panel tastes according to the IOC method: 8–12 trained tasters, a glass at 28 °C, defect and fruitiness medians, and what makes an oil extra virgin.",
		eyebrow: "Publications · Guide",
		badge: "Plain-language guide · Verified IOC method",
		h1Lead: "How a tasting panel",
		h1Highlight: "works.",
		lead: "Being “extra virgin” is not decided by a single famous palate or by the laboratory alone. It is decided by a panel: between 8 and 12 trained tasters scoring blind, in silence, and letting the median speak. Here is how it works, step by step.",
		heroNote:
			"An original AOVE & Co explainer, written in our own words from the current International Olive Council (IOC) methods and European regulation quoted below. It reproduces none of their texts and replaces no recognised panel.",
		intro: [
			"In the mill quality-controls guide you saw the chemical half of quality: acidity, peroxides, UV absorbances. This is the other half — the part you smell and taste, but done by protocol: coded samples, fixed temperature, shared vocabulary and statistics. Without that protocol, tasting is opinion; with it, tasting is measurement.",
			"The method is set by two current IOC documents: the organoleptic assessment of virgin oils (COI/T.20/Doc.15, Rev. 11, June 2024) and the selection, training and monitoring of tasters (COI/T.20/Doc.14, Rev. 7, 2021). They supersede the 1996 revisions floating around old bibliographies: if a figure in this guide does not come from there or from Commission Delegated Regulation (EU) 2022/2104, you will not read it here."
		],
		equipo: {
			eyebrow: "01 · The team",
			title: "A trained team, not a lone palate",
			p1: "The panel is a measuring instrument with people inside it. That is why the method regulates who gets in, how they are trained and who leads the session.",
			p2: "The key idea: the taster leaves personal taste outside. They do not score whether they like the oil; they score the intensity of what they perceive, in silence and without haste.",
			items: [
				{
					title: "Between 8 and 12 tasters per session",
					text: "Each official analysis gathers at least eight tasters — volunteers, selected and trained — and the method advises keeping reserves to cover absences. Eight trained palates, not one prodigious one."
				},
				{
					title: "A panel leader",
					text: "They run the session, review the score sheets, can call for a repeat tasting and signs off the result. The role normally requires at least two years of relevant sensory-analysis experience, plus specific training in statistics and panel management."
				},
				{
					title: "Around 40 hours of training",
					text: "The IOC recommends roughly 40 hours of training — theory and practice with reference materials — before a new taster counts as competent and reliable. After that, the panel keeps sitting exams at every session."
				}
			],
			callout: "A panel does not add up opinions: it averages trained perceptions through the median, which is exactly the value that knocks out extremes."
		},
		seleccion: {
			eyebrow: "02 · Selection",
			title: "First, test the instrument: your nose",
			p1: "Before training comes screening. The method looks for people able to detect small differences in typical oil attributes, because not everyone perceives them alike.",
			p2: "The extreme example the IOC itself gives: whoever cannot detect rancidity at low concentrations is not suitable as a virgin-oil taster, however much they love olive oil. That is specific anosmia — blind to one particular smell — and it is detected with dilutions.",
			items: [
				{
					title: "Detection threshold, with dilutions",
					text: "Decreasing dilutions of oils with clear attributes (fusty, winey, rancid, bitter, for instance) are prepared in a neutral refined oil. Candidates smell pairs — sample and blank — and their threshold is the lowest concentration they can tell from the blank."
				},
				{
					title: "Recognise and score, not just smell",
					text: "Past the threshold comes training to identify each attribute, give it the shared name and assign it an intensity on the scale. That is where the official vocabulary and calm, consistent use of the score sheet are learned."
				},
				{
					title: "Reference materials",
					text: "Training is done against samples already characterised by accredited or IOC-recognised panels, or from proficiency-testing results. Without references, each taster calibrates by feel and the panel does not measure: it merely converses."
				}
			],
			callout: "Selection by threshold, training with references and continuous monitoring: that is how a taster is made."
		},
		sesion: {
			eyebrow: "03 · The session",
			title: "Blind, silent and at 28 °C",
			p1: "The session is designed so that neither the brand, nor the neighbour, nor the coffee counts. Every detail below comes from the method, not from ritual.",
			p2: "Tasters smell first and taste afterwards, marking the intensity of each attribute on the panel's unstructured 10 cm scale. If a negative attribute hits so hard through the nose that they decide not to taste, they record it — the method allows for it.",
			items: [
				{
					title: "Standardised glass and a random code",
					text: "The sample goes into the official IOC tasting glass, with 14–16 ml of oil covered by a watch glass. The glass carries a random code written with an odour-free system: nobody knows which oil it is, not even the taster opposite."
				},
				{
					title: "28 °C in the glass, 20–25 °C in the room",
					text: "Oil is tasted at 28 ± 2 °C because aroma expresses itself best there: colder and volatiles barely escape; hotter and you get compounds peculiar to heated oils. The room stays between 20 and 25 °C."
				},
				{
					title: "In the morning, in silence",
					text: "The method recommends tasting in the morning, when smell–taste sensitivity rises before meals. Each taster works alone, in silence and without haste, setting personal taste aside."
				}
			],
			callout: "Fixed temperature, secret code and silence: three bores that turn an opinion into a measurement."
		},
		vocabulario: {
			eyebrow: "04 · Vocabulary",
			title: "Three positive attributes and a 0–10 scale",
			p1: "Everything good that can be said of a virgin oil fits in three official words. Everything else is poetry — handy on a commercial label, useless on a panel score sheet.",
			p2: "For optional labelling terminology, the panel may certify each attribute's intensity: delicate (median ≤ 3.0), medium (> 3.0 and ≤ 6.0) and robust (> 6.0). Two balance expressions also exist: “well balanced” when bitterness and pungency are no more than two points above fruitiness, and “mild” when both median at 2.0 or less.",
			items: [
				{
					title: "Fruitiness",
					text: "The set of olfactory sensations from sound, fresh olives, green or ripe. If green predominates it is green fruitiness; if it recalls ripe fruit, ripe fruitiness. It is the attribute extra virgin must never lose."
				},
				{
					title: "Bitterness",
					text: "The primary taste typical of oils from green or turning-colour olives. It is perceived at the back of the tongue, on the circumvallate papillae. Almost no bitterness usually means almost no green."
				},
				{
					title: "Pungency",
					text: "The biting tactile sensation typical of oils from still-green olives, especially early in the crop year. Felt throughout the mouth and above all in the throat. It is the good sting from our pairing guide."
				}
			],
			callout: "Fruitiness, bitterness and pungency: if a tasting note cannot be translated into these three, the panel does not score it."
		},
		defectos: {
			eyebrow: "05 · Defects",
			title: "The vocabulary of what went wrong",
			p1: "Each main defect has an official name and a story behind it: almost all of them tell of carelessness in the field, the mill or the store. Learning them means learning where quality breaks.",
			p2: "The method also recognises other negatives — heated or burnt, hay–wood, rough, greasy, vegetable water, brine, metallic, esparto, grubby and cucumber — which do not classify on their own but are recorded under “others”: if at least half the panel perceives the same new defect, the panel leader calculates its median and classifies with it.",
			items: [
				{
					title: "Fusty / muddy sediment",
					text: "From olives piled or stored until they underwent advanced anaerobic fermentation, or oil left in contact with tank sediment. It smells of olives that waited too long."
				},
				{
					title: "Musty–humid–earthy",
					text: "From fruit where fungi and yeasts developed during humid storage for days, or olives collected with earth or mud and not washed. It smells of a closed cellar and wet yard."
				},
				{
					title: "Winey–vinegary / acid–sour",
					text: "It recalls wine or vinegar. It comes from fermentations — aerobic, in the olives or in paste on poorly cleaned press mats — forming acetic acid and related compounds. The most “mill-made” defect on the list."
				},
				{
					title: "Rancid",
					text: "The flavour of oils that underwent intense oxidation. Not a processing accident: it is time and air passing over the oil, in the tank or in your own kitchen."
				},
				{
					title: "Frostbitten (wet wood)",
					text: "Characteristic of oils from olives injured by frost while on the tree. A harvest defect, not a mill defect: the fruit arrived damaged and the oil tells it."
				},
				{
					title: "And the rest, under “others”",
					text: "Heated in malaxation, metallic from prolonged surface contact, cucumber from old hermetic tins, esparto from new mats… each with its cause. The panel names them the same way: by name and median."
				}
			],
			callout: "A named defect is a located cause: the panel does not only classify, it also diagnoses where the batch went wrong."
		},
		clasificacion: {
			eyebrow: "06 · Classification",
			title: "Two medians decide the category",
			p1: "With every taster's sheet in hand, the panel leader computes two medians: that of the most intensely perceived defect and that of the fruity attribute. Those two numbers — to one decimal place — classify the oil.",
			p2: "Mind the reading: being extra virgin is not just “not tasting bad”. Both things are needed at once, zero defect and present fruitiness. And chemistry rules equally: zero sensory defect with 0.9 acidity is not extra virgin, because the category demands passing both filters.",
			items: [
				{
					title: "Extra virgin",
					text: "Median of defects = 0.0 and fruity median > 0.0. Not one defect in the median, and fruitiness must be there, however light."
				},
				{
					title: "Virgin",
					text: "Median of defects > 0.0 and ≤ 3.5, with fruity median > 0.0. The plain “virgin”: it smells of oil, but with a defect the panel does detect."
				},
				{
					title: "Ordinary (in the IOC scale)",
					text: "Defects > 3.5 and ≤ 6.0, or defects ≤ 3.5 with fruity median = 0.0. It exists as an IOC trade category; it is not a retail category in the EU."
				},
				{
					title: "Lampante",
					text: "Median of defects > 6.0. Oil not fit to eat as it stands: its destiny is refining. Never let anyone sell it to you for drizzling; and if an “extra virgin” smells like it, it is not."
				}
			],
			callout: "Zero defect + fruitiness above zero: that is the extra-virgin border in the mouth. Everything else is stepping down a category."
		},
		precision: {
			eyebrow: "07 · Accuracy",
			title: "Statistics brake the whims",
			p1: "A serious panel does not even trust itself. The method imposes numerical checks before accepting a result — and imposes them on the tasters too.",
			p2: "In a counter-assessment — when a result is challenged — the tasting repeats in duplicate, in different sessions. If both results are not statistically homogeneous, it is repeated twice more and the final median is the average of both. No “well, I think so”.",
			items: [
				{
					title: "Median of the worst defect",
					text: "The defect median is that of the most intensely perceived defect, not an average of all defects. One strong, consistent defect can move the category even if the rest of the sheet is clean."
				},
				{
					title: "Maximum 20 % spread",
					text: "The robust coefficient of variation of the deciding attributes (worst defect and fruitiness) must not exceed 20.0 %. Above that, the session repeats; if it keeps happening, the panel needs retraining."
				},
				{
					title: "“Others” only by consensus",
					text: "A defect outside the official list only enters the classification if at least half the panel perceives and records it. One odd nose cannot sink a batch; half a dozen can."
				}
			],
			callout: "If the panel spreads out, nothing is classified: the session repeats. Accuracy is trained too."
		},
		enCasa: {
			eyebrow: "To practise",
			title: "Your home version (with no official value)",
			intro: "You will not certify anything from your kitchen, and the method never intended that. But its logic scales down nicely — and it is exactly what we do at gathering tastings:",
			tips: [
				{
					title: "Covered glass, warmed by hand",
					text: "Pour 15 ml into a small glass, cover it and warm it for a few seconds in your palm. Smell first before lifting the lid properly: aroma is the first score sheet."
				},
				{
					title: "Blind and silent",
					text: "Let someone else pour without naming brand or variety, and no commenting during. The IOC spends some 40 hours training a taster; you gain a lot just by removing labels and noise."
				},
				{
					title: "Name before you score",
					text: "Fruitiness (green or ripe?), bitterness and pungency, 0 to 10. And if something smells wrong, give it a name from the list: fusty? winey? rancid? Naming is half of tasting."
				},
				{
					title: "Compare two at a time",
					text: "The same exercise as the pairing mini-tasting: a delicate and an intense oil on the same tomato. You will see pungency drop with heat and any defect stay just as clear."
				}
			]
		},
		faqTitle: "Frequently asked questions",
		faq: [
			{
				q: "Do you really need 8 to 12 tasters to say an oil is extra virgin?",
				a: "For official classification, yes: the IOC method requires that minimum per analysis and works with the median, precisely so no single palate rules alone. A taster at home just needs to compare well; certification needs the team as its instrument."
			},
			{
				q: "Why taste at 28 °C and not at room temperature?",
				a: "Because at 28 ± 2 °C the oil's aromatic compounds express themselves best and differences between samples are perceived most clearly. Colder, aromas stay trapped; hotter, notes peculiar to heated oil appear that have nothing to do with the product."
			},
			{
				q: "What does it mean that extra virgin needs fruitiness above zero?",
				a: "That “clean” is not enough: it must smell and taste of sound, fresh olives. An oil with no defects but no fruitiness does not reach extra virgin on the IOC scale, because it lacks precisely what defines extra virgin."
			},
			{
				q: "Can chemistry fail an oil that seems perfect in the mouth?",
				a: "Yes. The category demands passing both filters: the organoleptic one (zero defect, present fruitiness) and the chemical one in European rules (acidity, peroxides, UV absorbances, ethyl esters… for extra virgin, acidity ≤ 0.80 % among others). One fail drops the category."
			},
			{
				q: "Does a trained taster stop having tastes?",
				a: "No, they park them during the session: the method makes them report sensations, not preferences, working in silence so neither their taste nor anyone else's contaminates the sheet. Training also gives them shared references to score like the rest of the panel."
			},
			{
				q: "Can my home tasting certify an extra virgin?",
				a: "No. Official classification is done by a recognised panel applying the full IOC method, with selected tasters under statistical control. Your home tasting is for learning and comparing — which is plenty — but it issues no certificates."
			}
		],
		ctaTitle: "Keep tasting",
		ctaText:
			"The panel provides the method; you provide the practice. See controls for the chemical half, pairing to take fruitiness to the plate, and drop by a gathering to taste as a group.",
		ctaControles: "See mill quality controls",
		ctaMaridaje: "See pairing by variety",
		ctaEncuentros: "See gatherings",
		methodEyebrow: "Method and sources",
		methodTitle: "How this guide was made",
		methodItems: [
			"Original plain-language synthesis: it reproduces no text from the IOC method or the regulation; it explains them in our own words with every figure checked one by one.",
			"Primary source: COI/T.20/Doc.15 Rev.11 (June 2024), organoleptic assessment method — glass and temperature, vocabulary, scale, medians and classification.",
			"Primary source: COI/T.20/Doc.14 Rev.7 (2021), taster selection, training (≈40 recommended hours) and monitoring, detection thresholds and reference materials.",
			"Category criteria checked against Commission Delegated Regulation (EU) 2022/2104, Annex I (extra virgin: defect median = 0.0 and fruitiness > 0.0, plus chemical limits). The 1996 revisions in old bibliographies are superseded by these.",
			"Defect names are given in their plain English equivalents; full official equivalence (e.g. “frostbitten” olives) is summarised, not quoted as regulation.",
			"This page is independent, is not a recognised panel and replaces no official classification of any oil."
		],
		sourcesTitle: "Bibliography and regulation",
		sourceBook:
			"International Olive Council. COI/T.20/Doc.15/Rev.11 (2024). Method for the Organoleptic Assessment of Virgin Olive Oil; COI/T.20/Doc.14/Rev.7 (2021). Guide for the Selection, Training and Monitoring of Skilled Virgin Olive Oil Tasters. — Commission Delegated Regulation (EU) 2022/2104, Annexes I and II.",
		sourceNote:
			"An original AOVE & Co guide. See the IOC documents at internationaloliveoil.org and the regulation on EUR-Lex for the full official text.",
		updated: "Last updated",
		breadcrumbHome: "Home",
		breadcrumbHistorias: "Publications",
		breadcrumbCurrent: "Tasting panel"
	}
};
