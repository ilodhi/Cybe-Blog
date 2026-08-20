import type { FooterConfig } from "../types/config";
import { loadYamlConfig } from "../utils/load-yaml-config";

type FooterYaml = FooterConfig & { customHtml?: string };

export const footerConfig = loadYamlConfig<FooterYaml>("footer");

export type { FooterYaml };
