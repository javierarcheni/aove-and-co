import type { Lang, PageId } from "../i18n/config";

export interface QuizQuestion {
	id: string;
	question: string;
	options: string[];
	correct: number;
	explanation: string;
	link?: { pageId: PageId; label: string };
}

export interface QuizBand {
	min: number;
	max: number;
	title: string;
	text: string;
}

export interface QuizCopy {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	h1Lead: string;
	h1Highlight: string;
	lead: string;
	introTitle: string;
	introText: string;
	introTags: string[];
	perfectText: string;
	breadcrumbHome: string;
	breadcrumbHistorias: string;
	breadcrumbCurrent: string;
	startCta: string;
	startNote: string;
	questionLabel: string;
	ofLabel: string;
	nextCta: string;
	seeResultCta: string;
	correctLabel: string;
	wrongLabel: string;
	scoreLabel: string;
	shareCta: string;
	copied: string;
	retryCta: string;
	reviewTitle: string;
	reviewText: string;
	newsletterTitle: string;
	newsletterText: string;
	newsletterCta: string;
	disclaimer: string;
	learnEyebrow: string;
	learnTitle: string;
	learnText: string;
	learnLinks: { pageId: PageId; title: string; text: string }[];
	questions: QuizQuestion[];
	bands: QuizBand[];
}

