import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const logo = path.join(ROOT, "src/assets/images/logo.png");
const faviconDir = path.join(ROOT, "public/favicon");

const sizes = [32, 128, 180, 192];

fs.mkdirSync(faviconDir, { recursive: true });

for (const size of sizes) {
	await sharp(logo)
		.resize(size, size, { fit: "cover" })
		.png()
		.toFile(path.join(faviconDir, `favicon-light-${size}.png`));
	await sharp(logo)
		.resize(size, size, { fit: "cover" })
		.png()
		.toFile(path.join(faviconDir, `favicon-dark-${size}.png`));
}

await sharp(logo)
	.resize(32, 32, { fit: "cover" })
	.png()
	.toFile(path.join(faviconDir, "favicon.ico"));

console.log("Favicons generated from logo.png");
