import type Ionicons from "@expo/vector-icons/Ionicons";

import type { SheetId } from "./types";
import { subjectColors } from "@/theme";

type Look = { main: string; soft: string; icon: keyof typeof Ionicons.glyphMap };

export const sheetLook: Record<SheetId, Look> = {
  matemaatika: { ...subjectColors[0], icon: "calculator" },
  fyysika: { ...subjectColors[3], icon: "planet" },
  keemia: { ...subjectColors[2], icon: "flask" },
};
