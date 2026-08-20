import type { SidebarLayoutConfig } from "../types/config";
import { loadYamlConfig } from "../utils/load-yaml-config";

export const sidebarLayoutConfig =
	loadYamlConfig<SidebarLayoutConfig>("sidebar");
