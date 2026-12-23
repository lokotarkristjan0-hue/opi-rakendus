// Sisselogimine ja konto loomine (e-post + parool).
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

import { AppText, Button, Input, Pill, Screen, Sticker } from "@/components/ui";
import { signIn, signUp } from "@/features/auth/session";
import { t } from "@/i18n";
import { colors, space } from "@/theme";

export default function LoginScreen() {
  const params = useLocalSearchParams<{ mode?: string }>();
  const [mode, setMode] = useState<"in" | "up">(params.mode === "up" ? "up" : "in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  const valid = email.includes("@") && password.length >= 6;

  const submit = async () => {
    if (!valid || busy) return;
    setBusy(true);
    setError("");
    setInfo("");
    if (mode === "in") {
      const err = await signIn(email, password);
      if (err) setError(err);
    } else {
      const res = await signUp(email, password);
      if (res.error) setError(res.error);
      else if (res.needsConfirm) {
        setInfo(t.auth.checkEmail);
        setMode("in");
      }
    }
    setBusy(false);
  };

  return (
    <Screen back>
      <View style={styles.hero}>
        <View style={styles.logo}>
          <AppText variant="hero" color="#FFFFFF">
            Õ
          </AppText>
        </View>
        <AppText variant="hero">{t.auth.title}</AppText>
        <AppText variant="body" color={colors.inkSoft} center>
          {t.auth.tagline}
        </AppText>
      </View>

      <Sticker style={{ gap: space.md }} shadow={6}>
        <View style={styles.tabs}>
          <Pill label={t.auth.signInTab} selected={mode === "in"} onPress={() => setMode("in")} />
          <Pill label={t.auth.signUpTab} selected={mode === "up"} onPress={() => setMode("up")} />
        </View>
        <Input
          label={t.auth.email}
          value={email}
          onChangeText={setEmail}
          placeholder={t.auth.emailPlaceholder}
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
          inputMode="email"
        />
        <Input
          label={t.auth.password}
          value={password}
          onChangeText={setPassword}
          placeholder={t.auth.passwordPlaceholder}
          secureTextEntry
          autoComplete={mode === "in" ? "current-password" : "new-password"}
          onSubmitEditing={submit}
        />
        {error ? <AppText color={colors.coral}>{error}</AppText> : null}
        {info ? (
          <View style={styles.info}>
            <AppText variant="small" color={colors.ink}>
              {info}
            </AppText>
          </View>
        ) : null}
        <Button
          title={mode === "in" ? t.auth.signIn : t.auth.signUp}
          icon={mode === "in" ? "log-in" : "person-add"}
          onPress={submit}
          disabled={!valid}
          loading={busy}
        />
        <AppText variant="small" center>
          🔒 {t.auth.privacy}
        </AppText>
      </Sticker>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: "center", gap: space.sm, marginBottom: space.md },
  logo: {
    width: 84,
    height: 84,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: colors.ink,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "5px 5px 0px #1E1B2E",
    transform: [{ rotate: "-6deg" }],
  },
  tabs: { flexDirection: "row", gap: space.sm },
  info: { padding: space.md, borderRadius: 12, backgroundColor: colors.mintSoft },
});
