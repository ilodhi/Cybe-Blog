import type { CommentConfig } from "../types/config";
import { loadYamlConfig } from "../utils/load-yaml-config";

export const commentConfig = loadYamlConfig<CommentConfig>("comment");
