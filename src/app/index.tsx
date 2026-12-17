import { StyleSheet, Text, View } from "react-native";

import { t } from "@/i18n";

export default function Avaleht() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t.home.title}</Text>
      <Text style={styles.subtitle}>{t.home.subtitle}</Text>
      <View style={styles.card}>
        <Text style={styles.cardText}>{t.home.dailyGoal}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#F7F5FF",
  },
  title: {
    fontSize: 40,
    fontWeight: "800",
    color: "#3B2A8C",
  },
  subtitle: {
    marginTop: 8,
    fontSize: 18,
    textAlign: "center",
    color: "#4A4A68",
  },
  card: {
    marginTop: 32,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#7C5CFF",
  },
  cardText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#3B2A8C",
  },
});
