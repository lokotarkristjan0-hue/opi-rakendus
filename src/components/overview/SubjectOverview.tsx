// Aine „kogumik": ülevaade õppimise protsessist ja arengust.
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import Svg, { Circle, Line, Polyline, Text as SvgText } from "react-native-svg";

import { AppText, ProgressRing, Sticker } from "@/components/ui";
import { mastery } from "@/data/selectors";
import { useStore } from "@/data/store";
import type { Subject } from "@/data/types";
import {
  cardStates,
  masteryHistory,
  reviewsPerDay,
  reviewTotals,
  shortDate,
  weakestTopics,
} from "@/features/overview/stats";
import { t } from "@/i18n";
import { colors, fonts, radius, space } from "@/theme";
import { router } from "expo-router";

type Props = { subject: Subject; accent: { main: string; soft: string }; now: Date };

export function SubjectOverview({ subject, accent, now }: Props) {
  const allTopics = useStore((s) => s.topics);
  const allCards = useStore((s) => s.cards);
  const allLog = useStore((s) => s.reviewLog);
  const allSnaps = useStore((s) => s.snapshots);

  const topics = allTopics.filter((x) => x.subjectId === subject.id);
  const topicIds = new Set(topics.map((x) => x.id));
  const cards = allCards.filter((c) => topicIds.has(c.topicId));
  const log = allLog.filter((r) => r.subjectId === subject.id);
  const snaps = allSnaps.filter((x) => x.subjectId === subject.id);

  const current = mastery(cards, now);
  const totals = reviewTotals(log);
  const states = cardStates(cards, now);
  const history = masteryHistory(snaps, log.length > 0 ? current : null, now);
  const perDay = reviewsPerDay(log, now);
  const weak = weakestTopics(topics, cards, now);

  return (
    <View style={{ gap: space.md }}>
      <AppText variant="label">{t.overview.title}</AppText>

      {cards.length === 0 ? (
        <Sticker color={accent.soft}>
          <AppText variant="small" color={colors.ink}>
            {t.overview.noCards}
          </AppText>
        </Sticker>
      ) : (
        <>
          {/* Põhinumbrid */}
          <View style={styles.tiles}>
            <Sticker style={[styles.tile, styles.tileRing]} color={accent.soft}>
              <ProgressRing value={current} size={72} stroke={8} color={accent.main} />
              <AppText variant="small" color={colors.ink}>
                {t.overview.mastery}
              </AppText>
            </Sticker>
            <Sticker style={styles.tile}>
              <AppText variant="title">{totals.total}</AppText>
              <AppText variant="small">{t.overview.reviews}</AppText>
            </Sticker>
            <Sticker style={styles.tile}>
              <AppText variant="title">{totals.studyDays}</AppText>
              <AppText variant="small">{t.overview.studyDays}</AppText>
            </Sticker>
            <Sticker style={styles.tile}>
              <AppText variant="title">{totals.accuracy == null ? "–" : `${totals.accuracy}%`}</AppText>
              <AppText variant="small">{t.overview.accuracy}</AppText>
            </Sticker>
          </View>

          {/* Kaartide seis */}
          <Sticker style={{ gap: space.md }}>
            <AppText variant="bodyBold">{t.overview.cardStates}</AppText>
            <StateBar states={states} />
          </Sticker>

          {/* Areng ajas */}
          <Sticker style={{ gap: space.md }}>
            <AppText variant="bodyBold">{t.overview.history}</AppText>
            {history.length < 2 ? (
              <AppText variant="small">{t.overview.historyEmpty}</AppText>
            ) : (
              <MasteryLine points={history} color={accent.main} />
            )}
          </Sticker>

          {/* Kordamised päevade kaupa */}
          <Sticker style={{ gap: space.md }}>
            <AppText variant="bodyBold">{t.overview.perDay}</AppText>
            <ReviewBars days={perDay} color={accent.main} />
          </Sticker>

          {/* Nõrgimad teemad */}
          <Sticker style={{ gap: space.sm }}>
            <AppText variant="bodyBold">{t.overview.weakest}</AppText>
            {weak.length === 0 ? (
              <AppText variant="small">{t.overview.allGood}</AppText>
            ) : (
              weak.map((w) => (
                <Pressable
                  key={w.topic.id}
                  onPress={() => router.push({ pathname: "/teema/[id]", params: { id: w.topic.id } })}
                  style={styles.weakRow}
                >
                  <AppText variant="body" style={{ flex: 1 }} numberOfLines={1}>
                    {w.topic.name}
                  </AppText>
                  <View style={styles.weakTrack}>
                    <View style={[styles.weakFill, { width: `${w.mastery}%`, backgroundColor: colors.coral }]} />
                  </View>
                  <AppText variant="bodyBold" style={styles.weakPct}>
                    {w.mastery}%
                  </AppText>
                </Pressable>
              ))
            )}
          </Sticker>
        </>
      )}
    </View>
  );
}

