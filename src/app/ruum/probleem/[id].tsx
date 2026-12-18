// Üks probleem õpiruumis: kirjeldus ja kõigi mõtted/vastused selle kohta.
import Ionicons from "@expo/vector-icons/Ionicons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { confirmDelete } from "@/components/confirm";
import { AppText, Button, EmptyState, Input, Screen, Sticker } from "@/components/ui";
import {
  addReply,
  deleteProblem,
  deleteReply,
  formatWhen,
  nicknameOf,
  setSolved,
  useProblem,
} from "@/features/rooms/api";
import { t } from "@/i18n";
import { colors, radius, space } from "@/theme";

export default function ProbleemScreen() {
  const { id, room } = useLocalSearchParams<{ id: string; room: string }>();
  const { problem, replies, members, ownerId, me, loading, error, reload } = useProblem(room, id);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  if (loading) {
    return (
      <Screen back>
        <AppText variant="small">…</AppText>
      </Screen>
    );
  }
  if (error || !problem) {
    return (
      <Screen back>
        <EmptyState emoji="🤔" title={t.rooms.problemNotFound} text={error ?? t.rooms.notFoundText} />
      </Screen>
    );
  }

  const isAuthor = problem.userId === me;
  const isOwner = ownerId === me;

  const send = async () => {
    if (!text.trim()) return;
    setBusy(true);
    setSendError(null);
    try {
      await addReply(problem.roomId, problem.id, text);
      setText("");
      await reload();
    } catch (e) {
      setSendError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const toggleSolved = async () => {
    await setSolved(problem.id, !problem.solved);
    await reload();
  };

  return (
    <Screen back eyebrow={`${nicknameOf(members, problem.userId)} · ${formatWhen(problem.createdAt)}`} title={problem.title}>
      <Sticker color={problem.solved ? colors.mintSoft : colors.sunSoft} style={{ gap: space.md }}>
        {problem.body ? <AppText variant="body">{problem.body}</AppText> : null}
        <View style={styles.actions}>
          <View style={[styles.status, { backgroundColor: problem.solved ? colors.mint : colors.sun }]}>
            <AppText variant="small" color={problem.solved ? "#FFFFFF" : colors.ink}>
              {problem.solved ? t.rooms.solved : t.rooms.open}
            </AppText>
          </View>
          {isAuthor ? (
            <Button
              small
              kind="secondary"
              icon={problem.solved ? "refresh" : "checkmark-done"}
              title={problem.solved ? t.rooms.markOpen : t.rooms.markSolved}
              onPress={toggleSolved}
            />
          ) : null}
        </View>
      </Sticker>

      <AppText variant="label">
        {t.rooms.thoughts} · {replies.length}
      </AppText>
      {replies.length === 0 ? (
        <AppText variant="small">{t.rooms.noReplies}</AppText>
      ) : (
        <View style={{ gap: space.sm }}>
          {replies.map((r) => {
            const mine = r.userId === me;
            return (
              <View key={r.id} style={[styles.bubble, mine ? styles.mine : styles.theirs]}>
                <View style={styles.bubbleTop}>
                  <AppText variant="small" color={colors.ink} style={{ fontWeight: "700" }}>
                    {mine ? t.rooms.you : nicknameOf(members, r.userId)}
                  </AppText>
                  <AppText variant="small">{formatWhen(r.createdAt)}</AppText>
                  {mine || isOwner ? (
                    <Pressable
                      accessibilityLabel={t.common.delete}
                      onPress={() =>
                        confirmDelete(async () => {
                          await deleteReply(r.id);
                          await reload();
                        })
                      }
                    >
                      <Ionicons name="trash-outline" size={14} color={colors.inkSoft} />
                    </Pressable>
                  ) : null}
                </View>
                <AppText variant="body">{r.body}</AppText>
              </View>
            );
          })}
        </View>
      )}

      <Sticker style={{ gap: space.sm }}>
        <Input value={text} onChangeText={setText} placeholder={t.rooms.replyPlaceholder} multiline maxLength={4000} style={{ minHeight: 80 }} />
        <AppText variant="small">{t.rooms.tip}</AppText>
        {sendError ? (
          <AppText variant="small" color={colors.coral}>
            {sendError}
          </AppText>
        ) : null}
        <Button title={t.rooms.send} icon="send" onPress={send} loading={busy} disabled={!text.trim()} />
      </Sticker>

      {isAuthor || isOwner ? (
        <Button
          kind="ghost"
          icon="trash-outline"
          title={t.common.delete}
          onPress={() =>
            confirmDelete(async () => {
              await deleteProblem(problem.id);
              router.back();
            })
          }
        />
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  actions: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: space.sm, flexWrap: "wrap" },
  status: {
    borderWidth: 2,
    borderColor: colors.ink,
    borderRadius: radius.pill,
    paddingVertical: 2,
    paddingHorizontal: space.md,
  },
  bubble: { borderWidth: 2, borderColor: colors.ink, borderRadius: radius.md, padding: space.md, gap: 4, maxWidth: "90%" },
  mine: { alignSelf: "flex-end", backgroundColor: colors.primarySoft },
  theirs: { alignSelf: "flex-start", backgroundColor: colors.surface },
  bubbleTop: { flexDirection: "row", alignItems: "center", gap: space.sm },
});
