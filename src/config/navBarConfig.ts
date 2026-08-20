import type { NavBarConfig, NavBarLink, NavBarSearchConfig } from "../types/config";
import { loadYamlConfig } from "../utils/load-yaml-config";

type NavigationYaml = {
	search: NavBarSearchConfig;
	links: NavBarLink[];
};

const navigation = loadYamlConfig<NavigationYaml>("navigation");

export const navBarSearchConfig = navigation.search;

export const navBarConfig: NavBarConfig = {
	links: navigation.links,
};
