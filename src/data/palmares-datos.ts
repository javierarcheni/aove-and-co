import { entradas } from "./premios";

const competicion: Record<string, string> = {
	esao: "ESAO",
	"evooleum-top100": "EVOOLEUM",
	"evooleum-top20": "EVOOLEUM",
	"evooleum-healthy": "EVOOLEUM",
	"mario-solinas": "Mario Solinas",
	"aove-world-cup": "AOVE World Cup",
	wboo: "WBOO",
	"flos-olei": "Flos Olei"
};

function countryCounts(
	listKeys: string[],
	filter?: (entrada: (typeof entradas)[number]) => boolean
) {
	const rows = entradas.filter(
		(entrada) => listKeys.includes(entrada.lista) && (!filter || filter(entrada))
	);
	const counts = new Map<string, number>();

	for (const entrada of rows) {
		counts.set(entrada.pais, (counts.get(entrada.pais) ?? 0) + 1);
	}

	const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
	const top: [string, number] = sorted[0] ?? ["", 0];
	const second: [string, number] = sorted[1] ?? ["", 0];

	return {
		total: rows.length,
		top,
		second
	};
}

export const geografia = [
	{
		key: "esao",
		label: { es: "ESAO", en: "ESAO" },
		seat: { es: "España", en: "Spain" },
		...countryCounts(["esao"])
	},
	{
		key: "evooleum",
		label: { es: "EVOOLEUM TOP100", en: "EVOOLEUM TOP100" },
		seat: { es: "España", en: "Spain" },
		...countryCounts(["evooleum-top100"])
	},
	{
		key: "mario",
		label: { es: "Mario Solinas", en: "Mario Solinas" },
		seat: { es: "COI · Madrid", en: "IOC · Madrid" },
		...countryCounts(["mario-solinas"])
	},
	{
		key: "awc",
		label: { es: "AOVE World Cup", en: "AOVE World Cup" },
		seat: { es: "España", en: "Spain" },
		...countryCounts(["aove-world-cup"])
	},
	{
		key: "wboo",
		label: { es: "WBOO", en: "WBOO" },
		seat: { es: "Alemania", en: "Germany" },
		...countryCounts(["wboo"])
	},
	{
		key: "flos",
		label: { es: "Flos Olei", en: "Flos Olei" },
		seat: { es: "Italia", en: "Italy" },
		...countryCounts(["flos-olei"])
	}
] as const;

export const wbooAceites = countryCounts(["wboo"], (entrada) =>
	(entrada.wbooTipo ?? "").startsWith("oils")
);

const esaoEntries = entradas.filter((entrada) => entrada.lista === "esao");
const esaoAwards = esaoEntries
	.flatMap((entrada) => entrada.premios)
	.filter((premio) => premio.program === "ESAO Awards");

const regionalRegex =
	/andaluc|valencian|catalu|castilla|extremadura|galicia|murcia|arag|navarra|rioja|baleares|canarias|asturias|cantabria|pais vasco|madrid/i;

function categoriaEsao(category: string) {
	const value = category.toLowerCase();

	if (value.includes("best international")) return "open";
	if (value.includes("spain")) return "spain";
	if (regionalRegex.test(value)) return "regional";
	if (
		value.includes("envasador") ||
		value.includes("comercializador") ||
		value.includes("condimento") ||
		value.includes("estrella") ||
		value.includes("innovation") ||
		value.includes("local variety")
	) {
		return "other";
	}

	return "foreign";
}

const esaoCategorias = esaoAwards.reduce(
	(acc, premio) => {
		acc[categoriaEsao(premio.category) as keyof typeof acc] += 1;

		return acc;
	},
	{ regional: 0, foreign: 0, open: 0, spain: 0, other: 0 }
);

export const esao = {
	total: esaoAwards.length,
	finalists: esaoAwards.filter(
		(premio) =>
			premio.finalist || premio.position.toLowerCase().includes("finalista")
	).length,
	...esaoCategorias
};

const esaoOrganic = esaoEntries.filter((entrada) =>
	entrada.sellos.some((sello) => sello.toLowerCase().includes("ecol"))
);
const esaoNonOrganic = esaoEntries.filter(
	(entrada) => !esaoOrganic.includes(entrada)
);
const hasAward = (entrada: (typeof entradas)[number]) =>
	entrada.premios.length > 0;
