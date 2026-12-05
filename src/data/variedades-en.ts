export interface VariedadEnOverlay {
	origen: string;
	perfil: string;
	usos: string;
	agronomia?: string;
	dopVerificadas?: string[];
	dopSecundaria?: { texto: string; nota?: string };
}

export const dopNoteEn = "blog table, not checked against the specifications";

export const variedadesEn: Record<string, VariedadEnOverlay> = {
	picual: {
		origen:
			"Spain's most important variety. The COI catalogue places its cultivation mainly in Andalusia, dominant in Jaén, with a strong presence in Córdoba and Granada.",
		perfil:
			"An oil with a marked personality: intense bitterness and pungency. High in polyphenols (~500 mg/kg) and oleic acid (~80%).",
		usos:
			"For strongly flavoured dishes, meats, grilled vegetables, toast and frying (indicative uses).",
		agronomia:
			"Early into production, high and consistent yield, early ripening and easy fruit drop (easy mechanical harvesting). Very rich in oleic acid and very stable. Tolerates cold and salinity, suffers in drought and calcareous soils, and is very sensitive to verticillium wilt and fruit fly.",
		dopSecundaria: {
			texto:
				"Sierra de Cazorla, Sierra de Segura, Sierra de Mágina, Aceite de Jaén (PGI) and other Andalusian PDOs"
		}
	},
	hojiblanca: {
		origen:
			"Third variety by area according to the COI; Córdoba, Málaga, Sevilla and Granada. Dual purpose (oil and table).",
		perfil:
			"Sweet entry, little bitterness and light pungency; reminiscent of cut grass, artichoke and aromatic plants. Blends well with Picudo and Picual.",
		usos:
			"Salads, vegetables and everyday raw use; a good base for blends (indicative).",
		agronomia:
			"High but alternate yield, late ripening, fruit that is hard to detach. Low oil yield. Tolerates limestone and drought. Sensitive to peacock spot, olive knot and verticillium wilt.",
		dopSecundaria: {
			texto: "Lucena, Estepa, Antequera, Baena, Priego de Córdoba and others"
		}
	},
	arbequina: {
		origen:
			"Catalonia's main variety (more than 55,000 ha according to the COI), spread through Aragón and intensive plantations in Andalusia.",
		perfil:
			"Fluid, sweet and very aromatic, with almost no bitterness or pungency. The easiest oil for those starting out.",
		usos: "Salads, fish, white meats, baking (indicative).",
		agronomia:
			"Low-vigour tree, suitable for hedgerows, early into production and consistent harvest. Oil of great sensory quality but low stability. Tolerates cold, sensitive to fruit fly and verticillium wilt.",
		dopVerificadas: ["Terra Alta (secondary in the specifications)"],
		dopSecundaria: {
			texto: "Les Garrigues, Siurana, Bajo Aragón, Mallorca and others"
		}
	},
	cornicabra: {
		origen:
			"Second variety according to the COI, in Ciudad Real, Toledo, Madrid, Badajoz and Cáceres.",
		perfil:
			"Ripe fruity with notes of apple, tomato and green leaf; between sweet and bitter, somewhat pungent, balanced. Very stable (polyphenols ~550 mg/kg).",
		usos:
			"Versatile cooking, pulses, toast; also as a base for blends (indicative).",
		agronomia:
			"Late entry, high but alternate production, late ripening and fruit that is difficult to harvest. Oil of excellent quality and stability. Adapts to poor, dry and cold soils.",
		dopVerificadas: ["PDO Montes de Toledo: made with Cornicabra"],
		dopSecundaria: { texto: "Campo de Calatrava, La Rioja" }
	},
	empeltre: {
		origen:
			"Ebro Valley, Bajo Aragón and the Balearic Islands (secondary source; not in the COI catalogue).",
		perfil:
			"Sweet, mild, yellow oils with fruity aroma and light bitterness and pungency.",
		usos: "Desserts, fish, mild dishes (indicative).",
		dopVerificadas: ["PDO Terra Alta: main variety Empeltre"],
		dopSecundaria: { texto: "Bajo Aragón, Mallorca, La Rioja" }
	},
	picudo: {
		origen:
			"Sierra Sur de Córdoba, especially Baena and Priego (secondary source; not in the COI catalogue).",
		perfil:
			"Green fruity, aromatic, low bitterness. Widely used in blends with Hojiblanca and Picual. Large fruit.",
		usos: "Fish, salads, mild cheeses (indicative).",
		dopVerificadas: [
			"PDO Baena: 1996 rules cite Picuda (Carrasqueña de Córdoba)"
		],
		dopSecundaria: {
			texto:
				"Priego de Córdoba, Antequera, Poniente de Granada, Aceite de Jaén (PGI)"
		}
	},
	"lechin-de-sevilla": {
		origen:
			"Central Andalusia: Sevilla, Córdoba and Cádiz. In decline due to poor adaptation to mechanical harvesting (secondary source).",
		perfil:
			"Fluid, yellow-green and unctuous oil, with almond and fresh vegetable notes; barely bitter or pungent. Usually blended for stability.",
		usos: "Delicate dishes, fish, cooked vegetables (indicative).",
		dopSecundaria: {
			texto: "Estepa, Sierra de Cádiz, Lucena, Baena and others"
		}
	},
	"lechin-de-granada": {
		origen: "South-east: from Granada to Albacete (secondary source).",
		perfil: "Yellowish oil, bitter and pungent but pleasant and consistent.",
		usos: "Meats, stews (indicative)."
	},
	"manzanilla-cacerena": {
		origen:
			"Main variety in Cáceres, Badajoz, Salamanca, Ávila and Madrid (64,000 ha according to the COI, 2005).",
		perfil:
			"Dark green, powerful and very aromatic, with bitterness and pungency. High oleic, medium stability. Considered one of Spain's best oils.",
		usos: "Fruit, salads, mild cheeses, desserts (indicative).",
		agronomia:
			"Low vigour, early entry, consistent harvest, early ripening and easy harvesting. Low oil yield but high quality. Adapts to poor soils and cold. Sensitive to verticillium wilt.",
		dopVerificadas: ["PDO Gata-Hurdes: made with Manzanilla Cacereña"],
		dopSecundaria: { texto: "Gata-Hurdes" }
	},
	morisca: {
		origen:
			"Southern Badajoz (Tierra de Barros) and northern Sevilla (secondary source).",
		perfil:
			"Intense green, smooth entry, medium bitterness and pungency; aromas of nuts, artichoke and fig. Very rich in polyphenols. Valued as an early-harvest monovarietal.",
		usos: "Vegetables, oily fish, toast (indicative).",
		dopSecundaria: {
			texto:
				"Aceite Monterrubio (for the Cornezuelo variety; not confirmed as a synonym)"
		}
	},
	"verdial-de-badajoz": {
		origen: "Extremadura, especially Badajoz (secondary source). Dual purpose.",
		perfil:
			"Sweet and fruity, with notes of apple and ripe fruit; little bitterness, light pungency and very fluid. High oil yield (~22%).",
		usos: "Salads, fish, mild dishes (indicative)."
	},
	castellana: {
		origen:
			"Alcarria de Cuenca, Guadalajara, Albacete and Madrid (secondary source).",
		perfil:
			"Lemon-green oil, marked bitterness and pungency and a leaf aroma (one source also describes it as unctuous and balanced; there is internal disagreement).",
		usos: "Medium-flavoured dishes (indicative).",
		dopSecundaria: { texto: "La Alcarria" }
	},
	"pico-limon": {
		origen: "Between Sevilla and Badajoz.",
		perfil:
			"No sensory description in the sources reviewed. The nursery article only says its oils are clearly different.",
		usos: ""
	},
	morrut: {
		origen:
			"Valencian Community, northern Castellón and southern Tarragona (secondary source).",
		perfil:
			"Complex and elegant oils; somewhat low stability. Some brands sell it as a monovarietal.",
		usos: "Fine dishes, fish (indicative).",
		dopVerificadas: [
			"PDO Aceite de la Comunitat Valenciana (5–10%)",
			"PDO Terra Alta (secondary)"
		],
		dopSecundaria: { texto: "Siurana, Baix Ebre-Montsià" }
	},
	farga: {
		origen:
			"Northern Castellón; also Tarragona and Lleida (secondary source). Many ancient olive trees.",
		perfil:
			"Sweet entry, medium bitterness and light persistent pungency; floral, herb and nut nuances. Gourmet segment.",
		usos: "Delicate dishes, raw (indicative).",
		dopVerificadas: [
			"PDO Aceite de la Comunitat Valenciana (10–25%)",
			"PDO Terra Alta (secondary)"
		],
		dopSecundaria: { texto: "Baix Ebre-Montsià" }
	},
	blanqueta: {
		origen:
			"Valencia and Alicante, also Murcia and Albacete (secondary source).",
		perfil:
			"Fluid, intense fruity with a light apple aroma; somewhat bitter and more pungent. Very low stability.",
		usos: "Fresh, early consumption (indicative).",
		dopVerificadas: ["PDO Aceite de la Comunitat Valenciana (10–25%)"],
		dopSecundaria: { texto: "La Rioja" }
	},
	villalonga: {
		origen:
			"Valencian Community, Cuenca and Albacete (secondary source).",
		perfil:
			"Harvested early, it gives intense fruity notes of fresh grass, light bitterness and pungency.",
		usos: "Salads, vegetables (indicative).",
		dopVerificadas: ["PDO Aceite de la Comunitat Valenciana (20–40%)"]
	},
	"serrana-de-espadan": {
		origen:
			"Southern Castellón, Valencia and southern Tarragona (secondary source). ESYRCE lists them separately: Serrana de Espadán 3,882 ha and Sevillenca 5,539 ha (total 9,421); one secondary source treats them as synonyms, unconfirmed.",
		perfil:
			"Fine, sweet and mild oil, very fruity, little bitterness and somewhat more pungency. Somewhat low polyphenols (~234 ppm).",
		usos: "Salads, fish (indicative).",
		dopVerificadas: [
			"PDO Aceite de la Comunitat Valenciana: Serrana 20–40%"
		],
		dopSecundaria: { texto: "Baix Ebre-Montsià (Sevillenca)" }
	},
	arbosana: {
		origen:
			"Apparently native to the Penedès (Catalonia) and spreading in recent years.",
		perfil: "No sensory description in the sources reviewed.",
		usos: "",
		agronomia:
			"Very early entry, high and consistent harvest, low vigour, suitable for very intensive planting. Late ripening, fruit difficult to shake. Oil valued for its taste. Tolerates cold."
	},
	"verdial-de-velez-malaga": {
		origen: "Axarquía, south-east of Málaga (secondary source).",
		perfil:
			"Sweet and mild, old gold colour, light ripe fruit, little bitterness and somewhat pungent. Low polyphenols.",
		usos: "Mild dishes, fish (indicative).",
		dopSecundaria: { texto: "Antequera" }
	},
	"royal-de-cazorla": {
		origen:
			"Exclusive to the Cazorla area, Jaén (secondary source). Very small area.",
		perfil:
			"Pale yellow, balanced, with almost no bitterness; nuances of almond, apple, banana, grass and vanilla. Gourmet.",
		usos: "Desserts, cheeses, fish (indicative).",
		dopSecundaria: { texto: "Sierra de Cazorla" }
	},
	"changlot-real": {
		origen:
			"Native to the Valencian Community (Sierra de Enguera); also Alicante, Valencia, Córdoba and Jaén (secondary source).",
		perfil:
			"Very fruity, medium pungency, light bitterness; notes of peach and citrus. Premium segment.",
		usos: "Fine dishes, cheeses (indicative)."
	},
	alfafara: {
		origen: "Valencia, Alicante and Albacete (secondary source).",
		perfil:
			"Greenish gold, fruity, balanced bitterness and pungency. Very stable due to its tocopherol content and high oleic acid. Suffers if the fruit was frost-damaged.",
		usos: "Everyday cooking (indicative)."
	},
	arroniz: {
		origen:
			"Upper Ebro valley: Navarra, La Rioja and Álava (nursery article).",
		perfil: "No sensory description in the sources reviewed.",
		usos: "",
		dopSecundaria: { texto: "La Rioja; Navarra (according to the article)" }
	}
};
