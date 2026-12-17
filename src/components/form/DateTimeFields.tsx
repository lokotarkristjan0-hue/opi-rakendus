// Kuupäeva ja kellaaja väljad (telefonis tekstina). Veebiversioon: DateTimeFields.web.tsx
import { StyleSheet, View } from "react-native";

import { Input } from "@/components/ui";
import { t } from "@/i18n";
import { space } from "@/theme";

type Props = {
  date: string; // PP.KK.AAAA
  time: string; // HH:MM
  onDate: (v: string) => void;
  onTime: (v: string) => void;
};

export function DateTimeFields({ date, time, onDate, onTime }: Props) {
  return (
    <View style={styles.row}>
      <View style={{ flex: 3 }}>
        <Input label={t.exams.date} value={date} onChangeText={onDate} placeholder={t.exams.datePlaceholder} />
      </View>
      <View style={{ flex: 2 }}>
        <Input label={t.exams.time} value={time} onChangeText={onTime} placeholder={t.exams.timePlaceholder} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({ row: { flexDirection: "row", gap: space.sm } });
