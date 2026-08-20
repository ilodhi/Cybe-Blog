import type { ExpressiveCodeConfig } from "../types/config";
import { loadYamlConfig } from "../utils/load-yaml-config";

export const expressiveCodeConfig =
	loadYamlConfig<ExpressiveCodeConfig>("expressive-code");