const hasFirst = (entrada: (typeof entradas)[number]) =>
	entrada.premios.some(
		(premio) =>
			premio.position_number === 1 ||
			premio.position.toLowerCase().includes("primer")
	);

export const ecologico = {
	organic: {
		total: esaoOrganic.length,
		awarded: esaoOrganic.filter(hasAward).length,
		first: esaoOrganic.filter(hasFirst).length
	},
	nonOrganic: {
		total: esaoNonOrganic.length,
		awarded: esaoNonOrganic.filter(hasAward).length,
		first: esaoNonOrganic.filter(hasFirst).length
	}
};

const wbooMills = entradas.filter(
	(entrada) =>
		entrada.lista === "wboo" && (entrada.wbooTipo ?? "").startsWith("mills")
).length;
const awcPackaging = entradas.filter(
	(entrada) =>
		entrada.lista === "aove-world-cup" &&
		entrada.categoria.toLowerCase().includes("packaging")
).length;
const flosOtros = entradas.filter((entrada) => {
	if (entrada.lista !== "flos-olei") return false;

	const category = entrada.categoria.toLowerCase();

	return [
		"farm of the year",
		"emerging farm",
		"green farm",
		"made with love",
		"extraction system",
		"quality/"
	].some((term) => category.includes(term));
}).length;

export const noBotella = {
	mills: wbooMills,
	packaging: awcPackaging,
	flos: flosOtros,
	total: wbooMills + awcPackaging + flosOtros
};

const wbooRows = entradas.filter((entrada) => entrada.lista === "wboo");
const wbooUnique = new Set(
	wbooRows.map((entrada) => `${entrada.nombre}|${entrada.productor}`)
).size;

export const wboo = {
	total: wbooRows.length,
	unique: wbooUnique,
	duplicates: wbooRows.length - wbooUnique
};

function competicionesDe(term: string) {
	const set = new Set<string>();

	for (const entrada of entradas) {
		if (`${entrada.nombre} ${entrada.productor}`.toLowerCase().includes(term)) {
			set.add(competicion[entrada.lista]);
		}
	}

	return set.size;
}

const molfetta = entradas.find(
	(entrada) => entrada.lista === "evooleum-top100" && entrada.puntuacion === 97
);
const parqueoliva = entradas.find(
	(entrada) =>
		entrada.lista === "evooleum-top100" &&
		entrada.nombre.toLowerCase().includes("parqueoliva")
);

export const puntuacion = {
	molfetta: {
		name: "Di Molfetta Frantoiani",
		score: molfetta?.puntuacion ?? 97,
		competitions: competicionesDe("molfetta")
	},
	parqueoliva: {
		name: "Parqueoliva Serie Oro",
		score: parqueoliva?.puntuacion ?? 96,
		competitions: competicionesDe("parqueoliva")
	}
};

/**
 * Cifras calculadas el 6/12/2026 normalizando nombres de productor sobre las
 * 591 fichas. La normalización es aproximada y puede agrupar marcas del mismo
 * grupo; no es un recuento oficial.
 */
export const consenso = {
	productores: 282,
	niveles: [
		{ key: "one", count: 216 },
		{ key: "two", count: 45 },
		{ key: "three", count: 12 },
		{ key: "four", count: 6 },
		{ key: "five", count: 3 },
		{ key: "six", count: 0 }
	],
	cinco: [
		{
			name: "Knolive Oils",
			detail: "ESAO · EVOOLEUM · Mario Solinas · AOVE World Cup · WBOO"
		},
		{
			name: "Sabino Leone (Don Gioacchino)",
			detail: "ESAO · EVOOLEUM · Mario Solinas · WBOO · Flos Olei"
		},
		{
			name: "Olivarera Ntra. Sra. de Guadalupe",
			detail: "ESAO · EVOOLEUM · Mario Solinas · AOVE World Cup · WBOO"
		}
	],
	cuatroOMas: [
		"Almazaras de la Subbética",
		"Aceites Oro Bailén",
		"S.C.A. San Vicente",
		"Frantoio Oleario Mossa Domenica",
		"Oro de Cánava",
		"S.C.A. del Campo El Alcázar"
	]
};

export const records = entradas.length;
export const countries = new Set(entradas.map((entrada) => entrada.pais)).size;
export const sources = 6;
