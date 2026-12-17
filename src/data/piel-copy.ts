import type { Lang } from "../i18n/config";

interface Seccion {
	eyebrow: string;
	title: string;
	p1: string;
	p2?: string;
	items: { title: string; text: string }[];
	callout: string;
}

export interface PielCopy {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	badge: string;
	h1Lead: string;
	h1Highlight: string;
	lead: string;
	heroNote: string;
	intro: string[];
	carriles: Seccion;
	agudo: Seccion;
	contrapeso: Seccion;
	ingrediente: Seccion;
	etiqueta: Seccion;
	noPromete: Seccion;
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
	ctaSalud: string;
	ctaEtiquetas: string;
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

export const pielCopy: Record<Lang, PielCopy> = {
	es: {
		metaTitle: "Aceite de oliva y piel: lo que dice la ciencia | AOVE & Co",
		metaDescription:
			"AOVE en la piel, sin humo: qué midió el ensayo clínico de 2025, por qué el uso continuado puede dañar la barrera, qué lleva una crema de verdad y qué no promete ningún aceite.",
		eyebrow: "Publicaciones · Guía",
		badge: "Guía divulgativa · Cosmética con evidencia",
		h1Lead: "Aceite de oliva y piel,",
		h1Highlight: "sin humo.",
		lead: "«Hidrata», «regenera», «natural, no puede hacer daño»: sobre el aceite en la piel se promete de todo. Esta guía separa lo que un ensayo clínico ha medido de lo que solo prometen las etiquetas, y pone el contrapeso que rara vez cuentan.",
		heroNote:
			"Contenido divulgativo original de AOVE & Co, con datos contrastados en revisiones y ensayos clínicos citados al final. No es consejo dermatológico ni sustituye a un profesional sanitario.",
		intro: [
			"El aceite de oliva lleva milenios en la piel —jabones, ungüentos, rituales— y esa tradición es un dato cultural precioso. Pero tradición no es evidencia: hasta hace muy poco, casi todo lo que se decía de su efecto tópico venía de estudios en animales, de células en placa o de la costumbre. En 2025 apareció un ensayo clínico aleatorizado que por fin midió en piel humana sana qué hace una aplicación, y su resultado es interesante precisamente porque es modesto y tiene límites.",
			"Y hay una segunda parte que el marketing omite: el mismo aceite que hidrata a los cinco minutos puede, usado a diario durante semanas, debilitar la barrera cutánea. Entender ambas cosas a la vez —sin vender la primera y sin esconder la segunda— es el objetivo de esta guía."
		],
		carriles: {
			eyebrow: "01 · Tres carriles",
			title: "Comer, cosmético o medicina: no mezclar",
			p1: "Casi toda la confusión nace de cruzar tres usos que la ley y la ciencia tratan por separado. Separados, todo se vuelve más claro —y más modesto—.",
			p2: "La dieta mediterránea rica en virgen extra se ha asociado en estudios observacionales a un envejecimiento cutáneo más lento, pero asociación no es alegación: para ingerirlo ya tienes la guía de salud, con su única alegación autorizada (protección de los lípidos frente a la oxidación, con condiciones). Aquí hablamos de lo que pasa fuera de la piel, no dentro.",
			items: [
				{
					title: "Alimento (se ingiere)",
					text: "El AOVE como parte del patrón alimentario. La UE solo autoriza decir que sus polifenoles protegen los lípidos sanguíneos del daño oxidativo —y con dosis y contenido concretos—. No existe una alegación autorizada de «piel más joven» por comer aceite."
				},
				{
					title: "Cosmético (se aplica, formulado)",
					text: "Una crema o aceite corporal es un producto acabado, con su fórmula, su conservante y su prueba detrás. Puede decir «hidrata» o «suaviza» si lo ha medido en ese producto; no puede presentarse como tratamiento de una enfermedad."
				},
				{
					title: "Medicina (trata o cura)",
					text: "Heridas, quemaduras, dermatitis o úlceras son terreno médico. Que el oliva se haya estudiado en heridas de animales no lo convierte en remedio casero: en piel lesionada o enferma, consejo sanitario primero."
				}
			],
			callout: "Si una frase mezcla los tres carriles —«come aceite y regenera tu piel»—, ya sabes que no va en serio."
		},
		agudo: {
			eyebrow: "02 · Lo medido",
			title: "El ensayo de 2025: efecto real, a los 60 minutos",
			p1: "Rubio-Santoyo y cols. (Granada, 2025) hicieron lo que faltaba: un ensayo aleatorizado intraindividuo en 54 voluntarios sanos (media de edad 28,6 años). En una zona del antebrazo aplicaron 0,2 ml de virgen extra ecológico prensado en frío; en otra, vaselina farmacéutica; en otra, nada. A los 60 minutos midieron hidratación, pérdida de agua, enrojecimiento y textura con instrumentos.",
			p2: "El resultado, en titular honesto: el AOVE hidrató y calmó el enrojecimiento igual que la vaselina a esa hora. Pero la vaselina ganó donde más importa para la barrera: redujo significativamente la pérdida transepidérmica de agua (TEWL), mientras que con AOVE la bajada quedó en tendencia (p = 0,06). El AOVE, eso sí, dejó más células jóvenes en superficie: piel más «renovada» en la foto de los 60 minutos.",
			items: [
				{
					title: "Hidrató en agudo",
					text: "La hidratación del estrato córneo subió de 40,2 a 48,7 unidades arbitrarias tras el AOVE (p < 0,001), prácticamente igual que con vaselina (49,2). Como humectante ocasional en piel sana, el dato acompaña."
				},
				{
					title: "Calmó el enrojecimiento",
					text: "El índice de eritema bajó de forma parecida con ambos productos (de ~232 a ~196 con AOVE y ~192 con vaselina). Calmar no es tratar: no había enfermedad cutánea en el ensayo."
				},
				{
					title: "Pero la oclusión ganó la vaselina",
					text: "Solo la vaselina redujo de forma estadísticamente significativa la pérdida de agua. Traducido: el AOVE deja la piel más cómoda al momento; el oclusivo de farmacia protege mejor la barrera a esa misma hora."
				}
			],
			callout: "Una aplicación, sesenta minutos, piel sana y joven: ese es el territorio probado. Fuera de ahí, estamos extrapolando."
		},
		contrapeso: {
			eyebrow: "03 · El contrapeso",
			title: "Usado a diario, puede dañar la barrera",
			p1: "Danby y cols. (2013) aplicaron aceite de oliva a diario durante cuatro semanas en antebrazos de adultos, con y sin historial de dermatitis atópica. Al final, la integridad del estrato córneo había bajado de forma significativa y apareció eritema leve. Con aceite de girasol, no pasó.",
			p2: "La explicación más aceptada está en la composición: el oliva es muy rico en oleico y pobre en linoleico, justo al revés que el girasol. El oleico ayuda a penetrar —también a otras cosas—, pero mantenido en el tiempo altera los lípidos que hacen de «mortero» entre los ladrillos de la piel. Por eso las revisiones serias (Lin et al. 2018; Vaughn et al. 2018) dejan la «reparación de barrera» del oliva en «sin evidencia».",
			items: [
				{
					title: "Agudo ≠ diario",
					text: "Que a los 60 minutos hidrate no dice qué pasa a las cuatro semanas de uso diario. Son preguntas distintas, y la segunda tiene respuesta incómoda para el oliva puro."
				},
				{
					title: "Nada de improvisar en piel enferma o infantil",
					text: "En dermatitis atópica, eccema, lactantes o piel lesionada, el oliva casero no es una opción con respaldo. Los estudios en recién nacidos son pilotos cortos sin seguimiento largo: prudencia y consejo sanitario."
				},
				{
					title: "«Natural» no es un certificado de inocuidad",
					text: "Un aceite oxidado —rancio— sobre la piel es justo lo contrario de un cuidado: huele mal porque se ha oxidado. Si un cosmético huele a rancio, a la papelera, sea de oliva o de almendra."
				}
			],
			callout: "La misma botella puede hidratar hoy y estorbar mañana: la diferencia es la frecuencia y el estado de tu barrera."
		},
		ingrediente: {
			eyebrow: "04 · En la fórmula",
			title: "Qué lleva una crema de oliva de verdad",
			p1: "En cosmética, el «aceite de oliva» de la etiqueta INCI (Olea Europaea Fruit Oil) rara vez es un virgen extra de cocina tal cual: el formulador elige estabilidad, olor neutro y precio, y ahí el refinado o las fracciones ganan al virgen extra.",
			p2: "El componente estrella de las fórmulas «de oliva» suele ser el escualano —la forma hidrogenada y estable del escualeno—, un emoliente que se comporta bien y no se enrancia como el aceite insaturado. Los fenoles del virgen extra (hidroxitirosol, oleuropeína) y la vitamina E interesan como antioxidantes, pero en una crema deben sobrevivir a la fórmula, al envase y al verano de tu baño.",
			items: [
				{
					title: "Oleico: emoliente y «abre-puertas»",
					text: "El ácido graso mayoritario del oliva suaviza la superficie y favorece la penetración de otros ingredientes. Esa misma virtud es su problema en uso continuado: moviendo el «mortero» de la barrera, también la puede desordenar."
				},
				{
					title: "Escualano, no escualeno",
					text: "El escualeno de la oliva es fácil de oxidar; su primo hidrogenado, el escualano, es estable y muy usado en cosmética. Si tu crema presume de escualano de oliva, es buena señal de formulación… y no dice nada del aceite de tu cocina."
				},
				{
					title: "Antioxidantes con caducidad",
					text: "Tocoferoles y fenoles protegen la fórmula de la oxidación y se estudian en piel, pero un aceite abierto y a la luz pierde justo eso primero. Envase opaco, cerrado y sin años de despensa: también en cosmética."
				}
			],
			callout: "Que un ingrediente sea «bueno» en el papel no prueba que la crema funcione: en cosmética manda el producto acabado, no la materia prima."
		},
		etiqueta: {
			eyebrow: "05 · Leer etiquetas",
			title: "Las alegaciones cosméticas tienen reglas",
			p1: "En la UE, las alegaciones de los cosméticos deben cumplir seis criterios comunes (Reglamento (UE) 655/2013). Traducidos a lenguaje de baño, son una lista de comprobación muy útil ante cualquier tarro «milagro».",
			p2: "Y un límite que conviene saber: un cosmético no puede presentarse como medicamento. «Repara» una barrera alterada suena a producto sanitario; «hidrata y suaviza» suena a cosmético honesto. Si la promesa suena a tratamiento, el tarro está invadiendo otro carril.",
			items: [
				{
					title: "Veracidad: que esté y en dosis eficaz",
					text: "Si presume de un ingrediente, tiene que estar deliberadamente en la fórmula —y en cantidad capaz de ejercer el efecto—. Una pizca testimonial de oliva en una crema de vaselina no convierte a la vaselina en AOVE."
				},
				{
					title: "Soporte probatorio: en ese producto",
					text: "La alegación debe apoyarse en evidencia adecuada y verificable, pertinente para ese producto y ese beneficio. «Un estudio con aceite puro en animales» no prueba que tu crema antiedad funcione."
				},
				{
					title: "Honestidad: no exceder la prueba",
					text: "La presentación no puede ir más allá de la evidencia disponible ni atribuir al producto lo que tienen todos. «Hidrata al instante» medido a los 60 minutos no autoriza a prometer «barrera reparada en 7 días»."
				}
			],
			callout: "Ante un tarro milagroso, tres preguntas: ¿qué ingrediente presume?, ¿en qué dosis?, ¿qué prueba tiene este producto concreto?"
		},
		noPromete: {
			eyebrow: "06 · Lo que no",
			title: "Lo que un aceite de oliva no hará por tu piel",
			p1: "Conviene cerrar la lista de promesas falsas con la misma claridad con que abrimos la evidencia. No por desanimar: por ahorrarte dinero y disgustos.",
			p2: "Sobre el envejecimiento cutáneo, lo que pesa de verdad es el sol acumulado, el tabaco y el patrón general de vida y dieta. El AOVE tiene su sitio en ese patrón —como en la guía de salud—, pero ninguna botella, ingerida o untada, sustituye a la protección solar diaria que elijas.",
			items: [
				{
					title: "No es un protector solar",
					text: "El aceite de oliva no es un fotoprotector evaluado: no tiene SPF demostrado ni sustituye a un protector solar. Ponerse aceite y tomar el sol esperando protección es de lo peor que puedes hacerle a tu piel."
				},
				{
					title: "No es cicatrizante casero",
					text: "Los estudios de heridas son en animales o con mezclas concretas en quirófano. En quemaduras, heridas o úlceras manda el consejo sanitario, no el bote de la cocina."
				},
				{
					title: "No rejuvenece por comerlo",
					text: "No hay alegación autorizada de «piel más joven» por ingerir AOVE. Los fenoles protegen los lípidos de la oxidación en sangre —eso sí está autorizado, con condiciones—; de ahí a prometer arrugas menos, hay un océano de evidencia que nadie ha cruzado."
				}
			],
			callout: "Si un aceite promete sol, heridas y arrugas a la vez, no es cosmética: es publicidad."
		},
		practico: {
			eyebrow: "Para el baño",
			title: "Uso tópico ocasional, con cabeza",
			intro: "Si aun así quieres usar aceite de oliva en la piel —en piel adulta, sana e intacta—, la versión prudente es esta. No es un tratamiento de nada:",
			tips: [
				{
					title: "Pruébalo antes en pequeño",
					text: "Un toque en el antebrazo y espera: si pica, enrojece o escuece, suspende. La tolerancia del ensayo de 2025 fue buena en piel sana; tu piel puede no ser la de ese ensayo."
				},
				{
					title: "Poco y ocasional, no diario",
					text: "El dato incómodo es de uso diario prolongado. Si lo usas como gesto ocasional (por ejemplo, tras la ducha en zonas secas), no lo conviertas en rutina de mañana y noche."
				},
				{
					title: "Ni en niños, ni en eccema, ni en heridas",
					text: "Fuera de la piel adulta sana, no improvises: sin respaldo en bebés y con señal de daño en barrera atópica, el sentido común es abstenerse y preguntar a un profesional."
				},
				{
					title: "Aceite fresco o cosmético formulado",
					text: "Para uso cosmético repetido, mejor un producto formulado y estable que el bote de cocina abierto hace un año. Y si huele a rancio, sea de cocina o de baño, no va a la piel."
				}
			]
		},
		faqTitle: "Preguntas frecuentes",
		faq: [
			{
				q: "¿El ensayo de 2025 prueba que el AOVE hidrata la piel?",
				a: "Prueba un efecto agudo concreto: una aplicación de 0,2 ml en el antebrazo de adultos sanos aumentó la hidratación y redujo el enrojecimiento a los 60 minutos, como la vaselina. No prueba beneficios a largo plazo ni en piel enferma, y en pérdida de agua la vaselina fue mejor. Es evidencia útil y acotada, no un cheque en blanco."
			},
			{
				q: "¿Por qué si hidrata puede dañar la barrera?",
				a: "Porque hidratar en agudo (dejar una película emoliente) y mantener la barrera en el tiempo son cosas distintas. El estudio de Danby et al. (2013) encontró que cuatro semanas de uso diario de oliva redujeron la integridad del estrato córneo en adultos, probablemente por su riqueza en oleico frente al linoleico del girasol. Por eso insistimos en ocasional, no en rutina diaria."
			},
			{
				q: "¿Puedo usar el AOVE de cocina como cosmético habitual?",
				a: "Como gesto ocasional en piel adulta sana, con tolerancia comprobada y aceite fresco, es una práctica tradicional sin gran riesgo. Como rutina diaria, no: para eso están los productos formulados, estables y probados en ese acabado. Y nunca en bebés, eccema, heridas o piel lesionada."
			},
			{
				q: "¿Sirve como protector solar o para «preparar» la piel al sol?",
				a: "No. El aceite de oliva no es un fotoprotector evaluado y no tiene SPF demostrado. Usarlo antes de tomar el sol no protege; la protección real es el fotoprotector adecuado y las medidas habituales de exposición."
			},
			{
				q: "¿Comer AOVE mejora la piel o las arrugas?",
				a: "No hay ninguna alegación autorizada en la UE en ese sentido. Las asociaciones entre patrón mediterráneo y envejecimiento cutáneo son observacionales y no aíslan el aceite. Lo autorizado para los polifenoles del oliva es la protección de los lípidos sanguíneos frente a la oxidación, con condiciones de dosis: está en la guía de salud."
			},
			{
				q: "¿Qué miro en una crema «de oliva» para que no me vendan humo?",
				a: "Tres cosas: el INCI (¿cuánto aceite de oliva lleva de verdad y en qué posición?), la alegación concreta (¿hidrata —medido— o promete «regenerar» —medicinal—?) y el soporte (¿han probado este producto o solo citan estudios con aceite puro?). Con los criterios del Reglamento 655/2013, esas tres preguntas desarman casi cualquier tarro milagro."
			}
		],
		ctaTitle: "Sigue aprendiendo",
		ctaText:
			"La mitad ingerida de esta historia está en la guía de salud; la mitad de la etiqueta, en la guía de etiquetas sin mitos. Y para catar aceites en persona, pásate por un encuentro.",
		ctaSalud: "Ver AOVE y salud",
		ctaEtiquetas: "Ver etiquetas sin mitos",
		ctaEncuentros: "Ver encuentros",
		methodEyebrow: "Método y fuentes",
		methodTitle: "Cómo se ha hecho esta guía",
		methodItems: [
			"Síntesis divulgativa original: no reproduce textos de los estudios ni de la normativa; los resume con palabras propias y declara los límites de cada dato.",
			"Evidencia aguda contrastada: Rubio-Santoyo et al. (2025, J Clin Med 14:4675), ensayo aleatorizado intraindividuo en 54 adultos sanos — hidratación y eritema a los 60 minutos; la vaselina redujo más la pérdida de agua (TEWL).",
			"Contrapeso contrastado: Danby et al. (2013, Pediatric Dermatology), 4 semanas de uso diario de oliva con reducción de la integridad del estrato córneo; revisiones de Lin et al. (2018) y Vaughn et al. (2018) sobre aceites tópicos y barrera.",
			"Marco legal verificado: Reglamento (CE) 1223/2009 (definición y límites del cosmético), Reglamento (UE) 655/2013 (seis criterios comunes de alegaciones) y, para el carril alimentario, Reglamento (UE) 432/2012 vía la guía de salud.",
			"Origen histórico: el capítulo «Aceite de oliva y piel» de Gallardo et al. (2001) sirvió como pista de tema; todas las afirmaciones actuales salen de las fuentes anteriores, no de aquel capítulo.",
			"Esta página es independiente, no es recomendación dermatológica y no sustituye el consejo de un profesional sanitario ante cualquier problema de piel."
		],
		sourcesTitle: "Bibliografía y normativa",
		sourceBook:
			"Rubio-Santoyo, A. et al. (2025). Effects of Extra Virgin Olive Oil and Petrolatum on Skin Barrier Function and Microtopography. Journal of Clinical Medicine, 14(13), 4675. — Danby, S.G. et al. (2013). Effect of olive and sunflower seed oil on the adult skin barrier. Pediatric Dermatology, 30(1). — Lin, T.-K. et al. (2018). Anti-Inflammatory and Skin Barrier Repair Effects of Topical Application of Some Plant Oils. IJMS, 19(1), 70. — Vaughn, A.R. et al. (2018). Natural Oils for Skin-Barrier Repair. Am J Clin Dermatol, 19, 103–117. — Gallardo, V. & Parera, A. (2001). Aceite de oliva y piel (capítulo histórico). — Reglamentos (CE) 1223/2009, (UE) 655/2013 y (UE) 432/2012.",
		sourceNote:
			"Guía original de AOVE & Co. Consulta los estudios en PubMed/PMC y los reglamentos en EUR-Lex para el texto completo.",
		updated: "Última actualización",
		breadcrumbHome: "Inicio",
		breadcrumbHistorias: "Publicaciones",
		breadcrumbCurrent: "Aceite y piel"
	},
	en: {
		metaTitle: "Olive oil and skin: what science says | AOVE & Co",
		metaDescription:
			"EVOO on skin, no hype: what the 2025 clinical trial measured, why daily use can damage the barrier, what a real olive cream contains and what no oil promises.",
		eyebrow: "Publications · Guide",
		badge: "Plain-language guide · Evidence-based cosmetics",
		h1Lead: "Olive oil and skin,",
		h1Highlight: "no hype.",
		lead: "“Moisturises”, “regenerates”, “natural, so it cannot hurt”: everything is promised about oil on skin. This guide separates what a clinical trial has actually measured from label promises, and puts the counterweight most marketing omits.",
		heroNote:
			"An original AOVE & Co explainer, with data checked against the reviews and clinical trials quoted below. It is not dermatological advice and replaces no healthcare professional.",
		intro: [
			"Olive oil has been on skin for millennia — soaps, unguents, rituals — and that tradition is precious cultural data. But tradition is not evidence: until recently almost everything said about its topical effect came from animal studies, cell plates or custom. In 2025 a randomised clinical trial finally measured what one application does on healthy human skin, and its result is interesting precisely because it is modest and bounded.",
			"And there is a second half marketing omits: the same oil that hydrates in five minutes can, used daily for weeks, weaken the skin barrier. Understanding both at once — without selling the first or hiding the second — is the aim of this guide."
		],
		carriles: {
			eyebrow: "01 · Three lanes",
			title: "Food, cosmetic or medicine: do not mix",
			p1: "Almost all the confusion comes from crossing three uses that law and science treat separately. Separated, everything gets clearer — and more modest.",
			p2: "A Mediterranean pattern rich in extra virgin has been associated in observational studies with slower skin ageing, but association is not a claim: for eating it you already have the health guide, with its single authorised claim (protection of blood lipids from oxidative damage, with conditions). Here we talk about what happens outside the skin, not inside it.",
			items: [
				{
					title: "Food (you eat it)",
					text: "EVOO as part of the dietary pattern. The EU only allows saying its polyphenols protect blood lipids from oxidative damage — with specific dose and content conditions. No authorised “younger skin” claim exists for eating oil."
				},
				{
					title: "Cosmetic (you apply it, formulated)",
					text: "A cream or body oil is a finished product, with its formula, preservative and testing behind it. It may say “moisturises” or “softens” if it measured that on the product; it may not present itself as a disease treatment."
				},
				{
					title: "Medicine (treats or cures)",
					text: "Wounds, burns, dermatitis or ulcers are medical territory. Olive being studied in animal wounds does not make it a home remedy: on damaged or diseased skin, healthcare advice first."
				}
			],
			callout: "If a sentence mixes all three lanes — “eat oil and regenerate your skin” — you know it is not serious."
		},
		agudo: {
			eyebrow: "02 · What was measured",
			title: "The 2025 trial: real effect, at 60 minutes",
			p1: "Rubio-Santoyo et al. (Granada, 2025) did what was missing: a within-person randomised trial in 54 healthy volunteers (mean age 28.6). One forearm area got 0.2 ml of organic cold-pressed extra virgin; another, pharmaceutical petrolatum; another, nothing. At 60 minutes they measured hydration, water loss, redness and texture with instruments.",
			p2: "The honest headline: EVOO hydrated and calmed redness like petrolatum at that point. But petrolatum won where the barrier matters most: it significantly reduced transepidermal water loss (TEWL), while with EVOO the drop was only a trend (p = 0.06). EVOO, admittedly, left more young cells at the surface: more “renewed-looking” skin in the 60-minute snapshot.",
			items: [
				{
					title: "It hydrated acutely",
					text: "Stratum-corneum hydration rose from 40.2 to 48.7 arbitrary units after EVOO (p < 0.001), practically matching petrolatum (49.2). As an occasional moisturiser on healthy skin, the data is on its side."
				},
				{
					title: "It calmed redness",
					text: "The erythema index fell similarly with both products (from ~232 to ~196 with EVOO and ~192 with petrolatum). Calming is not treating: there was no skin disease in the trial."
				},
				{
					title: "But petrolatum won on occlusion",
					text: "Only petrolatum significantly reduced water loss. In plain terms: EVOO leaves skin more comfortable at once; the pharmacy occlusive protects the barrier better at the same hour."
				}
			],
			callout: "One application, sixty minutes, healthy young skin: that is the proven territory. Beyond it, we are extrapolating."
		},
		contrapeso: {
			eyebrow: "03 · The counterweight",
			title: "Used daily, it can damage the barrier",
			p1: "Danby et al. (2013) applied olive oil daily for four weeks on adult forearms, with and without a history of atopic dermatitis. At the end, stratum-corneum integrity had significantly fallen and mild erythema appeared. With sunflower oil, it did not.",
			p2: "The accepted explanation lies in composition: olive is very rich in oleic and poor in linoleic acid — the reverse of sunflower. Oleic helps penetration, including of other things, but sustained it disrupts the lipids that form the “mortar” between skin bricks. That is why serious reviews (Lin et al. 2018; Vaughn et al. 2018) leave olive's “barrier repair” at “no evidence”.",
			items: [
				{
					title: "Acute ≠ daily",
					text: "Hydrating at 60 minutes says nothing about four weeks of daily use. They are different questions, and the second has an uncomfortable answer for pure olive oil."
				},
				{
					title: "No improvising on diseased or infant skin",
					text: "On atopic dermatitis, eczema, babies or damaged skin, home olive oil is not an evidence-backed option. Newborn studies are short pilots without long follow-up: prudence and professional advice."
				},
				{
					title: "“Natural” is no safety certificate",
					text: "An oxidised — rancid — oil on skin is the opposite of care: it smells bad because it has oxidised. If a cosmetic smells rancid, in the bin it goes, olive or almond alike."
				}
			],
			callout: "The same bottle can hydrate today and hinder tomorrow: the difference is frequency and the state of your barrier."
		},
		ingrediente: {
			eyebrow: "04 · In the formula",
			title: "What a real olive cream contains",
			p1: "In cosmetics, the “olive oil” on an INCI label (Olea Europaea Fruit Oil) is rarely kitchen extra virgin as-is: the formulator chooses stability, neutral odour and cost, and there refined oil or fractions beat extra virgin.",
			p2: "The star component of “olive” formulas is usually squalane — the hydrogenated, stable form of squalene — a well-behaved emollient that does not go rancid like unsaturated oil. Extra virgin phenols (hydroxytyrosol, oleuropein) and vitamin E matter as antioxidants, but in a cream they must survive the formula, the jar and your bathroom summer.",
			items: [
				{
					title: "Oleic: emollient and “door-opener”",
					text: "Olive's main fatty acid softens the surface and favours other ingredients' penetration. That same virtue is its problem in continuous use: by moving the barrier's “mortar”, it can also disorder it."
				},
				{
					title: "Squalane, not squalene",
					text: "Olive squalene oxidises easily; its hydrogenated cousin, squalane, is stable and widely used in cosmetics. A cream boasting olive squalane signals good formulation… and says nothing about your kitchen oil."
				},
				{
					title: "Antioxidants with a shelf life",
					text: "Tocopherols and phenols protect the formula from oxidation and are studied on skin, but an open oil in the light loses exactly that first. Opaque packaging, closed cap, no years in the pantry: in cosmetics too."
				}
			],
			callout: "An ingredient looking good on paper does not prove the cream works: in cosmetics the finished product rules, not the raw material."
		},
		etiqueta: {
			eyebrow: "05 · Reading labels",
			title: "Cosmetic claims have rules",
			p1: "In the EU, cosmetic claims must meet six common criteria (Regulation (EU) 655/2013). Translated into bathroom language, they are a handy checklist for any “miracle” jar.",
			p2: "And one limit worth knowing: a cosmetic may not present itself as a medicine. “Repairs” an altered barrier sounds like a medical device; “moisturises and softens” sounds like an honest cosmetic. If the promise sounds like treatment, the jar is invading another lane.",
			items: [
				{
					title: "Truthfulness: present, at an effective dose",
					text: "If it boasts an ingredient, it must be deliberately in the formula — and at a level capable of the effect. A token splash of olive in a petrolatum cream does not turn petrolatum into EVOO."
				},
				{
					title: "Evidential support: on that product",
					text: "The claim needs adequate, verifiable evidence relevant to that product and benefit. “A study of pure oil in animals” does not prove your anti-ageing cream works."
				},
				{
					title: "Honesty: do not exceed the evidence",
					text: "Presentation must not go beyond the supporting evidence or credit the product with what all products share. “Moisturises instantly” measured at 60 minutes does not license “barrier repaired in 7 days”."
				}
			],
			callout: "Before a miracle jar, three questions: which ingredient is boasted?, at what dose?, what evidence on this specific product?"
		},
		noPromete: {
			eyebrow: "06 · What it does not do",
			title: "What olive oil will not do for your skin",
			p1: "It pays to close the list of false promises as clearly as we opened the evidence. Not to discourage: to save you money and grief.",
			p2: "On skin ageing, what really weighs is accumulated sun, smoking and the overall pattern of life and diet. EVOO has its place in that pattern — as in the health guide — but no bottle, eaten or smeared, replaces daily sun protection of your choice.",
			items: [
				{
					title: "It is not a sunscreen",
					text: "Olive oil is not an evaluated photoprotector: no proven SPF, no substitute for sunscreen. Putting oil on and sunbathing expecting protection is among the worst things you can do to your skin."
				},
				{
					title: "It is not a home wound remedy",
					text: "Wound studies are in animals or with specific mixtures in clinical settings. On burns, wounds or ulcers, healthcare advice rules, not the kitchen bottle."
				},
				{
					title: "It does not rejuvenate by being eaten",
					text: "No authorised “younger skin” claim exists for eating EVOO. Olive phenols protect blood lipids from oxidation — that is authorised, with conditions; from there to promising fewer wrinkles lies an ocean of evidence nobody has crossed."
				}
			],
			callout: "If an oil promises sun, wounds and wrinkles all at once, that is not cosmetics: it is advertising."
		},
		practico: {
			eyebrow: "For the bathroom",
			title: "Occasional topical use, sensibly",
			intro: "If you still want olive oil on skin — on adult, healthy, intact skin — the prudent version is this. It treats nothing:",
			tips: [
				{
					title: "Patch-test first, small",
					text: "A dab on the forearm and wait: if it stings, reddens or burns, stop. Tolerability in the 2025 trial was good on healthy skin; yours may not be that trial's skin."
				},
				{
					title: "Little and occasional, not daily",
					text: "The uncomfortable data is about prolonged daily use. If you use it as an occasional gesture (say, after showering on dry areas), do not make it a morning-and-night routine."
				},
				{
					title: "Not on children, eczema or wounds",
					text: "Outside healthy adult skin, do not improvise: no backing in babies and a damage signal on atopic barrier mean abstain and ask a professional."
				},
				{
					title: "Fresh oil or a formulated cosmetic",
					text: "For repeated cosmetic use, a stable formulated product beats a year-open kitchen bottle. And if it smells rancid, kitchen or bathroom alike, it does not go on skin."
				}
			]
		},
		faqTitle: "Frequently asked questions",
		faq: [
			{
				q: "Does the 2025 trial prove EVOO moisturises skin?",
				a: "It proves a bounded acute effect: one 0.2 ml application on healthy adults' forearms raised hydration and reduced redness at 60 minutes, like petrolatum. It proves nothing long-term or on diseased skin, and petrolatum beat it on water loss. Useful, bounded evidence — not a blank cheque."
			},
			{
				q: "If it hydrates, why can it damage the barrier?",
				a: "Because hydrating acutely (leaving an emollient film) and maintaining the barrier over time are different things. Danby et al. (2013) found four weeks of daily olive use reduced stratum-corneum integrity in adults, probably due to its oleic richness versus sunflower's linoleic. Hence: occasional, not a daily routine."
			},
			{
				q: "Can I use kitchen EVOO as my regular cosmetic?",
				a: "As an occasional gesture on healthy adult skin, tolerance checked and oil fresh, it is a traditional practice with modest risk. As a daily routine, no: formulated, stable, product-tested cosmetics are for that. And never on babies, eczema, wounds or damaged skin."
			},
			{
				q: "Does it work as sunscreen or to “prepare” skin for sun?",
				a: "No. Olive oil is not an evaluated photoprotector and has no proven SPF. Using it before sunbathing protects nothing; real protection is suitable sunscreen plus usual exposure habits."
			},
			{
				q: "Does eating EVOO improve skin or wrinkles?",
				a: "No EU-authorised claim says so. Associations between Mediterranean pattern and skin ageing are observational and do not isolate oil. The authorised olive-polyphenol claim is protection of blood lipids from oxidative damage, with dose conditions: see the health guide."
			},
			{
				q: "What do I check on an “olive” cream so I am not sold smoke?",
				a: "Three things: the INCI (how much olive oil really, and where in the list?), the exact claim (measured “moisturises” vs medicinal “regenerates”?) and the support (tested on this product, or just citing pure-oil studies?). Under Regulation 655/2013 those three questions disarm nearly any miracle jar."
			}
		],
		ctaTitle: "Keep learning",
		ctaText:
			"The eaten half of this story is in the health guide; the labelled half in the labels-without-myths guide. And to taste oils in person, drop by a gathering.",
		ctaSalud: "See EVOO and health",
		ctaEtiquetas: "See labels without myths",
		ctaEncuentros: "See gatherings",
		methodEyebrow: "Method and sources",
		methodTitle: "How this guide was made",
		methodItems: [
			"Original plain-language synthesis: it reproduces no study or regulation text; it summarises them in our own words, stating each datum's limits.",
			"Acute evidence checked: Rubio-Santoyo et al. (2025, J Clin Med 14:4675), within-person randomised trial in 54 healthy adults — hydration and redness at 60 minutes; petrolatum reduced water loss more (TEWL).",
			"Counterweight checked: Danby et al. (2013, Pediatric Dermatology), 4 weeks of daily olive use reducing stratum-corneum integrity; reviews by Lin et al. (2018) and Vaughn et al. (2018) on topical oils and barrier.",
			"Legal frame verified: Regulation (EC) 1223/2009 (cosmetic definition and limits), Regulation (EU) 655/2013 (six common criteria for claims) and, for the food lane, Regulation (EU) 432/2012 via the health guide.",
			"Historical origin: the “Aceite de oliva y piel” chapter by Gallardo et al. (2001) served as a topic lead; every current claim comes from the sources above, not from that chapter.",
			"This page is independent, is not dermatological advice and replaces no healthcare professional on any skin problem."
		],
		sourcesTitle: "Bibliography and regulation",
		sourceBook:
			"Rubio-Santoyo, A. et al. (2025). Effects of Extra Virgin Olive Oil and Petrolatum on Skin Barrier Function and Microtopography. Journal of Clinical Medicine, 14(13), 4675. — Danby, S.G. et al. (2013). Effect of olive and sunflower seed oil on the adult skin barrier. Pediatric Dermatology, 30(1). — Lin, T.-K. et al. (2018). Anti-Inflammatory and Skin Barrier Repair Effects of Topical Application of Some Plant Oils. IJMS, 19(1), 70. — Vaughn, A.R. et al. (2018). Natural Oils for Skin-Barrier Repair. Am J Clin Dermatol, 19, 103–117. — Gallardo, V. & Parera, A. (2001). Aceite de oliva y piel (historical chapter). — Regulations (EC) 1223/2009, (EU) 655/2013 and (EU) 432/2012.",
		sourceNote:
			"An original AOVE & Co guide. See the studies on PubMed/PMC and the regulations on EUR-Lex for the full texts.",
		updated: "Last updated",
		breadcrumbHome: "Home",
		breadcrumbHistorias: "Publications",
		breadcrumbCurrent: "Olive oil and skin"
	}
};
