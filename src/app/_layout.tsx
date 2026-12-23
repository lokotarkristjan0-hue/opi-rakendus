import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { BricolageGrotesque_600SemiBold } from "@expo-google-fonts/bricolage-grotesque/600SemiBold";
import { BricolageGrotesque_800ExtraBold } from "@expo-google-fonts/bricolage-grotesque/800ExtraBold";
import { PlusJakartaSans_500Medium } from "@expo-google-fonts/plus-jakarta-sans/500Medium";
import { PlusJakartaSans_700Bold } from "@expo-google-fonts/plus-jakarta-sans/700Bold";
import { AccountPrompt } from "@/components/account/AccountPrompt";
import { resumePending } from "@/features/account/gate";
import { startGuest, useSession } from "@/features/auth/session";
import { startFormulas, stopFormulas } from "@/features/formulas/sync";
import { startOlympiadSync, stopOlympiadSync } from "@/features/olympiad/cloud";
import { startSync, stopSync } from "@/features/sync/sync";
import { cloudEnabled } from "@/lib/supabase";
import { colors } from "@/theme";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    BricolageGrotesque_600SemiBold,
    BricolageGrotesque_800ExtraBold,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_700Bold,
  });
  const { session, loading } = useSession();
  const userId = session?.user.id;

  // Sisse logides alusta sünkroonimist, välja logides lõpeta ja puhasta seade.
  useEffect(() => {
    if (!cloudEnabled || loading) return;
    if (userId) {
      startSync(userId).then((ok) => {
        if (ok) resumePending("main");
      });
      startOlympiadSync(userId);
      return () => {
        stopSync();
        stopOlympiadSync();
      };
    }
    startGuest();
  }, [userId, loading]);

  // Valemilehtede andmed (oma mõtted, valemid ja edenemine) on eraldi salvestuses.
  useEffect(() => {
    if (loading) return;
    startFormulas(userId ?? null).then((ok) => {
      if (ok && userId) resumePending("formulas");
    });
    return () => stopFormulas();
  }, [userId, loading]);

  const ready = (loaded || error) && !loading;
  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  if (!ready) return null;

  const loggedIn = !cloudEnabled || Boolean(userId);

  return (
    <SafeAreaProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="aine/[id]" />
        <Stack.Screen name="teema/[id]" />
        <Stack.Screen name="valmis/[id]" options={{ presentation: "fullScreenModal", animation: "slide_from_bottom" }} />
        <Stack.Screen name="faktid" />
        <Stack.Screen name="valemid/[leht]" />
        <Stack.Screen name="valemid/valem/[id]" />
        <Stack.Screen name="valemid/lisa/[leht]" />
        <Stack.Screen name="valemid/harjuta/[leht]" options={{ presentation: "fullScreenModal", animation: "slide_from_bottom" }} />
        <Stack.Screen name="olumpiaad/samm/[id]" />
        <Stack.Screen name="olumpiaad/ylesanne/[id]" />
        <Stack.Screen name="kordamine" options={{ presentation: "fullScreenModal", animation: "slide_from_bottom" }} />
        {/* Ainult pilves olevad asjad vajavad kontot, kõike muud saab vaadata ka külaline. */}
        <Stack.Protected guard={loggedIn}>
          <Stack.Screen name="test/[id]" />
          <Stack.Screen name="ruum/[id]" />
          <Stack.Screen name="ruum/probleem/[id]" />
        </Stack.Protected>
        <Stack.Protected guard={!loggedIn}>
          <Stack.Screen name="login" />
        </Stack.Protected>
      </Stack>
      <AccountPrompt />
    </SafeAreaProvider>
  );
}
