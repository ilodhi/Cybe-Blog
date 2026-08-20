import type { MusicPlayerConfig } from "../types/config";
import { loadYamlConfig } from "../utils/load-yaml-config";

export const musicPlayerConfig =
	loadYamlConfig<MusicPlayerConfig>("music");
