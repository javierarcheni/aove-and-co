import type { Lang } from "../i18n/config";

export interface SuperintensivoCopy {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	badge: string;
	h1Lead: string;
	h1Highlight: string;
	lead: string;
	heroNote: string;
	intro: string[];
	escalera: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		filas: { sistema: string; densidad: string; forma: string; cosecha: string; agua: string; vida: string }[];
		nota: string;
		cifras: { title: string; text: string }[];
	};
	generaciones: {
		eyebrow: string;
		title: string;
		p1: string;
		fundadoras: { title: string; text: string }[];
		nuevas: { title: string; text: string }[];
		callout: string;
	};
	ventajas: {
		eyebrow: string;
		title: string;
		p1: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	debates: {
		eyebrow: string;
		title: string;
		p1: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	mapa: {
		eyebrow: string;
		title: string;
		p1: string;
		items: { title: string; text: string }[];
		temporada: string;
		genetica: string;
		consumidor: string;
	};
	competencia: {
		eyebrow: string;
		title: string;
		p1: string;
		items: { title: string; text: string }[];
		sintesis: string;
	};
	datos: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		grafico: {
			title: string;
			unit: string;
			highlightLabel: string;
			otherLabel: string;
			source: string;
			rows: { nombre: string; valor: number; destacado?: boolean }[];
		};
		items: { title: string; text: string }[];
		callout: string;
	};
	videos: {
		eyebrow: string;
		title: string;
		intro: string;
		items: { title: string; text: string; videoId: string; caption: string }[];
	};
	botella: {
		eyebrow: string;
		title: string;
		items: { title: string; text: string }[];
	};
	herramienta: {
		eyebrow: string;
		title: string;
		intro: string;
		preguntas: { title: string; text: string }[];
		callout: string;
	};
	faqTitle: string;
	faq: { q: string; a: string }[];
	ctaTitle: string;
	ctaText: string;
	ctaVariedades: string;
	ctaValencia: string;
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

export const superintensivoCopy: Record<Lang, SuperintensivoCopy> = {
	es: {
		metaTitle: "Olivar superintensivo y sus variedades, explicados | AOVE & Co",
		metaDescription:
			"Tradicional, intensivo y superintensivo: qué cambia en el campo y en tu botella. Sikitita, Lecciana, Arbosana y Arbequina, el mapa mundial del seto y cómo elegir mejor antes de pagar.",
		eyebrow: "Publicaciones · Estándares",
		badge: "Estándares · Del olivar a la etiqueta",
		h1Lead: "El olivar que parece un viñedo:",
		h1Highlight: "lo que cambia en tu botella.",
		lead:
			"En quince años, una parte creciente del aceite que compras ha cambiado de forma: del árbol centenario al seto mecánico, con variedades creadas a propósito para él. Esta guía explica el cambio sin caricaturas: qué gana, qué debate, dónde compite con el olivar tradicional y cómo se nota en la copa.",
		heroNote:
			"Contenido divulgativo original de AOVE & Co, con literatura científica y datos de fuentes públicas citados al final. No recomendamos marcas concretas ni cobramos por aparecer.",
		intro: [
			"Si la última botella de AOVE que abriste sabía distinta a la de hace unos años, no fue solo la cosecha: detrás hay un cambio silencioso en el campo. Una parte creciente del aceite mundial ya no nace en un árbol centenario repartido por la ladera, sino en un seto continuo que una máquina atraviesa a velocidad, con variedades creadas a propósito para ese sistema.",
			"Casi nadie le ha explicado esto al comprador. Las escuelas y los viveros lo explican al agricultor; el consumidor se queda con adjetivos. Esta guía traduce el cambio a lo que te importa: qué es el olivar superintensivo, quiénes son sus variedades, qué gana y qué debate, y qué significa para la decisión de comprar."
		],
		escalera: {
			eyebrow: "01 · Qué es",
			title: "Tradicional, intensivo y superintensivo no son lo mismo",
			p1:
				"Es la confusión más habitual, incluso en prensa del sector. El olivar español moderno es una escalera de tres peldaños, y la diferencia no es de matiz: es de forma.",
			p2:
				"En el intensivo sigue siendo un árbol, con su copa formada. En el superintensivo el olivo desaparece como árbol y se convierte en geometría: un seto continuo diseñado para que una máquina lo atraviese a velocidad. Del primero al segundo cambia casi todo: la plantación, la poda, la cosecha, la inversión, el agua, la vida útil y el propio material genético.",
			filas: [
				{
					sistema: "Tradicional",
					densidad: "60–100 olivos/ha (menos en ladera)",
					forma: "Copa libre, árboles dispersos, siglos",
					cosecha: "Manual o vibración de tronco; cuadrillas",
					agua: "Secano en gran parte",
					vida: "Siglos (árboles individuales)"
				},
				{
					sistema: "Intensivo",
					densidad: "100–300 olivos/ha (marcos regulares, p. ej. 6×6 m)",
					forma: "Árbol individual con copa formada",
					cosecha: "Vibración de tronco + algo de manual",
					agua: "Riego frecuente, no condición absoluta",
					vida: "Décadas"
				},
				{
					sistema: "Superintensivo (en seto)",
					densidad: "1.500–2.500 olivos/ha (3,5–4 × 1,2–1,6 m)",
					forma: "Seto continuo de ~2,5 m × 75–80 cm",
					cosecha: "Cosechadora cabalgante: 2–3 h/ha",
					agua: "Regadío garantizado, condición no negociable",
					vida: "12–18 años prácticos (hasta 25–30 según obtentores)"
				}
			],
			nota:
				"Y después, el superintensivo en cifras propias: entrada en producción en 2–3 años (plena hacia el 5º), producción plena de 8–10 t/ha de fruta (picos de ~14 t/ha), agua de 2.500–3.500 m³/ha/año, inversión de implantación de 10.000–14.000 €/ha y retorno estimado en 4–5 años.",
			cifras: [
				{
					title: "Precocidad",
					text: "Produce desde el segundo o tercer año. Un olivar tradicional tarda 5–7 años solo en arrancar."
				},
				{
					title: "Productividad",
					text: "8–10 toneladas de fruta por hectárea en plena producción, con cosecha en 2–3 horas por hectárea y sin cuadrillas."
				},
				{
					title: "Inversión",
					text: "10.000–14.000 € por hectárea al implantar, con retorno estimado a 4–5 años si el agua y la gestión acompañan."
				}
			]
		},
		generaciones: {
			eyebrow: "02 · Las variedades",
			title: "Dos generaciones de variedades de seto",
			p1:
				"El seto mundial descansa en tres variedades fundadoras — y una segunda generación, creada a propósito en programas de mejora, apunta al segmento premium. La genealogía importa: la Lecciana es hija de la Arbosana cruzada con la Leccino italiana; la Sikitita, de Picual y Arbequina. El seto no inventa variedades: cruza las tradicionales para funcionar. Y el primer atlas de parentesco del olivo (2026) lo ha confirmado con genética: validó el cruce Arbequina × Picual detrás de Sikitita, Chiquitita y Martina, y descubrió el padre hasta ahora desconocido de la Arbosana ('Vaneta', una variedad local).",
			fundadoras: [
				{
					title: "Arbequina · Cataluña",
					text: "La variedad estándar del seto mundial. Vigor bajo-medio, precocidad y aceite suave y dulce, frutado bajo-medio: agradable y fácil. Domina las plantaciones superintensivas del planeta."
				},
				{
					title: "Arbosana · Penedès",
					text: "La más productiva del ensayo de referencia del seto (Ocaña, 15 campañas: 12.346 kg de aceituna y 2.141 kg de aceite/ha de media). Más de 70 % de oleico, polifenoles altos, perfil verde con notas de kiwi y manzana, y estabilidad alta: la favorita para exportación y coupages. Madura 20–25 días después de la Arbequina y es sensible al frío."
				},
				{
					title: "Koroneiki · Grecia",
					text: "La tercera del sistema a escala global. Vigor bajo, aceite intenso y estable. Completa el trío que sostiene el seto de los cinco continentes."
				}
			],
			nuevas: [
				{
					title: "Sikitita · UCO–IFAPA (2009)",
					text: "Cruce de Picual y Arbequina. Vigor el 60–70 % del de la Arbequina, porte llorón, hasta 2.000 olivos/ha. Aceite frutado y dulce, con amargo y picante equilibrados. La Sikitita 2 (2025) supera el 70 % de oleico, es más estable y madura 12–14 días antes que la Arbequina."
				},
				{
					title: "Lecciana · Univ. de Bari × Agromillora",
					text: "Arbosana × Leccino. Su sello: aceite con polifenoles de ~400–460 mg/kg en cosecha temprana — el doble que la Arbequina —, que encaja en los AOVE nutracéuticos de la declaración EFSA (≥ 250 mg/kg en 20 g diarios). Rendimiento graso 18–22 %, madura 7–10 días antes que la Arbequina, más tolerante al frío y al repilo, y aprobada en Apulia (2024) para zonas de Xylella. Fruta mayor: algo más de mosca si no se controla."
				},
				{
					title: "Oliana y el resto",
					text: "Otras variedades de seto de la misma escuela completan el catálogo comercial. El sistema entero se sostiene sobre un puñado de variedades protegidas en manos de obtentores — universidades públicas y empresas de planta madre — licenciadas a escala mundial."
				}
			],
			callout: "Tres variedades mundiales contra cientos locales: es el choque más silencioso — y el más importante a largo plazo — de todo este cambio."
		},
		ventajas: {
			eyebrow: "03 · Lo que gana",
			title: "Las ventajas reales del seto",
			p1:
				"No son marketing: son la razón de que el sistema haya cruzado continentes en dos décadas. Y ninguna tiene que ver con hacer mejor aceite: tienen que ver con hacerlo posible a precio.",
			items: [
				{
					title: "Mano de obra",
					text: "La cosecha manual es el mayor coste del olivar tradicional y su mayor fragilidad. La cabalgante cosecha 2–3 h/ha sin cuadrillas: en 1.000 ha de seto trabajan 4–5 personas, donde un intensivo necesita 400."
				},
				{
					title: "Precocidad",
					text: "Producción desde el segundo o tercer año y retorno en 4–5. Un agricultor ve rentabilidad en su vida activa, no en la de sus nietos."
				},
				{
					title: "Producción por hectárea",
					text: "8–10 t/ha frente a las pocas del olivar disperso: es lo que mantiene el aceite abundante y asequible en un sector donde el origen se paga por debajo del coste de producción."
				},
				{
					title: "Eficiencia por litro",
					text: "Bebe más agua por hectárea, pero produce más aceite por cada m³ de agua que el olivar disperso. La eficiencia hídrica por litro de aceite es superior."
				},
				{
					title: "Uniformidad",
					text: "Cosechar todo el seto de golpe permite tempranos industrializados consistentes, con la misma madurez en cada partícula de fruta."
				},
				{
					title: "Perfiles con carácter",
					text: "La segunda generación no busca solo rendimiento: Sikitita 2 y Lecciana apuntan a oleico alto, estabilidad y fenoles capaces de competir en concursos y de cumplir la exigencia EFSA de polifenoles."
				}
			],
			callout: "El seto no compite contra el tradicional en calidad: compite en eficiencia. Y la eficiencia, en un sector con el origen por debajo del coste, es lo que sostiene el precio de la estantería."
		},
		debates: {
			eyebrow: "04 · Lo que debate",
			title: "Los debates honestos",
			p1:
				"Este cambio no es gratis, y decirlo no es nostalgia: es información. Estos son los seis puntos donde el superintensivo abre preguntas que no tienen respuesta técnica — tienen respuesta social, ambiental y económica.",
			items: [
				{
					title: "Agua garantizada",
					text: "El modelo exige regadío con dotación asegurada de 2.500–3.500 m³/ha/año. En zonas de estrés hídrico, plantar superintensivo compite por un recurso social y político, no solo técnico: ¿dónde está esa agua y de dónde viene?"
				},
				{
					title: "Inversión y margen estrecho",
					text: "10.000–14.000 €/ha que solo se recuperan con agua, energía y gestión profesional. Pendiente mayor del 20 %: no viable. Parcela pequeña: tampoco. Y la vida práctica del seto ronda los 12–18 años: hay que planificar la renovación."
				},
				{
					title: "Paisaje y biodiversidad",
					text: "El seto es olivar lineal, parecido a un viñedo: monocultivo denso, menos hábitat, menos patrimonio. Frente al olivar centenario de ladera, que además es paisaje cultural y atractivo del oleoturismo."
				},
				{
					title: "Concentración varietal",
					text: "El seto mundial descansa en 2–3 variedades plantadas a escala planetaria. Menos diversidad genética = más vulnerabilidad agronómica, y más poder concentrado en los obtentores que controlan las licencias."
				},
				{
					title: "Mano de obra desplazada",
					text: "La mecanización elimina cuadrillas: eficiencia para la cuenta de resultados, cambio social para las comarcas olivareras que vivían de la recolección."
				},
				{
					title: "Calidad: distinta, no mejor ni peor",
					text: "El seto produce muchísimo aceite correcto y barato — y con las variedades nuevas, tempranos premium con fenoles altos. Pero la diversidad sensorial de cientos de variedades con terroir no la replica un sistema global de tres."
				}
			],
			callout: "Cada punto de debate es una decisión de territorio, no una cuenta pendiente de la técnica. Y al comprador le importa: decide qué paisaje sobrevive."
		},
		mapa: {
			eyebrow: "05 · El mapa mundial",
			title: "El seto no es una moda andaluza: es un fenómeno global",
			p1:
				"El sistema nació en España a mediados de los noventa, y su historia es catalana con arranque aragonés: un viticultor emprendedor del Penedès soñó con cultivar el olivo como se cultiva la vid en espaldera, y en 1994 esa idea se materializó en la primera plantación comercial del mundo, en la finca Valonga, cerca de Binéfar (Huesca). Del mismo corazón catalán salieron las dos variedades fundadoras —Arbequina de Les Garrigues, Arbosana del Penedès—, el vivero que impulsó el sistema (Agromillora) y la primera plantación comercial de Arbosana (La Boella, Tarragona, 1997). Desde ahí saltó a media España, a Francia, a California y a los cinco continentes. Hoy las ~400.000 ha de superintensivo del planeta — el 3,3 % de la superficie olivícola — generan cerca del 36 % de todo el AOVE mundial.",
			items: [
				{
					title: "España",
					text: "Más del 50 % de las hectáreas mundiales. Écija (Sevilla) es el epicentro: la mayor almazara del mundo moultura 110 millones de kilos de aceituna; 1.000 ha de seto se cosechan con 4–5 personas."
				},
				{
					title: "Portugal · Alentejo",
					text: "«El Silicon Valley de la olivicultura»: el país pasó de 24.000 t (2000) a 230.000 t de aceite, con ~60.000 ha de seto. La mitad de las almazaras nuevas son de capital foráneo, español mayoritariamente."
				},
				{
					title: "EE.UU. · California",
					text: "California Olive Ranch es el AOVE californiano líder; en 2026 lo adquirió el australiano Cobram Estate, que planifica más de 11 millones de litros anuales en California hacia 2036."
				},
				{
					title: "Australia",
					text: "Cobram Estate (Boundary Bend): 7.000 ha y 2,6 millones de árboles en Victoria, exportando alrededor de un tercio de su producción."
				},
				{
					title: "Chile",
					text: "Primera plantación superintensiva en 2001; superficie multiplicada por ocho en una década. Olisur lleva marcas premium del hemisferio sur a EE.UU. y Europa."
				},
				{
					title: "Francia, Túnez, Marruecos y más allá",
					text: "El seto salta continentes: zonas con agua regulada o capital de golfo plantan a escala industrial. La genética —Sikitita como «Chiquitita» en EE.UU., Lecciana de Bari— viaja con licencias por decenas de países."
				}
			],
			temporada:
				"La pieza estructural: Chile, Argentina y Australia cosechan entre abril y julio. El seto mecanizado convierte eso en aceite fresco contra-temporada: la cadena mundial ya puede vender «cosecha reciente» en enero, cuando el aceite español del año va camino de sus seis meses. España ya no compite solo contra Jaén y el Alentejo: compite contra un calendario.",
			genetica:
				"Y la genética también es global: las variedades del seto están protegidas y licenciadas en decenas de países. El superintensivo es, además de un sistema agronómico, una cadena de propiedad intelectual varietal que cruza continentes.",
			consumidor:
				"Para ti, la consecuencia es doble: marcas del seto mundial ya compiten en las estanterías de sus países con el mismo discurso de frescura y salud que las españolas, y el precio mundial — no solo el de Jaén — condiciona lo que pagas en Valencia."
		},
		competencia: {
			eyebrow: "06 · Dónde se compite",
			title: "El choque con el olivar tradicional, frente a frente",
			p1:
				"La competencia entre ambos mundos no es abstracta: se juega en cinco frentes concretos, y en casi todos la variedad es el arma. El dato que hay que subrayar: la mejora del seto no inventa variedades — cruza las tradicionales. Sikitita es Picual × Arbequina; Lecciana es Arbosana × Leccino, la variedad de los grandes aceites italianos.",
			items: [
				{
					title: "01 · Precio y volumen",
					text: "En el granel y el súper, la competencia ya está decidida: el seto produce a un coste que la cosecha manual no puede igualar. Nadie monta centenarios para competir con Écija o el Alentejo en precio."
				},
				{
					title: "02 · La estantería premium",
					text: "El terreno que era del tradicional (DOP, terroir, finca) ahora recibe tempranos de seto con polifenoles altos y datos de panel. La competencia real: temprano de seta contra temprano de finca, en la misma estantería y para el mismo comprador."
				},
				{
					title: "03 · El catálogo",
					text: "3–5 variedades mundiales contra cientos locales — picual, cornicabra, empeltre, farga, villalonga… Cada variedad local que deja de plantarse es un sabor que desaparece del mundo. La mejora del seto cruza esa genética tradicional para sobrevivir: su futuro depende de seguir teniendo de dónde cruzar."
				},
				{
					title: "04 · El agua y la tierra",
					text: "El seto necesita tierra llana mecánica con riego garantizado — y compite por ella también contra otros cultivos intensivos. El tradicional vive donde el seto no puede: ladera, secano, parcela pequeña. Su ventaja es de territorio y política, no de calidad."
				},
				{
					title: "05 · El calendario internacional",
					text: "El hemisferio sur cosecha en abril–julio y compite contra la frescura española justo en su punto débil. La variedad decide: ¿Koroneiki chilena de contra-temporada o picual español de diez meses? La frescura se defiende con cosecha y trazabilidad, no con adjetivos."
				},
				{
					title: "06 · El capital",
					text: "10.000–14.000 € por hectárea al implantar, riego garantizado, máquinas que pocas empresas ofrecen y variedades con licencia: el seto es un negocio de capital paciente, y el capital paciente tiene dueño. El resultado es visible: sociedades cotizadas comprando fincas y marcas (Cobram Estate adquirió California Olive Ranch en 2026 tras una ampliación de 178 millones de dólares), grupos con 7.000 hectáreas en el Alentejo y la mitad de las almazaras nuevas portuguesas con capital foráneo. El tradicional también era un negocio desigual — pero el seto alza el listón de entrada: donde antes se heredaba un olivar, ahora hay que financiar una fábrica de aceite."
				}
			],
			sintesis:
				"La competencia no es «seto contra tradicional» como bloques: es por tres recursos — el comprador de calidad, el agua con la tierra y el capital que mueve a los dos. En el primero, la variedad es el campo de batalla, porque es lo único que la etiqueta dice y la cata demuestra."
		},
		datos: {
			eyebrow: "07 · Los datos",
			title: "Qué variedades ganan los premios: lo dice nuestra base de datos",
			p1:
				"La pregunta se puede responder con datos propios. Hemos cruzado los registros premiados de seis fuentes de premios de la campaña 2025/26 (ESAO, EVOOLEUM, AOVE World Cup, Mario Solinas, WBOO y Flos Olei) — 591 registros en total — extrayendo la variedad que declara cada aceite premiado. Las fuentes que la publican aportan 402 menciones de 70 variedades distintas.",
			p2:
				"El resultado desmonta la idea de que el seto ya gana los concursos: las seis variedades del seto mundial (Arbequina, Koroneiki, Arbosana, Sikitita, Lecciana y Oliana) suman 69 menciones — el 17 % del total — mientras el Picual, por sí solo, acumula 83. Y las variedades nuevas del seto, las diseñadas para el segmento premium, apenas tienen medallas: Sikitita y Lecciana aparecen una vez cada una en los 591 registros.",
			grafico: {
				title: "Variedades más mencionadas en los premios 2025/26",
				unit: "Menciones sobre 402 con variedad declarada",
				highlightLabel: "Variedades del seto mundial",
				otherLabel: "Otras variedades",
				source:
					"Recuento de presencia sobre los 591 registros premiados de seis fuentes (ESAO, EVOOLEUM, AOVE World Cup, Mario Solinas, WBOO y Flos Olei): una mención por aceite premiado, sin ponderar calidad ni peso de cada lista. Se muestran las diez variedades individuales más mencionadas; Picudo y Picuda suman 14 entre ambas.",
				rows: [
					{ nombre: "Picual", valor: 83 },
					{ nombre: "Arbequina", valor: 46, destacado: true },
					{ nombre: "Hojiblanca", valor: 31 },
					{ nombre: "Cornicabra", valor: 16 },
					{ nombre: "Cobrançosa", valor: 15 },
					{ nombre: "Koroneiki", valor: 14, destacado: true },
					{ nombre: "Cordovil", valor: 10 },
					{ nombre: "Coratina", valor: 9 },
					{ nombre: "Empeltre", valor: 8 },
					{ nombre: "Verdeal", valor: 8 }
				]
			},
			items: [
				{
					title: "Picual: 83 menciones",
					text: "La variedad más premiada con diferencia. Las tradicionales españolas dominan el podio: Hojiblanca 31, Cornicabra 16, Empeltre 8, Picudo y Picuda 14 entre las dos."
				},
				{
					title: "El seto: 69 menciones",
					text: "Arbequina 46 (segunda del ranking), Koroneiki 14 y Arbosana 6 sostienen el bloque del seto; Sikitita y Lecciana, las «premium», una mención cada una."
				},
				{
					title: "El sur y el este",
					text: "Portugal ya pesa: Cobrançosa 15, Cordovil 10, Verdeal 8, Madural 5. Italia: Coratina 9, Frantoio 6. Y las valencianas están: Alfafarenca 5, Blanqueta 5, Manzanilla 6, Villalonga 4, Farga 2."
				}
			],
			callout:
				"El seto mundial genera cerca del 36 % del AOVE del planeta, pero concentra el 17 % de las menciones de variedad en los premios. La medalla, por ahora, la firma sobre todo el olivar tradicional."
		},
		videos: {
			eyebrow: "Para profundizar",
			title: "Los técnicos del IFAPA, en primera persona",
			intro:
				"Los dos frentes técnicos de esta guía —la poda según el sistema y las variedades resistentes a verticilosis y Xylella— explicados por los especialistas del IFAPA en su ciclo «Innovaciones en el Cultivo del Olivo» (Junta de Andalucía, 2020). Es material dirigido a agricultores: más técnico que el resto de esta guía, y por eso más valioso si quieres entender el campo.",
			items: [
				{
					title: "Poda del olivar en vaso y en seto: diferencias y similitudes",
					text: "Daniel Pérez Mohedano (IFAPA Alameda del Obispo) compara la poda de los tres sistemas — la misma escalera de nuestra sección 01, contada desde el campo. SERVIFAPA · Junta de Andalucía, octubre de 2020.",
					videoId: "_P_JgPh-VxE",
					caption: "Seminar del ciclo «Innovaciones en el Cultivo del Olivo» · SERVIFAPA, Junta de Andalucía."
				},
				{
					title: "Variedades resistentes a enfermedades vasculares: verticilosis y Xylella",
					text: "Alicia Serrano (IFAPA) explica la mejora genética frente a las enfermedades vasculares — el frente donde encajan la Lecciana y las candidatas alternativas al seto de Arbequina. SERVIFAPA · Junta de Andalucía, octubre de 2020.",
					videoId: "lXaN7gZcTgo",
					caption: "Seminar del ciclo «Innovaciones en el Cultivo del Olivo» · SERVIFAPA, Junta de Andalucía."
				}
			]
		},
		botella: {
			eyebrow: "08 · En tu botella",
			title: "Qué significa para lo que compras",
			items: [
				{
					title: "La etiqueta no dice el sistema",
					text: "Ni tradicional, ni intensivo ni superintensivo se declaran de forma obligatoria — y cuidado con «intensivo» en marketing: describe el campo, no la calidad. La triada del comprador (cosecha, variedad, origen) es aún más valiosa: variedad y finca en la etiqueta significan aceite con identidad."
				},
				{
					title: "El seto no es sinónimo de aceite malo",
					text: "Con cosecha temprana, molienda rápida y variedades como Sikitita 2 o Lecciana salen AOVEs honestos — y algunos premium con los polifenoles más altos del mercado. Lo cierto es la homogeneidad: un mundo de Arbequina sabe parecido a sí mismo."
				},
				{
					title: "El precio también cuenta la historia",
					text: "El aceite abundante y asequible del súper existe, en parte, gracias a la eficiencia del seto. Y el premium del seto compite de tú a tú con el premium de finca tradicional: comprueba cosecha y variedad antes de pagar."
				},
				{
					title: "El tradicional muere por costes, no por calidad",
					text: "Su cosecha manual es inviable con origen por debajo del coste de producción. Lo que sostiene al olivar centenario es la marca, la DOP, el oleoturismo y el comprador que paga por la historia. Cada compra de variedad local sostiene un paisaje que el granel no sostiene solo."
				},
				{
					title: "En cata: la variedad es el predictor",
					text: "Arbequina de seto: suave, dulce, «fácil». Arbosana: verde con notas de kiwi y manzana, más amargo y picor, persistente. Sikitita 2: frutado dulce con amargo y picante equilibrados. Lecciana: verde, intenso, amargo y picante marcado, polifenoles al doble. Koroneiki: intenso y estable."
				}
			]
		},
		herramienta: {
			eyebrow: "Herramienta",
			title: "Tres preguntas antes de pagar",
			intro:
				"El sistema de cultivo no se lee en la etiqueta, pero se deduce con tres preguntas. Es todo lo que hace falta.",
			preguntas: [
				{
					title: "¿Dice la etiqueta variedad y cosecha?",
					text: "Es la diferencia entre un aceite con identidad y un aceite industrial con adjetivos. Sin cosecha y variedad, la trazabilidad se acaba en el distribuidor."
				},
				{
					title: "¿Qué variedad es y qué perfil espera de ella?",
					text: "Arbequina suave, Lecciana o Sikitita con carácter, picual intenso, farga delicada: compra el perfil que tu mesa pide, no el que la botella dice que deberías querer."
				},
				{
					title: "¿Qué historia sostiene el precio?",
					text: "Si es premium: ¿temprano de seto con fenoles altos (lo compruebas en la ficha del productor) o finca tradicional de variedad local? Ambos son legítimos — que te sepan decir cuál es."
				}
			],
			callout: "Un temprano de Lecciana de seto y un temprano de farga de ladera pueden costar lo mismo en la estantería. Elegir entre ellos es elegir entre dos mundos agrícolas — y ya sabes cuáles son."
		},
		faqTitle: "Preguntas frecuentes",
		faq: [
			{
				q: "¿Intensivo y superintensivo son lo mismo?",
				a: "No. El intensivo (100–300 olivos/ha) sigue siendo un árbol individual con su copa, cosechado con vibración de tronco. El superintensivo (1.500–2.500 olivos/ha) convierte el olivar en un seto continuo cosechado con una máquina que cabalga sobre la fila. Cambian la forma, la poda, la cosecha, la inversión, el agua y la vida útil."
			},
			{
				q: "¿El aceite de seto es peor que el de olivar tradicional?",
				a: "No existe una respuesta universal. Con cosecha temprana y buena elaboración, el aceite de seto es correcto — y las variedades nuevas alcanzan polifenoles de primer nivel. Lo que cambia es la diversidad: el seto mundial descansa en 3–5 variedades, mientras el tradicional sostiene cientos con terroir propio."
			},
			{
				q: "¿Cómo reconozco si mi aceite viene de seto?",
				a: "La etiqueta no lo declara, y no hay obligación de hacerlo. Las pistas: si la botella dice variedad, finca y cosecha, el aceite tiene identidad verificable; si no dice nada, probablemente salió de la cadena industrial. La variedad también orienta: Arbequina y Arbosana son el estándar del seto mundial."
			},
			{
				q: "¿El olivar en seto es el futuro del olivar?",
				a: "Es el futuro del volumen: donde hay tierra llana, agua garantizada y escala, seguirá creciendo. Pero no es el futuro de toda la superficie: ladera, secano y parcela pequeña no son mecánicos, y ahí el olivar tradicional sobrevive con marca, DOP y oleoturismo. Son modelos complementarios, no sustitutivos."
			},
			{
				q: "¿Y qué pasa con el olivar tradicional?",
				a: "Su problema no es de calidad sino de costes: la cosecha manual es inviable con origen por debajo del coste de producción. Lo que lo sostiene es el precio de su historia: marca, denominación, turismo y compradores que pagan por la identidad. Cada compra premium de variedad local es lo que mantiene ese paisaje en pie."
			},
			{
				q: "¿Los polifenoles altos del seto valen lo que los del tradicional?",
				a: "La química no distingue el origen: lo que manda es la variedad, la madurez de cosecha y la elaboración. Un temprano de Lecciana o Sikitita 2 puede superar en fenoles a muchos aceites de finca tradicional. La diferencia está en la diversidad: el seto ofrece pocos perfiles muy bien ejecutados; el tradicional, muchos perfiles con identidad."
			},
			{
				q: "¿Por qué el sistema de cultivo no aparece en la etiqueta?",
				a: "Porque la normativa no lo exige. El consumidor puede deducirlo con cosecha, variedad y origen: son la información que sí es obligatoria y que un aceite con fundamento muestra. Si una botella solo presume de adjetivos, es señal de que no quiere que preguntes."
			},
			{
				q: "¿El superintensivo concentra el sector en pocas manos?",
				a: "Tiende a ello, y conviene decirlo sin rodeos: necesita 10.000–14.000 €/ha de inversión, riego garantizado, maquinaria y variedades con licencia, y eso deja fuera a quien no tiene capital o crédito. Los datos lo muestran: sociedades cotizadas comprando marcas y fincas, grupos con miles de hectáreas y capital foráneo en las nuevas almazaras portuguesas. El olivar tradicional también era desigual, pero el seto sube el listón de entrada. El contrapeso está en las cooperativas —que dan escala al pequeño— y en el comprador que paga por variedad, finca y cosecha: es el único mecanismo de mercado que sostiene a quien no puede competir en volumen."
			}
		],
		ctaTitle: "Del seto al vaso",
		ctaText:
			"Entender el campo es entender la copa. La diferencia entre un seto de Arbequina y una finca de farga no se lee en la etiqueta: se cata. En nuestros Encuentros mensuales en Valencia la vives en primera persona, con el productor delante y el vaso en la mano.",
		ctaVariedades: "Ver las 24 variedades principales",
		ctaValencia: "Ver la guía de AOVE en Valencia",
		ctaEncuentros: "Apuntarme a un Encuentro",
		methodEyebrow: "Método",
		methodTitle: "Cómo se ha construido esta guía",
		methodItems: [
			"Marco de sistemas: la escalera tradicional–intensivo–superintensivo con las densidades, cosechas, agua y vida útil de la revisión de sistemas de plantación del sector (Connor et al., Agriculture 2021) y fuentes de coste 2026 (SERP/carmonagro, infocampo, cocampo).",
			"Variedades: ensayo comparativo de Lecciana frente a Arbequina (Camposeo et al., Agronomy 2021, Universidad de Bari/Agromillora), fichas y publicaciones de la mejora UCO–IFAPA (Sikitita y Sikitita 2, HortScience 2008 y 2026) y datos de obtentores citados como fuentes comerciales, no científicas.",
			"Mapa mundial: prensa sectorial y fuentes de mercado (El País, 2022; informes anuales de Cobram Estate Olives, 2026) para España, Alentejo, California, Australia y Chile; estudio Juan Vilar para Agromillora (2022) citado con la matiza de quién lo encargó.",
			"Declara de salud EFSA: condición de ≥ 5 mg de hidroxitirosol y derivados en 20 g diarios (Reg. UE 432/2012), equivalente a ~250 mg/kg en el aceite, como en nuestra guía de salud.",
			"La competencia por variedades y los cinco frentes de mercado: síntesis propia a partir de los datos anteriores y de las piezas del proyecto (porcentajes, controles, variedades, precio, mundo).",
			"Datos del cruce de variedades (sección 07): análisis propio de AOVE & Co sobre los 591 registros premiados de la campaña 2025/26; las fuentes que publican la variedad (ESAO, EVOOLEUM y AOVE World Cup) aportan 402 menciones de 70 variedades distintas. Una mención por aceite premiado no pondera la calidad ni el peso de cada lista: es un recuento de presencia.",
			"Vídeos: dos webinars del ciclo IFAPA «Innovaciones en el Cultivo del Olivo» (SERVIFAPA, Junta de Andalucía, 2020) incrustados en esta guía — poda en vaso y seto (Daniel Pérez Mohedano) y variedades resistentes a verticilosis y Xylella (Alicia Serrano)."
		],
		sourcesTitle: "Fuentes",
		sourceBook:
			"Camposeo et al., Agronomy 11:2154 (2021) · Cabello et al., HortScience 61:1659 (2026, Sikitita 2) · Rallo et al., HortScience 43:529 (2008, Chiquitita) · Connor et al., Agriculture 11:494 (2021) · El País (2022) · Cobram Estate Olives, informe anual 2026 · Agromillora y Todolivo (fichas de obtentor) · estimaciones de coste del sector 2026 · Gómez-Gálvez et al., BMC Plant Biology 26:706 (2026, atlas de parentesco).",
		sourceNote:
			"Las cifras de costes de implantación son rangos orientativos publicados por el sector, no auditadas. Las fichas de variedades de obtentores se citan como fuente comercial y se contrastan con la literatura científica citada. Ninguna marca ni precio de producto concreto se recomienda en esta guía.",
		updated: "Actualizado",
		breadcrumbHome: "Inicio",
		breadcrumbHistorias: "Publicaciones",
		breadcrumbCurrent: "Olivar superintensivo y sus variedades"
	},
	en: {
		metaTitle: "Super high-density olive farming and its varieties, explained | AOVE & Co",
		metaDescription:
			"Traditional, intensive and super high-density: what changes in the grove and in your bottle. Sikitita, Lecciana, Arbosana and Arbequina, the world map of hedgerow olives, and how to choose better before you pay.",
		eyebrow: "Publications · Standards",
		badge: "Standards · From the grove to the label",
		h1Lead: "The olive grove that looks like a vineyard:",
		h1Highlight: "what changes in your bottle.",
		lead:
			"Over the last fifteen years, a growing share of the oil you buy has changed shape: from the century-old tree scattered on the hillside to the mechanical hedgerow, with varieties bred specifically for that system. This guide explains the shift without caricature: what it wins, what it debates, where it competes with traditional olive farming, and how it shows up in your glass.",
		heroNote:
			"Original editorial content by AOVE & Co, with scientific literature and public-source data cited at the end. We recommend no specific brands and we are not paid to feature anyone.",
		intro: [
			"If the last EVOO bottle you opened tasted different from a few years ago, it wasn't only the harvest: behind it lies a quiet change in the grove. A growing share of world oil no longer comes from a century-old tree on a slope, but from a continuous hedgerow that a machine drives through at speed, with varieties bred for that system.",
			"Almost nobody has explained this to buyers. Schools and nurseries explain it to farmers; consumers get adjectives. This guide translates the change into what matters to you: what super high-density farming is, who its varieties are, what it wins and what it debates, and what it means for a purchase decision."
		],
		escalera: {
			eyebrow: "01 · What it is",
			title: "Traditional, intensive and super high-density are not the same thing",
			p1:
				"It's the most common confusion, even in sector press. Modern Spanish olive farming is a three-step ladder, and the difference isn't a nuance: it's a matter of shape.",
			p2:
				"In intensive farming it is still a tree, with its trained canopy. In super high-density the olive tree stops being a tree and becomes geometry: a continuous hedgerow designed so a machine can drive through it at speed. From one to the other, almost everything changes: planting, pruning, harvest, investment, water, lifespan — and the plant material itself.",
			filas: [
				{
					sistema: "Traditional",
					densidad: "60–100 trees/ha (fewer on slopes)",
					forma: "Free canopy, scattered trees, centuries old",
					cosecha: "Hand picking or trunk shakers; crews",
					agua: "Mostly rainfed",
					vida: "Centuries (individual trees)"
				},
				{
					sistema: "Intensive",
					densidad: "100–300 trees/ha (regular frames, e.g. 6×6 m)",
					forma: "Individual tree with a trained canopy",
					cosecha: "Trunk shakers plus some hand work",
					agua: "Frequent irrigation, not an absolute condition",
					vida: "Decades"
				},
				{
					sistema: "Super high-density (hedgerow)",
					densidad: "1,500–2,500 trees/ha (3.5–4 × 1.2–1.6 m)",
					forma: "Continuous hedgerow ~2.5 m tall × 75–80 cm wide",
					cosecha: "Straddle harvester: 2–3 h/ha",
					agua: "Guaranteed irrigation, a non-negotiable condition",
					vida: "12–18 years in practice (up to 25–30 per breeders)"
				}
			],
			nota:
				"And then, super high-density in its own figures: production from the 2nd–3rd year (full by the 5th), 8–10 t/ha of fruit at full production (peaks of ~14 t/ha), water allocation of 2,500–3,500 m³/ha/year, establishment investment of €10,000–14,000/ha and an estimated payback of 4–5 years.",
			cifras: [
				{
					title: "Earliness",
					text: "It bears from the second or third year. A traditional grove takes 5–7 years just to get started."
				},
				{
					title: "Productivity",
					text: "8–10 tonnes of fruit per hectare at full production, harvested in 2–3 hours per hectare with no picking crews."
				},
				{
					title: "Investment",
					text: "€10,000–14,000 per hectare to establish, with an estimated payback in 4–5 years if water and management hold up."
				}
			]
		},
		generaciones: {
			eyebrow: "02 · The varieties",
			title: "Two generations of hedgerow varieties",
			p1:
				"The world's hedgerow system rests on three founding varieties — and a second generation, bred specifically in breeding programs, aims at the premium segment. The genealogy matters: Lecciana is the daughter of Arbosana crossed with the Italian Leccino; Sikitita, of Picual and Arbequina. The hedgerow doesn't invent varieties: it crosses the traditional ones to work. And the olive's first parentage atlas (2026) confirmed it genetically: it validated the Arbequina × Picual cross behind Sikitita, Chiquitita and Martina, and discovered the previously unknown father of Arbosana ('Vaneta', a local variety).",
			fundadoras: [
				{
					title: "Arbequina · Catalonia",
					text: "The standard variety of the world's hedgerows. Low-medium vigor, earliness, soft sweet oil with low-medium fruitiness: pleasant and easy. It dominates super high-density plantings across the planet."
				},
				{
					title: "Arbosana · Penedès",
					text: "The most productive variety in the hedgerow system's reference trial (Ocaña, 15 campaigns: 12,346 kg of olives and 2,141 kg of oil/ha on average). Over 70% oleic acid, high polyphenols, a green profile with kiwi and apple notes, and high stability: the favourite for export and blends. It ripens 20–25 days after Arbequina and is cold-sensitive."
				},
				{
					title: "Koroneiki · Greece",
					text: "The system's third variety at global scale. Low vigor, intense and stable oil. It completes the trio that holds up hedgerow farming on five continents."
				}
			],
			nuevas: [
				{
					title: "Sikitita · UCO–IFAPA (2009)",
					text: "Picual × Arbequina cross. Canopy volume 60–70% of Arbequina's, weeping habit, up to 2,000 trees/ha. Fruit-forward sweet oil with balanced bitter and pungency. Sikitita 2 (2025) exceeds 70% oleic acid, is more stable and ripens 12–14 days earlier than Arbequina."
				},
				{
					title: "Lecciana · Univ. of Bari × Agromillora",
					text: "Arbosana × Leccino. Its signature: oil with ~400–460 mg/kg of polyphenols in early harvest — double Arbequina's — fitting the nutraceutical EVOOs of the EFSA health claim (≥ 250 mg/kg in a 20 g daily serving). Fat yield 18–22%, ripens 7–10 days before Arbequina, more tolerant of cold and peacock spot, and approved in Apulia (2024) for Xylella-affected zones. Larger fruit: slightly more olive fly if unmanaged."
				},
				{
					title: "Oliana and the rest",
					text: "Other hedgerow varieties from the same school complete the commercial catalogue. The whole system rests on a handful of protected varieties held by breeders — public universities and mother-plant companies — licensed worldwide."
				}
			],
			callout: "Three world varieties against hundreds of local ones: it's the quietest clash — and the most important long-term — in this whole shift."
		},
		ventajas: {
			eyebrow: "03 · What it wins",
			title: "The real advantages of the hedgerow",
			p1:
				"They aren't marketing: they are the reason the system crossed continents in two decades. And none of them is about making better oil: they are about making oil possible at a price.",
			items: [
				{
					title: "Labour",
					text: "Hand harvesting is traditional olive farming's biggest cost and its biggest fragility. The straddle harvester covers 2–3 h/ha with no crews: in 1,000 ha of hedgerow, 4–5 people work, where intensive farming needs 400."
				},
				{
					title: "Earliness",
					text: "Production from the second or third year and payback in 4–5. A farmer sees profitability within a working life, not their grandchildren's."
				},
				{
					title: "Yield per hectare",
					text: "8–10 t/ha versus the scattered grove's few: it's what keeps oil abundant and affordable in a sector where origin trades below the cost of production."
				},
				{
					title: "Efficiency per litre",
					text: "It drinks more water per hectare, but produces more oil per cubic metre of water than the scattered grove. Water efficiency per litre of oil is higher."
				},
				{
					title: "Uniformity",
					text: "Harvesting the whole hedgerow at once enables consistent industrialized early-harvest oils, with the same maturity in every particle of fruit."
				},
				{
					title: "Profiles with character",
					text: "The second generation isn't chasing only yield: Sikitita 2 and Lecciana aim at high oleic, stability and phenols able to compete in contests and to meet the EFSA polyphenol requirement."
				}
			],
			callout: "The hedgerow doesn't compete with the traditional on quality: it competes on efficiency. And efficiency, in a sector trading below production cost, is what keeps the shelf price standing."
		},
		debates: {
			eyebrow: "04 · What it debates",
			title: "The honest debates",
			p1:
				"This shift is not free, and saying so isn't nostalgia: it's information. These are the six points where super high-density farming raises questions with no technical answer — the answers are social, environmental and economic.",
			items: [
				{
					title: "Guaranteed water",
					text: "The model requires irrigation with a secured allocation of 2,500–3,500 m³/ha/year. In water-stressed regions, planting hedgerows competes for a social and political resource, not just a technical one: where is that water, and where does it come from?"
				},
				{
					title: "Investment, narrow margin",
					text: "€10,000–14,000/ha recovered only with water, energy and professional management. Slopes over 20%: not viable. Small plots: not either. The hedgerow's practical lifespan is 12–18 years: renewal must be planned."
				},
				{
					title: "Landscape and biodiversity",
					text: "The hedgerow is linear olives, vineyard-like: dense monoculture, less habitat, less heritage. Against the century-old hillside grove, which is also cultural landscape and the draw of olive tourism."
				},
				{
					title: "Varietal concentration",
					text: "The world's hedgerows rest on 2–3 varieties planted at planetary scale. Less genetic diversity = more agronomic vulnerability, and more power concentrated in the breeders who control the licences."
				},
				{
					title: "Displaced labour",
					text: "Mechanization eliminates picking crews: efficiency on the balance sheet, social change for olive regions that lived off the harvest."
				},
				{
					title: "Quality: different, not better or worse",
					text: "The hedgerow produces a great deal of correct, affordable oil — and with the new varieties, premium early-harvest oils with high phenols. But the sensory diversity of hundreds of terroir varieties isn't something a global system of three can replicate."
				}
			],
			callout: "Every debate point is a territory decision, not a technical loose end. And it matters to buyers: it decides which landscape survives."
		},
		mapa: {
			eyebrow: "05 · The world map",
			title: "The hedgerow isn't an Andalusian fad: it's a global phenomenon",
			p1:
				"The system was born in Spain in the mid-1990s, and its history is Catalan with an Aragonese start: a winegrower from the Penedès dreamed of growing olives the way vines are grown on trellises, and in 1994 that idea became the world's first commercial plantation, at Finca Valonga near Binéfar (Huesca). From the same Catalan heartland came the two founding varieties — Arbequina from Les Garrigues, Arbosana from the Penedès — the nursery that drove the system (Agromillora), and the first commercial Arbosana planting (La Boella, Tarragona, 1997). From there it jumped across half of Spain, to France, California and five continents. Today the planet's ~400,000 ha of super high-density — 3.3% of olive area — generate close to 36% of all the world's EVOO.",
			items: [
				{
					title: "Spain",
					text: "More than half the world's hectares. Écija (Seville) is the epicentre: the world's largest mill processes 110 million kilos of olives; 1,000 ha of hedgerow are harvested by 4–5 people."
				},
				{
					title: "Portugal · Alentejo",
					text: "«The Silicon Valley of olive farming»: the country went from 24,000 t (2000) to 230,000 t of oil, with ~60,000 ha of hedgerow. Half the new mills have foreign capital, mostly Spanish."
				},
				{
					title: "USA · California",
					text: "California Olive Ranch is the leading Californian EVOO; in 2026 Australia's Cobram Estate acquired it, planning more than 11 million litres a year in California by 2036."
				},
				{
					title: "Australia",
					text: "Cobram Estate (Boundary Bend): 7,000 ha and 2.6 million trees in Victoria, exporting around a third of its production."
				},
				{
					title: "Chile",
					text: "First super high-density plantation in 2001; area multiplied eightfold in a decade. Olisur takes premium southern-hemisphere brands to the US and Europe."
				},
				{
					title: "France, Tunisia, Morocco and beyond",
					text: "The hedgerow jumps continents: regions with regulated water or Gulf capital plant at industrial scale. The genetics — Sikitita as «Chiquitita» in the US, Lecciana from Bari — travels under licences across dozens of countries."
				}
			],
			temporada:
				"The structural piece: Chile, Argentina and Australia harvest between April and July. Mechanized hedgerows turn that into counter-season fresh oil: the global chain can already sell «recent harvest» in January, when the Spanish year's oil is heading into its six months. Spain no longer competes only with Jaén and the Alentejo: it competes against a calendar.",
			genetica:
				"And the genetics are global too: hedgerow varieties are protected and licensed across dozens of countries. Super high-density is, beyond an agronomic system, a chain of varietal intellectual property crossing continents.",
			consumidor:
				"For you, the consequence is double: world hedgerow brands already compete on their own countries' shelves with the same freshness-and-health pitch as the Spanish ones, and the world price — not only Jaén's — conditions what you pay in Valencia."
		},
		competencia: {
			eyebrow: "06 · Where it competes",
			title: "The clash with traditional olive farming, face to face",
			p1:
				"The competition between the two worlds isn't abstract: it plays out on five concrete fronts, and in almost all of them the variety is the weapon. The fact to underline: hedgerow breeding doesn't invent varieties — it crosses the traditional ones. Sikitita is Picual × Arbequina; Lecciana is Arbosana × Leccino, the variety behind Italy's great oils.",
			items: [
				{
					title: "01 · Price and volume",
					text: "In bulk and supermarkets the contest is already decided: the hedgerow produces at a cost hand harvesting cannot match. Nobody plants century-old groves to compete with Écija or the Alentejo on price."
				},
				{
					title: "02 · The premium shelf",
					text: "Ground that belonged to the traditional world (PDO, terroir, named estate) now receives hedgerow early-harvest oils with high phenols and panel data. The real contest: hedgerow early harvest versus estate early harvest, on the same shelf, for the same buyer."
				},
				{
					title: "03 · The catalogue",
					text: "3–5 world varieties against hundreds of local ones — picual, cornicabra, empeltre, farga, villalonga… Every local variety that stops being planted is a flavour disappearing from the world. Hedgerow breeding crosses that traditional genetics to survive: its future depends on having more to cross."
				},
				{
					title: "04 · Water and land",
					text: "The hedgerow needs flat, machine-friendly land with guaranteed irrigation — and competes for it against other intensive crops too. The traditional grove lives where the hedgerow can't: slopes, rainfed land, small plots. Its edge is territory and policy, not quality."
				},
				{
					title: "05 · The international calendar",
					text: "The southern hemisphere harvests in April–July and competes against Spanish freshness exactly at its weakest point. The variety decides: a Chilean Koroneiki from the counter-season, or a ten-month-old Spanish picual? Freshness is defended with harvest and traceability, not adjectives."
				},
				{
					title: "06 · Capital",
					text: "€10,000–14,000 per hectare to establish, guaranteed irrigation, machines only a few companies offer, licensed varieties: the hedgerow is a patient-capital business, and patient capital has owners. The result is visible: listed companies buying estates and brands (Cobram Estate acquired California Olive Ranch in 2026 after a $178 million raise), groups with 7,000 hectares in the Alentejo, and half of Portugal's new mills with foreign capital. Traditional farming was already an unequal business — but the hedgerow raises the entry bar: where an olive grove used to be inherited, an oil factory now has to be financed."
				}
			],
			sintesis:
				"The competition isn't «hedgerow versus traditional» as blocks: it's over three resources — the quality buyer, water with land, and the capital that moves both. In the first, the variety is the battleground, because it's the only thing the label states and tasting can prove."
		},
		datos: {
			eyebrow: "07 · The data",
			title: "Which varieties win the awards: our own database says it",
			p1:
				"The question can be answered with our own data. We cross-referenced the awarded records of six award sources for the 2025/26 campaign (ESAO, EVOOLEUM, EVOO World Cup, Mario Solinas, WBOO and Flos Olei) — 591 records in total — extracting the variety each awarded oil declares. The sources that publish it contribute 402 mentions of 70 distinct varieties.",
			p2:
				"The result dismantles the idea that the hedgerow already wins the contests: the six world hedgerow varieties (Arbequina, Koroneiki, Arbosana, Sikitita, Lecciana and Oliana) total 69 mentions — 17% of the total — while Picual alone accumulates 83. And the hedgerow's new premium varieties barely have medals: Sikitita and Lecciana appear once each across the 591 records.",
			grafico: {
				title: "Most-mentioned varieties in the 2025/26 awards",
				unit: "Mentions out of 402 with a declared variety",
				highlightLabel: "World hedgerow varieties",
				otherLabel: "Other varieties",
				source:
					"Presence count across the 591 awarded records from six sources (ESAO, EVOOLEUM, EVOO World Cup, Mario Solinas, WBOO and Flos Olei): one mention per awarded oil, without weighting quality or each list's weight. Shown: the ten most-mentioned individual varieties; Picudo and Picuda add up to 14 between them.",
				rows: [
					{ nombre: "Picual", valor: 83 },
					{ nombre: "Arbequina", valor: 46, destacado: true },
					{ nombre: "Hojiblanca", valor: 31 },
					{ nombre: "Cornicabra", valor: 16 },
					{ nombre: "Cobrançosa", valor: 15 },
					{ nombre: "Koroneiki", valor: 14, destacado: true },
					{ nombre: "Cordovil", valor: 10 },
					{ nombre: "Coratina", valor: 9 },
					{ nombre: "Empeltre", valor: 8 },
					{ nombre: "Verdeal", valor: 8 }
				]
			},
			items: [
				{
					title: "Picual: 83 mentions",
					text: "The most awarded variety by far. Traditional Spanish varieties dominate the podium: Hojiblanca 31, Cornicabra 16, Empeltre 8, Picudo and Picuda 14 between the two."
				},
				{
					title: "The hedgerow: 69 mentions",
					text: "Arbequina 46 (second in the ranking), Koroneiki 14 and Arbosana 6 hold up the hedgerow block; Sikitita and Lecciana, the «premium» ones, one mention each."
				},
				{
					title: "South and east",
					text: "Portugal now weighs in: Cobrançosa 15, Cordovil 10, Verdeal 8, Madural 5. Italy: Coratina 9, Frantoio 6. And the Valencian ones are there: Alfafarenca 5, Blanqueta 5, Manzanilla 6, Villalonga 4, Farga 2."
				}
			],
			callout:
				"The world hedgerow generates close to 36% of the planet's EVOO, yet it concentrates 17% of the variety mentions in awards. The medal, for now, is signed mostly by traditional olive farming."
		},
		videos: {
			eyebrow: "Go deeper",
			title: "The IFAPA specialists, in first person",
			intro:
				"The two technical fronts of this guide —pruning by system and varieties resistant to verticillium and Xylella— explained by IFAPA specialists in their cycle «Innovations in Olive Cultivation» (Junta de Andalucía, 2020). It's farmer-directed material: more technical than the rest of this guide, and for that reason all the more valuable if you want to understand the grove.",
			items: [
				{
					title: "Pruning the olive in vase and hedgerow: differences and similarities",
					text: "Daniel Pérez Mohedano (IFAPA Alameda del Obispo) compares pruning across the three systems — the same ladder of our section 01, told from the field. SERVIFAPA · Junta de Andalucía, October 2020.",
					videoId: "_P_JgPh-VxE",
					caption: "Seminar of the cycle «Innovations in Olive Cultivation» · SERVIFAPA, Junta de Andalucía."
				},
				{
					title: "Varieties resistant to vascular diseases: verticillium and Xylella",
					text: "Alicia Serrano (IFAPA) explains the breeding work against vascular diseases — the front where Lecciana and the alternative candidates to the Arbequina hedgerow fit. SERVIFAPA · Junta de Andalucía, October 2020.",
					videoId: "lXaN7gZcTgo",
					caption: "Seminar of the cycle «Innovations in Olive Cultivation» · SERVIFAPA, Junta de Andalucía."
				}
			]
		},
		botella: {
			eyebrow: "08 · In your bottle",
			title: "What it means for what you buy",
			items: [
				{
					title: "The label doesn't state the system",
					text: "Traditional, intensive or super high-density isn't declared by law — and beware of «intensive» in marketing: it describes the field, not quality. The buyer's triad (harvest, variety, origin) matters even more: variety and estate on the label mean an oil with identity."
				},
				{
					title: "Hedgerow isn't a synonym for bad oil",
					text: "With early harvest, fast milling and varieties like Sikitita 2 or Lecciana, honest EVOOs come out — some premium with the market's highest polyphenols. What is true is homogeneity: a world of Arbequina tastes like itself."
				},
				{
					title: "Price also tells the story",
					text: "The abundant, affordable supermarket oil exists partly thanks to hedgerow efficiency. And hedgerow premium competes head to head with traditional-estate premium: check harvest and variety before paying."
				},
				{
					title: "The traditional dies of costs, not quality",
					text: "Hand harvesting is unviable with origin below production cost. What sustains the century-old grove is brand, PDO, olive tourism and buyers who pay for the story. Every premium local-variety purchase sustains a landscape bulk oil alone cannot."
				},
				{
					title: "In tasting: the variety is the predictor",
					text: "Hedgerow Arbequina: soft, sweet, easy. Arbosana: green with kiwi and apple notes, more bitter and pungent, persistent. Sikitita 2: sweet fruitiness with balanced bitter and pungency. Lecciana: green, intense, marked bitter and pungent, double the polyphenols. Koroneiki: intense and stable."
				}
			]
		},
		herramienta: {
			eyebrow: "Tool",
			title: "Three questions before paying",
			intro:
				"The farming system can't be read on the label, but it can be inferred with three questions. That's all it takes.",
			preguntas: [
				{
					title: "Does the label state variety and harvest?",
					text: "It's the difference between an oil with identity and an industrial oil with adjectives. Without harvest and variety, traceability ends at the distributor."
				},
				{
					title: "Which variety, and what profile do you expect from it?",
					text: "Soft Arbequina, characterful Lecciana or Sikitita, intense picual, delicate farga: buy the profile your table asks for, not the one the bottle says you should want."
				},
				{
					title: "What story backs the price?",
					text: "If it's premium: an early hedgerow oil with high phenols (you can check it in the producer's technical sheet) or a traditional estate of a local variety? Both are legitimate — they should be able to tell you which one it is."
				}
			],
			callout: "An early Lecciana from a hedgerow and an early farga from a hillside can cost the same on the shelf. Choosing between them is choosing between two farming worlds — and now you know which ones."
		},
		faqTitle: "Frequently asked questions",
		faq: [
			{
				q: "Are intensive and super high-density the same thing?",
				a: "No. Intensive (100–300 trees/ha) is still an individual tree with its trained canopy, harvested with trunk shakers. Super high-density (1,500–2,500 trees/ha) turns the grove into a continuous hedgerow harvested by a machine that straddles the row. Shape, pruning, harvest, investment, water and lifespan all change."
			},
			{
				q: "Is hedgerow oil worse than traditional-grove oil?",
				a: "There's no universal answer. With early harvest and good milling, hedgerow oil is sound — and the new varieties reach top-level polyphenols. What changes is diversity: the world's hedgerows rest on 3–5 varieties, while traditional farming sustains hundreds with their own terroir."
			},
			{
				q: "How do I tell if my oil comes from a hedgerow?",
				a: "The label doesn't declare it, and there's no obligation to. The clues: if the bottle states variety, estate and harvest, the oil has verifiable identity; if it says nothing, it probably came through the industrial chain. The variety also guides you: Arbequina and Arbosana are the world hedgerow standard."
			},
			{
				q: "Is the hedgerow the future of olive farming?",
				a: "It's the future of volume: where there's flat land, guaranteed water and scale, it will keep growing. But it isn't the future of all the surface: slopes, rainfed land and small plots aren't mechanizable, and there the traditional grove survives with brand, PDO and olive tourism. They are complementary models, not substitutes."
			},
			{
				q: "And what happens to traditional olive farming?",
				a: "Its problem is cost, not quality: hand harvesting is unviable with origin below production cost. What sustains it is the price of its story: brand, designation, tourism and buyers who pay for identity. Every premium local-variety purchase is what keeps that landscape standing."
			},
			{
				q: "Do the hedgerow's high polyphenols count as much as the traditional ones?",
				a: "Chemistry doesn't care about origin: variety, harvest maturity and milling are what matter. An early Lecciana or Sikitita 2 can out-phenol many traditional-estate oils. The difference lies in diversity: the hedgerow offers few profiles executed very well; the traditional, many profiles with identity."
			},
			{
				q: "Why doesn't the farming system appear on the label?",
				a: "Because regulations don't require it. The buyer can infer it from harvest, variety and origin: that's the information that is mandatory, and that a well-grounded oil shows. If a bottle only trades in adjectives, it's a sign it doesn't want to be asked."
			},
			{
				q: "Does super high-density farming concentrate the sector in few hands?",
				a: "It tends to, and it should be said plainly: it requires €10,000–14,000/ha, guaranteed irrigation, machinery and licensed varieties, which leaves out those without capital or credit. The data shows it: listed companies buying brands and estates, groups with thousands of hectares, foreign capital in Portugal's new mills. Traditional farming was already unequal, but the hedgerow raises the entry bar. The counterweight: cooperatives — which give small producers scale — and the buyer who pays for variety, estate and harvest: the only market mechanism that sustains those who cannot compete on volume."
			}
		],
		ctaTitle: "From the hedgerow to the glass",
		ctaText:
			"Understanding the grove is understanding the glass. The difference between an Arbequina hedgerow and an estate of farga isn't read on the label: it's tasted. At our monthly gatherings in Valencia you live it first-hand, with the producer right there and the glass in your hand.",
		ctaVariedades: "See the 24 main varieties",
		ctaValencia: "See the Valencia EVOO guide",
		ctaEncuentros: "Join a gathering",
		methodEyebrow: "Method",
		methodTitle: "How this guide was built",
		methodItems: [
			"Systems frame: the traditional–intensive–super high-density ladder with densities, harvests, water and lifespan from the sector's review of planting systems (Connor et al., Agriculture 2021) and 2026 cost sources (SERP/carmonagro, infocampo, cocampo).",
			"Varieties: the comparative trial of Lecciana against Arbequina (Camposeo et al., Agronomy 2021, University of Bari/Agromillora), publications of the UCO–IFAPA breeding program (Sikitita and Sikitita 2, HortScience 2008 and 2026) and breeder data cited as commercial, not scientific, sources.",
			"World map: sector press and market sources (El País, 2022; Cobram Estate Olives annual reports, 2026) for Spain, Alentejo, California, Australia and Chile; the Juan Vilar study for Agromillora (2022) cited with a note on who commissioned it.",
			"EFSA health claim: the condition of ≥ 5 mg hydroxytyrosol and derivatives per 20 g daily serving (Reg. EU 432/2012), equivalent to ~250 mg/kg in the oil, as in our health guide.",
			"The competition over varieties and the five market fronts: our own synthesis from the data above and the project's pieces (percentages, mill controls, varieties, price, world).",
			"Variety cross data (section 07): AOVE & Co's own analysis of the 591 awarded records of the 2025/26 campaign; the sources that publish the variety (ESAO, EVOOLEUM and EVOO World Cup) contribute 402 mentions of 70 distinct varieties. One mention per awarded oil doesn't weight quality or each list's weight: it's a presence count.",
			"Videos: two webinars of the IFAPA cycle «Innovations in Olive Cultivation» (SERVIFAPA, Junta de Andalucía, 2020) embedded in this guide — pruning in vase and hedgerow (Daniel Pérez Mohedano) and varieties resistant to verticillium and Xylella (Alicia Serrano)."
		],
		sourcesTitle: "Sources",
		sourceBook:
			"Camposeo et al., Agronomy 11:2154 (2021) · Cabello et al., HortScience 61:1659 (2026, Sikitita 2) · Rallo et al., HortScience 43:529 (2008, Chiquitita) · Connor et al., Agriculture 11:494 (2021) · El País (2022) · Cobram Estate Olives annual report 2026 · Agromillora and Todolivo (breeder sheets) · 2026 sector cost estimates · Gómez-Gálvez et al., BMC Plant Biology 26:706 (2026, parentage atlas).",
		sourceNote:
			"Establishment cost figures are sector-published ranges of magnitude, not audited. Breeder variety sheets are cited as commercial sources and cross-checked against the cited scientific literature. No brand or specific product price is recommended in this guide.",
		updated: "Updated",
		breadcrumbHome: "Home",
		breadcrumbHistorias: "Publications",
		breadcrumbCurrent: "Super high-density olive farming and its varieties"
	}
};
