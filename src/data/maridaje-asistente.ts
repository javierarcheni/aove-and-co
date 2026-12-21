import type { Lang } from "../i18n/config";
import { maridajeCopy } from "./maridaje-copy";
import { perfilPorId, platos, type GrupoId, type PerfilId } from "./maridaje-datos";

/**
 * Reglas del asistente de maridaje integrado en la guía.
 * El resultado se calcula por la preparación (Q1) y el sabor que manda (Q2),
 * dentro de un suelo y un techo por preparación; la presencia (Q3) mueve un
 * escalón y la fritura tiene su propia rama según el rato en la sartén.
 * Topes: plancha nunca supera intenso redondo (sin amargor alto), frío de
 * nevera no pasa de medio amable, guiso no baja de medio amable.
 */

export type PrepId =
	| "crudo"
	| "frio"
	| "plancha"
	| "guiso"
	| "fritura"
	| "dulce"
	| "tapa";
export type SaborId = "neutro" | "dulce" | "acido" | "amargo" | "graso";
export type PresenciaId = "poco" | "punto" | "mucho";
export type RatoId = "larga" | "corto";

export const ESCALERA: PerfilId[] = [
	"suave",
	"ligero",
	"medio-amable",
	"medio-caracter",
	"intenso-redondo",
	"intenso-picante"
];

export const PREPS: PrepId[] = [
	"crudo",
	"frio",
	"plancha",
	"guiso",
	"fritura",
	"dulce",
	"tapa"
];
export const SABORES: SaborId[] = [
	"neutro",
	"dulce",
	"acido",
	"amargo",
	"graso"
];
export const PRESENCIAS: PresenciaId[] = ["poco", "punto", "mucho"];
export const RATOS: RatoId[] = ["larga", "corto"];

interface Regla {
	base: Record<SaborId, PerfilId>;
	suelo: PerfilId;
	techo: PerfilId;
}

const REGLAS: Record<Exclude<PrepId, "fritura">, Regla> = {
	crudo: {
		base: {
			neutro: "ligero",
			dulce: "ligero",
			acido: "intenso-redondo",
			amargo: "medio-caracter",
			graso: "medio-caracter"
		},
		suelo: "suave",
		techo: "intenso-picante"
	},
	frio: {
		base: {
			neutro: "ligero",
			dulce: "suave",
			acido: "medio-amable",
			amargo: "medio-amable",
			graso: "medio-amable"
		},
		suelo: "suave",
		techo: "medio-amable"
	},
	plancha: {
		base: {
			neutro: "ligero",
			dulce: "ligero",
			acido: "medio-amable",
			amargo: "medio-amable",
			graso: "medio-caracter"
		},
		suelo: "suave",
		techo: "intenso-redondo"
	},
	guiso: {
		base: {
			neutro: "medio-caracter",
			dulce: "medio-amable",
			acido: "intenso-redondo",
			amargo: "intenso-redondo",
			graso: "intenso-redondo"
		},
		suelo: "medio-amable",
		techo: "intenso-redondo"
	},
	dulce: {
		base: {
			neutro: "ligero",
			dulce: "suave",
			acido: "ligero",
			amargo: "intenso-redondo",
			graso: "suave"
		},
		suelo: "suave",
		techo: "intenso-redondo"
	},
	tapa: {
		base: {
			neutro: "ligero",
			dulce: "ligero",
			acido: "medio-amable",
			amargo: "medio-amable",
			graso: "intenso-redondo"
		},
		suelo: "suave",
		techo: "intenso-picante"
	}
};

/** En crudo, al final de una fritura: el carácter no va a la sartén. */
const ACABADO_FRITO: Record<SaborId, PerfilId> = {
	neutro: "ligero",
	dulce: "ligero",
	acido: "intenso-redondo",
	amargo: "intenso-redondo",
	graso: "intenso-redondo"
};

export interface ResultadoAsistenteRegla {
	perfil: PerfilId;
	alternativas: PerfilId[];
	acabado?: PerfilId;
}

const indice = (perfil: PerfilId) => ESCALERA.indexOf(perfil);

const perfilEn = (i: number): PerfilId => ESCALERA[i];

function alternativasEnRango(i: number, min: number, max: number): PerfilId[] {
	const ids: PerfilId[] = [];
	if (i - 1 >= min) ids.push(perfilEn(i - 1));
	if (i + 1 <= max) ids.push(perfilEn(i + 1));
	return ids;
}

