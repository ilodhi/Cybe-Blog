import type { CoverImageConfig } from "../types/config";
import { loadYamlConfig } from "../utils/load-yaml-config";

export const coverImageConfig =
	loadYamlConfig<CoverImageConfig>("cover-image");
