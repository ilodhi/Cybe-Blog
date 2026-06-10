/**
 * Downloads cyber-security themed images from Pexels (Pexels License)
 * and converts them to AVIF/PNG for the blog.
 *
 * Sources: https://www.pexels.com (free to use under the Pexels License)
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");

const pexels = (id, slug) =>
	`https://images.pexels.com/photos/${id}/${slug ?? `pexels-photo-${id}`}.jpeg?auto=compress&cs=tinysrgb&w=2400`;

/** @type {{ name: string; url: string; out: string; w?: number; h?: number; format?: "avif" | "png" }[]} */
const ASSETS = [
	// Desktop banner wallpapers (1920×1080)
	{
		name: "Security padlock on keyboard",
		url: pexels(60504, "security-protection-anti-virus-software-60504"),
		out: "src/assets/images/DesktopWallpaper/d1.avif",
		w: 1920,
		h: 1080,
	},
	{
		name: "Binary code",
		url: pexels(2599244),
		out: "src/assets/images/DesktopWallpaper/d2.avif",
		w: 1920,
		h: 1080,
	},
	{
		name: "Hacker at laptop",
		url: pexels(3861969),
		out: "src/assets/images/DesktopWallpaper/d3.avif",
		w: 1920,
		h: 1080,
	},
	{
		name: "Server room",
		url: pexels(325111),
		out: "src/assets/images/DesktopWallpaper/d4.avif",
		w: 1920,
		h: 1080,
	},
	{
		name: "Code on screen",
		url: pexels(577585),
		out: "src/assets/images/DesktopWallpaper/d5.avif",
		w: 1920,
		h: 1080,
	},
	{
		name: "Cybersecurity concept",
		url: pexels(1181677),
		out: "src/assets/images/DesktopWallpaper/d6.avif",
		w: 1920,
		h: 1080,
	},
	// Mobile banner wallpapers (1080×1920)
	{
		name: "Matrix-style code",
		url: pexels(1181244),
		out: "src/assets/images/MobileWallpaper/m1.avif",
		w: 1080,
		h: 1920,
	},
	{
		name: "Binary stream",
		url: pexels(2599244),
		out: "src/assets/images/MobileWallpaper/m2.avif",
		w: 1080,
		h: 1920,
	},
	{
		name: "Programming terminal",
		url: pexels(577585),
		out: "src/assets/images/MobileWallpaper/m3.avif",
		w: 1080,
		h: 1920,
	},
	{
		name: "Security lock",
		url: pexels(60504, "security-protection-anti-virus-software-60504"),
		out: "src/assets/images/MobileWallpaper/m4.avif",
		w: 1080,
		h: 1920,
	},
	{
		name: "Circuit board",
		url: pexels(163100, "circuit-circuit-board-resistor-computer-163100"),
		out: "src/assets/images/MobileWallpaper/m5.avif",
		w: 1080,
		h: 1920,
	},
	{
		name: "Data analytics",
		url: pexels(1181316),
		out: "src/assets/images/MobileWallpaper/m6.avif",
		w: 1080,
		h: 1920,
	},
	// Profile & cover
	{
		name: "Avatar",
		url: pexels(5380664),
		out: "src/assets/images/avatar.avif",
		w: 512,
		h: 512,
	},
	{
		name: "Post cover fallback",
		url: pexels(60504, "security-protection-anti-virus-software-60504"),
		out: "src/assets/images/cover.avif",
		w: 1200,
		h: 630,
	},
	// Navbar logo
	{
		name: "Site logo",
		url: pexels(60504, "security-protection-anti-virus-software-60504"),
		out: "src/assets/images/logo.png",
		w: 256,
		h: 256,
		format: "png",
	},
];

