// Lingid valemilehtedele: „Ained" lehel kõik kolm, aine lehel ainult selle aine oma.
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { StyleSheet, View } from "react-native";

import { AppText, Sticker } from "@/components/ui";
import { SHEET_IDS } from "@/features/formulas/content";
import { sheetLook } from "@/features/formulas/look";
import { formulasIn } from "@/features/formulas/stages";
import type { SheetId } from "@/features/formulas/types";
import { t } from "@/i18n";
import { colors, space } from "@/theme";

const open = (leht: SheetId) => router.push({ pathname: "/valemid/[leht]", params: { leht } });

export function SheetLinks() {
  return (
    <View style={{ gap: space.sm }}>
      <AppText variant="label">{t.formulas.sheetsTitle}</AppText>
      <View style={styles.row}>
        {SHEET_IDS.map((id) => (
          <Sticker key={id} color={sheetLook[id].soft} onPress={() => open(id)} shadow={3} style={styles.card}>
            <Ionicons name={sheetLook[id].icon} size={24} color={sheetLook[id].main} />
            <AppText variant="bodyBold" style={{ fontSize: 14 }}>
              {t.formulas.names[id]}
            </AppText>
            <AppText variant="small">{t.formulas.count(formulasIn(id, "tava").length)}</AppText>
          </Sticker>
        ))}
      </View>
    </View>
  );
}

export function SheetLink({ sheet }: { sheet: SheetId }) {
  return (
    <Sticker color={sheetLook[sheet].soft} onPress={() => open(sheet)} shadow={3} style={styles.wide}>
      <Ionicons name={sheetLook[sheet].icon} size={26} color={sheetLook[sheet].main} />
      <View style={{ flex: 1 }}>
        <AppText variant="bodyBold">{t.formulas.sheet}</AppText>
        <AppText variant="small">{t.formulas.sheetHint(formulasIn(sheet, "tava").length)}</AppText>
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors.inkSoft} />
    </Sticker>
  );
}

// Olümpiaadinurgas: olümpiaadi valemid on tavalistest eraldi.
export function OlympiadSheetLink({ sheet }: { sheet: SheetId }) {
  return (
    <Sticker
      color={sheetLook[sheet].soft}
      onPress={() => router.push({ pathname: "/valemid/[leht]", params: { leht: sheet, rada: "olump" } })}
      shadow={3}
      style={styles.wide}
    >
      <Ionicons name={sheetLook[sheet].icon} size={26} color={sheetLook[sheet].main} />
      <View style={{ flex: 1 }}>
        <AppText variant="bodyBold">{t.formulas.olympiad.sheet}</AppText>
        <AppText variant="small">{t.formulas.olympiad.sheetHint(formulasIn(sheet, "olump").length)}</AppText>
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors.inkSoft} />
    </Sticker>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", flexWrap: "wrap", gap: space.md },
  card: { flexGrow: 1, gap: 2, padding: 10 },
  wide: { flexDirection: "row", alignItems: "center", gap: space.md, paddingVertical: space.md },
});
