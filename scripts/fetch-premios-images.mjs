import { access, mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const outDir = path.join(root, "src/assets/premios");
const maxWidth = 600;
const quality = 82;
const concurrency = 6;

const esao = JSON.parse(
	await readFile(path.join(root, "src/data/guia_esao_2025-26j.json"), "utf8")
);
const evooleum = JSON.parse(
	await readFile(path.join(root, "src/data/guia_evooleum_2026.json"), "utf8")
);

const images = [
	...esao.oils.map((oil) => ({ id: oil.id, url: oil.image_url })),
	...evooleum.top100.map((oil, index) => ({
		id: `evooleum-top100-${String(index + 1).padStart(3, "0")}`,
		url: oil.image_url
	})),
	...evooleum.top20_produccion_limitada.map((oil, index) => ({
		id: `evooleum-top20-${String(index + 1).padStart(3, "0")}`,
		url: oil.image_url
	}))
].filter((image) => image.url);

await mkdir(outDir, { recursive: true });

let next = 0;
let downloaded = 0;
let skipped = 0;
const failed = [];

async function exists(file) {
	try {
		await access(file);
		return true;
	} catch {
		return false;
	}
}

async function worker() {
	while (next < images.length) {
		const image = images[next++];
		const output = path.join(outDir, `${image.id}.webp`);

		if (await exists(output)) {
			skipped++;
			continue;
		}

		try {
			const response = await fetch(image.url, {
				headers: {
					"User-Agent":
						"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/120 Safari/537.36"
				}
			});
			if (!response.ok) throw new Error(`HTTP ${response.status}`);

			const buffer = Buffer.from(await response.arrayBuffer());
			await sharp(buffer)
				.rotate()
				.resize({
					width: maxWidth,
					height: maxWidth,
					fit: "inside",
					withoutEnlargement: true
				})
				.webp({ quality })
				.toFile(output);

			downloaded++;
			if ((downloaded + skipped) % 25 === 0) {
				console.log(
					`${downloaded + skipped}/${images.length} imágenes listas`
				);
			}
		} catch (error) {
			failed.push({ id: image.id, error: String(error) });
			console.error(`✗ ${image.id}: ${error.message}`);
		}
	}
}

await Promise.all(Array.from({ length: concurrency }, () => worker()));

console.log(
	`Hecho: ${downloaded} descargadas, ${skipped} ya existentes, ${failed.length} fallidas.`
);

if (failed.length > 0) {
	console.log(JSON.stringify(failed, null, 2));
	process.exitCode = 1;
}
