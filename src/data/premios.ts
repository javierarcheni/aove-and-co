import esaoRaw from "./guia_esao_2025-26j.json";
import evooleumRaw from "./guia_evooleum_2026.json";
import aoveWorldCupRaw from "./aove_world_cup_palmares_2024-2026.json";
import marioSolinasRaw from "./mario_solinas_2026.json";
import wbooRaw from "./wboo_rankings_2025-2026.json";
import flosOleiRaw from "./flos_olei_2026.json";

export type Lang = "es" | "en";

export type ListaKey =
	| "esao"
	| "evooleum-top100"
	| "evooleum-top20"
	| "evooleum-healthy"
	| "mario-solinas"
	| "aove-world-cup"
	| "wboo"
	| "flos-olei";

export interface Premio {
	position: string;
	position_number: number | null;
	finalist: boolean;
	category: string;
	program: string;
	season: string;
	raw: string;
}

export interface AceiteEsao {
	id: string;
	name: string;
	producer: string;
	varieties: string[];
	origin: {
		region: string;
		country: string;
		raw: string;
	};
	seals: string[];
	awards: Premio[];
	bottle_page_url: string;
	image_url: string;
	producer_web: string;
}

interface EvooleumItem {
	brand: string;
	company: string;
	varieties: string[];
	country: string;
	score: number;
	category: string;
	awards: string[];
	producer_url: string;
	image_url: string;
	source_url: string;
	merge_key_brand: string;
	merge_key_producer: string;
}

interface EvooleumHealthy {
	brand: string;
	company: string;
	variety: string;
	polyphenols_ppm: number;
	country: string;
}

interface MarioSolinasEntry {
	list: string;
	edition: string;
	campaign: string;
	category: string;
	position: string;
	producer: string;
	locality: string;
	province: string | null;
	country: string;
	tank: string;
	volume_liters: number;
	brand: string | null;
	source_url: string;
	merge_key_producer: string;
}

interface WbooEntry {
	list: string;
	edition: string;
	rank: number;
	tied: boolean;
	producer: string;
	brand: string | null;
	country: string;
	region: string;
	total_pts: number;
	diploma_url: string;
	source_url: string;
	merge_key_producer: string;
	merge_key_brand?: string;
}

interface FlosOleiAward {
	list: string;
	edition: string;
	group: string;
	category: string;
	producer: string;
	brand_product: string;
	oil: string;
	country: string;
	country_code: string;
	pdo_pgi: string | null;
	organic: boolean;
	jury_note: string | null;
	source_url: string;
	merge_key_producer: string;
}

interface AoveWorldCupItem {
	list: string;
	edition: string;
	brand: string;
	producer: string;
	varieties: string[];
	origin: string;
	award: string;
	category: string;
	rank: string;
	source_url: string;
	merge_key_brand: string;
	merge_key_producer: string;
	notes: string | null;
}

export type PosicionKey =
	| "star"
	| "first"
	| "second"
	| "third"
	| "exaequo"
	| "award"
	| "finalist"
	| "none";

export interface Entrada {
	id: string;
	lista: ListaKey;
	nombre: string;
	productor: string;
	persona?: string;
	pais: string;
	region: string;
	variedades: string[];
	sellos: string[];
	premios: Premio[];
	logros: string[];
	puntuacion?: number;
	polifenoles?: number;
	puesto?: number;
	categoria: string;
	wbooTipo?: string;
	fichaUrl?: string;
	productorUrl?: string;
	fuenteUrl: string;
	imagenId?: string;
	search: string;
}

const countryKeys: Record<string, string> = {
	España: "spain",
	Spain: "spain",
	Portugal: "portugal",
	Grecia: "greece",
	Greece: "greece",
	Italia: "italy",
	Italy: "italy",
	Brasil: "brazil",
	Brazil: "brazil",
	Jordan: "jordan",
	Jordania: "jordan",
	Japan: "japan",
	Japón: "japan",
	Turquía: "turkey",
	Turkey: "turkey",
	Türkiye: "turkey",
	Croacia: "croatia",
	Croatia: "croatia",
	Sudáfrica: "south-africa",
	"South Africa": "south-africa",
	Francia: "france",
	France: "france",
	Marruecos: "morocco",
	Morocco: "morocco",
	Argentina: "argentina",
	China: "china",
	Chipre: "cyprus",
	Cyprus: "cyprus",
	"Estados Unidos": "united-states",
	"United States": "united-states",
	Uruguay: "uruguay",
	Chile: "chile",
	Slovenia: "slovenia",
	Eslovenia: "slovenia",
	Líbano: "lebanon",
	Lebanon: "lebanon",
	Túnez: "tunisia",
	Tunisia: "tunisia"
};