function resultadoNormal(
	prep: Exclude<PrepId, "fritura">,
	sabor: SaborId,
	presencia: PresenciaId
): ResultadoAsistenteRegla {
	const regla = REGLAS[prep];
	const min = indice(regla.suelo);
	const max = indice(regla.techo);
	const delta = presencia === "poco" ? -1 : presencia === "mucho" ? 1 : 0;
	const i = Math.min(max, Math.max(min, indice(regla.base[sabor]) + delta));
	return { perfil: perfilEn(i), alternativas: alternativasEnRango(i, min, max) };
}

function resultadoFrito(sabor: SaborId, rato: RatoId): ResultadoAsistenteRegla {
	if (rato === "corto") {
		const regla = REGLAS.plancha;
		const i = indice(regla.base[sabor]);
		return {
			perfil: perfilEn(i),
			alternativas: alternativasEnRango(
				i,
				indice(regla.suelo),
				indice(regla.techo)
			)
		};
	}

	const sarten: PerfilId = "medio-amable";
	return {
		perfil: sarten,
		alternativas: alternativasEnRango(
			indice(sarten),
			indice("ligero"),
			indice("medio-caracter")
		),
		acabado: ACABADO_FRITO[sabor]
	};
}

export const resultadosAsistente: Record<string, ResultadoAsistenteRegla> = (() => {
	const resultados: Record<string, ResultadoAsistenteRegla> = {};
	const preps = Object.keys(REGLAS) as Exclude<PrepId, "fritura">[];

	for (const prep of preps) {
		for (const sabor of SABORES) {
			for (const presencia of PRESENCIAS) {
				resultados[`${prep}|${sabor}|${presencia}`] = resultadoNormal(
					prep,
					sabor,
					presencia
				);
			}
		}
	}

	for (const sabor of SABORES) {
		for (const rato of RATOS) {
			resultados[`fritura|${sabor}|${rato}`] = resultadoFrito(sabor, rato);
		}
	}

	return resultados;
})();

export interface PerfilAsistenteVista {
	nombre: string;
	banda: string;
	nota: string;
	aromas: string;
	variedades: string;
	niveles: { frutado: string; amargo: string; picante: string };
	ejemplos: string[];
}

function ejemplosPorPerfil(perfil: PerfilId, lang: Lang): string[] {
	const vistos = new Set<GrupoId>();
	const elegidos: string[] = [];

	for (const plato of platos) {
		if (!plato.perfiles.includes(perfil) || vistos.has(plato.grupo)) continue;
		vistos.add(plato.grupo);
		elegidos.push(plato.nombre[lang]);
		if (elegidos.length === 3) break;
	}

	if (elegidos.length < 3) {
		for (const plato of platos) {
			if (!plato.perfiles.includes(perfil)) continue;
			const nombre = plato.nombre[lang];
			if (elegidos.includes(nombre)) continue;
			elegidos.push(nombre);
			if (elegidos.length === 3) break;
		}
	}

	return elegidos;
}

/** Datos ya resueltos en el idioma de la página para el cliente Alpine. */
export function datosAsistente(lang: Lang) {
	const copy = maridajeCopy[lang];
	const niveles = copy.buscador.levels;
	const bandas = copy.asistente.bandas;

	const perfiles = Object.fromEntries(
		(Object.keys(perfilPorId) as PerfilId[]).map((id) => {
			const perfil = perfilPorId[id];
			const vista: PerfilAsistenteVista = {
				nombre: perfil.nombre[lang],
				banda: bandas[perfil.banda],
				nota: perfil.nota[lang],
				aromas: perfil.aromas[lang],
				variedades: perfil.variedades,
				niveles: {
					frutado: niveles[String(perfil.frutado)],
					amargo: niveles[String(perfil.amargo)],
					picante: niveles[String(perfil.picante)]
				},
				ejemplos: ejemplosPorPerfil(id, lang)
			};
			return [id, vista];
		})
	) as Record<PerfilId, PerfilAsistenteVista>;

	return {
		perfiles,
		escalera: ESCALERA,
		resultados: resultadosAsistente,
		motivos: copy.asistente.motivos,
		titulos: {
			prep: copy.asistente.questions.prep.title,
			sabor: copy.asistente.questions.sabor.title,
			presencia: copy.asistente.questions.presencia.title,
			rato: copy.asistente.questions.rato.title
		},
		etiquetas: {
			suave: copy.asistente.result.softer,
			intenso: copy.asistente.result.stronger
		}
	};
}
