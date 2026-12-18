import type { Lang } from "../i18n/config";

export interface AceiteValenciaCopy {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	h1Lead: string;
	h1Highlight: string;
	lead: string;
	breadcrumbHome: string;
	breadcrumbCurrent: string;
	intro: string[];
	aove: {
		eyebrow: string;
		title: string;
		p1: string;
		p2: string;
		callout: string;
		linkLabel: string;
	};
	variedades: {
		eyebrow: string;
		title: string;
		intro: string;
		items: { title: string; tag: string; text: string }[];
		note: string;
		linkLabel: string;
	};
	gourmet: {
		eyebrow: string;
		title: string;
		intro: string;
		items: { title: string; text: string }[];
		callout: string;
		linkLabel: string;
	};
	comprar: {
		eyebrow: string;
		title: string;
		intro: string;
		items: { title: string; text: string }[];
		callout: string;
		linkLabel: string;
	};
	probar: {
		eyebrow: string;
		title: string;
		text: string;
		bullets: string[];
		cta: string;
		secondaryCta: string;
	};
	faqTitle: string;
	faq: { q: string; a: string }[];
	ctaTitle: string;
	ctaText: string;
	ctaContact: string;
	ctaServices: string;
	updated: string;
}

export const aceiteValenciaCopy: Record<Lang, AceiteValenciaCopy> = {
	es: {
		metaTitle:
			"Aceite de oliva virgen extra en Valencia | AOVE & Co",
		metaDescription:
			"Qué es el AOVE, qué variedades valencianas existen, dónde comprarlo y cómo reconocer un gourmet o premium. Criterios, catas y encuentros en Valencia.",
		eyebrow: "Guía · Valencia",
		h1Lead: "Aceite de oliva virgen extra",
		h1Highlight: "en Valencia.",
		lead:
			"Valencia no es solo un mercado: también es territorio de olivar. Esta guía explica qué hay detrás de un AOVE valenciano, cómo distinguir un gourmet o premium de verdad y dónde probarlo antes de comprar.",
		breadcrumbHome: "Inicio",
		breadcrumbCurrent: "Aceite de oliva virgen extra en Valencia",
		intro: [
			"AOVE son las siglas de aceite de oliva virgen extra. El nombre corto es útil, pero no lo busca todo el mundo: muchas personas escriben «aceite de oliva virgen extra Valencia» o «aceite gourmet Valencia». Es el mismo producto, con distintas palabras.",
			"Si has llegado buscando aceite de oliva virgen extra gourmet o premium en Valencia, esta guía te da los criterios para comparar antes de pagar: qué hay detrás de la etiqueta, qué variedades se cultivan aquí y cómo se reconoce un aceite con fundamento.",
			"AOVE & Co no vende aceite. Acerca productores, tiendas y personas que quieren entender lo que compran. Por eso esta guía no es un catálogo: es una forma de mirar la etiqueta, el territorio y la copa antes de decidir."
		],
		aove: {
			eyebrow: "01 · Qué es",
			title: "Virgen extra no es un adjetivo de marketing",
			p1:
				"El aceite de oliva virgen extra es zumo de aceituna obtenido solo por procedimientos mecánicos, sin refinar ni mezclar con otros aceites. La UE exige una acidez libre de 0,8 % o menos y una cata sin defectos.",
			p2:
				"«Virgen» y «virgen extra» son las dos únicas categorías que se pueden comer tal cual. Lo que se vende como «aceite de oliva» a secas suele ser una mezcla de refinado y virgen; el lampante ni siquiera se puede vender como alimento.",
			callout:
				"Si no pone «virgen extra», no es lo mismo. Y si pone «gourmet» o «premium» sin más datos, tampoco.",
			linkLabel: "Leer la guía de etiquetas sin mitos"
		},
		variedades: {
			eyebrow: "02 · Territorio",
			title: "Qué variedades se cultivan en la Comunitat Valenciana",
			intro:
				"El olivar valenciano no vive solo de una variedad. Estas son las que aparecen con más frecuencia en las fichas y premios de la campaña 2025/26, cada una con un perfil distinto.",
			items: [
				{
					title: "Farga",
					tag: "Norte de Castellón",
					text:
						"Variedad de olivos milenarios. Entrada dulce, amargo medio y picante ligero, con matices florales, hierbas y frutos secos. Perfil que encaja en el segmento gourmet."
				},
				{
					title: "Blanqueta",
					tag: "Valencia · Alicante",
					text:
						"Frutado intenso con un ligero aroma a manzana, algo amargo y más picante. Muy baja estabilidad: mejor consumirla fresca y pronto."
				},
				{
					title: "Villalonga",
					tag: "Comunitat Valenciana",
					text:
						"Cosechada pronto, da un frutado intenso con notas verdes de hierba fresca, amargor ligero y picante. Encaja en ensaladas y verduras."
				}
			],
			note:
				"También aparecen Alfafarenca, Canetera/Nana y Grossal, junto a variedades más extendidas como Arbequina o Picual. No todas las botellas declaran variedad; si no lo hacen, pregunta.",
			linkLabel: "Ver las 24 variedades"
		},
		gourmet: {
			eyebrow: "03 · Criterio",
			title: "Gourmet y premium: qué significan de verdad",
			intro:
				"No son categorías oficiales. Son palabras comerciales que deberían venir acompañadas de información comprobable. Estas son las seis preguntas que separan una promesa de un aceite con fundamento.",
			items: [
				{
					title: "Categoría y cosecha",
					text:
						"«Virgen extra» y campaña identificada, por ejemplo 2026/27. La fecha de consumo preferente no dice cuándo se recogió la aceituna."
				},
				{
					title: "Variedad y origen",
					text:
						"Variedad declarada, almazara y zona. Sin origen no hay historia que comprobar."
				},
				{
					title: "Tiempo hasta el molino",
					text:
						"Molturación en menos de 24 horas desde la recolección. Cuanto antes, menos oxidación y menos defectos."
				},
				{
					title: "Extracción en frío",
					text:
						"En etiqueta UE, por debajo de 27 ºC. Pregunta por la temperatura real de trabajo, no solo por la palabra «frío»."
				},
				{
					title: "Analítica",
					text:
						"Acidez, peróxidos, absorbancias UV, humedad e impurezas y cata de panel. Un aceite premium puede enseñar sus números."
				},
				{
					title: "Copa",
					text:
						"Frutado limpio, amargor y picor equilibrados, y un final donde los aromas no desaparecen al primer trago. Si huele a vinagre, humedad o cartón, hay defecto, no carácter."
				}
			],
			callout:
				"«Gourmet» sin cosecha, variedad, origen ni analítica es una etiqueta, no un aval.",
			linkLabel: "Cómo leer la etiqueta paso a paso"
		},
		comprar: {
			eyebrow: "04 · Compra",
			title:
				"Cómo comprar aceite de oliva virgen extra en Valencia sin pagar de más",
			intro:
				"No hay un único sitio correcto. Hay preguntas que conviene hacer y señales que ayudan a decidir.",
			items: [
				{
					title: "Directo al productor",
					text:
						"Almazaras y cooperativas venden su propia cosecha. Permite preguntar por el lote, la variedad y la fecha de molturación."
				},
				{
					title: "Tiendas especializadas",
					text:
						"Un buen minorista conoce el producto, lo conserva en oscuro y puede explicar qué hay dentro de cada botella."
				},
				{
					title: "Ferias y catas",
					text:
						"Probar antes de comprar sigue siendo la forma más fiable. En Valencia, los encuentros y catas permiten comparar sin prisa."
				},
				{
					title: "Online",
					text:
						"Pide cosecha, variedad, origen y formato. Desconfía del «temprano» o «gourmet» sin datos y compara siempre el precio por litro."
				}
			],
			callout:
				"El precio alto no garantiza calidad; la información que lo acompaña sí ayuda.",
			linkLabel: "Ver los AOVEs valencianos premiados"
		},
		probar: {
			eyebrow: "05 · En Valencia",
			title: "Dónde probarlo y comprarlo en Valencia",
			text:
				"La forma más rápida de entender un AOVE es ponerlo en una copa y compararlo con otro. En AOVE & Co preparamos encuentros y catas en Valencia, y damos forma a Oli va! Market de AOVE para 2027.",
			bullets: [
				"Encuentros para amantes del AOVE en Valencia.",
				"Catas comparadas por variedad, cosecha y territorio.",
				"Conversaciones con productores, tiendas y hostelería."
			],
			cta: "Ver encuentros",
			secondaryCta: "Conocer Oli va!"
		},
		faqTitle: "Preguntas frecuentes",
		faq: [
			{
				q: "¿AOVE es lo mismo que aceite de oliva virgen extra?",
				a: "Sí. AOVE son las siglas de aceite de oliva virgen extra. Es el mismo producto; cambia la forma de nombrarlo."
			},
			{
				q: "¿Cuál es el mejor aceite de oliva virgen extra de Valencia?",
				a: "No hay uno solo. Depende de la variedad, la cosecha, el uso y el gusto. En la guía de AOVEs valencianos premiados puedes ver referencias de 2025/26 con enlaces a sus fuentes, pero un premio es una pista, no una verdad absoluta."
			},
			{
				q: "¿Qué diferencia hay entre gourmet y premium?",
				a: "Ninguna oficial. La normativa solo distingue virgen extra, virgen, aceite de oliva y lampante. «Gourmet» y «premium» son términos comerciales: úsalos como una invitación a mirar cosecha, origen, proceso y analítica."
			},
			{
				q: "¿Merece la pena pagar más por un AOVE valenciano?",
				a: "Si buscas un aceite de cosecha reciente, con variedad y origen identificados y un proceso cuidado, el precio suele reflejar el trabajo y el rendimiento. Si solo buscas un aceite neutro para cocinar, no necesitas pagar el precio de un gourmet."
			},
			{
				q: "¿Dónde puedo comprar aceite de oliva virgen extra en Valencia?",
				a: "En almazaras y cooperativas, tiendas especializadas, ferias y catas, y también online. Antes de comprar, pide cosecha, variedad, almazara y fecha de molturación; y si puedes, prueba el aceite."
			},
			{
				q: "¿Hay productores valencianos con palmarés y dónde encontrarlos?",
				a: "Sí, y cada vez más: de Relleu a Onil, de Requena a Enguera y Atzeneta del Maestrat. El directorio de proveedores de AOVE & Co recoge más de una decena de productores valencianos verificados por premios y fuentes públicas, con su web y certificaciones."
			},
			{
				q: "¿El aceite valenciano es diferente al de Jaén?",
				a: "Sí, sobre todo por variedad y territorio. El Picual de Jaén tiene un perfil intenso y muy estable; en la Comunitat Valenciana conviven Farga, Blanqueta, Villalonga y otras variedades con perfiles más diversos. No es mejor ni peor: es distinto."
			}
		],
		ctaTitle: "¿Tienes un aceite que quieres acercar?",
		ctaText:
			"Si eres productor, tienda o restaurante y quieres contar mejor lo que haces, podemos hablar.",
		ctaContact: "Hablemos",
		ctaServices: "Ver servicios",
		updated: "Última actualización"
	},
	en: {
		metaTitle:
			"Extra virgin olive oil in Valencia | AOVE & Co",
		metaDescription:
			"What EVOO is, which Valencian varieties exist, where to buy it and how to spot a genuine gourmet or premium oil. Criteria, tastings and gatherings in Valencia.",
		eyebrow: "Guide · Valencia",
		h1Lead: "Extra virgin olive oil",
		h1Highlight: "in Valencia.",
		lead:
			"Valencia is not just a market: it is also olive country. This guide explains what lies behind a Valencian EVOO, how to tell a genuine gourmet or premium oil, and where to taste it before buying.",
		breadcrumbHome: "Home",
		breadcrumbCurrent: "Extra virgin olive oil in Valencia",
		intro: [
			"EVOO stands for extra virgin olive oil. The short name is useful, but not everyone searches for it: many people type “extra virgin olive oil Valencia” or “gourmet olive oil Valencia”. It is the same product under different words.",
			"If you are looking for gourmet or premium extra virgin olive oil in Valencia, this guide gives you the criteria to compare before paying: what lies behind the label, which varieties grow here and how to recognise an oil with substance.",
			"AOVE & Co does not sell oil. It connects producers, shops and people who want to understand what they are buying. That is why this guide is not a catalogue: it is a way of looking at the label, the land and the glass before deciding."
		],
		aove: {
			eyebrow: "01 · What it is",
			title: "Extra virgin is not a marketing adjective",
			p1:
				"Extra virgin olive oil is olive juice obtained only by mechanical means, without refining or blending with other oils. EU rules require free acidity of 0.8% or less and a tasting with no defects.",
			p2:
				"“Virgin” and “extra virgin” are the only two grades that can be eaten as they are. What is sold simply as “olive oil” is usually a blend of refined and virgin oil; lampante cannot even be sold as food.",
			callout:
				"If it does not say “extra virgin”, it is not the same. And if it only says “gourmet” or “premium”, neither.",
			linkLabel: "Read the labels-without-myths guide"
		},
		variedades: {
			eyebrow: "02 · Territory",
			title: "Which varieties grow in the Valencia Region",
			intro:
				"Valencian groves do not rely on a single variety. These are the ones that appear most often in the 2025/26 records and awards, each with a different profile.",
			items: [
				{
					title: "Farga",
					tag: "Northern Castellón",
					text:
						"A variety with ancient trees. Sweet entry, medium bitterness and light pungency, with floral, herb and nut notes. A profile that fits the gourmet segment."
				},
				{
					title: "Blanqueta",
					tag: "Valencia · Alicante",
					text:
						"Intense fruitiness with a light apple note, somewhat bitter and more pungent. Very low stability: best enjoyed fresh and soon."
				},
				{
					title: "Villalonga",
					tag: "Valencia Region",
					text:
						"Harvested early, it gives intense fruitiness with green notes of fresh grass, light bitterness and pungency. A good fit for salads and vegetables."
				}
			],
			note:
				"Alfafarenca, Canetera/Nana and Grossal also appear, alongside more widespread varieties such as Arbequina or Picual. Not every bottle declares its variety; if it does not, ask.",
			linkLabel: "See the 24 varieties"
		},
		gourmet: {
			eyebrow: "03 · Criteria",
			title: "Gourmet and premium: what they really mean",
			intro:
				"They are not official categories. They are commercial words that should come with verifiable information. These are the six questions that separate a promise from an oil with substance.",
			items: [
				{
					title: "Grade and harvest",
					text:
						"“Extra virgin” and an identified crop year, for example 2026/27. A best-before date does not say when the olives were picked."
				},
				{
					title: "Variety and origin",
					text:
						"Declared variety, mill and area. Without origin there is no story to check."
				},
				{
					title: "Time to the mill",
					text:
						"Milling within 24 hours of harvest. The sooner, the less oxidation and the fewer defects."
				},
				{
					title: "Cold extraction",
					text:
						"Under EU labelling rules, below 27 °C. Ask about the actual working temperature, not just the word “cold”."
				},
				{
					title: "Analysis",
					text:
						"Acidity, peroxides, UV absorbance, moisture and impurities, and a panel tasting. A premium oil can show its numbers."
				},
				{
					title: "The glass",
					text:
						"Clean fruitiness, balanced bitterness and pungency, and a finish where the aromas do not vanish at the first sip. If it smells of vinegar, damp or cardboard, that is a defect, not character."
				}
			],
			callout:
				"“Gourmet” without harvest, variety, origin or analysis is a label, not a guarantee.",
			linkLabel: "How to read the label step by step"
		},
		comprar: {
			eyebrow: "04 · Buying",
			title: "How to buy extra virgin olive oil in Valencia without overpaying",
			intro:
				"There is no single right place. There are questions worth asking and signals that help you decide.",
			items: [
				{
					title: "Direct from the producer",
					text:
						"Mills and cooperatives sell their own harvest. You can ask about the batch, the variety and the milling date."
				},
				{
					title: "Specialist shops",
					text:
						"A good retailer knows the product, stores it in the dark and can explain what is inside each bottle."
				},
				{
					title: "Fairs and tastings",
					text:
						"Tasting before buying is still the most reliable way. In Valencia, gatherings and tastings let you compare without rushing."
				},
				{
					title: "Online",
					text:
						"Ask for harvest, variety, origin and format. Distrust “early harvest” or “gourmet” with no data, and always compare the price per litre."
				}
			],
			callout:
				"A high price does not guarantee quality; the information alongside it helps.",
			linkLabel: "See the award-winning Valencian EVOOs"
		},
		probar: {
			eyebrow: "05 · In Valencia",
			title: "Where to taste and buy it in Valencia",
			text:
				"The quickest way to understand an EVOO is to put it in a glass and compare it with another. At AOVE & Co we are preparing gatherings and tastings in Valencia, and we are shaping Oli va! Market de AOVE for 2027.",
			bullets: [
				"Gatherings for olive oil lovers in Valencia.",
				"Comparative tastings by variety, harvest and territory.",
				"Conversations with producers, shops and hospitality."
			],
			cta: "See gatherings",
			secondaryCta: "Discover Oli va!"
		},
		faqTitle: "Frequently asked questions",
		faq: [
			{
				q: "Is EVOO the same as extra virgin olive oil?",
				a: "Yes. EVOO stands for extra virgin olive oil. It is the same product; only the name changes."
			},
			{
				q: "Which is the best extra virgin olive oil in Valencia?",
				a: "There is no single one. It depends on the variety, the harvest, the use and your taste. The award-winning Valencian EVOO guide lists 2025/26 references with links to their sources, but an award is a clue, not an absolute truth."
			},
			{
				q: "What is the difference between gourmet and premium?",
				a: "None officially. The rules only distinguish extra virgin, virgin, olive oil and lampante. “Gourmet” and “premium” are commercial terms: treat them as an invitation to check harvest, origin, process and analysis."
			},
			{
				q: "Is a Valencian EVOO worth paying more for?",
				a: "If you want a recent harvest with identified variety and origin and careful processing, the price usually reflects the work and the yield. If you only need a neutral cooking oil, you do not need to pay gourmet prices."
			},
			{
				q: "Where can I buy extra virgin olive oil in Valencia?",
				a: "At mills and cooperatives, specialist shops, fairs and tastings, and online. Before buying, ask for harvest, variety, mill and milling date; and if you can, taste the oil."
			},
			{
				q: "Are there award-winning Valencian producers, and where can I find them?",
				a: "Yes, and increasingly so: from Relleu to Onil, from Requena to Enguera and Atzeneta del Maestrat. The AOVE & Co suppliers directory gathers over a dozen Valencian producers verified by awards and public sources, with their website and certifications."
			},
			{
				q: "Is Valencian oil different from Jaén oil?",
				a: "Yes, above all because of variety and territory. Picual from Jaén has an intense, very stable profile; the Valencia Region is home to Farga, Blanqueta, Villalonga and other varieties with more diverse profiles. Neither is better or worse: they are different."
			}
		],
		ctaTitle: "Do you have an oil you want to bring closer?",
		ctaText:
			"If you are a producer, shop or restaurant and want to tell your story better, let's talk.",
		ctaContact: "Let's talk",
		ctaServices: "See services",
		updated: "Last updated"
	}
};