const countryLabels: Record<string, Record<Lang, string>> = {
	spain: { es: "España", en: "Spain" },
	portugal: { es: "Portugal", en: "Portugal" },
	greece: { es: "Grecia", en: "Greece" },
	italy: { es: "Italia", en: "Italy" },
	brazil: { es: "Brasil", en: "Brazil" },
	jordan: { es: "Jordania", en: "Jordan" },
	japan: { es: "Japón", en: "Japan" },
	turkey: { es: "Turquía", en: "Türkiye" },
	croatia: { es: "Croacia", en: "Croatia" },
	"south-africa": { es: "Sudáfrica", en: "South Africa" },
	france: { es: "Francia", en: "France" },
	morocco: { es: "Marruecos", en: "Morocco" },
	argentina: { es: "Argentina", en: "Argentina" },
	china: { es: "China", en: "China" },
	cyprus: { es: "Chipre", en: "Cyprus" },
	"united-states": { es: "Estados Unidos", en: "United States" },
	uruguay: { es: "Uruguay", en: "Uruguay" },
	chile: { es: "Chile", en: "Chile" },
	slovenia: { es: "Eslovenia", en: "Slovenia" },
	lebanon: { es: "Líbano", en: "Lebanon" },
	tunisia: { es: "Túnez", en: "Tunisia" }
};

const regionLabels: Record<string, Record<Lang, string>> = {
	Andalucía: { es: "Andalucía", en: "Andalusia" },
	Aragón: { es: "Aragón", en: "Aragon" },
	Asturias: { es: "Asturias", en: "Asturias" },
	Canarias: { es: "Canarias", en: "Canary Islands" },
	Cantabria: { es: "Cantabria", en: "Cantabria" },
	"Castilla-La Mancha": {
		es: "Castilla-La Mancha",
		en: "Castilla-La Mancha"
	},
	"Castilla y León": { es: "Castilla y León", en: "Castilla y León" },
	Cataluña: { es: "Cataluña", en: "Catalonia" },
	"Comunidad de Madrid": {
		es: "Comunidad de Madrid",
		en: "Community of Madrid"
	},
	"Comunitat Valenciana": {
		es: "Comunitat Valenciana",
		en: "Valencia Region"
	},
	Extremadura: { es: "Extremadura", en: "Extremadura" },
	Galicia: { es: "Galicia", en: "Galicia" },
	"Illes Balears": { es: "Illes Balears", en: "Balearic Islands" },
	"La Rioja": { es: "La Rioja", en: "La Rioja" },
	Navarra: { es: "Navarra", en: "Navarre" },
	"País Vasco": { es: "País Vasco", en: "Basque Country" },
	"Región de Murcia": { es: "Región de Murcia", en: "Region of Murcia" }
};

const provinceToRegionRaw: Record<string, string> = {
	Almería: "Andalucía",
	Cádiz: "Andalucía",
	Córdoba: "Andalucía",
	Granada: "Andalucía",
	Huelva: "Andalucía",
	Jaén: "Andalucía",
	Málaga: "Andalucía",
	Sevilla: "Andalucía",
	Huesca: "Aragón",
	Teruel: "Aragón",
	Zaragoza: "Aragón",
	Asturias: "Asturias",
	"Las Palmas": "Canarias",
	"Santa Cruz de Tenerife": "Canarias",
	Cantabria: "Cantabria",
	Ávila: "Castilla y León",
	Burgos: "Castilla y León",
	León: "Castilla y León",
	Palencia: "Castilla y León",
	Salamanca: "Castilla y León",
	Segovia: "Castilla y León",
	Soria: "Castilla y León",
	Valladolid: "Castilla y León",
	Zamora: "Castilla y León",
	Albacete: "Castilla-La Mancha",
	"Ciudad Real": "Castilla-La Mancha",
	Cuenca: "Castilla-La Mancha",
	Guadalajara: "Castilla-La Mancha",
	Toledo: "Castilla-La Mancha",
	Barcelona: "Cataluña",
	Girona: "Cataluña",
	Lleida: "Cataluña",
	Tarragona: "Cataluña",
	Alicante: "Comunitat Valenciana",
	Castellón: "Comunitat Valenciana",
	Valencia: "Comunitat Valenciana",
	Badajoz: "Extremadura",
	Cáceres: "Extremadura",
	"A Coruña": "Galicia",
	Lugo: "Galicia",
	Ourense: "Galicia",
	Pontevedra: "Galicia",
	Madrid: "Comunidad de Madrid",
	Murcia: "Región de Murcia",
	Navarra: "Navarra",
	Álava: "País Vasco",
	Gipuzkoa: "País Vasco",
	Bizkaia: "País Vasco",
	Vizcaya: "País Vasco",
	Guipúzcoa: "País Vasco",
	"La Rioja": "La Rioja"
};

