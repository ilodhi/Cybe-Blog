import fs from "node:fs";
import path from "node:path";
import yaml from "yaml";

const settingsDir = path.join(process.cwd(), "src/settings");

/**
 * Load a YAML settings file written by Keystatic (or the migration script).
 */
export function loadYamlConfig<T>(name: string): T {
	const filePath = path.join(settingsDir, `${name}.yaml`);
	if (!fs.existsSync(filePath)) {
		throw new Error(
			`Missing settings file: ${filePath}. Run "node scripts/migrate-config-to-yaml.mjs" or create it in Keystatic.`,
		);
	}
	return yaml.parse(fs.readFileSync(filePath, "utf-8")) as T;
}

export function loadYamlConfigOptional<T>(
	name: string,
	fallback: T,
): T {
	const filePath = path.join(settingsDir, `${name}.yaml`);
	if (!fs.existsSync(filePath)) {
		return fallback;
	}
	return yaml.parse(fs.readFileSync(filePath, "utf-8")) as T;
}
