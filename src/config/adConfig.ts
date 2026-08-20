import type { AdConfig } from "../types/config";
import { loadYamlConfig } from "../utils/load-yaml-config";

type AdsYaml = { ad1: AdConfig; ad2: AdConfig };

const ads = loadYamlConfig<AdsYaml>("ads");

export const adConfig1 = ads.ad1;
export const adConfig2 = ads.ad2;