const provinceToRegion = Object.fromEntries(
	Object.entries(provinceToRegionRaw).map(([province, region]) => [
		normalizeText(province),
		region
	])
);

const wbooRegionNames: Record<string, string> = {
	Andalusia: "Andalucía",
	Catalonia: "Cataluña",
	Navarra: "Navarra",
	"Castilla La Mancha": "Castilla-La Mancha",
	"Balearic Islands": "Illes Balears",
	"Valencian Community": "Comunitat Valenciana",
	Valencia: "Comunitat Valenciana",
	"Region of Murcia": "Región de Murcia",
	"Basque Country": "País Vasco",
	Galicia: "Galicia",
	Extremadura: "Extremadura",
	Aragon: "Aragón",
	"Castile and Leon": "Castilla y León",
	"La Rioja": "La Rioja",
	"Canary Islands": "Canarias",
	Cantabria: "Cantabria",
	Asturias: "Asturias"
};

const wbooTypeLabels: Record<string, Record<Lang, string>> = {
	oils: { es: "Aceites", en: "Oils" },
	oilsOrganic: { es: "Aceites ecológicos", en: "Organic oils" },
	mills: { es: "Almazaras", en: "Mills" },
	millsOrganic: { es: "Almazaras ecológicas", en: "Organic mills" }
};

export function wbooTypeLabel(value: string | undefined, lang: Lang): string {
	return value ? wbooTypeLabels[value]?.[lang] ?? value : "";
}

const sealLabels: Record<string, Record<Lang, string>> = {
	Ecológico: { es: "Ecológico", en: "Organic" },
	ISO: { es: "ISO", en: "ISO" },
	IFS: { es: "IFS", en: "IFS" },
	BRC: { es: "BRC", en: "BRC" },
	Kosher: { es: "Kosher", en: "Kosher" },
	Halal: { es: "Halal", en: "Halal" },
	'IGP "Aceite de Jaén"': {
		es: 'IGP "Aceite de Jaén"',
		en: 'PGI "Aceite de Jaén"'
	},
	"IGP de Cazorla": { es: "IGP de Cazorla", en: "PGI of Cazorla" },
	Demeter: { es: "Demeter", en: "Demeter" }
};

const programLabels: Record<string, Record<Lang, string>> = {
	"ESAO Awards": { es: "ESAO Awards", en: "ESAO Awards" },
	COI: { es: "COI", en: "IOC" },
	"Alimentos de España": {
		es: "Alimentos de España",
		en: "Foods of Spain"
	},
	"Mario Solinas": {
		es: "Mario Solinas",
		en: "Mario Solinas"
	},
	"Flos Olei": {
		es: "Flos Olei",
		en: "Flos Olei"
	}
};

const positionLabels: Record<PosicionKey, Record<Lang, string>> = {
	star: { es: "Estrella", en: "Star" },
	first: { es: "1.º premio", en: "1st prize" },
	second: { es: "2.º premio", en: "2nd prize" },
	third: { es: "3.º premio", en: "3rd prize" },
	exaequo: { es: "Ex aequo", en: "Ex aequo" },
	award: { es: "Premio", en: "Award" },
	finalist: { es: "Finalista", en: "Finalist" },
	none: { es: "Sin premio", en: "No award" }
};

const positionRanks: Record<PosicionKey, number> = {
	star: 0,
	first: 1,
	second: 2,
	third: 3,
	exaequo: 4,
	award: 5,
	finalist: 6,
	none: 99
};

export const positionOrder: PosicionKey[] = [
	"star",
	"first",
	"second",
	"third",
	"exaequo",
	"award",
	"finalist"
];

