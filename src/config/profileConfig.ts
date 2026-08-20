import type { ProfileConfig } from "../types/config";
import { loadYamlConfig } from "../utils/load-yaml-config";

export const profileConfig = loadYamlConfig<ProfileConfig>("profile");