// Üks horisontaalne riba: uued / õpin / meeles. Iga osa all on nimi ja arv (mitte ainult värv).
function StateBar({ states }: { states: { fresh: number; learning: number; known: number } }) {
  const total = states.fresh + states.learning + states.known;
  const parts = [
    { key: "fresh", label: t.overview.fresh, value: states.fresh, color: colors.inkFaint },
    { key: "learning", label: t.overview.learning, value: states.learning, color: colors.sun },
    { key: "known", label: t.overview.known, value: states.known, color: colors.mint },
  ];
  return (
    <View style={{ gap: space.sm }}>
      <View style={styles.stateBar}>
        {parts
          .filter((p) => p.value > 0)
          .map((p) => (
            <View key={p.key} style={{ flex: p.value / total, backgroundColor: p.color, borderRadius: 4 }} />
          ))}
      </View>
      <View style={styles.legend}>
        {parts.map((p) => (
          <View key={p.key} style={styles.legendItem}>
            <View style={[styles.swatch, { backgroundColor: p.color }]} />
            <AppText variant="small" color={colors.ink}>
              {p.label} <AppText variant="bodyBold">{p.value}</AppText>
            </AppText>
          </View>
        ))}
      </View>
    </View>
  );
}

const CHART_H = 140;
const PAD = { left: 42, right: 12, top: 12, bottom: 22 };

// Joon: meeles % päevade kaupa. Puuduta punkti, et näha täpset väärtust.
function MasteryLine({ points, color }: { points: { day: string; value: number }[]; color: string }) {
  const [width, setWidth] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const innerW = Math.max(1, width - PAD.left - PAD.right);
  const innerH = CHART_H - PAD.top - PAD.bottom;
  const x = (i: number) => PAD.left + (points.length === 1 ? innerW / 2 : (i / (points.length - 1)) * innerW);
  const y = (v: number) => PAD.top + innerH - (v / 100) * innerH;
  const active = selected ?? points.length - 1;
  const sel = points[active];

  return (
    <View onLayout={(e) => setWidth(e.nativeEvent.layout.width)} style={{ gap: space.xs }}>
      <AppText variant="small" color={colors.ink}>
        {shortDate(sel.day)}: <AppText variant="bodyBold">{sel.value}%</AppText>
      </AppText>
      {width > 0 ? (
        <Svg width={width} height={CHART_H}>
          {[0, 50, 100].map((g) => (
            <Line key={g} x1={PAD.left} x2={width - PAD.right} y1={y(g)} y2={y(g)} stroke={colors.line} strokeWidth={1} />
          ))}
          {[0, 50, 100].map((g) => (
            <SvgText key={`l${g}`} x={PAD.left - 6} y={y(g) + 4} fontSize={11} fill={colors.inkSoft} textAnchor="end" fontFamily={fonts.body}>
              {`${g}%`}
            </SvgText>
          ))}
          <SvgText x={PAD.left} y={CHART_H - 4} fontSize={11} fill={colors.inkSoft} fontFamily={fonts.body}>
            {shortDate(points[0].day)}
          </SvgText>
          <SvgText x={width - PAD.right} y={CHART_H - 4} fontSize={11} fill={colors.inkSoft} textAnchor="end" fontFamily={fonts.body}>
            {shortDate(points[points.length - 1].day)}
          </SvgText>
          <Polyline
            points={points.map((p, i) => `${x(i)},${y(p.value)}`).join(" ")}
            fill="none"
            stroke={color}
            strokeWidth={2}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          {points.map((p, i) => (
            <Circle
              key={p.day}
              cx={x(i)}
              cy={y(p.value)}
              r={i === active ? 6 : 4}
              fill={i === active ? color : colors.surface}
              stroke={i === active ? colors.surface : color}
              strokeWidth={2}
            />
          ))}
          {/* Suuremad nähtamatud puutealad */}
          {points.map((p, i) => (
            <Circle key={`hit${p.day}`} cx={x(i)} cy={y(p.value)} r={14} fill="transparent" onPress={() => setSelected(i)} />
          ))}
        </Svg>
      ) : (
        <View style={{ height: CHART_H }} />
      )}
    </View>
  );
}