export const listas: {
	key: ListaKey;
	label: Record<Lang, string>;
	order: number;
}[] = [
	{
		key: "esao",
		label: { es: "ESAO 2025/26", en: "ESAO 2025/26" },
		order: 0
	},
	{
		key: "evooleum-top100",
		label: {
			es: "EVOOLEUM TOP100",
			en: "EVOOLEUM TOP100"
		},
		order: 1
	},
	{
		key: "evooleum-top20",
		label: {
			es: "EVOOLEUM TOP20",
			en: "EVOOLEUM TOP20"
		},
		order: 2
	},
	{
		key: "evooleum-healthy",
		label: { es: "EVOOLEUM Healthy", en: "EVOOLEUM Healthy" },
		order: 3
	},
	{
		key: "mario-solinas",
		label: { es: "Mario Solinas 2026", en: "Mario Solinas 2026" },
		order: 4
	},
	{
		key: "aove-world-cup",
		label: { es: "AOVE World Cup 2026", en: "AOVE World Cup 2026" },
		order: 5
	},
	{
		key: "wboo",
		label: { es: "WBOO 2025/26", en: "WBOO 2025/26" },
		order: 6
	},
	{
		key: "flos-olei",
		label: { es: "Flos Olei 2026", en: "Flos Olei 2026" },
		order: 7
	}
];

const listOrder = Object.fromEntries(
	listas.map((lista) => [lista.key, lista.order])
) as Record<ListaKey, number>;

export function normalizeText(value: string): string {
	return (value || "")
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLowerCase()
		.replace(/\s+/g, " ")
		.trim();
}

function brandKey(value: string): string {
	return normalizeText(value)
		.replace(/[^a-z0-9]+/g, " ")
		.trim();
}

export function countryKey(value: string): string {
	return countryKeys[value] ?? normalizeText(value);
}

export function countryLabel(value: string, lang: Lang): string {
	return countryLabels[value]?.[lang] ?? value;
}

export function regionLabel(value: string, lang: Lang): string {
	return regionLabels[value]?.[lang] ?? value;
}

export function sealLabel(value: string, lang: Lang): string {
	return sealLabels[value]?.[lang] ?? value;
}

export function programLabel(value: string, lang: Lang): string {
	return programLabels[value]?.[lang] ?? value;
}

export function positionLabel(value: PosicionKey, lang: Lang): string {
	return positionLabels[value][lang];
}

export function listaLabel(value: ListaKey, lang: Lang): string {
	return listas.find((lista) => lista.key === value)?.label[lang] ?? value;
}

export function localizedAward(value: string, lang: Lang): string {
	const parts = value.split(/\s+\/\s+/);
	if (parts.length >= 2) {
		return lang === "es" ? parts[parts.length - 1] : parts[0];
	}

	return value;
}

export function positionKey(premio: Premio): PosicionKey {
	const raw = normalizeText(premio.position);

	if (premio.finalist || raw === "finalista") return "finalist";
	if (raw.includes("estrella")) return "star";
	if (raw.includes("primer") || raw.startsWith("1")) return "first";
	if (raw.includes("segundo") || raw.startsWith("2")) return "second";
	if (raw.includes("tercer") || raw.startsWith("3")) return "third";
	if (raw.includes("ex-aequo") || raw.includes("ex aequo")) return "exaequo";
	if (raw.includes("premio")) return "award";

	return "award";
}

export function awardRank(premio: Premio): number {
	return positionRanks[positionKey(premio)];
}

function titleCase(value: string): string {
	return value
		.toLowerCase()
		.replace(/(^|[\s/-])([a-záéíóúüñ])/g, (_, separator, letter) => {
			return separator + letter.toUpperCase();
		});
}

function normalizeVariety(value: string): string {
	const trimmed = value.trim();
	return trimmed === trimmed.toUpperCase() ? titleCase(trimmed) : trimmed;
}

function baseVariety(value: string): string[] {
	return value
		.replace(/\becol[oó]gico\b/gi, "")
		.split(/\s*\/\s*/)
		.map((part) => part.trim())
		.filter(Boolean);
}

