// Lahenduste võrdlemine õpiruumi kaaslastega. Teiste lahendused avanevad pärast enda oma jagamist.
import { router } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";

import { AppText, Button, Pill, Sticker } from "@/components/ui";
import { listSolutions, shareSolution, unshareSolution, type SharedSolution } from "@/features/olympiad/cloud";
import { formatWhen, myUserId, useMyRooms } from "@/features/rooms/api";
import { t } from "@/i18n";
import { colors, space } from "@/theme";

const text = t.olympiad.room;

export function RoomCompare({ problemId, answer, draft }: { problemId: string; answer: string; draft: string }) {
  const { rooms, loading, error: roomsError } = useMyRooms();
  const [picked, setPicked] = useState<string | null>(null);
  const roomId = picked ?? rooms[0]?.id;

  return (
    <Sticker style={{ gap: space.md }}>
      <View style={{ gap: 2 }}>
        <AppText variant="heading">{text.title}</AppText>
        <AppText variant="small">{text.hint}</AppText>
      </View>
      {roomsError ? <AppText variant="small">{roomsError}</AppText> : null}
      {!loading && !roomsError && rooms.length === 0 ? (
        <>
          <AppText variant="body">{text.noRooms}</AppText>
          <Button small kind="secondary" icon="people-outline" title={text.openRooms} onPress={() => router.navigate("/grupid")} />
        </>
      ) : null}
      {rooms.length > 1 ? (
        <View style={styles.pills}>
          {rooms.map((r) => (
            <Pill key={r.id} label={r.name} selected={r.id === roomId} onPress={() => setPicked(r.id)} />
          ))}
        </View>
      ) : rooms.length === 1 ? (
        <AppText variant="bodyBold">{rooms[0].name}</AppText>
      ) : null}
      {roomId ? <RoomSolutions key={roomId} roomId={roomId} problemId={problemId} answer={answer} draft={draft} /> : null}
    </Sticker>
  );
}

function RoomSolutions({ roomId, problemId, answer, draft }: { roomId: string; problemId: string; answer: string; draft: string }) {
  const [solutions, setSolutions] = useState<SharedSolution[] | null>(null);
  const [me, setMe] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const [list, uid] = await Promise.all([listSolutions(roomId, problemId), myUserId()]);
      setSolutions(list);
      setMe(uid);
      setError(null);
    } catch (e) {
      setError((e as Error).message);
    }
  }, [roomId, problemId]);

  useEffect(() => {
    load();
  }, [load]);

  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    try {
      await action();
      await load();
    } catch (e) {
      setError((e as Error).message);
    }
    setBusy(false);
  };

  if (error) return <AppText variant="small">{error}</AppText>;
  if (!solutions) return null;

  const shared = solutions.some((s) => s.userId === me);
  const others = solutions.filter((s) => s.userId !== me);

  return (
    <View style={{ gap: space.md }}>
      {others.map((s) => (
        <View key={s.userId} style={styles.solution}>
          <AppText variant="label">
            {s.nickname} · {formatWhen(s.createdAt)}
          </AppText>
          {s.answer ? (
            <AppText variant="bodyBold">
              {t.olympiad.problem.answer}: {s.answer}
            </AppText>
          ) : null}
          <AppText variant="body" selectable>
            {s.body}
          </AppText>
        </View>
      ))}
      {shared && others.length === 0 ? <AppText variant="small">{text.onlyMine}</AppText> : null}
      {!draft.trim() ? <AppText variant="small">{text.needWork}</AppText> : null}
      <View style={styles.pills}>
        <Button
          small
          icon="share-outline"
          kind={shared ? "secondary" : "primary"}
          title={shared ? text.update : text.share}
          loading={busy}
          disabled={!draft.trim()}
          onPress={() => run(() => shareSolution(roomId, problemId, answer, draft))}
        />
        {shared && me ? (
          <Button small kind="ghost" title={text.unshare} disabled={busy} onPress={() => run(() => unshareSolution(roomId, problemId, me))} />
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pills: { flexDirection: "row", flexWrap: "wrap", gap: space.sm },
  solution: { gap: space.xs, paddingTop: space.md, borderTopWidth: 2, borderTopColor: colors.line },
});
