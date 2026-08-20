import type { PlantUMLConfig } from "../types/config";
import { loadYamlConfig } from "../utils/load-yaml-config";

export const plantumlConfig = loadYamlConfig<PlantUMLConfig>("plantuml");