function rankBy<T>(
	items: T[],
	score: (item: T) => number,
	name: (item: T) => string
): Map<T, number> {
	const sorted = [...items].sort(
		(a, b) =>
			score(b) - score(a) ||
			name(a).localeCompare(name(b), "es", { sensitivity: "base" })
	);
	const ranks = new Map<T, number>();
	let lastScore: number | null = null;
	let currentRank = 0;

	sorted.forEach((item, index) => {
		const value = score(item);
		if (value !== lastScore) {
			currentRank = index + 1;
			lastScore = value;
		}
		ranks.set(item, currentRank);
	});

	return ranks;
}

function buildSearch(entrada: Entrada): string {
	const premioTerms = entrada.premios.flatMap((premio) => {
		const position = positionKey(premio);
		return [
			premio.raw,
			premio.category,
			premio.program,
			premio.position,
			positionLabel(position, "es"),
			positionLabel(position, "en")
		];
	});

	return normalizeText(
		[
			entrada.nombre,
			entrada.productor,
			entrada.persona ?? "",
			entrada.pais,
			countryLabel(entrada.pais, "es"),
			countryLabel(entrada.pais, "en"),
			entrada.region,
			regionLabel(entrada.region, "es"),
			regionLabel(entrada.region, "en"),
			...entrada.variedades,
			...entrada.sellos,
			...entrada.sellos.flatMap((sello) => [
				sealLabel(sello, "es"),
				sealLabel(sello, "en")
			]),
			...premioTerms,
			...entrada.logros,
			...entrada.logros.map((logro) => localizedAward(logro, "es")),
			...entrada.logros.map((logro) => localizedAward(logro, "en")),
			entrada.categoria,
			entrada.wbooTipo
				? wbooTypeLabel(entrada.wbooTipo, "es")
				: "",
			entrada.wbooTipo
				? wbooTypeLabel(entrada.wbooTipo, "en")
				: "",
			listaLabel(entrada.lista, "es"),
			listaLabel(entrada.lista, "en"),
			String(entrada.puntuacion ?? ""),
			String(entrada.polifenoles ?? "")
		].join(" ")
	);
}

function parseOrigin(origin: string): { pais: string; region: string } {
	const parts = origin
		.split("·")
		.map((part) => part.trim())
		.filter(Boolean);
	const countryRaw = parts.at(-1) ?? "";
	const locationParts = parts.slice(0, -1);
	const province =
		locationParts.at(-1)?.split(",").at(-1)?.trim() ?? "";
	const pais = countryKey(countryRaw);
	const region =
		pais === "spain"
			? provinceToRegion[normalizeText(province)] ?? ""
			: "";

	return { pais, region };
}

const esaoOils = esaoRaw.oils as unknown as AceiteEsao[];
const evooleumTop100 =
	evooleumRaw.top100 as unknown as EvooleumItem[];
const evooleumTop20 =
	evooleumRaw.top20_produccion_limitada as unknown as EvooleumItem[];
const evooleumHealthy =
	evooleumRaw.top_healthy_2026 as unknown as EvooleumHealthy[];

const esaoEntries: Entrada[] = esaoOils.map((oil) => {
	const premios = [...oil.awards].sort(
		(a, b) => awardRank(a) - awardRank(b)
	);
	const entry: Entrada = {
		id: `esao-${oil.id}`,
		lista: "esao",
		nombre: oil.name,
		productor: oil.producer,
		pais: countryKey(oil.origin.country),
		region: oil.origin.region,
		variedades: [...new Set(oil.varieties.map(normalizeVariety))],
		sellos: oil.seals,
		premios,
		logros: [],
		categoria: "ESAO",
		fichaUrl: oil.bottle_page_url,
		productorUrl: oil.producer_web,
		fuenteUrl: esaoRaw.source,
		imagenId: oil.id,
		search: ""
	};
	entry.search = buildSearch(entry);
	return entry;
});

const top100Ranks = rankBy(
	evooleumTop100,
	(item) => item.score,
	(item) => item.brand
);
const top20Ranks = rankBy(
	evooleumTop20,
	(item) => item.score,
	(item) => item.brand
);
const healthyRanks = rankBy(
	evooleumHealthy,
	(item) => item.polyphenols_ppm,
	(item) => item.brand
);


