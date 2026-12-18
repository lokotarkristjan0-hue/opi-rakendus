// Õpiruumid (grupid): ruumid, liikmed, probleemid ja vastused.
// Andmed on ainult pilves (Supabase). Turvareeglid: supabase/03_oppegrupid.sql.
import { useCallback, useEffect, useState } from "react";

import { newId } from "@/data/id";
import { t } from "@/i18n";
import { supabase } from "@/lib/supabase";

export type Room = { id: string; name: string; inviteCode: string; ownerId: string; createdAt: string };
export type Member = { userId: string; nickname: string; role: "looja" | "liige" };
export type Problem = {
  id: string;
  roomId: string;
  userId: string;
  title: string;
  body: string;
  solved: boolean;
  createdAt: string;
  replyCount: number;
};
export type Reply = { id: string; problemId: string; userId: string; body: string; createdAt: string };

type RoomRow = { id: string; name: string; invite_code: string; owner_id: string; created_at: string };
const toRoom = (r: RoomRow): Room => ({
  id: r.id,
  name: r.name,
  inviteCode: r.invite_code,
  ownerId: r.owner_id,
  createdAt: r.created_at,
});

type ProblemRow = {
  id: string;
  room_id: string;
  user_id: string;
  title: string;
  body: string;
  solved: boolean;
  created_at: string;
  room_replies?: { count: number }[];
};
const toProblem = (r: ProblemRow): Problem => ({
  id: r.id,
  roomId: r.room_id,
  userId: r.user_id,
  title: r.title,
  body: r.body,
  solved: r.solved,
  createdAt: r.created_at,
  replyCount: r.room_replies?.[0]?.count ?? 0,
});

type ReplyRow = { id: string; problem_id: string; user_id: string; body: string; created_at: string };
const toReply = (r: ReplyRow): Reply => ({
  id: r.id,
  problemId: r.problem_id,
  userId: r.user_id,
  body: r.body,
  createdAt: r.created_at,
});

// Veateade kasutajale. Kui tabelit pole veel loodud, ütleme seda otse.
function message(error: { code?: string; message?: string }) {
  if (error.code === "42P01" || error.code === "PGRST205" || error.code === "PGRST202") return t.rooms.setupNeeded;
  return t.rooms.error;
}

function client() {
  if (!supabase) throw new Error(t.rooms.loginNeeded);
  return supabase;
}

export async function myUserId(): Promise<string | null> {
  if (!supabase) return null;
  const { data } = await supabase.auth.getSession();
  return data.session?.user.id ?? null;
}

// ---------- Ruumid ----------

export type RoomSummary = Room & { memberCount: number; problemCount: number };

export async function listMyRooms(): Promise<RoomSummary[]> {
  const { data, error } = await client()
    .from("study_rooms")
    .select("*, room_members(count), room_problems(count)")
    .order("created_at", { ascending: false });
  if (error) throw new Error(message(error));
  return (data as (RoomRow & { room_members: { count: number }[]; room_problems: { count: number }[] })[]).map((r) => ({
    ...toRoom(r),
    memberCount: r.room_members?.[0]?.count ?? 0,
    problemCount: r.room_problems?.[0]?.count ?? 0,
  }));
}

// Tagastab uue ruumi id või viskab veateate.
export async function createRoom(name: string, nickname: string): Promise<string> {
  const { data, error } = await client().rpc("loo_ruum", { p_name: name.trim(), p_nickname: nickname.trim() });
  if (error) throw new Error(message(error));
  return data as string;
}

export async function joinRoom(code: string, nickname: string): Promise<string> {
  const { data, error } = await client().rpc("liitu_ruumiga", { p_code: code.trim(), p_nickname: nickname.trim() });
  if (error) throw new Error(message(error));
  if (!data) throw new Error(t.rooms.wrongCode);
  return data as string;
}

export async function leaveRoom(roomId: string) {
  const uid = await myUserId();
  const { error } = await client().from("room_members").delete().eq("room_id", roomId).eq("user_id", uid ?? "");
  if (error) throw new Error(message(error));
}

export async function deleteRoom(roomId: string) {
  const { error } = await client().from("study_rooms").delete().eq("id", roomId);
  if (error) throw new Error(message(error));
}

// ---------- Probleemid ja vastused ----------

export async function addProblem(roomId: string, title: string, body: string) {
  const { error } = await client()
    .from("room_problems")
    .insert({ id: newId(), room_id: roomId, title: title.trim(), body: body.trim() });
  if (error) throw new Error(message(error));
}

export async function setSolved(problemId: string, solved: boolean) {
  const { error } = await client().from("room_problems").update({ solved }).eq("id", problemId);
  if (error) throw new Error(message(error));
}

