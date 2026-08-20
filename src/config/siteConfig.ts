import type { SiteConfig } from "@/types/config";
import { loadYamlConfig } from "../utils/load-yaml-config";
import { fontConfig } from "./fontConfig";

type SiteYaml = Omit<SiteConfig, "font"> & { lang?: string };

const data = loadYamlConfig<SiteYaml>("site");

export const siteConfig: SiteConfig = {
	...data,
	lang: data.lang ?? "en",
	font: fontConfig,
};