function evooleumEntry(
	item: EvooleumItem,
	lista: "evooleum-top100" | "evooleum-top20",
	index: number,
	puesto: number
): Entrada {
	const prefix = lista === "evooleum-top100" ? "top100" : "top20";
	const id = `evooleum-${prefix}-${String(index + 1).padStart(3, "0")}`;
	const entry: Entrada = {
		id,
		lista,
		nombre: item.brand,
		productor: item.company,
		pais: countryKey(item.country),
		region: "",
		variedades: [...new Set(item.varieties.map(normalizeVariety))],
		sellos: [],
		premios: [],
		logros: item.awards,
		puntuacion: item.score,
		puesto,
		categoria: lista === "evooleum-top100" ? "TOP100" : "TOP20",
		fichaUrl: item.source_url,
		productorUrl: item.producer_url,
		fuenteUrl: item.source_url,
		imagenId: id,
		search: ""
	};
	entry.search = buildSearch(entry);
	return entry;
}

const evooleumTop100Entries = evooleumTop100.map((item, index) =>
	evooleumEntry(
		item,
		"evooleum-top100",
		index,
		top100Ranks.get(item) ?? index + 1
	)
);

const evooleumTop20Entries = evooleumTop20.map((item, index) =>
	evooleumEntry(
		item,
		"evooleum-top20",
		index,
		top20Ranks.get(item) ?? index + 1
	)
);

function healthyEntry(
	item: EvooleumHealthy,
	index: number,
	puesto: number
): Entrada {
	const id = `evooleum-healthy-${String(index + 1).padStart(3, "0")}`;
	const entry: Entrada = {
		id,
		lista: "evooleum-healthy",
		nombre: item.brand,
		productor: item.company,
		pais: countryKey(item.country),
		region: "",
		variedades: [normalizeVariety(item.variety)],
		sellos: [],
		premios: [],
		logros: [],
		polifenoles: item.polyphenols_ppm,
		puesto,
		categoria: "TOP HEALTHY",
		fichaUrl: "https://www.evooleum.com/",
		fuenteUrl: "https://www.evooleum.com/",
		search: ""
	};
	entry.search = buildSearch(entry);
	return entry;
}

const evooleumHealthyEntries = evooleumHealthy.map((item, index) =>
	healthyEntry(item, index, healthyRanks.get(item) ?? index + 1)
);

const imageIdByBrand = new Map<string, string>();
for (const entry of [
	...esaoEntries,
	...evooleumTop100Entries,
	...evooleumTop20Entries
]) {
	if (entry.imagenId) {
		imageIdByBrand.set(brandKey(entry.nombre), entry.imagenId);
	}
}

const brandAliases: Record<string, string> = {
	oleosubbetica: "oleo subbetica"
};

const aoveWorldCupItems = (
	aoveWorldCupRaw.items as unknown as AoveWorldCupItem[]
).filter((item) => item.edition === "2026");

const knownVarieties = [
	...new Set(
		[
			...esaoOils.flatMap((oil) => oil.varieties),
			...evooleumTop100.flatMap((item) => item.varieties),
			...evooleumTop20.flatMap((item) => item.varieties),
			...evooleumHealthy.map((item) => item.variety),
			...aoveWorldCupItems.flatMap((item) => item.varieties)
		]
			.map(normalizeVariety)
			.flatMap((variety) => [variety, ...baseVariety(variety)])
	)
]
	.map((variety) => variety.trim())
	.filter(
		(variety) =>
			variety &&
			!/^(coupage|blend|ecol[oó]gico)$/i.test(variety)
	)
	.sort((a, b) => b.length - a.length);

function inferVarieties(text: string): string[] {
	const hay = ` ${brandKey(text)} `;
	const matches: string[] = [];

	for (const variety of knownVarieties) {
		const key = brandKey(variety);
		if (!key || !hay.includes(` ${key} `)) continue;
		if (matches.some((match) => brandKey(match).includes(key))) continue;
		matches.push(variety);
	}

	return matches;
}

const aoveWorldCupEntries: Entrada[] = aoveWorldCupItems.map(
	(item, index) => {
		const { pais, region } = parseOrigin(item.origin);
		const rankMatch = item.rank.match(/(\d+)/);
		const id = `aove-world-cup-2026-${String(index + 1).padStart(3, "0")}`;
		const variedades =
			item.varieties.length > 0
				? item.varieties.map(normalizeVariety)
				: inferVarieties(
						`${item.brand} ${item.category} ${item.award}`
					);
		const brand = brandKey(item.brand);
		const imagenId = imageIdByBrand.get(
			brandAliases[brand] ?? brand
		);
		const entry: Entrada = {
			id,
			lista: "aove-world-cup",
			nombre: item.brand,
			productor: item.producer,
			pais,
			region,
			variedades: [...new Set(variedades)],
			sellos: [],
			premios: [],
			logros: [item.award],
			puesto: rankMatch ? Number(rankMatch[1]) : undefined,
			categoria: item.category,
			fichaUrl: item.source_url,
			fuenteUrl: item.source_url,
			imagenId,
			search: ""
		};
		entry.search = buildSearch(entry);
		return entry;
	}
);