export async function deleteProblem(problemId: string) {
  const { error } = await client().from("room_problems").delete().eq("id", problemId);
  if (error) throw new Error(message(error));
}

export async function addReply(roomId: string, problemId: string, body: string) {
  const { error } = await client()
    .from("room_replies")
    .insert({ id: newId(), room_id: roomId, problem_id: problemId, body: body.trim() });
  if (error) throw new Error(message(error));
}

export async function deleteReply(replyId: string) {
  const { error } = await client().from("room_replies").delete().eq("id", replyId);
  if (error) throw new Error(message(error));
}

// ---------- Hookid ekraanidele ----------

// Kuulab ruumi muutusi (uued probleemid ja vastused) ja laeb andmed uuesti.
function useRealtime(roomId: string | undefined, reload: () => void) {
  useEffect(() => {
    if (!supabase || !roomId) return;
    const sb = supabase;
    const channel = sb
      .channel(`ruum-${roomId}-${newId()}`)
      .on("postgres_changes", { event: "*", schema: "public", table: "room_problems", filter: `room_id=eq.${roomId}` }, reload)
      .on("postgres_changes", { event: "*", schema: "public", table: "room_replies", filter: `room_id=eq.${roomId}` }, reload)
      .subscribe();
    return () => {
      sb.removeChannel(channel);
    };
  }, [roomId, reload]);
}

export function useMyRooms() {
  const [rooms, setRooms] = useState<RoomSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    try {
      setRooms(await listMyRooms());
      setError(null);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  return { rooms, loading, error, reload };
}

export function useRoom(roomId: string | undefined) {
  const [room, setRoom] = useState<Room | null>(null);
  const [members, setMembers] = useState<Member[]>([]);
  const [problems, setProblems] = useState<Problem[]>([]);
  const [me, setMe] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    if (!roomId) return;
    try {
      const sb = client();
      const [r, m, p, uid] = await Promise.all([
        sb.from("study_rooms").select("*").eq("id", roomId).maybeSingle(),
        sb.from("room_members").select("user_id, nickname, role").eq("room_id", roomId).order("joined_at"),
        sb
          .from("room_problems")
          .select("*, room_replies(count)")
          .eq("room_id", roomId)
          .order("created_at", { ascending: false }),
        myUserId(),
      ]);
      const err = r.error ?? m.error ?? p.error;
      if (err) throw new Error(message(err));
      setRoom(r.data ? toRoom(r.data as RoomRow) : null);
      setMembers(
        (m.data as { user_id: string; nickname: string; role: Member["role"] }[]).map((x) => ({
          userId: x.user_id,
          nickname: x.nickname,
          role: x.role,
        })),
      );
      setProblems((p.data as ProblemRow[]).map(toProblem));
      setMe(uid);
      setError(null);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, [roomId]);

  useEffect(() => {
    reload();
  }, [reload]);
  useRealtime(roomId, reload);

  return { room, members, problems, me, loading, error, reload };
}

export function useProblem(roomId: string | undefined, problemId: string | undefined) {
  const [problem, setProblem] = useState<Problem | null>(null);
  const [replies, setReplies] = useState<Reply[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [ownerId, setOwnerId] = useState<string | null>(null);
  const [me, setMe] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    if (!roomId || !problemId) return;
    try {
      const sb = client();
      const [p, r, m, room, uid] = await Promise.all([
        sb.from("room_problems").select("*").eq("id", problemId).maybeSingle(),
        sb.from("room_replies").select("*").eq("problem_id", problemId).order("created_at"),
        sb.from("room_members").select("user_id, nickname, role").eq("room_id", roomId),
        sb.from("study_rooms").select("owner_id").eq("id", roomId).maybeSingle(),
        myUserId(),
      ]);
      const err = p.error ?? r.error ?? m.error ?? room.error;
      if (err) throw new Error(message(err));
      setProblem(p.data ? toProblem(p.data as ProblemRow) : null);
      setReplies((r.data as ReplyRow[]).map(toReply));
      setMembers(
        (m.data as { user_id: string; nickname: string; role: Member["role"] }[]).map((x) => ({
          userId: x.user_id,
          nickname: x.nickname,
          role: x.role,
        })),
      );
      setOwnerId((room.data as { owner_id: string } | null)?.owner_id ?? null);
      setMe(uid);
      setError(null);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, [roomId, problemId]);

  useEffect(() => {
    reload();
  }, [reload]);
  useRealtime(roomId, reload);

  return { problem, replies, members, ownerId, me, loading, error, reload };
}

// Hüüdnimi kasutaja id järgi. Kui liige on lahkunud, näitame „endine liige".
export function nicknameOf(members: Member[], userId: string) {
  return members.find((m) => m.userId === userId)?.nickname ?? t.rooms.formerMember;
}

export function formatWhen(iso: string) {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