export const quizCopy: Record<Lang, QuizCopy> = {
	es: {
		metaTitle: "¿Cuánto sabes de AOVE? Test de 27 preguntas | AOVE & Co",
		metaDescription:
			"Test de aceite de oliva virgen extra: 27 preguntas sobre etiquetas, variedades, precios, fraude, física, historia y cata. Con puntuación y explicación en cada respuesta.",
		eyebrow: "Juego · 27 preguntas",
		h1Lead: "¿Cuánto sabes de",
		h1Highlight: "aceite de oliva?",
		lead:
			"Veintisiete preguntas para comprobar lo que sabes —y lo que te han contado mal— sobre el aceite de oliva virgen extra: de la etiqueta y la cata al precio, el fraude, el olivar en seto y la genealogía del olivo. Sin registro, con puntuación y explicación en cada respuesta.",
		introTitle: "Veintisiete preguntas, una puntuación y ninguna trampa.",
		introText:
			"Etiquetas, variedades, rendimiento, salud, fritura, precio, fraude, física, historia y algún mito de sobremesa. Cada respuesta se explica al momento.",
		introTags: ["Etiquetas", "Variedades", "Precio y fraude", "Ciencia", "Historia", "Cata y cocina"],
		perfectText: "Nada que repasar: pleno al veintisiete.",
		breadcrumbHome: "Inicio",
		breadcrumbHistorias: "Publicaciones",
		breadcrumbCurrent: "¿Cuánto sabes de aceite de oliva?",
		startCta: "Empezar el test",
		startNote: "27 preguntas · 5 minutos · sin registro",
		questionLabel: "Pregunta",
		ofLabel: "de",
		nextCta: "Siguiente",
		seeResultCta: "Ver resultado",
		correctLabel: "Correcto",
		wrongLabel: "No era esa",
		scoreLabel: "Aciertos",
		shareCta: "Compartir resultado",
		copied: "Enlace copiado",
		retryCta: "Volver a jugar",
		reviewTitle: "Lo que se te ha escapado",
		reviewText: "Cada respuesta enlaza a la guía donde está explicado.",
		newsletterTitle: "¿Te ha gustado? Hay más.",
		newsletterText:
			"Recibe avisos de nuevos test, guías y encuentros. Sin ruido y sin rellenar formularios eternos.",
		newsletterCta: "Recibir avisos",
		disclaimer:
			"Test divulgativo basado en las guías de AOVE & Co. No sustituye una cata ni una analítica.",
		learnEyebrow: "Sigue aprendiendo",
		learnTitle: "De dónde salen las preguntas",
		learnText:
			"Cada respuesta se apoya en una guía publicada. Si fallas una, tienes el enlace para resolverla sin buscar en veinte webs.",
		learnLinks: [
			{
				pageId: "historiaEtiquetas",
				title: "La etiqueta sin mitos",
				text: "Virgen extra, acidez, prensado y extracción en frío: qué significan de verdad."
			},
			{
				pageId: "historiaControles",
				title: "Controles de almazara en llano",
				text: "Acidez, peróxidos, absorbancia UV y cata: qué mide la almazara y qué puedes mirar tú."
			},
			{
				pageId: "historiaPanel",
				title: "Así trabaja un panel de cata",
				text: "El método oficial del COI: copia azul, mediana y de 8 a 12 catadores entrenados."
			},
			{
				pageId: "historiaPorcentajes",
				title: "Los porcentajes de la aceituna",
				text: "Humedad, grasa y rendimiento industrial: por qué el 22 % del agricultor no es el 19,5 % de la almazara."
			},
			{
				pageId: "variedades",
				title: "24 variedades de aceituna",
				text: "Farga, Blanqueta, Picual, Arbequina y compañía, ordenadas por superficie."
			},
			{
				pageId: "historiaDops",
				title: "Las DOPs e IGPs del AOVE",
				text: "33 denominaciones y 3 IGP, mapa por comunidades y cómo verificar un sello al comprar."
			},
			{
				pageId: "historiaPrecio",
				title: "¿Por qué un AOVE cuesta 8 € y otro 30 €?",
				text: "Los seis eslabones del precio y cómo decidir cuándo pagar más merece la pena."
			},
			{
				pageId: "historiaFraude",
				title: "El fraude del AOVE",
				text: "Los controles de la UE, las operaciones policiales y los cinco escondites del engaño."
			},
			{
				pageId: "marcasBlancas",
				title: "Mapa de marcas blancas del AOVE",
				text: "Quién envasa para Mercadona, Lidl, Aldi, Día, Alcampo, Carrefour, Eroski y Consum, campaña 2026."
			},
			{
				pageId: "historiaSuperintensivo",
				title: "El olivar superintensivo y sus variedades",
				text: "Tradicional, intensivo y seto: Sikitita, Lecciana, Arbosana y el mapa mundial."
			},
			{
				pageId: "historiaFisica",
				title: "La física del AOVE",
				text: "Densidad, viscosidad y centrifugación: por qué una gota de agua cae por el aceite a 2 mm por minuto."
			},
			{
				pageId: "historiaMaquina",
				title: "Por qué tu almazara habla italiano",
				text: "Pieralisi, Alfa Laval y GEA: quién hizo tu almazara y qué son dos o tres fases."
			},
			{
				pageId: "historiaMundo",
				title: "El aceite español en el mundo",
				text: "Quién compra, qué paga cada mercado, la amenaza de EEUU y dónde está el crecimiento."
			},
			{
				pageId: "historiaEsmorzar",
				title: "Esmorzar valenciano con AOVE",
				text: "El ritual de media mañana desde el aceite: 6 bocatas clásicos y 3 propuestas."
			},
			{
				pageId: "historiaMaridaje",
				title: "Maridaje por variedad",
				text: "Pesa el plato, elige banda y busca tu plato en el buscador de 36 platos."
			},
			{
				pageId: "historiaSalud",
				title: "AOVE y salud",
				text: "Lo que dice la ciencia y la única declaración de polifenoles autorizada."
			},
			{
				pageId: "historiaPiel",
				title: "Aceite de oliva y piel",
				text: "Lo que midió el ensayo de 2025 y el riesgo del uso diario a secas."
			},
			{
				pageId: "historiaFrito",
				title: "Freír con AOVE",
				text: "Punto de humo, freidora de aire y qué pasa con los fenoles cuando calientas."
			},
			{
				pageId: "historiaPalmares",
				title: "Lo que un palmarés no te cuenta",
				text: "Datos de 591 registros y 8 listas: qué dicen los premios y qué no."
			},
			{
				pageId: "historiaAndalusi",
				title: "El aceite andalusí",
				text: "Aceite, aceituna, almazara y candil: palabras que llegaron del árabe."
			},
			{
				pageId: "historiaRoma",
				title: "Lo que consumían los romanos",
				text: "Dressel 20, tituli picti y el Monte Testaccio, la montaña de ánforas de Roma."
			},
			{
				pageId: "historiaGenealogia",
				title: "El árbol genealógico del olivo",
				text: "Las cuatro variedades fundadoras del Mediterráneo y la historia valenciana de la Farga."
			}
		],
		questions: [
			{
				id: "frio",
				question: "En la etiqueta, «extracción en frío» significa que el aceite se obtuvo…",
				options: [
					"De aceitunas recogidas con frío",
					"Por debajo de 27 ºC",
					"Sin filtrar y con posos",
					"Con prensa de capachos"
				],
				correct: 1,
				explanation:
					"La UE reserva esa mención para aceites obtenidos por debajo de 27 ºC. Que luego sea más o menos aromático depende del fruto, del tiempo hasta el molino y de la conservación.",
				link: { pageId: "historiaEtiquetas", label: "Leer la guía de etiquetas" }
			},
			{
				id: "categoria",
				question: "¿Cuál de estas categorías es una mezcla de aceite refinado y virgen?",
				options: ["Virgen extra", "Virgen", "Aceite de oliva (a secas)", "Lampante"],
				correct: 2,
				explanation:
					"El «aceite de oliva» a secas no es zumo directo: parte de un refinado y se mezcla con virgen. Los «suave» e «intenso» de estantería suelen ser esta categoría.",
				link: { pageId: "historiaEtiquetas", label: "Ver las categorías" }
			},
			{
				id: "acidez",
				question: "Una acidez de 0,3 % en la etiqueta quiere decir que el aceite…",
				options: [
					"Sabe más suave",
					"Tiene menos ácidos grasos libres",
					"Pica menos en garganta",
					"Es más verde"
				],
				correct: 1,
				explanation:
					"La acidez mide ácidos grasos libres, no sabor. Un 0,3 % habla de fruto sano y proceso limpio; el picor y el amargor son otra cosa.",
				link: { pageId: "historiaEtiquetas", label: "Acidez, sin confusión" }
			},
			{
				id: "color",
				question: "¿Un color verde intenso garantiza que el aceite es mejor?",
				options: [
					"Sí, siempre",
					"No: el color no puntúa en la cata oficial",
					"Solo si es ecológico",
					"Solo si es temprano"
				],
				correct: 1,
				explanation:
					"El color no puntúa en la cata oficial. El verde suele indicar fruto temprano, pero lo que cuenta es un frutado limpio, sin defectos, y una buena conservación.",
				link: { pageId: "historiaEtiquetas", label: "Por qué el color engaña" }
			},
			{
				id: "panel",
				question: "En la cata oficial del COI, ¿qué no se puntúa?",
				options: ["El olor", "El gusto", "El color", "El picor en garganta"],
				correct: 2,
				explanation:
					"El método oficial valora olor y gusto en una copia de tintación azul —el color ni se mira, para no condicionar—. Un panel cualificado lo forman entre 8 y 12 catadores entrenados unas 40 horas.",
				link: { pageId: "historiaPanel", label: "Ver cómo trabaja un panel" }
			},
			{
				id: "farga",
				question: "¿Qué variedad valenciana está ligada a olivos milenarios del norte de Castellón?",
				options: ["Picual", "Arbequina", "Farga", "Hojiblanca"],
				correct: 2,
				explanation:
					"La Farga es la variedad de referencia del norte de Castellón. Da un perfil de entrada dulce, amargo medio y picante ligero, con matices florales y de frutos secos.",
				link: { pageId: "variedades", label: "Ver la ficha de la Farga" }
			},
			{
				id: "rendimiento",
				question: "Para un litro de AOVE de aceituna verde hacen falta, más o menos…",
				options: ["2–3 kg", "4–5 kg", "5–6 kg", "8–10 kg"],
				correct: 2,
				explanation:
					"La aceituna verde trae menos aceite: unos 5–6 kg por litro frente a 4–5 kg de la madura. Por eso el temprano auténtico no puede costar como un convencional.",
				link: { pageId: "historiaPorcentajes", label: "Entender el rendimiento" }
			},
			{
				id: "efsa",
				question: "La declaración de salud sobre polifenoles exige…",
				options: [
					"5 g al día de cualquier aceite",
					"20 g al día de un aceite con al menos 5 mg de hidroxitirosol y derivados",
					"50 g al día de virgen extra",
					"No exige ninguna cantidad"
				],
				correct: 1,
				explanation:
					"Es la condición exacta del Reglamento UE 432/2012: 20 g al día —unas dos cucharadas— de un aceite con al menos 5 mg de hidroxitirosol y derivados. Los tempranos verdes suelen encajar, pero pide la analítica.",
				link: { pageId: "historiaSalud", label: "Leer la guía de salud" }
			},
			{
				id: "piel",
				question: "¿Es buena idea echarse aceite de oliva en la cara a diario?",
				options: [
					"Sí, es lo que llevan las cremas",
					"No está demostrado: puede alterar la barrera cutánea",
					"Solo si es virgen extra",
					"Solo en verano"
				],
				correct: 1,
				explanation:
					"El ácido oleico puede desorganizar la barrera de la piel —lo midió Danby en 2013— y el ensayo clínico de 2025 es más contenido que el marketing. En cosmética el aceite va formulado, no a secas.",
				link: { pageId: "historiaPiel", label: "Leer la guía de aceite y piel" }
			},
			{
				id: "freir",
				question: "¿Freír con AOVE es una mala idea?",
				options: [
					"Sí: humea antes y se degrada más",
					"No: es estable si no lo quemas",
					"Solo vale para frituras cortas",
					"Solo si es un aceite suave"
				],
				correct: 1,
				explanation:
					"El virgen extra aguanta bien la fritura por su equilibrio de ácido oleico y antioxidantes. El calor se lleva los fenoles con el tiempo: reserva el más intenso para crudo y usa uno medio para la sartén.",
				link: { pageId: "historiaFrito", label: "Freír sin miedo" }
			},
			{
				id: "airfryer",
				question: "La freidora de aire usa menos aceite… ¿pero qué no evita?",
				options: [
					"La grasa que ya lleva el congelado prefrito",
					"El tiempo de cocción",
					"Que el producto sea ultraprocesado",
					"Nada: lo evita todo"
				],
				correct: 0,
				explanation:
					"Las patatas prefritas y los nuggets ya vienen fritos en fábrica con aceite de semilla o palma: la freidora de aire termina esa fritura industrial. Su carril natural es justo el ultraprocesado, que en España ronda el 24 % de la energía de la dieta.",
				link: { pageId: "historiaFrito", label: "La freidora de aire, con datos" }
			},
			{
				id: "tiempo",
				question: "¿El aceite mejora con el tiempo, como el vino?",
				options: [
					"Sí, gana complejidad",
					"No: se consume en 9–12 meses tras la cosecha",
					"Solo el temprano",
					"Solo si está en tinaja"
				],
				correct: 1,
				explanation:
					"El aceite no mejora con el tiempo: la luz, el calor y el oxígeno lo oxidan. Guárdalo cerrado, fresco y oscuro, y consúmelo en 9–12 meses tras la cosecha.",
				link: { pageId: "historiaEtiquetas", label: "Cómo conservarlo" }
			},
			{
				id: "premio",
				question: "¿Un premio garantiza que un AOVE es el mejor para ti?",
				options: [
					"Sí, si es oro",
					"No: es una pista, no una verdad absoluta",
					"Solo si es ecológico",
					"Solo si es de Jaén"
				],
				correct: 1,
				explanation:
					"Un premio depende de la categoría, el panel, la cosecha y las muestras presentadas. Sirve para descubrir referencias, no para decidir por ti: prueba y compara.",
				link: { pageId: "historiaPalmares", label: "Lo que un palmarés no te cuenta" }
			},
			{
				id: "andalusi",
				question: "¿De dónde viene la palabra «aceite»?",
				options: [
					"Del latín oleum directamente",
					"Del árabe andalusí azzáyt, y este del arameo",
					"Del griego elaion",
					"Del francés huile"
				],
				correct: 1,
				explanation:
					"Lo certifica el DLE: aceite viene del árabe hispánico azzáyt (clásico azzayt, del arameo zaytā). Antes de esa palabra, el castellano decía óleo. Y aceituna es su diminutivo: «la aceitita».",
				link: { pageId: "historiaAndalusi", label: "Leer la guía andalusí" }
			},
			{
				id: "romanos",
				question: "¿Cómo llegaba el aceite de la Bética a Roma?",
				options: [
					"En botellas de vidrio selladas",
					"En ánforas Dressel 20, a granel por mar",
					"En toneles de madera",
					"En latas de hojalata"
				],
				correct: 1,
				explanation:
					"Las ánforas Dressel 20 —unos 60–70 litros— cruzaban el Mediterráneo selladas con corcho y numeradas con tituli picti. Los cascos vacíos se apilaron por millones en el Monte Testaccio, la montaña artificial de Roma.",
				link: { pageId: "historiaRoma", label: "Ver la guía de romanos" }
			},
			{
				id: "maridaje",
				question: "Al elegir el aceite para un plato, lo primero que hay que pesar es…",
				options: ["El color del plato", "El peso del plato", "El precio del aceite", "La forma de la botella"],
				correct: 1,
				explanation:
					"Plato ligero pide aceite delicado; plato contundente, aceite intenso; y en medio, la preparación decide. Tres preguntas y tres bandas, y aciertas casi siempre.",
				link: { pageId: "historiaMaridaje", label: "Ver el maridaje por variedad" }
			},
			{
				id: "mundo",
				question: "¿Qué país paga de media más caro el kilo de AOVE español entre sus grandes mercados?",
				options: ["Italia", "Estados Unidos", "Portugal", "Francia"],
				correct: 1,
				explanation:
					"Italia es el primer destino por valor (28 %, 1.419 M €), pero paga el kilo por debajo de la media. Estados Unidos es el segundo (15 %) y el que mejor paga: 5,07 €/kg, un 12 % sobre la media de destinos. Por eso su amenaza arancelaria pesa tanto.",
				link: { pageId: "historiaMundo", label: "Leer la guía de España en el mundo" }
			},
			{
				id: "maquina",
				question: "En una almazara de dos fases, frente a la de tres fases…",
				options: [
					"Se añade agua para separar mejor el aceite",
					"No se añade agua y se ahorra hasta un 95 %",
					"El orujo sale seco y listo para la orujera",
					"Se sustituye el decánter por una prensa de capachos"
				],
				correct: 1,
				explanation:
					"La de tres fases añade agua y saca tres chorros (aceite, agua de vegetación y orujo seco). La de dos fases no añade agua: salen aceite y orujo húmedo con el agua, ahorra hasta un 95 % de agua frente a la de tres (según GEA) y conserva mejor aromas y polifenoles. Es la dominante en España y Portugal.",
				link: { pageId: "historiaMaquina", label: "Ver por qué la almazara habla italiano" }
			},
			{
				id: "dop",
				question: "¿Qué exige una DOP que no exige una IGP?",
				options: [
					"Que al menos una fase ocurra en la zona",
					"Que todo el origen, la transformación y la elaboración ocurran en la zona delimitada",
					"Que el aceite sea ecológico",
					"Que sea de una sola variedad"
				],
				correct: 1,
				explanation:
					"En la DOP todo el aceite —origen, transformación y elaboración— se hace dentro de la zona delimitada. La IGP basta con que una fase ocurra en ella y pesa también la reputación del nombre. Ninguna garantiza por sí sola la variedad ni la calidad: eso lo dice la etiqueta y la cata. España tiene 33 DOP y 3 IGP de aceite de oliva virgen.",
				link: { pageId: "historiaDops", label: "Ver el mapa de DOPs e IGPs" }
			},
			{
				id: "esmorzar",
				question: "Según la guía del esmorzar valenciano, ¿qué AOVE pide un «blanco y negro» con habas?",
				options: [
					"Uno delicado, tipo arbequina o blanqueta",
					"Uno intenso que corte y limpie la grasa, tipo picual o cornicabra temprano",
					"Uno suave de semilla",
					"Ninguno: el bocadillo no lleva aceite"
				],
				correct: 1,
				explanation:
					"Longaniza y morcilla son fiesta grasa: piden contraste intenso, como el torrezno. La tortilla jugosa o la sepia, en cambio, van mejor con un aceite delicado; el caballo con ajos tiernos, con uno medio. La regla de bolsillo: bocata ligero, aceite delicado; potente o graso, medio o intenso.",
				link: { pageId: "historiaEsmorzar", label: "Leer la guía del esmorzar" }
			},
			{
				id: "controles",
				question: "En el laboratorio de la almazara, ¿qué miden los peróxidos?",
				options: [
					"La acidez libre",
					"La oxidación inicial del aceite",
					"El color y la turbidez",
					"El amargor y el picor"
				],
				correct: 1,
				explanation:
					"Los peróxidos son el primer aviso de oxidación: si suben, el aceite envejece antes y pierde frescura. La luz, el calor y el aire los disparan. La acidez libre mide otra cosa —ácidos grasos sueltos, con un máximo de 0,8 % para el virgen extra— y el amargor y el picor los evalúa la cata.",
				link: { pageId: "historiaControles", label: "Ver los controles de la almazara" }
			},
			{
				id: "precio",
				question: "¿Qué explica sobre todo que un micro-lote de 1.000 litros salga más caro que un AOVE de cooperativa?",
				options: [
					"Que la aceituna del pequeño siempre es mejor",
					"La escala: los costes fijos se reparten entre muchas menos botellas",
					"El IVA, que es más alto para los pequeños",
					"Que el pequeño no tiene laboratorio"
				],
				correct: 1,
				explanation:
					"Análisis, registro sanitario, etiqueta, web, ferias y pedidos pequeños de vidrio cuestan lo mismo para 1.000 botellas que para 1.000.000. El pequeño los reparte entre pocas; la cooperativa, entre muchísimas. No es que lo barato sea malo ni que lo caro sea siempre mejor: cada precio cuenta un trabajo distinto. El IVA del aceite es el superreducido del 4 % para todos desde 2025.",
				link: { pageId: "historiaPrecio", label: "Entender el precio del AOVE" }
			},
			{
				id: "superintensivo",
				question: "¿Qué distingue al olivar superintensivo, o en seto, del intensivo?",
				options: [
					"Sigue siendo un árbol individual, solo que con más riego",
					"Es un seto continuo de 1.500–2.500 olivos/ha que se cosecha con una máquina cabalgante",
					"Usa solo olivos centenarios y secano",
					"Su aceite es siempre de peor calidad que el tradicional"
				],
				correct: 1,
				explanation:
					"El intensivo (100–300 olivos/ha) mantiene el árbol con su copa; el seto (1.500–2.500 olivos/ha, unos 2,5 m de alto) es una pared continua que una cosechadora cabalgante recorre en 2–3 horas por hectárea. Exige regadío garantizado, invierte 10.000–14.000 €/ha y descansa en pocas variedades —Arbequina, Arbosana, Koroneiki— frente a cientos locales. Su aceite puede ser correcto o premium: el sistema no se lee en la etiqueta.",
				link: { pageId: "historiaSuperintensivo", label: "Leer la guía del olivar superintensivo" }
			},
			{
				id: "fisica",
				question: "¿Por qué el aceite flota sobre el agua y tarda tanto en separarse?",
				options: [
					"Porque el aceite es más denso que el agua",
					"Porque su densidad solo es un 9 % menor (0,91 frente a 1,00 g/cm³)",
					"Porque el aceite no es soluble en agua",
					"Porque la viscosidad del agua es 80 veces la del aceite"
				],
				correct: 1,
				explanation:
					"El aceite pesa unos 0,91 g/cm³ frente a 1,00 del agua: solo un 9 % menos, y por eso la diferencia de velocidad es tan pequeña. Una gota de agua dentro del aceite cae a 2 mm por minuto (12 cm/hora) porque la viscosidad del aceite es unas 80 veces la del agua. La centrifugadora no cambia la física: multiplica la gravedad entre 1.000 y 4.000 veces.",
				link: { pageId: "historiaFisica", label: "Leer la guía de la física del AOVE" }
			},
			{
				id: "fraude",
				question: "El 31–32 % de no conformidad de categoría en los controles europeos de 2023–24 significa que…",
				options: [
					"Uno de cada tres aceites del mercado es fraudulento",
					"No es la tasa del mercado: son controles dirigidos por riesgo, como advierte el Tribunal de Cuentas",
					"Un tercio de las botellas son de aceite de semilla",
					"La analítica fisicoquímica casi nunca acierta"
				],
				correct: 1,
				explanation:
					"Los controles oficiales buscan donde es más probable encontrar problemas, así que sus porcentajes no representan el mercado entero. Además, buena parte de esa no conformidad es degradación —aceite bueno mal guardado— y no fraude intencionado. ¿Dónde se esconde el engaño? En la categoría, el granel, el envasado pirata, el destino lejano y el robo. Y la cata es clave: la analítica cumple en el 93 % de los controles y la valoración organoléptica solo en el 68 %.",
				link: { pageId: "historiaFraude", label: "Leer la guía del fraude del AOVE" }
			},
			{
				id: "marcas",
				question: "¿Qué revela el mapa de marcas blancas del AOVE?",
				options: [
					"Que cada supermercado tiene un envasador distinto y exclusivo",
					"Que los mismos envasadores repiten entre cadenas rivales, y solo Mercadona publica su lista de proveedores y auditorías",
					"Que toda la marca blanca es aceite extranjero",
					"Que el «aceite de oliva» a secas declara siempre su origen"
				],
				correct: 1,
				explanation:
					"Sovena envasa para Mercadona, Lidl y Día; Acesur para cuatro cadenas; Migasa y Maeva también repiten. Tan solo Mercadona publica su lista de proveedores y sus auditorías de trazabilidad (origen 100 % español certificado). Además, en las mezclas la ley solo permite tres fórmulas genéricas de origen, y el «aceite de oliva» a secas —refinado más virgen— no está obligado a declararlo.",
				link: { pageId: "marcasBlancas", label: "Ver el mapa de marcas blancas" }
			},
			{
				id: "genealogia",
				question: "Según el atlas de parentesco del olivo de 2026, ¿cuál de estas es una de las cuatro variedades fundadoras del Mediterráneo?",
				options: ["Picual", "Arbequina", "Safrawi", "Hojiblanca"],
				correct: 2,
				explanation:
					"Las cuatro fundadoras son Gordal Sevillana, Lechín de Granada, Toffehi Tataouine y Safrawi. Picual, Hojiblanca y Arbequina son hijas o descendientes, no madres. Safrawi viajó por todo el Mediterráneo con una veintena de nombres y de ella desciende la Farga valenciana (cruce de un material local, «Patrón de Cabús», con Safrawi).",
				link: { pageId: "historiaGenealogia", label: "Ver el árbol genealógico del olivo" }
			}
		],
		bands: [
			{
				min: 0,
				max: 8,
				title: "Aprendiz de almazara",
				text: "Hay mucho aceite por descubrir. Empieza por la etiqueta y por una cata: en dos minutos cambia la forma de comprar."
			},
			{
				min: 9,
				max: 17,
				title: "Catador en prácticas",
				text: "Ya tienes lo básico. Te faltan un par de mitos por desmontar y algo de calle de almazara."
			},
			{
				min: 18,
				max: 24,
				title: "Nariz fina",
				text: "Se nota que has leído, catado y preguntado. Estás a un paso de discutir de fenoles sin mirar el móvil."
			},
			{
				min: 25,
				max: 27,
				title: "Maestro/a del AOVE",
				text: "Veinticinco a veintisiete. Puedes dar la cata, leer la etiqueta y desmontar el mito del punto de humo en la sobremesa."
			}
		]
	},
	en: {
		metaTitle: "Olive oil quiz: 27 questions with answers | AOVE & Co",
		metaDescription:
			"Extra virgin olive oil quiz: 27 questions on labels, varieties, prices, fraud, physics, history and tasting. With a score and an explanation for every answer.",
		eyebrow: "Quiz · 27 questions",
		h1Lead: "How much do you know about",
		h1Highlight: "olive oil?",
		lead:
			"Twenty-seven questions to check what you know —and what you have been told wrong— about extra virgin olive oil: from labels and tasting to price, fraud, hedgerow groves and the olive family tree. No sign-up, with a score and an explanation for every answer.",
		introTitle: "Twenty-seven questions, one score and no tricks.",
		introText:
			"Labels, varieties, yield, health, frying, price, fraud, physics, history and a few dinner-table myths. Every answer is explained on the spot.",
		introTags: ["Labels", "Varieties", "Price & fraud", "Science", "History", "Tasting & kitchen"],
		perfectText: "Nothing to review: perfect score.",
		breadcrumbHome: "Home",
		breadcrumbHistorias: "Publications",
		breadcrumbCurrent: "How much do you know about olive oil?",
		startCta: "Start the quiz",
		startNote: "27 questions · 5 minutes · no sign-up",
		questionLabel: "Question",
		ofLabel: "of",
		nextCta: "Next",
		seeResultCta: "See result",
		correctLabel: "Correct",
		wrongLabel: "Not quite",
		scoreLabel: "Correct answers",
		shareCta: "Share result",
		copied: "Link copied",
		retryCta: "Play again",
		reviewTitle: "What slipped past you",
		reviewText: "Each answer links to the guide where it is explained.",
		newsletterTitle: "Enjoyed it? There's more.",
		newsletterText:
			"Get new quizzes, guides and gathering dates. No noise and no endless forms.",
		newsletterCta: "Get updates",
		disclaimer:
			"An educational quiz based on AOVE & Co guides. It does not replace a tasting or a lab analysis.",
		learnEyebrow: "Keep learning",
		learnTitle: "Where the questions come from",
		learnText:
			"Every answer is backed by a published guide. If you miss one, the link is right there instead of twenty tabs.",
		learnLinks: [
			{
				pageId: "historiaEtiquetas",
				title: "Labels without myths",
				text: "Extra virgin, acidity, pressing and cold extraction: what they really mean."
			},
			{
				pageId: "historiaControles",
				title: "Mill controls, plainly",
				text: "Acidity, peroxides, UV absorbance and tasting: what the mill checks and what you can check."
			},
			{
				pageId: "historiaPanel",
				title: "Inside a tasting panel",
				text: "The official IOC method: blue glass, medians and 8 to 12 trained tasters."
			},
			{
				pageId: "historiaPorcentajes",
				title: "Olive percentages",
				text: "Moisture, fat and industrial yield: why the farmer's 22% is not the mill's 19.5%."
			},
			{
				pageId: "variedades",
				title: "24 olive varieties",
				text: "Farga, Blanqueta, Picual, Arbequina and the rest, ordered by area."
			},
			{
				pageId: "historiaDops",
				title: "Spain's olive oil PDOs & PGIs",
				text: "33 designations and 3 PGIs, the map by region and how to verify a seal."
			},
			{
				pageId: "historiaPrecio",
				title: "Why does one EVOO cost €8 and another €30?",
				text: "The six links of price and how to decide when paying more is worth it."
			},
			{
				pageId: "historiaFraude",
				title: "EVOO fraud",
				text: "EU controls, police operations and the five hiding places of deception."
			},
			{
				pageId: "marcasBlancas",
				title: "Private-label EVOO map",
				text: "Who bottles for Mercadona, Lidl, Aldi, Día, Alcampo, Carrefour, Eroski and Consum, 2026 campaign."
			},
			{
				pageId: "historiaSuperintensivo",
				title: "Super high-density olive farming",
				text: "Traditional, intensive and hedgerow: Sikitita, Lecciana, Arbosana and the world map."
			},
			{
				pageId: "historiaFisica",
				title: "The physics of EVOO",
				text: "Density, viscosity and centrifugation: why a water drop falls through oil at 2 mm per minute."
			},
			{
				pageId: "historiaMaquina",
				title: "Why your mill speaks Italian",
				text: "Pieralisi, Alfa Laval and GEA: who built your mill and what two or three phases mean."
			},
			{
				pageId: "historiaMundo",
				title: "Spanish oil in the world",
				text: "Who buys, what each market pays, the US threat and where growth is."
			},
			{
				pageId: "historiaEsmorzar",
				title: "Valencian esmorzar with EVOO",
				text: "The mid-morning ritual through oil: 6 classic bocadillos and 3 new ideas."
			},
			{
				pageId: "historiaMaridaje",
				title: "Pairing by variety",
				text: "Weigh the dish, pick a band and search among 36 crossed dishes."
			},
			{
				pageId: "historiaSalud",
				title: "EVOO and health",
				text: "What science says and the only authorised polyphenol claim."
			},
			{
				pageId: "historiaPiel",
				title: "Olive oil and skin",
				text: "What the 2025 trial measured and the risk of daily raw use."
			},
			{
				pageId: "historiaFrito",
				title: "Frying with EVOO",
				text: "Smoke point, the air fryer and what happens to phenols under heat."
			},
			{
				pageId: "historiaPalmares",
				title: "What an awards list doesn't tell you",
				text: "591 records from 8 lists: what awards say — and what they don't."
			},
			{
				pageId: "historiaAndalusi",
				title: "Andalusi olive oil",
				text: "Aceite, aceituna, almazara and candil: words that came from Arabic."
			},
			{
				pageId: "historiaRoma",
				title: "What Romans consumed",
				text: "Dressel 20, tituli picti and Monte Testaccio, Rome's mountain of amphorae."
			},
			{
				pageId: "historiaGenealogia",
				title: "The olive family tree",
				text: "The Mediterranean's four founding varieties and the Valencian story of Farga."
			}
		],
		questions: [
			{
				id: "cold",
				question: "On the label, “cold extraction” means the oil was obtained…",
				options: [
					"From olives picked in cold weather",
					"Below 27 °C",
					"Unfiltered, with sediment",
					"With a mat press"
				],
				correct: 1,
				explanation:
					"EU rules reserve that wording for oils obtained below 27 °C. How aromatic it ends up depends on the fruit, the time to the mill and storage.",
				link: { pageId: "historiaEtiquetas", label: "Read the labels guide" }
			},
			{
				id: "grade",
				question: "Which of these grades is a blend of refined and virgin oil?",
				options: ["Extra virgin", "Virgin", "Olive oil (plain)", "Lampante"],
				correct: 2,
				explanation:
					"Plain “olive oil” is not direct juice: it starts from refined oil and is blended with virgin. The “mild” and “intense” supermarket bottles are usually this grade.",
				link: { pageId: "historiaEtiquetas", label: "See the grades" }
			},
			{
				id: "acidity",
				question: "A label acidity of 0.3% means the oil…",
				options: [
					"Tastes milder",
					"Has fewer free fatty acids",
					"Stings less in the throat",
					"Is greener"
				],
				correct: 1,
				explanation:
					"Acidity measures free fatty acids, not flavour. 0.3% points to healthy fruit and clean processing; pungency and bitterness are a different matter.",
				link: { pageId: "historiaEtiquetas", label: "Acidity, without confusion" }
			},
			{
				id: "colour",
				question: "Does an intense green colour guarantee better quality?",
				options: [
					"Yes, always",
					"No: colour is not scored in official tasting",
					"Only if it is organic",
					"Only if it is early harvest"
				],
				correct: 1,
				explanation:
					"Colour is not scored in official tasting. Green usually points to early fruit, but what counts is clean fruitiness, no defects and good storage.",
				link: { pageId: "historiaEtiquetas", label: "Why colour misleads" }
			},
			{
				id: "panel",
				question: "In the official IOC tasting, what is not scored?",
				options: ["Smell", "Taste", "Colour", "Throat pungency"],
				correct: 2,
				explanation:
					"The official method scores smell and taste in a blue-tinted glass — colour is not even looked at, to avoid bias. A qualified panel has 8 to 12 tasters trained for some 40 hours.",
				link: { pageId: "historiaPanel", label: "See how a panel works" }
			},
			{
				id: "farga",
				question: "Which Valencian variety is linked to ancient trees in northern Castellón?",
				options: ["Picual", "Arbequina", "Farga", "Hojiblanca"],
				correct: 2,
				explanation:
					"Farga is the reference variety in northern Castellón. It gives a sweet entry, medium bitterness and light pungency, with floral and nutty notes.",
				link: { pageId: "variedades", label: "See the Farga profile" }
			},
			{
				id: "yield",
				question: "Roughly how many kilos of green olives does one litre of EVOO need?",
				options: ["2–3 kg", "4–5 kg", "5–6 kg", "8–10 kg"],
				correct: 2,
				explanation:
					"Green olives carry less oil: about 5–6 kg per litre, against 4–5 kg for ripe fruit. That is why genuine early harvest cannot cost the same as a conventional oil.",
				link: { pageId: "historiaPorcentajes", label: "Understand the yield" }
			},
			{
				id: "efsa",
				question: "The health claim on polyphenols requires…",
				options: [
					"5 g a day of any oil",
					"20 g a day of an oil with at least 5 mg of hydroxytyrosol and derivatives",
					"50 g a day of extra virgin",
					"No amount at all"
				],
				correct: 1,
				explanation:
					"It is the exact condition in EU Regulation 432/2012: 20 g a day —about two tablespoons— of an oil with at least 5 mg of hydroxytyrosol and derivatives. Early green oils often qualify, but ask for the analysis.",
				link: { pageId: "historiaSalud", label: "Read the health guide" }
			},
			{
				id: "skin",
				question: "Is putting olive oil on your face daily a good idea?",
				options: [
					"Yes, it is what creams contain",
					"Not proven: it can disrupt the skin barrier",
					"Only if it is extra virgin",
					"Only in summer"
				],
				correct: 1,
				explanation:
					"Free oleic acid can disrupt the skin barrier — measured by Danby in 2013 — and the 2025 clinical trial is far more modest than the marketing. In cosmetics the oil comes formulated, not raw.",
				link: { pageId: "historiaPiel", label: "Read the skin guide" }
			},
			{
				id: "frying",
				question: "Is frying with EVOO a bad idea?",
				options: [
					"Yes: it smokes sooner and degrades more",
					"No: it is stable if you do not burn it",
					"It only works for short frying",
					"Only if the oil is mild"
				],
				correct: 1,
				explanation:
					"Extra virgin handles frying well thanks to its oleic acid and antioxidants. Heat does strip phenols over time: keep the most intense oil for raw use and use a medium one in the pan.",
				link: { pageId: "historiaFrito", label: "Frying without fear" }
			},
			{
				id: "airfryer",
				question: "The air fryer uses less oil… but what does it not avoid?",
				options: [
					"The fat already carried by prefrozen food",
					"Cooking time",
					"The product being ultra-processed",
					"Nothing: it avoids it all"
				],
				correct: 0,
				explanation:
					"Prefried chips and nuggets arrive already fried at the factory in seed or palm oil: the air fryer finishes that industrial frying. Its natural lane is precisely ultra-processed food, which supplies about 24% of dietary energy in Spain.",
				link: { pageId: "historiaFrito", label: "The air fryer, with data" }
			},
			{
				id: "time",
				question: "Does oil improve with age, like wine?",
				options: [
					"Yes, it gains complexity",
					"No: consume it within 9–12 months of harvest",
					"Only early harvest does",
					"Only in clay jars"
				],
				correct: 1,
				explanation:
					"Oil does not improve with age: light, heat and oxygen oxidise it. Keep it sealed, cool and dark, and consume it within 9–12 months of harvest.",
				link: { pageId: "historiaEtiquetas", label: "How to store it" }
			},
			{
				id: "award",
				question: "Does an award guarantee an EVOO is the best for you?",
				options: [
					"Yes, if it is gold",
					"No: it is a clue, not absolute truth",
					"Only if it is organic",
					"Only if it is from Jaén"
				],
				correct: 1,
				explanation:
					"An award depends on the category, the panel, the harvest and the samples entered. It helps you discover references, not decide for you: taste and compare.",
				link: { pageId: "historiaPalmares", label: "What an awards list doesn't tell you" }
			},
			{
				id: "andalusi",
				question: "Where does the word “aceite” (oil) come from?",
				options: [
					"Directly from Latin oleum",
					"From Andalusi Arabic azzáyt, and before that Aramaic",
					"From Greek elaion",
					"From French huile"
				],
				correct: 1,
				explanation:
					"The Royal Academy's dictionary certifies it: aceite comes from Hispano-Arabic azzáyt (Classical azzayt, from Aramaic zaytā). Before that word, Spanish said óleo. And aceituna is its diminutive: “the little oil”.",
				link: { pageId: "historiaAndalusi", label: "Read the Andalusi guide" }
			},
			{
				id: "romans",
				question: "How did oil travel from Baetica to Rome?",
				options: [
					"In sealed glass bottles",
					"In Dressel 20 amphorae, in bulk by sea",
					"In wooden barrels",
					"In tin cans"
				],
				correct: 1,
				explanation:
					"Dressel 20 amphorae — some 60–70 litres — crossed the Mediterranean sealed with cork and numbered with tituli picti. The empty shards piled up by the millions at Monte Testaccio, Rome's artificial mountain.",
				link: { pageId: "historiaRoma", label: "See the Romans guide" }
			},
			{
				id: "pairing",
				question: "When choosing oil for a dish, the first thing to weigh is…",
				options: ["The dish's colour", "The dish's weight", "The oil's price", "The bottle's shape"],
				correct: 1,
				explanation:
					"A light dish asks for a delicate oil; a hearty dish, an intense one; in between, preparation decides. Three questions, three bands, and you are right almost every time.",
				link: { pageId: "historiaMaridaje", label: "See pairing by variety" }
			},
			{
				id: "world",
				question: "Which country pays the most, on average, per kilo of Spanish EVOO among its main markets?",
				options: ["Italy", "United States", "Portugal", "France"],
				correct: 1,
				explanation:
					"Italy is the leading destination by value (28%, €1,419 M) but pays below the average per kilo. The United States is second (15%) and pays the best: €5.07/kg, 12% above the destination average. That is why its tariff threat weighs so heavily.",
				link: { pageId: "historiaMundo", label: "Read the Spanish oil in the world guide" }
			},
			{
				id: "machine",
				question: "In a two-phase mill, compared with a three-phase one…",
				options: [
					"Water is added to separate the oil better",
					"No water is added and up to 95% is saved",
					"The pomace comes out dry and ready for the pomace plant",
					"The decanter is replaced by a mat press"
				],
				correct: 1,
				explanation:
					"Three-phase adds water and produces three streams (oil, vegetation water and dry pomace). Two-phase adds no water: oil and wet pomace with the water come out, saving up to 95% of water versus three-phase (according to GEA) and better preserving aromas and polyphenols. It dominates in Spain and Portugal.",
				link: { pageId: "historiaMaquina", label: "See why your mill speaks Italian" }
			},
			{
				id: "pdo",
				question: "What does a PDO require that a PGI does not?",
				options: [
					"At least one stage must happen in the zone",
					"The origin, processing and preparation of the whole oil must happen within the delimited zone",
					"The oil must be organic",
					"It must be a single variety"
				],
				correct: 1,
				explanation:
					"In a PDO the whole oil —origin, processing and preparation— is made inside the delimited zone. A PGI only requires one stage to take place there, and the name's reputation also counts. Neither guarantees the variety or quality by itself: that comes from the label and the tasting. Spain has 33 PDOs and 3 PGIs for virgin olive oil.",
				link: { pageId: "historiaDops", label: "See the PDO and PGI map" }
			},
			{
				id: "midmorning",
				question: "According to the Valencian esmorzar guide, which EVOO does a “blanco y negro” with broad beans ask for?",
				options: [
					"A delicate one, such as arbequina or blanqueta",
					"An intense one that cuts and cleans the fat, such as early picual or cornicabra",
					"A mild seed oil",
					"None: the bocadillo has no oil"
				],
				correct: 1,
				explanation:
					"Longaniza and morcilla are a fat feast: they ask for intense contrast, as with torrezno. A juicy omelette or cuttlefish, on the other hand, work better with a delicate oil; horse meat with tender garlic, with a medium one. Pocket rule: light bocadillo, delicate oil; hearty or fatty, medium or intense.",
				link: { pageId: "historiaEsmorzar", label: "Read the esmorzar guide" }
			},
			{
				id: "controls",
				question: "In the mill laboratory, what do peroxides measure?",
				options: [
					"Free acidity",
					"The oil's initial oxidation",
					"Colour and cloudiness",
					"Bitterness and pungency"
				],
				correct: 1,
				explanation:
					"Peroxides are the first warning of oxidation: if they rise, the oil ages sooner and loses freshness. Light, heat and air send them up. Free acidity measures something else —free fatty acids, with a 0.8% maximum for extra virgin— and bitterness and pungency are judged by tasting.",
				link: { pageId: "historiaControles", label: "See the mill controls" }
			},
			{
				id: "price",
				question: "What mainly explains why a 1,000-litre micro-batch costs more than a cooperative's EVOO?",
				options: [
					"The small producer's olives are always better",
					"Scale: fixed costs are spread across far fewer bottles",
					"VAT, which is higher for small producers",
					"The small producer has no laboratory"
				],
				correct: 1,
				explanation:
					"Testing, sanitary registration, labels, web, fairs and small glass orders cost the same for 1,000 bottles as for 1,000,000. The small producer spreads them across few; the cooperative, across very many. Cheap is not necessarily bad and expensive is not always better: each price tells a different story about the work. Olive oil has had Spain's 4% super-reduced VAT for everyone since 2025.",
				link: { pageId: "historiaPrecio", label: "Understand EVOO pricing" }
			},
			{
				id: "superhigh",
				question: "What sets super high-density (hedgerow) olive farming apart from intensive farming?",
				options: [
					"It is still an individual tree, just with more irrigation",
					"It is a continuous hedgerow of 1,500–2,500 trees/ha harvested by a straddle machine",
					"It only uses century-old trees and rainfed land",
					"Its oil is always worse than traditional groves'"
				],
				correct: 1,
				explanation:
					"Intensive farming (100–300 trees/ha) keeps the individual tree with its canopy; the hedgerow (1,500–2,500 trees/ha, ~2.5 m tall) is a continuous wall a straddle harvester crosses in 2–3 hours per hectare. It requires guaranteed irrigation, costs €10,000–14,000/ha to establish and rests on a few varieties —Arbequina, Arbosana, Koroneiki— against hundreds of local ones. Its oil can be honest or premium: the system is not printed on the label.",
				link: { pageId: "historiaSuperintensivo", label: "Read the super high-density guide" }
			},
			{
				id: "physics",
				question: "Why does oil float on water and take so long to separate?",
				options: [
					"Because oil is denser than water",
					"Because its density is only 9% lower (0.91 against 1.00 g/cm³)",
					"Because oil is not soluble in water",
					"Because water's viscosity is 80 times oil's"
				],
				correct: 1,
				explanation:
					"Oil weighs about 0.91 g/cm³ against water's 1.00: only 9% less, which is why the speed gap is so small. A drop of water inside oil falls at 2 mm per minute (12 cm/hour) because oil's viscosity is some 80 times water's. The centrifuge does not change the physics: it multiplies gravity 1,000 to 4,000 times.",
				link: { pageId: "historiaFisica", label: "Read the physics of EVOO guide" }
			},
			{
				id: "fraud",
				question: "The 31–32% category non-compliance in the 2023–24 EU controls means that…",
				options: [
					"One in three oils on the market is fraudulent",
					"It is not the market rate: these are risk-targeted controls, as the European Court of Auditors warns",
					"A third of bottles are seed oil",
					"Physicochemical analysis almost never gets it right"
				],
				correct: 1,
				explanation:
					"Official controls look where problems are most likely, so their percentages do not represent the whole market. Besides, much of that non-compliance is degradation —good oil badly stored— rather than intentional fraud. Where does deception hide? In the category, bulk, pirate bottling, distant destinations and theft. And tasting is key: chemical analysis complies in 93% of controls and organoleptic assessment in only 68%.",
				link: { pageId: "historiaFraude", label: "Read the EVOO fraud guide" }
			},
			{
				id: "labels",
				question: "What does the private-label EVOO map reveal?",
				options: [
					"Each supermarket has its own exclusive bottler",
					"The same bottlers repeat across rival chains, and only Mercadona publishes its supplier list and audits",
					"All private-label oil is foreign",
					"Plain “olive oil” always declares its origin"
				],
				correct: 1,
				explanation:
					"Sovena bottles for Mercadona, Lidl and Día; Acesur for four chains; Migasa and Maeva repeat too. Only Mercadona publishes its supplier list and traceability audits (certified 100% Spanish origin). Also, blends may only declare one of three generic origin formulas, and plain “olive oil” —refined plus virgin— is not required to declare origin at all.",
				link: { pageId: "marcasBlancas", label: "See the private-label map" }
			},
			{
				id: "genealogy",
				question: "According to the 2026 olive parentage atlas, which of these is one of the four founding varieties of the Mediterranean?",
				options: ["Picual", "Arbequina", "Safrawi", "Hojiblanca"],
				correct: 2,
				explanation:
					"The four founders are Gordal Sevillana, Lechín de Granada, Toffehi Tataouine and Safrawi. Picual, Hojiblanca and Arbequina are daughters or descendants, not mothers. Safrawi travelled across the Mediterranean under some twenty names, and Farga —the Valencian flagship— descends from it (a cross of local material, “Patrón de Cabús”, with Safrawi).",
				link: { pageId: "historiaGenealogia", label: "See the olive family tree" }
			}
		],
		bands: [
			{
				min: 0,
				max: 8,
				title: "Mill apprentice",
				text: "Plenty of oil left to discover. Start with the label and a tasting: two minutes can change how you buy."
			},
			{
				min: 9,
				max: 17,
				title: "Taster in training",
				text: "You have the basics. A couple of myths still need dismantling and a bit of mill-floor experience."
			},
			{
				min: 18,
				max: 24,
				title: "Fine nose",
				text: "You have read, tasted and asked. One step away from discussing phenols without checking your phone."
			},
			{
				min: 25,
				max: 27,
				title: "EVOO master",
				text: "Twenty-five to twenty-seven. You can lead the tasting, read the label and dismantle the smoke-point myth at dinner."
			}
		]
	}
};