const marioSolinasEntries: Entrada[] = (
	marioSolinasRaw.entries as unknown as MarioSolinasEntry[]
).map((item, index) => {
	const rawPosition = item.position.toLowerCase();
	const finalist = rawPosition.includes("finalista");
	const position_number = rawPosition.includes("primer")
		? 1
		: rawPosition.includes("segundo")
			? 2
			: rawPosition.includes("tercer")
				? 3
				: null;
	const premio: Premio = {
		position: item.position,
		position_number,
		finalist,
		category: item.category,
		program: "Mario Solinas",
		season: "25/26",
		raw: `${item.position} ${item.category} - Mario Solinas 2026`
	};
	const nombre = item.brand ?? item.producer;
	const productor = item.brand
		? item.producer
		: `Lote ${item.tank} · ${item.volume_liters.toLocaleString("es-ES")} L`;
	const pais = countryKey(item.country);
	const region =
		pais === "spain"
			? provinceToRegion[normalizeText(item.province ?? "")] ?? ""
			: "";
	const imagenId = item.brand
		? imageIdByBrand.get(brandKey(item.brand))
		: undefined;
	const entry: Entrada = {
		id: `mario-solinas-2026-${String(index + 1).padStart(3, "0")}`,
		lista: "mario-solinas",
		nombre,
		productor,
		pais,
		region,
		variedades: [],
		sellos: [],
		premios: [premio],
		logros: [],
		categoria: item.category,
		fichaUrl: marioSolinasRaw.source_page,
		fuenteUrl: item.source_url,
		imagenId,
		search: ""
	};
	entry.search = buildSearch(entry);
	return entry;
});

const wbooTypeMap: Record<string, string> = {
	wboo_oils: "oils",
	wboo_oils_organic: "oilsOrganic",
	wboo_mills: "mills",
	wboo_mills_organic: "millsOrganic"
};

const wbooEntries: Entrada[] = (
	wbooRaw.entries as unknown as WbooEntry[]
).map((item, index) => {
	const tipo = wbooTypeMap[item.list] ?? "oils";
	const nombre = item.brand ?? item.producer;
	const productor = item.brand ? item.producer : "";
	const pais = countryKey(item.country);
	const region =
		pais === "spain"
			? wbooRegionNames[item.region] ?? ""
			: "";
	const imagenId = item.brand
		? imageIdByBrand.get(brandKey(item.brand))
		: undefined;
	const entry: Entrada = {
		id: `wboo-${tipo}-${String(index + 1).padStart(3, "0")}`,
		lista: "wboo",
		nombre,
		productor,
		pais,
		region,
		variedades: [],
		sellos: [],
		premios: [],
		logros: [],
		puesto: item.rank,
		puntuacion: item.total_pts,
		categoria: tipo,
		wbooTipo: tipo,
		fichaUrl: item.diploma_url,
		fuenteUrl: item.source_url,
		imagenId,
		search: ""
	};
	entry.search = buildSearch(entry);
	return entry;
});

const flosImageAliases: Record<string, string> = {
	"finca la torre one": "H221",
	"don gioacchino": "evooleum-top100-018",
	"dominus cosecha temprana": "H162",
	"oro del desierto coupage": "evooleum-top100-065",
	"de rustica coratina": "evooleum-top100-013"
};

const flosOleiEntries: Entrada[] = (
	flosOleiRaw.awards as unknown as FlosOleiAward[]
).map((item, index) => {
	const premio: Premio = {
		position: item.group,
		position_number: null,
		finalist: false,
		category: `${item.group} · ${item.category}`,
		program: "Flos Olei",
		season: "25/26",
		raw: `${item.group} ${item.category} - Flos Olei 2026`
	};
	const entry: Entrada = {
		id: `flos-olei-2026-${String(index + 1).padStart(3, "0")}`,
		lista: "flos-olei",
		nombre: item.brand_product,
		productor: item.producer,
		pais: countryKey(item.country),
		region: "",
		variedades: [],
		sellos: [
			...(item.organic ? ["Ecológico"] : []),
			...(item.pdo_pgi ? [item.pdo_pgi] : [])
		],
		premios: [premio],
		logros: [],
		categoria: `${item.group} · ${item.category}`,
		fichaUrl: item.source_url,
		fuenteUrl: item.source_url,
		imagenId:
			flosImageAliases[brandKey(item.brand_product)] ??
			imageIdByBrand.get(brandKey(item.brand_product)),
		search: ""
	};
	entry.search = buildSearch(entry);
	return entry;
});

