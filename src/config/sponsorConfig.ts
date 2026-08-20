import type { SponsorConfig } from "../types/config";
import { loadYamlConfig } from "../utils/load-yaml-config";

export const sponsorConfig = loadYamlConfig<SponsorConfig>("sponsor");
