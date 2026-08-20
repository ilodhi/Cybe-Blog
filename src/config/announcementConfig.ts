import type { AnnouncementConfig } from "../types/config";
import { loadYamlConfig } from "../utils/load-yaml-config";

export const announcementConfig =
	loadYamlConfig<AnnouncementConfig>("announcement");