export const entradas: Entrada[] = [
	...esaoEntries,
	...evooleumTop100Entries,
	...evooleumTop20Entries,
	...evooleumHealthyEntries,
	...marioSolinasEntries,
	...aoveWorldCupEntries,
	...wbooEntries,
	...flosOleiEntries
].sort((a, b) => {
	const byList = listOrder[a.lista] - listOrder[b.lista];
	if (byList) return byList;

	if (a.lista === "esao") {
		const rankA = a.premios.length
			? Math.min(...a.premios.map((premio) => awardRank(premio)))
			: positionRanks.none;
		const rankB = b.premios.length
			? Math.min(...b.premios.map((premio) => awardRank(premio)))
			: positionRanks.none;
		return (
			rankA - rankB ||
			a.nombre.localeCompare(b.nombre, "es", { sensitivity: "base" })
		);
	}

	if (a.lista === "evooleum-healthy") {
		return (
			(b.polifenoles ?? 0) - (a.polifenoles ?? 0) ||
			a.nombre.localeCompare(b.nombre, "es", { sensitivity: "base" })
		);
	}

	if (a.lista === "aove-world-cup") {
		return a.id.localeCompare(b.id);
	}

	if (a.lista === "mario-solinas") {
		const rankA = a.premios.length
			? Math.min(...a.premios.map((premio) => awardRank(premio)))
			: positionRanks.none;
		const rankB = b.premios.length
			? Math.min(...b.premios.map((premio) => awardRank(premio)))
			: positionRanks.none;
		return (
			rankA - rankB ||
			a.nombre.localeCompare(b.nombre, "es", { sensitivity: "base" })
		);
	}

	if (a.lista === "flos-olei") {
		return a.id.localeCompare(b.id);
	}

	if (a.lista === "wboo") {
		const typeOrder: Record<string, number> = {
			oils: 0,
			oilsOrganic: 1,
			mills: 2,
			millsOrganic: 3
		};
		const typeA = typeOrder[a.wbooTipo ?? ""] ?? 9;
		const typeB = typeOrder[b.wbooTipo ?? ""] ?? 9;
		return (
			typeA - typeB ||
			(a.puesto ?? 999) - (b.puesto ?? 999) ||
			a.nombre.localeCompare(b.nombre, "es", { sensitivity: "base" })
		);
	}

	return (
		(a.puesto ?? 999) - (b.puesto ?? 999) ||
		(b.puntuacion ?? 0) - (a.puntuacion ?? 0) ||
		a.nombre.localeCompare(b.nombre, "es", { sensitivity: "base" })
	);
});

export const sourceEsao = esaoRaw.source;
export const sourceEvooleum = "https://www.evooleum.com/";
export const sourceAoveWorldCup =
	aoveWorldCupRaw.items[0]?.source_url ??
	"https://aoveworldcup.com/palmares";
export const sourceMarioSolinas = marioSolinasRaw.source_page;
export const sourceWboo =
	wbooRaw.metadata.sources[0] ?? "https://www.wboo.org/";
export const sourceFlosOlei =
	flosOleiRaw.awards[0]?.source_url ??
	"https://www.flosolei.com/";

export const extracted = [esaoRaw.extracted, evooleumRaw.extracted_at]
	.sort()
	.at(-1) as string;

export const stats = {
	total: entradas.length,
	esao: esaoEntries.length,
	evooleum:
		evooleumTop100Entries.length +
		evooleumTop20Entries.length +
		evooleumHealthyEntries.length,
	marioSolinas: marioSolinasEntries.length,
	aoveWorldCup: aoveWorldCupEntries.length,
	wboo: wbooEntries.length,
	flosOlei: flosOleiEntries.length,
	countries: new Set(entradas.map((entrada) => entrada.pais)).size,
	listas: listas.length,
	varieties: new Set(entradas.flatMap((entrada) => entrada.variedades)).size
};
