import {
	normalizeText,
	type Entrada,
	type ListaKey,
	type Premio
} from "./premios";

export interface EntradaGrupo {
	entradas: Entrada[];
	nombre: string;
	productor: string;
	persona?: string;
	pais: string;
	region: string;
	variedades: string[];
	sellos: string[];
	premios: Premio[];
	logros: string[];
	awoLogros: string[];
	evoLogros: string[];
	awoPuesto?: number;
	puesto?: number;
	puntuacion?: number;
	categoria: string;
	listas: ListaKey[];
	imagenId?: string;
	productorUrl?: string;
}

function groupKey(entrada: Entrada): string {
	return normalizeText(entrada.nombre)
		.replace(/\([^)]*\)/g, " ")
		.replace(/\baove\b/g, " ")
		.replace(/[^a-z0-9]+/g, " ")
		.trim();
}

function dedupePremios(premios: Premio[]): Premio[] {
	const seen = new Set<string>();
	return premios.filter((premio) => {
		const key = premio.raw || `${premio.position}|${premio.category}`;
		if (seen.has(key)) return false;
		seen.add(key);
		return true;
	});
}

export function agruparEntradas(entradas: Entrada[]): EntradaGrupo[] {
	const grupos = new Map<string, EntradaGrupo>();

	for (const entrada of entradas) {
		const key = groupKey(entrada);
		const existing = grupos.get(key);

		if (!existing) {
			grupos.set(key, {
				entradas: [entrada],
				nombre: entrada.nombre,
				productor: entrada.productor,
				persona: entrada.persona,
				pais: entrada.pais,
				region: entrada.region,
				variedades: [...entrada.variedades],
				sellos: [...entrada.sellos],
				premios: [...entrada.premios],
				logros: [...entrada.logros],
				awoLogros: [],
				evoLogros: [],
				puesto: entrada.puesto,
				categoria: entrada.categoria,
				listas: [entrada.lista],
				imagenId: entrada.imagenId,
				productorUrl: entrada.productorUrl
			});
			continue;
		}

		existing.entradas.push(entrada);
		existing.variedades = [
			...new Set([...existing.variedades, ...entrada.variedades])
		];
		existing.sellos = [
			...new Set([...existing.sellos, ...entrada.sellos])
		];
		existing.premios.push(...entrada.premios);
		existing.logros.push(...entrada.logros);
		existing.puesto = Math.min(
			existing.puesto ?? 999,
			entrada.puesto ?? 999
		);
		existing.categoria = [
			...new Set([existing.categoria, entrada.categoria])
		].join(" · ");
		existing.listas = [
			...new Set([...existing.listas, entrada.lista])
		];
		existing.imagenId ??= entrada.imagenId;
		existing.productorUrl ??= entrada.productorUrl;
		existing.persona ??= entrada.persona;
	}

	return [...grupos.values()].map((grupo) => {
		const awoEntradas = grupo.entradas.filter(
			(entrada) => entrada.lista === "aove-world-cup"
		);
		const evoEntradas = grupo.entradas.filter(
			(entrada) =>
				entrada.lista === "evooleum-top100" ||
				entrada.lista === "evooleum-top20"
		);
		const awoPuestos = awoEntradas
			.map((entrada) => entrada.puesto)
			.filter((puesto): puesto is number => puesto != null);
		const evoPuntuaciones = evoEntradas
			.map((entrada) => entrada.puntuacion)
			.filter(
				(puntuacion): puntuacion is number =>
					puntuacion != null
			);

		return {
			...grupo,
			premios: dedupePremios(grupo.premios),
			logros: [...new Set(grupo.logros)],
			awoLogros: [
				...new Set(
					awoEntradas.flatMap((entrada) => entrada.logros)
				)
			],
			evoLogros: [
				...new Set(
					evoEntradas.flatMap((entrada) => entrada.logros)
				)
			],
			awoPuesto:
				awoPuestos.length > 0
					? Math.min(...awoPuestos)
					: undefined,
			puntuacion:
				evoPuntuaciones.length > 0
					? Math.max(...evoPuntuaciones)
					: undefined,
			listas: grupo.listas,
			puesto: grupo.puesto === 999 ? undefined : grupo.puesto
		};
	});
}
