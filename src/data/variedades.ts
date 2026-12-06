import raw from "./variedades_aove.json";
import { dopNoteEn, variedadesEn } from "./variedades-en";
import type { Lang } from "../i18n/config";

export interface VariedadDop {
	texto: string;
	url: string;
}

export interface Variedad {
	id: string;
	nombre: string;
	nombreBase: string;
	alias: string;
	pais: string;
	totalHa: number;
	aceiteHa: number;
	aceiteShare: number;
	origen: string;
	origenFuente: string;
	origenTipo: string;
	origenVerificado: boolean;
	agronomia: string | null;
	agronomiaFuente: string | null;
	dopVerificadas: VariedadDop[];
	dopSecundaria: VariedadDop & { nota?: string } | null;
	perfil: string;
	estabilidad: number | null;
	usos: string;
	fuenteSensorial: string;
	etiqueta: string;
	rank: number;
	search: string;
}

interface RawVariedad {
	id: string;
	nombre: string;
	pais_origen: string;
	hechos_verificados: {
		superficie_olivar_ha_esyrce_2024: {
			total: number;
			transformacion: number;
			url: string;
			nota: string;
		};
		origen_y_zona: {
			texto: string;
			fuente: string;
			tipo: string;
		};
		agronomia: { texto: string; url: string } | null;
		dop_verificadas_en_documento_oficial: VariedadDop[] | null;
		dop_segun_fuente_secundaria: (VariedadDop & { nota?: string }) | null;
	};
	notas_sensoriales_y_uso: {
		perfil: string;
		estabilidad_rancimat_horas: number | null;
		usos_sugeridos: string | null;
		etiqueta: string;
		fuente: string;
	} | null;
}

const rawVariedades = raw.variedades as unknown as RawVariedad[];

function normalize(value: string) {
	return value
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLowerCase()
		.replace(/\s+/g, " ")
		.trim();
}

function splitName(nombre: string) {
	const match = nombre.match(/^(.+?)\s*\((.+)\)$/);

	return match
		? { nombreBase: match[1].trim(), alias: match[2].trim() }
		: { nombreBase: nombre.trim(), alias: "" };
}

const totalAceiteHa = rawVariedades.reduce(
	(sum, item) =>
		sum + item.hechos_verificados.superficie_olivar_ha_esyrce_2024.transformacion,
	0
);

const prepared = rawVariedades
	.map((item) => {
		const surface = item.hechos_verificados.superficie_olivar_ha_esyrce_2024;
		const origin = item.hechos_verificados.origen_y_zona;
		const agronomy = item.hechos_verificados.agronomia;
		const notes = item.notas_sensoriales_y_uso;
		const { nombreBase, alias } = splitName(item.nombre);
		const dopVerificadas =
			item.hechos_verificados.dop_verificadas_en_documento_oficial ?? [];
		const dopSecundaria =
			item.hechos_verificados.dop_segun_fuente_secundaria ?? null;

		const search = normalize(
			[
				item.nombre,
				nombreBase,
				alias,
				origin.texto,
				notes?.perfil ?? "",
				notes?.usos_sugeridos ?? "",
				...(dopVerificadas.map((dop) => dop.texto) ?? []),
				dopSecundaria?.texto ?? ""
			].join(" ")
		);

		return {
			id: item.id,
			nombre: item.nombre,
			nombreBase,
			alias,
			pais: item.pais_origen,
			totalHa: surface.total,
			aceiteHa: surface.transformacion,
			aceiteShare: surface.transformacion / totalAceiteHa,
			origen: origin.texto,
			origenFuente: origin.fuente,
			origenTipo: origin.tipo,
			origenVerificado: /COI/i.test(origin.tipo),
			agronomia: agronomy?.texto ?? null,
			agronomiaFuente: agronomy?.url ?? null,
			dopVerificadas,
			dopSecundaria,
			perfil: notes?.perfil ?? "",
			estabilidad: notes?.estabilidad_rancimat_horas ?? null,
			usos: notes?.usos_sugeridos ?? "",
			fuenteSensorial: notes?.fuente ?? "",
			etiqueta: notes?.etiqueta ?? "",
			search
		};
	})
	.sort((a, b) => b.aceiteHa - a.aceiteHa)
	.map((item, index) => ({ ...item, rank: index + 1 }));

export const variedades: Variedad[] = prepared;

function localize(item: Variedad, lang: Lang): Variedad {
	if (lang === "es") return item;

	const en = variedadesEn[item.id];
	if (!en) return item;

	const dopVerificadas = item.dopVerificadas.map((dop, index) => ({
		...dop,
		texto: en.dopVerificadas?.[index] ?? dop.texto
	}));
	const dopSecundaria = item.dopSecundaria
		? {
				...item.dopSecundaria,
				texto: en.dopSecundaria?.texto ?? item.dopSecundaria.texto,
				nota: en.dopSecundaria?.nota ?? dopNoteEn
			}
		: null;
	const englishSearch = normalize(
		[
			en.origen,
			en.perfil,
			en.usos,
			en.agronomia ?? "",
			...(en.dopVerificadas ?? []),
			en.dopSecundaria?.texto ?? ""
		].join(" ")
	);

	return {
		...item,
		origen: en.origen,
		perfil: en.perfil,
		usos: en.usos,
		agronomia: en.agronomia ?? item.agronomia,
		dopVerificadas,
		dopSecundaria,
		search: `${item.search} ${englishSearch}`.trim()
	};
}

export function variedadesFor(lang: Lang): Variedad[] {
	return prepared.map((item) => localize(item, lang));
}

export const maxAceiteHa = variedades[0]?.aceiteHa ?? 1;

const top4 = variedades
	.slice(0, 4)
	.reduce((sum, item) => sum + item.aceiteHa, 0);

export const estadisticas = {
	total: variedades.length,
	aceiteHa: totalAceiteHa,
	totalHa: variedades.reduce((sum, item) => sum + item.totalHa, 0),
	top4Share: top4 / totalAceiteHa,
	picualShare: (variedades[0]?.aceiteHa ?? 0) / totalAceiteHa,
	dopVerificadas: variedades.filter((item) => item.dopVerificadas.length > 0)
		.length,
	conEstabilidad: variedades.filter((item) => item.estabilidad != null)
		.length,
	conAgronomia: variedades.filter((item) => item.agronomia).length,
	actualizado: raw.meta.generado
};

export type EstabilidadKey = "alta" | "media" | "baja" | "sin";

export interface PatioTrait {
	maduracion: "temprana" | "tardia" | null;
	suelta: "facil" | "dificil" | null;
}

// Rasgos de patio derivados estrictamente de la agronomía COI ya citada
// en cada ficha. Solo las fichas con dato verificado muestran la etiqueta;
// el resto no inventa nada.
export const patioPorVariedad: Record<string, PatioTrait> = {
	picual: { maduracion: "temprana", suelta: "facil" },
	hojiblanca: { maduracion: "tardia", suelta: "dificil" },
	cornicabra: { maduracion: "tardia", suelta: "dificil" },
	"manzanilla-cacerena": { maduracion: "temprana", suelta: "facil" },
	arbosana: { maduracion: "tardia", suelta: "dificil" }
};

export function estabilidadKey(value: number | null): EstabilidadKey {
	if (value == null) return "sin";
	if (value >= 100) return "alta";
	if (value >= 50) return "media";

	return "baja";
}

export const fuentes = raw.meta.fuentes;
export const alcance = raw.meta.alcance;
