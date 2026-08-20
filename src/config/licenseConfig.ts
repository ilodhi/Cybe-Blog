import type { LicenseConfig } from "../types/config";
import { loadYamlConfig } from "../utils/load-yaml-config";

export const licenseConfig = loadYamlConfig<LicenseConfig>("license");
