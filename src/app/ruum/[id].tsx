// Üks õpiruum: kutsekood, liikmed ja probleemid, mille peale koos mõelda.
import Ionicons from "@expo/vector-icons/Ionicons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Alert, Platform, StyleSheet, View } from "react-native";

import { confirmDelete } from "@/components/confirm";
import { AppText, Button, EmptyState, Input, Screen, Sticker } from "@/components/ui";
import { addProblem, deleteRoom, formatWhen, leaveRoom, nicknameOf, useRoom } from "@/features/rooms/api";
import { t } from "@/i18n";
import { colors, radius, space } from "@/theme";

function confirmLeave(onConfirm: () => void) {
  if (Platform.OS === "web") {
    if (window.confirm(t.rooms.leaveConfirm)) onConfirm();
    return;
  }
  Alert.alert(t.rooms.leave, t.rooms.leaveConfirm, [
    { text: t.common.cancel, style: "cancel" },
    { text: t.rooms.leave, style: "destructive", onPress: onConfirm },
  ]);
}

export default function RuumScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { room, members, problems, me, loading, error, reload } = useRoom(id);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [showForm, setShowForm] = useState(false);

  if (loading) {
    return (
      <Screen back>
        <AppText variant="small">…</AppText>
      </Screen>
    );
  }
  if (error || !room) {
    return (
      <Screen back>
        <EmptyState emoji="🚪" title={t.rooms.notFound} text={error ?? t.rooms.notFoundText} />
      </Screen>
    );
  }

  const isOwner = room.ownerId === me;

  const post = async () => {
    if (!title.trim()) return;
    setBusy(true);
    setFormError(null);
    try {
      await addProblem(room.id, title, body);
      setTitle("");
      setBody("");
      setShowForm(false);
      await reload();
    } catch (e) {
      setFormError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const copy = async () => {
    if (Platform.OS === "web" && navigator.clipboard) {
      await navigator.clipboard.writeText(room.inviteCode);
      setCopied(true);
    }
  };

  const leave = () =>
    confirmLeave(async () => {
      await leaveRoom(room.id);
      router.back();
    });

  const remove = () =>
    confirmDelete(async () => {
      await deleteRoom(room.id);
      router.back();
    });

  return (
    <Screen back eyebrow={t.rooms.eyebrow} title={room.name}>
      {/* Kutsekood ja liikmed */}
      <Sticker color={colors.mintSoft} style={{ gap: space.md }}>
        <View style={styles.codeRow}>
          <View style={{ flex: 1 }}>
            <AppText variant="label">{t.rooms.inviteCode}</AppText>
            <AppText variant="title" selectable style={styles.code}>
              {room.inviteCode}
            </AppText>
          </View>
          {Platform.OS === "web" ? (
            <Button title={copied ? t.rooms.copied : t.rooms.copy} kind="secondary" small icon="copy-outline" onPress={copy} />
          ) : null}
        </View>
        <AppText variant="small">{t.rooms.privacy}</AppText>
        <View style={styles.members}>
          {members.map((m) => (
            <View key={m.userId} style={styles.member}>
              <AppText variant="small" color={colors.ink}>
                {m.nickname}
                {m.userId === me ? ` (${t.rooms.you})` : ""}
                {m.role === "looja" ? ` · ${t.rooms.owner}` : ""}
              </AppText>
            </View>
          ))}
        </View>
      </Sticker>

      {/* Uus probleem */}
      {showForm ? (
        <Sticker style={{ gap: space.md }}>
          <Input label={t.rooms.problemTitle} value={title} onChangeText={setTitle} placeholder={t.rooms.problemTitlePlaceholder} maxLength={160} />
          <Input
            label={t.rooms.problemBody}
            value={body}
            onChangeText={setBody}
            placeholder={t.rooms.problemBodyPlaceholder}
            multiline
            maxLength={4000}
          />
          {formError ? (
            <AppText variant="small" color={colors.coral}>
              {formError}
            </AppText>
          ) : null}
          <View style={styles.formButtons}>
            <Button title={t.common.cancel} kind="ghost" onPress={() => setShowForm(false)} />
            <Button title={t.rooms.post} icon="send" onPress={post} loading={busy} disabled={!title.trim()} />
          </View>
        </Sticker>
      ) : (
        <Button title={t.rooms.newProblem} icon="bulb-outline" onPress={() => setShowForm(true)} />
      )}

      {/* Probleemid */}
      <AppText variant="label">{t.rooms.problems}</AppText>
      {problems.length === 0 ? (
        <EmptyState emoji="🤔" title={t.rooms.noProblems} text={t.rooms.noProblemsText} />
      ) : (
        <View style={{ gap: space.md }}>
          {problems.map((p) => (
            <Sticker
              key={p.id}
              shadow={3}
              color={p.solved ? colors.mintSoft : colors.surface}
              style={{ gap: 6 }}
              onPress={() => router.push({ pathname: "/ruum/probleem/[id]", params: { id: p.id, room: room.id } })}
            >
              <View style={styles.problemTop}>
                <View style={[styles.status, { backgroundColor: p.solved ? colors.mint : colors.sun }]}>
                  <Ionicons name={p.solved ? "checkmark" : "help"} size={14} color={p.solved ? "#FFFFFF" : colors.ink} />
                  <AppText variant="small" color={p.solved ? "#FFFFFF" : colors.ink} style={{ fontSize: 12 }}>
                    {p.solved ? t.rooms.solved : t.rooms.open}
                  </AppText>
                </View>
                <AppText variant="small">
                  {nicknameOf(members, p.userId)} · {formatWhen(p.createdAt)}
                </AppText>
              </View>
              <AppText variant="bodyBold">{p.title}</AppText>
              <View style={styles.replies}>
                <Ionicons name="chatbubbles-outline" size={16} color={colors.inkSoft} />
                <AppText variant="small">{t.rooms.replies(p.replyCount)}</AppText>
              </View>
            </Sticker>
          ))}
        </View>
      )}

      <View style={{ marginTop: space.xl }}>
        {isOwner ? (
          <Button kind="ghost" icon="trash-outline" title={t.rooms.deleteRoom} onPress={remove} />
        ) : (
          <Button kind="ghost" icon="exit-outline" title={t.rooms.leave} onPress={leave} />
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  codeRow: { flexDirection: "row", alignItems: "center", gap: space.md },
  code: { letterSpacing: 2 },
  members: { flexDirection: "row", flexWrap: "wrap", gap: space.sm },
  member: {
    borderWidth: 2,
    borderColor: colors.ink,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    paddingVertical: 4,
    paddingHorizontal: space.md,
  },
  formButtons: { flexDirection: "row", justifyContent: "flex-end", gap: space.sm },
  problemTop: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: space.sm },
  status: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderWidth: 2,
    borderColor: colors.ink,
    borderRadius: radius.pill,
    paddingVertical: 2,
    paddingHorizontal: space.sm,
  },
  replies: { flexDirection: "row", alignItems: "center", gap: 6 },
});