/** @type {{ name: string; url: string; file: string; w: number; h: number }[]} */
const GALLERY_CYBER_LABS = [
	{
		name: "Cover",
		url: pexels(60504, "security-protection-anti-virus-software-60504"),
		file: "cover.avif",
		w: 1600,
		h: 900,
	},
	{ name: "Lab 1", url: pexels(2599244), file: "1.avif", w: 1600, h: 900 },
	{ name: "Lab 2", url: pexels(3861969), file: "2.avif", w: 1600, h: 900 },
	{ name: "Lab 3", url: pexels(325111), file: "3.avif", w: 1600, h: 900 },
	{ name: "Lab 4", url: pexels(577585), file: "4.avif", w: 1600, h: 900 },
	{ name: "Lab 5", url: pexels(1181677), file: "5.avif", w: 1600, h: 900 },
];

/** @type {{ name: string; url: string; file: string; w: number; h: number }[]} */
const GALLERY_ENCRYPTED = [
	{ name: "Cover", url: pexels(1181244), file: "cover.avif", w: 1600, h: 900 },
	{
		name: "Ops 1",
		url: pexels(163100, "circuit-circuit-board-resistor-computer-163100"),
		file: "1.avif",
		w: 1600,
		h: 900,
	},
	{ name: "Ops 2", url: pexels(1181316), file: "2.avif", w: 1600, h: 900 },
];

async function download(url) {
	const res = await fetch(url, {
		headers: { "User-Agent": "Firefly-Blog-Image-Fetch/1.0" },
	});
	if (!res.ok) {
		throw new Error(`Failed to download ${url}: ${res.status} ${res.statusText}`);
	}
	return Buffer.from(await res.arrayBuffer());
}

async function saveImage(buffer, outPath, w, h, format = "avif") {
	fs.mkdirSync(path.dirname(outPath), { recursive: true });
	let img = sharp(buffer).resize(w, h, { fit: "cover", position: "centre" });
	if (format === "png") {
		await img.png({ quality: 90, compressionLevel: 9 }).toFile(outPath);
	} else {
		await img.avif({ quality: 75 }).toFile(outPath);
	}
}

async function processAsset(asset) {
	const outPath = path.join(ROOT, asset.out);
	console.log(`→ ${asset.name}`);
	const buffer = await download(asset.url);
	await saveImage(buffer, outPath, asset.w, asset.h, asset.format ?? "avif");
}

async function processGallery(albumId, items) {
	const dir = path.join(ROOT, "public", "gallery", albumId);
	if (fs.existsSync(dir)) {
		for (const file of fs.readdirSync(dir)) {
			if (/\.(avif|webp|jpe?g|png|gif)$/i.test(file)) {
				fs.unlinkSync(path.join(dir, file));
			}
		}
	} else {
		fs.mkdirSync(dir, { recursive: true });
	}

	for (const item of items) {
		console.log(`→ gallery/${albumId}/${item.file} (${item.name})`);
		const buffer = await download(item.url);
		await saveImage(buffer, path.join(dir, item.file), item.w, item.h);
	}

	fs.writeFileSync(
		path.join(dir, "urls.txt"),
		"# Remote gallery URLs (optional). Images are stored locally.\n# Add one URL per line to include extra photos.\n",
		"utf-8",
	);
}

async function main() {
	console.log("Fetching cyber-themed images from Pexels...\n");

	for (const asset of ASSETS) {
		await processAsset(asset);
	}

	await processGallery("cyber-labs", GALLERY_CYBER_LABS);
	await processGallery("encrypted-test", GALLERY_ENCRYPTED);

	const legacyGallery = path.join(ROOT, "public", "gallery", "firefly-2026");
	if (fs.existsSync(legacyGallery)) {
		fs.rmSync(legacyGallery, { recursive: true, force: true });
		console.log("\nRemoved legacy public/gallery/firefly-2026/");
	}

	const oldLogo = path.join(ROOT, "src/assets/images/firefly.png");
	if (fs.existsSync(oldLogo)) {
		fs.unlinkSync(oldLogo);
		console.log("Removed legacy src/assets/images/firefly.png");
	}

	console.log("\nDone! All cyber images saved.");
}

main().catch((err) => {
	console.error(err);
	process.exit(1);
});
