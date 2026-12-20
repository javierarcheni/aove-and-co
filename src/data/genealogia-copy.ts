import type { Lang } from "../i18n/config";

export interface GenealogiaCopy {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	badge: string;
	h1Lead: string;
	h1Highlight: string;
	lead: string;
	heroNote: string;
	intro: string[];
	secciones: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		items: { title: string; text: string }[];
		callout: string;
	}[];
	herramienta: {
		eyebrow: string;
		title: string;
		intro: string;
		items: { title: string; text: string }[];
		callout: string;
	};
	video: {
		eyebrow: string;
		title: string;
		text: string;
		videoId: string;
		caption: string;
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

export const genealogiaCopy: Record<Lang, GenealogiaCopy> = {
	es: {
		metaTitle: "El árbol genealógico del olivo: las cuatro fundadoras | AOVE & Co",
		metaDescription:
			"La primera genealogía mundial del olivo: 853 variedades, 1.218 parentescos y las cuatro variedades fundadoras del Mediterráneo — Gordal Sevillana, Lechín de Granada, Toffehi Tataouine y Safrawi. Con la historia valenciana de la Farga.",
		eyebrow: "Publicaciones · Historia",
		badge: "Historia · La genealogía del olivo",
		h1Lead: "Las cuatro madres del olivo mediterráneo:",
		h1Highlight: "el árbol genealógico que nadie te había contado.",
		lead:
			"Un equipo público español ha reconstruido la genealogía de 853 variedades de olivo y ha encontrado a las fundadoras: cuatro «madres» de las que desciende, directa o indirectamente, buena parte del olivar mundial. Esta guía cuenta su saga familiar — y lo que significa para tu botella, de Picual a Farga.",
		heroNote:
			"Contenido divulgativo original de AOVE & Co a partir del artículo científico de Gómez-Gálvez et al., BMC Plant Biology 26:706 (2026), publicado en acceso abierto (CC BY 4.0) por el equipo del Banco Mundial de Germoplasma de Olivo de Córdoba. Ninguna marca concreta se recomienda.",
		intro: [
			"Las variedades de olivo siempre se han contado como islas: la picual es de Jaén, la arbequina de Lérida, la farga de la Comunitat. Pero hay un hilo que las une, y en 2026 un equipo público español lo ha tejido con genética: el primer atlas de parentesco del olivo, construido con 853 variedades de todo el Mediterráneo en el Banco Mundial de Germoplasma de Olivo de Córdoba.",
			"El resultado es una saga familiar real: cuatro variedades fundadoras de las que desciende buena parte del olivar mundial, una abuela que cruza el Mediterráneo cambiando de nombre en cada país, y una historia valenciana —la de la farga— que ahora se puede contar completa. Las variedades famosas, por cierto, resultan ser hijas: las fundadoras, casi olvidadas."
		],
		secciones: [
			{
				eyebrow: "01 · La saga",
				title: "Cómo se reconstruye el árbol genealógico de un olivo",
				p1:
					"El estudio partió de 853 variedades — 668 internacionales y 172 españolas, más 13 plantulas de cruces conocidos para validar el método — conservadas e identificadas en el Banco Mundial de Germoplasma de Olivo de Córdoba. A cada una se le aplicó un panel de 96 marcadores genéticos SNP, de bajo coste y alta información, rutinario en el banco.",
				p2:
					"Con esos datos, dos métodos independientes (SambaR y CERVUS) buscaron parentescos: pares padre-hijo y tríos padre-padre-hijo. El resultado: 1.218 relaciones padre-hijo y 280 tríos robustos, que implican a más del 85 % de las variedades analizadas. Es el mayor análisis de parentesco jamás hecho en olivo — y confirma los tres grandes pools genéticos del Mediterráneo (este, centro y oeste), con un 58 % de variedades mezcladas.",
				items: [
					{
						title: "El banco",
						text: "El Banco Mundial de Germoplasma de Olivo de Córdoba (IFAPA + CSIC) conserva y identifica el material: la biblioteca que alimenta la genealogía."
					},
					{
						title: "Los marcadores",
						text: "96 SNP de bajo coste, genotipados por PCR en tiempo real. Suficientes para parentescos fiables sin superordenadores: el método es replicable a escala de banco."
					},
					{
						title: "La validación",
						text: "13 plantulas de cruces conocidos sirvieron de control: el método recuperó a todos. Cuando la genealogía se sabía, la genética la confirmó."
					}
				],
				callout: "El mayor análisis de parentesco jamás hecho en olivo — y lo hizo un equipo público español."
			},
			{
				eyebrow: "02 · Las cuatro fundadoras",
				title: "Los nodos de los que cuelga el olivar mediterráneo",
				p1:
					"La red genealógica tiene cuatro nodos centrales: cuatro variedades con más de 45 relaciones directas padre-hijo cada una (tres de ellas) o con descendencia por todo el Mediterráneo (la cuarta). Las cuatro están asociadas a olivos muy viejos, lo que refuerza su antigüedad y su papel de primeras selecciones.",
				p2:
					"Y hay un giro que desmonta el imaginario popular: las variedades famosas —picual, hojiblanca, arbequina— no son las fundadoras. Son hijas, nietas o descendientes. Las madres son variedades que hoy casi nadie planta por volumen, y una de ellas ni siquiera es española.",
				items: [
					{
						title: "Gordal Sevillana",
						text: "El gran polinizador del oeste: más de 45 relaciones directas, con hijos en el este (Gemlik, Sebhawy), el centro (Ascolana Tenera) y el oeste (Manzanilla de Sevilla, Azapa). Probable progenitor —con Lechín— de Picual y Hojiblanca, pendiente de confirmación robusta."
					},
					{
						title: "Lechín de Granada",
						text: "La madre del linaje occidental. Con Gordal Sevillana forma el par fundador del Mediterráneo occidental: de él descienden Manzanilla de Sevilla, Cordovil de Serpa o Picholine Marocaine, entre otras."
					},
					{
						title: "Toffehi Tataouine",
						text: "La sorpresa: una variedad tunecina casi desconocida que resultó fundadora. Sus hijos están en Túnez (Quémali Sig, Meski), Sicilia (Abunara), España (Claramunt), Turquía (Ayvalik), Grecia, Albania y Francia. Un olivo monumental del norte de España coincide genéticamente con ella."
					}
				],
				callout: "Las variedades famosas son hijas; las fundadoras, casi olvidadas. La genealogía del olivo premia la memoria, no el marketing."
			},
			{
				eyebrow: "03 · Safrawi, la que viajó",
				title: "Una variedad, veinte nombres, todo el Mediterráneo",
				p1:
					"La cuarta fundadora es la más reveladora. Safrawi aparece como progenitora en 14 cruces y genera descendientes en Siria, Irán, Turquía, Grecia, Albania, Italia, Túnez y España. Su secreto: viajó de lejos y en cada país «le pusieron su nombre». La conocieron como Antawi o Dan en Siria, Baladi Remadieh en el Líbano, Karabisi en Jordania, Erkence en Turquía, Throubolia en Grecia, Marski en Albania, Grossolana o Santagatese en Italia, Filayre Noir en Francia y Cirujal o Grossal de Pallars en España.",
				p2:
					"Su descendencia directa cruza el mapa entero: Rowghani en Irán, Memeli en Turquía, Karydolia en Grecia, Berat en Albania, Aitana en Italia, Gerboui en Túnez… y Farga en España. La variedad que hoy es emblema de la Comunitat Valenciana desciende de una fundadora oriental que el Mediterráneo entero rebautizó.",
				items: [
					{
						title: "El viaje",
						text: "La diseminación a larga distancia —con personas, semillas y pájaros— más el renombrado local: la receta con la que una variedad se convierte en veinte."
					},
					{
						title: "Los hijos",
						text: "Descendientes directos desde Irán hasta España. Ninguna otra fundadora tiene una progenie tan repartida por el Mediterráneo."
					},
					{
						title: "La pista",
						text: "Los olivos muy viejos la delatan: donde hay un monumental Safrawi con otro nombre, hay historia de viaje. La genética ahora lo prueba."
					}
				],
				callout: "La abuela del olivar mediterráneo tiene veinte nombres en veinte países — y ahora todos apuntan al mismo árbol."
			},
			{
				eyebrow: "04 · Farga",
				title: "La historia valenciana: un mestizaje con ADN",
				p1:
					"La variedad emblema de la Comunitat tiene la genealogía más interesante del estudio. La genética la infiere como hija de 'Patrón de Cabús' × Safrawi: es decir, un material local autóctono —el nombre «patrón» significa portainjerto en español, y apunta a olivo silvestre injertado hace siglos— cruzado con la fundadora introducida desde el Este.",
				p2:
					"El detalle genético lo confirma: Farga lleva el clorotipo occidental (E3.1) con un núcleo genético más parecido a las variedades orientales — una «captura citoplásmica» por retrocruce, la firma del mestizaje entre lo local y lo introducido. Y no fue un final: Farga actúa como foco de diversificación, ligada por parentesco a 19 variedades locales del nordeste peninsular, y transmite por línea materna la androesterilidad que heredan Carrasco, Cuquello de la Jana y Rufina.",
				items: [
					{
						title: "El mestizaje",
						text: "Local autóctono × fundadora oriental: la hipótesis de la hibridación entre lo propio y lo importado, demostrada en una variedad emblema."
					},
					{
						title: "Los 19 hijos",
						text: "Farga no es un final del árbol: es un nodo. Al menos 19 variedades locales del nordeste descienden o se le relacionan."
					},
					{
						title: "La herencia",
						text: "Su clorotipo E3.1 viaja con la androesterilidad: sus descendientes (Carrasco, Cuquello de la Jana, Rufina) la heredan. Genética de familia, literalmente."
					}
				],
				callout: "La variedad emblema de la Comunitat es un mestizaje entre lo autóctono y lo oriental — y ahora hay ADN que lo confirma."
			},
			{
				eyebrow: "05 · Las hijas famosas",
				title: "De las fundadoras a tu botella",
				p1:
					"El par Gordal Sevillana × Lechín de Granada generó una parte grande del Mediterráneo occidental. Entre sus descendientes robustos están Manzanilla de Sevilla, Cordovil de Serpa y Picholine Marocaine; y el estudio infiere como descendientes probables —aún sin alcanzar el umbral de confirmación robusta— a dos de las variedades más importantes del mundo: Picual y Hojiblanca. El propio paper pide confirmarlas con más marcadores.",
				p2:
					"Y el atlas también honra a las hijas del seto que ya conocías: asignó genéticamente a Sikitita, Chiquitita y Martina su cruce conocido (Arbequina × Picual) con altísimas puntuaciones de certeza; descubrió el padre hasta ahora desconocido de la Arbosana ('Vaneta', una variedad local de su zona); y resolvió el origen de Favolosa (Frantoio × Ascolana Tenera, polinización abierta). La genealogía no es nostalgia: es herramienta de mejora.",
				items: [
					{
						title: "Picual y Hojiblanca",
						text: "Descendientes probables del par fundador del oeste. Probable, no confirmado: el paper exige más marcadores antes de cantarlo."
					},
					{
						title: "El seto, validado",
						text: "Sikitita, Chiquitita y Martina confirmadas como Arbequina × Picual: la genealogía de las variedades nuevas del seto ahora tiene sello genético."
					},
					{
						title: "El padre perdido de Arbosana",
						text: "Hasta ahora solo se conocía su madre (Arbequina). El atlas postula a 'Vaneta', una variedad local de su zona de cultivo, como padre."
					}
				],
				callout: "De las fundadoras a las variedades del seto: cada botella cuelga de un árbol genealógico que ya se puede leer."
			}
		],
		herramienta: {
			eyebrow: "Herramienta",
			title: "Por qué importa (y qué preguntar)",
			intro:
				"La genealogía no es un divertimento: el propio paper la recomienda como recurso para valorar variedades. Tres usos que te tocan como comprador.",
			items: [
				{
					title: "La uniformidad del seto",
					text: "La mejora moderna usa casi solo material derivado de Arbequina: riesgo de uniformidad genética. El estudio propone alternativas con compatibilidad ya deducida — Arróniz, Rotondella di Melfi, Zeitoun Boubezzoula. La diversidad no es nostalgia: es seguro agrícola."
				},
				{
					title: "El storytelling que la ciencia respalda",
					text: "El paper recomienda usar la genealogía para el valor y el relato de las variedades. La próxima vez que un productor te cuente la historia de su variedad, pregúntale de quién desciende: es la pregunta que ahora tiene respuesta científica."
				},
				{
					title: "La compatibilidad G1/G2",
					text: "El olivo solo se poliniza entre grupos compatibles. El atlas dedujo el grupo de 74 variedades — información que antes no existía y que decide qué plantación da fruto. En una finca, la genealogía es literalmente cosecha."
				}
			],
			callout: "La genealogía del olivo ya no es un misterio: es una herramienta — y una historia que ahora se puede contar con genética."
		},
		video: {
			eyebrow: "Para ver y escuchar",
			title: "La investigadora, en primera persona",
			text:
				"Angjelina Belaj —investigadora responsable del Banco de Germoplasma de Olivo de Córdoba y coautora del atlas de parentesco que da forma a esta guía— impartió en 2020 este webinar de la Junta de Andalucía sobre las variedades tradicionales del olivo: qué conservan, por qué son una fuente frente al cambio climático y las enfermedades, y por qué conviene no perderlas. Es la forma más directa de escuchar la historia de las fundadoras en voz de quien las estudia.",
			videoId: "3rNALxF3Sxc",
			caption: "«Variedades tradicionales de olivo: un mundo por descubrir (y conservar)» · Webinar de SERVIFAPA — Junta de Andalucía, IFAPA, 18 de noviembre de 2020."
		},
		faqTitle: "Preguntas frecuentes",
		faq: [
			{
				q: "¿Todas las variedades de olivo descienden de esas cuatro?",
				a: "No todas, pero casi: más del 85 % de las 853 variedades analizadas aparecen en alguna relación de parentesco. Además de las cuatro fundadoras hay focos locales de diversificación (Siria, Líbano, Egipto, el nordeste español…), y un 58 % de las variedades son genéticamente «mezcladas». Es una familia grande, no un linaje único."
			},
			{
				q: "¿Picual es hija de Gordal Sevillana?",
				a: "El estudio la infiere como descendiente probable del par Gordal Sevillana × Lechín de Granada, pero no alcanzó el umbral de confirmación robusta — el propio paper pide confirmarla con más marcadores. Es una genealogía probable, no cantada."
			},
			{
				q: "¿Qué es Safrawi hoy?",
				a: "Una variedad antigua asociada a olivos muy viejos, minoritaria en volumen y con veinte sinónimos repartidos por el Mediterráneo. Su valor no es comercial sino genético e histórico: es la fundadora con la descendencia más repartida del estudio."
			},
			{
				q: "¿La farga es autóctona valenciana?",
				a: "Es mestizaje, y esa es la historia honesta: su genética la infiere como hija de un material local autóctono (probablemente silvestre, injertado: de ahí el nombre de su otro progenitor, 'Patrón de Cabús') y de Safrawi, la fundadora introducida desde el Este. Autóctona por el clorotipo, oriental por el núcleo: las dos orillas del Mediterráneo en una variedad."
			},
			{
				q: "¿Cómo afecta esto a las variedades del seto?",
				a: "Por dos caminos. Primero, la genética confirma los cruces que se conocían (Sikitita y Chiquitita como Arbequina × Picual) y descubre los que no (el padre de la Arbosana). Segundo, el estudio advierte del riesgo de uniformidad — casi toda la mejora moderna parte de Arbequina — y propone alternativas con compatibilidad ya deducida. La diversidad genética es el seguro del seto."
			},
			{
				q: "¿Puedo saber de quién desciende mi variedad?",
				a: "Cada vez más: el atlas se actualizará con nuevas variedades genotipadas, y el método es de bajo coste. Si tu variedad está en el banco de Córdoba o en colecciones colaboradoras, su genealogía puede salir en la próxima actualización del atlas."
			}
		],
		ctaTitle: "La genealogía se cataba",
		ctaText:
			"Saber de dónde viene tu variedad es la mitad de la historia; la otra mitad es saber cómo sabe. En nuestros Encuentros mensuales en Valencia catas variedades locales —farga incluida— con el productor delante y el vaso en la mano.",
		ctaVariedades: "Ver las 24 variedades principales",
		ctaValencia: "El AOVE en Valencia",
		ctaEncuentros: "Apuntarme a un Encuentro",
		methodEyebrow: "Método",
		methodTitle: "Cómo se ha construido esta guía",
		methodItems: [
			"Fuente principal: Gómez-Gálvez, F., de la Rosa-Navarro, R., Besnard, G., Lorite, I. J. y Belaj, A. «An olive parentage atlas: founder cultivars, regional diversification, and implications for breeding programs». BMC Plant Biology 26:706 (2026). DOI 10.1186/s12870-026-08504-y. Acceso abierto CC BY 4.0 — revisado por pares.",
			"Los datos del estudio: 853 individuos (668 variedades internacionales + 172 españolas + 13 plantulas de validación), panel de 96 EST-SNPs, métodos SambaR y CERVUS, 1.218 pares padre-hijo y 280 tríos robustos.",
			"Contexto de mejora: los mismos grupos públicos (UCO–IFAPA) creadores de Sikitita; los datos de validación de parentesco (Arbequina × Picual) y el padre propuesto de Arbosana ('Vaneta') provienen del propio atlas.",
			"Cifras de mercado y sistemas: coherentes con las guías del proyecto (superintensivo, variedades, mundo, precio).",
			"History and territory: the reading of Farga and north-eastern Spain rests on the paper's discussion and on the project's pieces (Andalusi, Valencia, varieties).",
			"Complementary video: webinar «Traditional olive varieties: a world to discover (and conserve)», delivered by Angjelina Belaj (IFAPA) within the cycle «Innovations in olive cultivation» (SERVIFAPA, Junta de Andalucía, 2020), embedded in this guide.",
			"Vídeo complementario: webinar «Variedades tradicionales de olivo: un mundo por descubrir (y conservar)», impartido por Angjelina Belaj (IFAPA) dentro del ciclo «Innovaciones en el Cultivo del Olivo» (SERVIFAPA, Junta de Andalucía, 2020), incrustado en la guía."
		],
		sourcesTitle: "Fuentes",
		sourceBook:
			"Gómez-Gálvez et al., BMC Plant Biology 26:706 (2026) · Banco Mundial de Germoplasma de Olivo de Córdoba (IFAPA/CSIC) · Díez et al., New Phytologist (2014) · Mariotti et al., BMC Plant Biology (2023) · Rallo et al., HortScience (2008, Chiquitita) · guías propias del proyecto.",
		sourceNote:
			"El artículo fuente es de acceso abierto (CC BY 4.0): esta guía resume y traduce sus conclusiones con atribución, sin reproducir sus tablas ni figuras. Las inferencias no robustas (Picual, Hojiblanca) se presentan como probables, siguiendo la cautela del propio estudio. Ninguna marca concreta se recomienda.",
		updated: "Actualizado",
		breadcrumbHome: "Inicio",
		breadcrumbHistorias: "Publicaciones",
		breadcrumbCurrent: "El árbol genealógico del olivo"
	},
	en: {
		metaTitle: "The olive family tree: the four founding varieties | AOVE & Co",
		metaDescription:
			"The world's first olive genealogy: 853 varieties, 1,218 parentages and the four founding cultivars of the Mediterranean — Gordal Sevillana, Lechín de Granada, Toffehi Tataouine and Safrawi. With the Valencian story of Farga.",
		eyebrow: "Publications · History",
		badge: "History · The olive's family tree",
		h1Lead: "The four mothers of the Mediterranean olive:",
		h1Highlight: "the family tree nobody told you about.",
		lead:
			"A Spanish public research team has reconstructed the genealogy of 853 olive varieties and found the founders: four «mothers» from which much of the world's olive farming descends, directly or indirectly. This guide tells their family saga — and what it means for your bottle, from Picual to Farga.",
		heroNote:
			"Original editorial content by AOVE & Co based on the scientific article by Gómez-Gálvez et al., BMC Plant Biology 26:706 (2026), published open access (CC BY 4.0) by the team of the World Olive Germplasm Bank of Córdoba. No specific brand is recommended.",
		intro: [
			"Olive varieties have always been told as islands: picual belongs to Jaén, arbequina to Lleida, farga to the Valencian Community. But there is a thread joining them, and in 2026 a Spanish public team wove it with genetics: the first olive parentage atlas, built on 853 varieties from across the Mediterranean at the World Olive Germplasm Bank of Córdoba.",
			"The result is a real family saga: four founding varieties from which much of the world's olive farming descends, one grandmother who crossed the Mediterranean changing her name in every country, and a Valencian story —Farga's— that can now be told in full. The famous varieties, by the way, turn out to be daughters: the founders are nearly forgotten."
		],
		secciones: [
			{
				eyebrow: "01 · The saga",
				title: "How you rebuild an olive's family tree",
				p1:
					"The study started from 853 varieties — 668 international and 172 Spanish, plus 13 seedlings of known crosses to validate the method — preserved and identified at the World Olive Germplasm Bank of Córdoba. Each one was profiled with a panel of 96 low-cost, highly informative SNP markers, routine at the bank.",
				p2:
					"With that data, two independent methods (SambaR and CERVUS) searched for kinship: parent-offspring pairs and parent-parent-offspring trios. The result: 1,218 parent-offspring relationships and 280 robust trios, involving more than 85% of the analysed varieties. It is the largest parentage analysis ever done in olive — and it confirms the Mediterranean's three great gene pools (east, centre, west), with 58% of varieties genetically mixed.",
				items: [
					{
						title: "The bank",
						text: "The World Olive Germplasm Bank of Córdoba (IFAPA + CSIC) preserves and identifies the material: the library that feeds the genealogy."
					},
					{
						title: "The markers",
						text: "96 low-cost SNPs, genotyped by real-time PCR. Enough for reliable parentage without supercomputers: the method is replicable at bank scale."
					},
					{
						title: "The validation",
						text: "13 seedlings of known crosses served as controls: the method recovered them all. Where genealogy was already known, genetics confirmed it."
					}
				],
				callout: "The largest parentage analysis ever done in olive — and a Spanish public team did it."
			},
			{
				eyebrow: "02 · The four founders",
				title: "The nodes the Mediterranean olive hangs from",
				p1:
					"The pedigree network has four central nodes: four varieties with more than 45 direct parent-offspring links each (three of them) or offspring across the whole Mediterranean (the fourth). All four are associated with very old trees, reinforcing their antiquity and their role as early selections.",
				p2:
					"And there's a twist that dismantles the popular imagination: the famous varieties —picual, hojiblanca, arbequina— are not the founders. They are daughters, granddaughters or descendants. The mothers are varieties hardly anyone plants by volume today, and one of them isn't even Spanish.",
				items: [
					{
						title: "Gordal Sevillana",
						text: "The West's great pollinator: more than 45 direct relationships, with offspring in the east (Gemlik, Sebhawy), the centre (Ascolana Tenera) and the west (Manzanilla de Sevilla, Azapa). Probable parent — with Lechín — of Picual and Hojiblanca, pending robust confirmation."
					},
					{
						title: "Lechín de Granada",
						text: "The mother of the western lineage. With Gordal Sevillana it forms the founding pair of the western Mediterranean: Manzanilla de Sevilla, Cordovil de Serpa or Picholine Marocaine descend from them."
					},
					{
						title: "Toffehi Tataouine",
						text: "The surprise: a nearly unknown Tunisian variety that turned out to be a founder. Its children are in Tunisia (Quémali Sig, Meski), Sicily (Abunara), Spain (Claramunt), Turkey (Ayvalik), Greece, Albania and France. A monumental olive tree in northern Spain matches it genetically."
					}
				],
				callout: "The famous varieties are daughters; the founders are nearly forgotten. The olive's genealogy rewards memory, not marketing."
			},
			{
				eyebrow: "03 · Safrawi, the traveller",
				title: "One variety, twenty names, the whole Mediterranean",
				p1:
					"The fourth founder is the most revealing. Safrawi appears as a parent in 14 crosses and generates descendants in Syria, Iran, Turkey, Greece, Albania, Italy, Tunisia and Spain. Its secret: it travelled from afar, and each country «gave it its own name». It was known as Antawi or Dan in Syria, Baladi Remadieh in Lebanon, Karabisi in Jordan, Erkence in Turkey, Throubolia in Greece, Marski in Albania, Grossolana or Santagatese in Italy, Filayre Noir in France, and Cirujal or Grossal de Pallars in Spain.",
				p2:
					"Its direct offspring spans the whole map: Rowghani in Iran, Memeli in Turkey, Karydolia in Greece, Berat in Albania, Aitana in Italy, Gerboui in Tunisia… and Farga in Spain. The variety that is today an emblem of the Valencian Community descends from an eastern founder the entire Mediterranean renamed.",
				items: [
					{
						title: "The journey",
						text: "Long-distance dispersal — with people, seeds and birds — plus local renaming: the recipe that turns one variety into twenty."
					},
					{
						title: "The children",
						text: "Direct descendants from Iran to Spain. No other founder has offspring so widely spread across the Mediterranean."
					},
					{
						title: "The clue",
						text: "Very old olive trees give it away: where there's a monumental Safrawi under another name, there's a history of travel. Genetics now proves it."
					}
				],
				callout: "The Mediterranean olive's grandmother has twenty names in twenty countries — and they all point to the same tree."
			},
			{
				eyebrow: "04 · Farga",
				title: "The Valencian story: a mix with DNA to prove it",
				p1:
					"The emblematic variety of the Valencian Community has the study's most interesting genealogy. Genetics infers it as the offspring of 'Patrón de Cabús' × Safrawi: that is, local autochthonous material —«patrón» means rootstock in Spanish, pointing to wild olive grafted centuries ago— crossed with the founder introduced from the East.",
				p2:
					"The genetic detail confirms it: Farga carries the western chlorotype (E3.1) with a nuclear genome closer to eastern varieties — a «cytoplasmic capture» through backcrossing, the signature of mixing between the local and the introduced. And it wasn't an endpoint: Farga acts as a diversification hub, linked by kinship to 19 local varieties of north-eastern Spain, and maternally transmits the male sterility inherited by Carrasco, Cuquello de la Jana and Rufina.",
				items: [
					{
						title: "The mix",
						text: "Local autochthonous × eastern founder: the hybridisation hypothesis between the native and the imported, demonstrated on an emblematic variety."
					},
					{
						title: "The 19 children",
						text: "Farga isn't the end of the tree: it's a node. At least 19 local varieties of north-eastern Spain descend from it or are related to it."
					},
					{
						title: "The inheritance",
						text: "Its E3.1 chlorotype travels with male sterility: its descendants (Carrasco, Cuquello de la Jana, Rufina) inherit it. Family genetics, literally."
					}
				],
				callout: "The Valencian Community's emblematic variety is a blend of the autochthonous and the oriental — and there is now DNA confirming it."
			},
			{
				eyebrow: "05 · The famous daughters",
				title: "From the founders to your bottle",
				p1:
					"The Gordal Sevillana × Lechín de Granada pair generated much of the western Mediterranean. Among its robust descendants are Manzanilla de Sevilla, Cordovil de Serpa and Picholine Marocaine; and the study infers two of the world's most important varieties as probable descendants —still below the robust confirmation threshold— Picual and Hojiblanca. The paper itself asks for confirmation with more markers.",
				p2:
					"And the atlas also honours the hedgerow daughters you already know: it genetically assigned Sikitita, Chiquitita and Martina to their known cross (Arbequina × Picual) with very high confidence scores; it discovered the previously unknown father of Arbosana ('Vaneta', a local variety from its growing area); and it solved the origin of Favolosa (Frantoio × Ascolana Tenera, open pollination). Genealogy isn't nostalgia: it's a breeding tool.",
				items: [
					{
						title: "Picual and Hojiblanca",
						text: "Probable descendants of the western founding pair. Probable, not confirmed: the paper demands more markers before declaring it."
					},
					{
						title: "The hedgerow, validated",
						text: "Sikitita, Chiquitita and Martina confirmed as Arbequina × Picual: the genealogy of the hedgerow's new varieties now has a genetic seal."
					},
					{
						title: "Arbosana's lost father",
						text: "Until now only its mother (Arbequina) was known. The atlas proposes 'Vaneta', a local variety from its growing area, as the father."
					}
				],
				callout: "From the founders to the hedgerow's varieties: every bottle hangs from a family tree that can now be read."
			}
		],
		herramienta: {
			eyebrow: "Tool",
			title: "Why it matters (and what to ask)",
			intro:
				"Genealogy isn't a pastime: the paper itself recommends it as a resource to value varieties. Three uses that reach you as a buyer.",
			items: [
				{
					title: "The hedgerow's uniformity",
					text: "Modern breeding uses almost exclusively Arbequina-derived material: a genetic uniformity risk. The study proposes alternatives with already-deduced compatibility — Arróniz, Rotondella di Melfi, Zeitoun Boubezzoula. Diversity isn't nostalgia: it's agricultural insurance."
				},
				{
					title: "Storytelling backed by science",
					text: "The paper recommends using genealogy for varieties' value and story. Next time a producer tells you their variety's story, ask who it descends from: it's the question that now has a scientific answer."
				},
				{
					title: "Compatibility groups G1/G2",
					text: "Olives only pollinate between compatible groups. The atlas deduced the group for 74 varieties — information that didn't exist before and decides which orchard sets fruit. On a farm, genealogy is literally harvest."
				}
			],
			callout: "The olive's genealogy is no longer a mystery: it's a tool — and a story that can now be told with genetics."
		},
		video: {
			eyebrow: "To watch and hear",
			title: "The researcher, in first person",
			text:
				"Angjelina Belaj —the researcher in charge of the World Olive Germplasm Bank of Córdoba and co-author of the parentage atlas shaping this guide— delivered this Junta de Andalucía webinar in 2020 on the olive's traditional varieties: what they conserve, why they are a resource against climate change and disease, and why they should not be lost. It's the most direct way to hear the founders' story from the voice of the scientist who studies them.",
			videoId: "3rNALxF3Sxc",
			caption: "«Traditional olive varieties: a world to discover (and conserve)» · SERVIFAPA webinar — Junta de Andalucía, IFAPA, 18 November 2020."
		},
		faqTitle: "Frequently asked questions",
		faq: [
			{
				q: "Do all olive varieties descend from those four?",
				a: "Not all, but nearly: more than 85% of the 853 analysed varieties appear in some kinship relation. Besides the four founders there are local diversification hubs (Syria, Lebanon, Egypt, north-eastern Spain…), and 58% of varieties are genetically «mixed». It's a large family, not a single lineage."
			},
			{
				q: "Is Picual a daughter of Gordal Sevillana?",
				a: "The study infers it as a probable descendant of the Gordal Sevillana × Lechín de Granada pair, but it didn't reach the robust confirmation threshold — the paper itself asks for confirmation with more markers. It's a probable genealogy, not a declared one."
			},
			{
				q: "What is Safrawi today?",
				a: "An ancient variety associated with very old trees, minor in volume and with twenty synonyms across the Mediterranean. Its value isn't commercial but genetic and historical: it's the founder with the most widely spread offspring in the study."
			},
			{
				q: "Is Farga autochthonous to Valencia?",
				a: "It's a mix, and that's the honest story: genetics infers it as the offspring of local autochthonous material (probably wild, grafted — hence its other parent's name, 'Patrón de Cabús') and Safrawi, the founder introduced from the East. Autochthonous by chlorotype, eastern by nucleus: both shores of the Mediterranean in one variety."
			},
			{
				q: "How does this affect the hedgerow's varieties?",
				a: "Two ways. First, genetics confirms the known crosses (Sikitita and Chiquitita as Arbequina × Picual) and discovers the unknown ones (Arbosana's father). Second, the study warns of the uniformity risk — almost all modern breeding starts from Arbequina — and proposes alternatives with already-deduced compatibility. Genetic diversity is the hedgerow's insurance."
			},
			{
				q: "Can I find out who my variety descends from?",
				a: "Increasingly so: the atlas will be updated as new varieties are genotyped, and the method is low-cost. If your variety is at the Córdoba bank or in collaborating collections, its genealogy may appear in the atlas's next update."
			}
		],
		ctaTitle: "The genealogy gets tasted",
		ctaText:
			"Knowing where your variety comes from is half the story; the other half is knowing how it tastes. At our monthly gatherings in Valencia you taste local varieties —farga included— with the producer right there and the glass in your hand.",
		ctaVariedades: "See the 24 main varieties",
		ctaValencia: "EVOO in Valencia",
		ctaEncuentros: "Join a gathering",
		methodEyebrow: "Method",
		methodTitle: "How this guide was built",
		methodItems: [
			"Main source: Gómez-Gálvez, F., de la Rosa-Navarro, R., Besnard, G., Lorite, I. J. and Belaj, A. «An olive parentage atlas: founder cultivars, regional diversification, and implications for breeding programs». BMC Plant Biology 26:706 (2026). DOI 10.1186/s12870-026-08504-y. Open access CC BY 4.0 — peer reviewed.",
			"The study's data: 853 individuals (668 international varieties + 172 Spanish + 13 validation seedlings), a 96 EST-SNP panel, SambaR and CERVUS methods, 1,218 parent-offspring pairs and 280 robust trios.",
			"Breeding context: the same public groups (UCO–IFAPA) that created Sikitita; the parentage validation data (Arbequina × Picual) and the proposed father of Arbosana ('Vaneta') come from the atlas itself.",
			"Market and system figures: consistent with the project's guides (super high-density, varieties, world, price).",
			"History and territory: the reading of Farga and north-eastern Spain rests on the paper's discussion and on the project's pieces (Andalusi, Valencia, varieties)."
		],
		sourcesTitle: "Sources",
		sourceBook:
			"Gómez-Gálvez et al., BMC Plant Biology 26:706 (2026) · World Olive Germplasm Bank of Córdoba (IFAPA/CSIC) · Díez et al., New Phytologist (2014) · Mariotti et al., BMC Plant Biology (2023) · Rallo et al., HortScience (2008, Chiquitita) · the project's own guides.",
		sourceNote:
			"The source article is open access (CC BY 4.0): this guide summarises and translates its findings with attribution, without reproducing its tables or figures. Non-robust inferences (Picual, Hojiblanca) are presented as probable, following the study's own caution. No specific brand is recommended.",
		updated: "Updated",
		breadcrumbHome: "Home",
		breadcrumbHistorias: "Publications",
		breadcrumbCurrent: "The olive family tree"
	}
};
