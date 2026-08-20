import type { Live2DWidgetConfig, SpineModelConfig } from "../types/config";
import { loadYamlConfig } from "../utils/load-yaml-config";

export const spineModelConfig =
	loadYamlConfig<SpineModelConfig>("pio-spine");

export const live2dWidgetConfig =
	loadYamlConfig<Live2DWidgetConfig>("pio-live2d");
