import type { GalleryConfig } from "@/types/config";
import { loadYamlConfig } from "../utils/load-yaml-config";

export const galleryConfig = loadYamlConfig<GalleryConfig>("gallery");
