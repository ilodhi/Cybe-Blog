import type { SakuraConfig } from "../types/config";
import { loadYamlConfig } from "../utils/load-yaml-config";

export const sakuraConfig = loadYamlConfig<SakuraConfig>("effects");
