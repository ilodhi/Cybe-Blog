import type { BackgroundWallpaperConfig } from "@/types/config";
import { loadYamlConfig } from "../utils/load-yaml-config";

export const backgroundWallpaper =
	loadYamlConfig<BackgroundWallpaperConfig>("wallpaper");
