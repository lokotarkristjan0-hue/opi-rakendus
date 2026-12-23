// „Grupid": minu õpiruumid, uue ruumi loomine ja kutsekoodiga liitumine.
import Ionicons from "@expo/vector-icons/Ionicons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { StyleSheet, View } from "react-native";

import { AppText, Button, EmptyState, Input, Pill, Screen, Sticker } from "@/components/ui";
import { requireAccount, useIsGuest } from "@/features/account/gate";
import { createRoom, joinRoom, useMyRooms } from "@/features/rooms/api";
import { t } from "@/i18n";
import { cloudEnabled } from "@/lib/supabase";
import { colors, space } from "@/theme";

type Mode = "create" | "join";

export default function GrupidScreen() {
  const guest = useIsGuest();
  if (!cloudEnabled) {
    return (
      <Screen eyebrow={t.rooms.eyebrow} title={t.rooms.title}>
        <EmptyState emoji="🔒" title={t.rooms.title} text={t.rooms.loginNeeded} />
      </Screen>
    );
  }
  return guest ? <GuestRooms /> : <Rooms />;
}

// Külaline näeb, mis on õpiruum. Loomiseks ja liitumiseks on vaja kontot.
function GuestRooms() {
  return (
    <Screen eyebrow={t.rooms.eyebrow} title={t.rooms.title}>
      <AppText variant="body" color={colors.inkSoft}>
        {t.rooms.intro}
      </AppText>
      <Sticker color={colors.mintSoft} style={{ gap: space.lg }}>
        {t.guest.roomSteps.map((step, i) => (
          <View key={step} style={styles.step}>
            <View style={styles.icon}>
              <AppText variant="bodyBold">{i + 1}</AppText>
            </View>
            <AppText variant="bodyBold" style={{ flex: 1 }}>
              {step}
            </AppText>
          </View>
        ))}
        <Button title={t.guest.roomStart} icon="people" color={colors.mint} onPress={() => requireAccount("room", () => {})} />
        <View style={styles.privacy}>
          <Ionicons name="shield-checkmark" size={16} color={colors.inkSoft} />
          <AppText variant="small" style={{ flex: 1 }}>
            {t.rooms.privacy}
          </AppText>
        </View>
      </Sticker>
    </Screen>
  );
}

function Rooms() {
  const { rooms, loading, error, reload } = useMyRooms();
  const [mode, setMode] = useState<Mode>("create");
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [nickname, setNickname] = useState("");
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Kui tuled ruumist tagasi, värskenda nimekirja.
  useFocusEffect(
    useCallback(() => {
      reload();
    }, [reload]),
  );

  const first = mode === "create" ? name : code;
  const submit = async () => {
    if (!first.trim() || !nickname.trim()) {
      setFormError(t.rooms.missingFields);
      return;
    }
    setBusy(true);
    setFormError(null);
    try {
      const id = mode === "create" ? await createRoom(name, nickname) : await joinRoom(code, nickname);
      setName("");
      setCode("");
      router.push({ pathname: "/ruum/[id]", params: { id } });
    } catch (e) {
      setFormError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen eyebrow={t.rooms.eyebrow} title={t.rooms.title}>
      <AppText variant="body" color={colors.inkSoft}>
        {t.rooms.intro}
      </AppText>

      <Sticker color={colors.mintSoft} style={{ gap: space.md }}>
        <View style={styles.pills}>
          <Pill label={t.rooms.createTitle} selected={mode === "create"} onPress={() => setMode("create")} color={colors.mint} />
          <Pill label={t.rooms.joinTitle} selected={mode === "join"} onPress={() => setMode("join")} color={colors.mint} />
        </View>
        {mode === "create" ? (
          <Input label={t.rooms.roomName} value={name} onChangeText={setName} placeholder={t.rooms.roomNamePlaceholder} maxLength={60} />
        ) : (
          <Input
            label={t.rooms.code}
            value={code}
            onChangeText={(v) => setCode(v.toUpperCase())}
            placeholder={t.rooms.codePlaceholder}
            autoCapitalize="characters"
            autoCorrect={false}
            maxLength={12}
          />
        )}
        <Input
          label={t.rooms.nickname}
          value={nickname}
          onChangeText={setNickname}
          placeholder={t.rooms.nicknamePlaceholder}
          maxLength={30}
          onSubmitEditing={submit}
        />
        <AppText variant="small">{t.rooms.nicknameHint}</AppText>
        {formError ? (
          <AppText variant="small" color={colors.coral}>
            {formError}
          </AppText>
        ) : null}
        <Button
          title={mode === "create" ? t.rooms.create : t.rooms.join}
          icon={mode === "create" ? "add" : "enter-outline"}
          onPress={submit}
          loading={busy}
          color={colors.mint}
        />
        <View style={styles.privacy}>
          <Ionicons name="shield-checkmark" size={16} color={colors.inkSoft} />
          <AppText variant="small" style={{ flex: 1 }}>
            {t.rooms.privacy}
          </AppText>
        </View>
      </Sticker>

      <AppText variant="label">{t.rooms.myRooms}</AppText>
      {error ? (
        <AppText variant="small" color={colors.coral}>
          {error}
        </AppText>
      ) : loading ? (
        <AppText variant="small">…</AppText>
      ) : rooms.length === 0 ? (
        <EmptyState emoji="🧠" title={t.rooms.empty} text={t.rooms.emptyText} />
      ) : (
        <View style={{ gap: space.md }}>
          {rooms.map((room) => (
            <Sticker
              key={room.id}
              shadow={3}
              style={styles.room}
              onPress={() => router.push({ pathname: "/ruum/[id]", params: { id: room.id } })}
            >
              <View style={styles.icon}>
                <Ionicons name="people" size={20} color={colors.ink} />
              </View>
              <View style={{ flex: 1, gap: 2 }}>
                <AppText variant="bodyBold" numberOfLines={1}>
                  {room.name}
                </AppText>
                <AppText variant="small">
                  {t.rooms.members(room.memberCount)} · {t.rooms.problemsCount(room.problemCount)}
                </AppText>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.inkSoft} />
            </Sticker>
          ))}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  pills: { flexDirection: "row", gap: space.sm, flexWrap: "wrap" },
  step: { flexDirection: "row", alignItems: "center", gap: space.md },
  privacy: { flexDirection: "row", gap: space.sm, alignItems: "flex-start" },
  room: { flexDirection: "row", alignItems: "center", gap: space.md, paddingVertical: space.md },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.ink,
    backgroundColor: colors.mintSoft,
    alignItems: "center",
    justifyContent: "center",
  },
});