// Tulbad: kordamiste arv päevas. Puuduta tulpa, et näha päeva ja arvu.
function ReviewBars({ days, color }: { days: { day: string; count: number }[]; color: string }) {
  const [selected, setSelected] = useState<number>(days.length - 1);
  const max = Math.max(1, ...days.map((d) => d.count));
  const sel = days[selected];
  return (
    <View style={{ gap: space.xs }}>
      <AppText variant="small" color={colors.ink}>
        {t.overview.perDayTip(shortDate(sel.day), sel.count)}
      </AppText>
      <View style={styles.bars}>
        {days.map((d, i) => (
          <Pressable
            key={d.day}
            onPress={() => setSelected(i)}
            onHoverIn={() => setSelected(i)}
            style={styles.barHit}
            accessibilityLabel={t.overview.perDayTip(shortDate(d.day), d.count)}
          >
            <View
              style={[
                styles.bar,
                {
                  height: d.count === 0 ? 2 : Math.max(6, (d.count / max) * 96),
                  backgroundColor: d.count === 0 ? colors.line : i === selected ? colors.ink : color,
                },
              ]}
            />
          </Pressable>
        ))}
      </View>
      <View style={styles.barAxis}>
        <AppText variant="small" style={styles.axisText}>
          {shortDate(days[0].day)}
        </AppText>
        <AppText variant="small" style={styles.axisText}>
          {shortDate(days[days.length - 1].day)}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tiles: { flexDirection: "row", flexWrap: "wrap", gap: space.md },
  tile: { flexGrow: 1, flexBasis: 140, gap: 2, justifyContent: "center" },
  tileRing: { flexDirection: "row", alignItems: "center", gap: space.md },
  stateBar: { flexDirection: "row", height: 18, gap: 2 },
  legend: { flexDirection: "row", flexWrap: "wrap", gap: space.lg },
  legendItem: { flexDirection: "row", alignItems: "center", gap: 6 },
  swatch: { width: 12, height: 12, borderRadius: 3 },
  bars: {
    flexDirection: "row",
    alignItems: "flex-end",
    height: 100,
    gap: 2,
    borderBottomWidth: 1,
    borderBottomColor: colors.inkFaint,
  },
  barHit: { flex: 1, height: "100%", justifyContent: "flex-end" },
  bar: { borderTopLeftRadius: 4, borderTopRightRadius: 4 },
  barAxis: { flexDirection: "row", justifyContent: "space-between" },
  axisText: { fontSize: 11 },
  weakRow: { flexDirection: "row", alignItems: "center", gap: space.md, paddingVertical: 6 },
  weakTrack: { width: 80, height: 8, borderRadius: radius.pill, backgroundColor: colors.line, overflow: "hidden" },
  weakFill: { height: "100%" },
  weakPct: { width: 44, textAlign: "right" },
});
