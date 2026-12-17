// Veebis kasutame brauseri enda kalendrit ja kellaaja valijat.
import { StyleSheet, View } from "react-native";

import { AppText } from "@/components/ui";
import { t } from "@/i18n";
import { colors, fonts, radius, space } from "@/theme";

type Props = {
  date: string; // PP.KK.AAAA
  time: string; // HH:MM
  onDate: (v: string) => void;
  onTime: (v: string) => void;
};

// PP.KK.AAAA ↔ AAAA-KK-PP (brauseri vorming)
function toIso(date: string) {
  const m = date.match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
  return m ? `${m[3]}-${m[2]}-${m[1]}` : "";
}
function fromIso(iso: string) {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? `${m[3]}.${m[2]}.${m[1]}` : "";
}

const inputStyle = {
  fontFamily: fonts.body,
  fontSize: 16,
  color: colors.ink,
  backgroundColor: colors.surface,
  border: `2px solid ${colors.ink}`,
  borderRadius: radius.md,
  padding: "10px 12px",
  width: "100%",
  boxSizing: "border-box" as const,
  outline: "none",
};

export function DateTimeFields({ date, time, onDate, onTime }: Props) {
  return (
    <View style={styles.row}>
      <View style={{ flex: 3, gap: space.xs }}>
        <AppText variant="label">{t.exams.dateLabel}</AppText>
        <input
          type="date"
          aria-label={t.exams.dateLabel}
          value={toIso(date)}
          onChange={(e) => onDate(fromIso(e.target.value))}
          style={inputStyle}
        />
      </View>
      <View style={{ flex: 2, gap: space.xs }}>
        <AppText variant="label">{t.exams.timeLabel}</AppText>
        <input
          type="time"
          aria-label={t.exams.timeLabel}
          value={time}
          onChange={(e) => onTime(e.target.value)}
          style={inputStyle}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({ row: { flexDirection: "row", gap: space.sm } });
