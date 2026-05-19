import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Dimensions, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../hooks/useTheme';
import { useUserStore } from '../../store/useUserStore';
import { useWorkoutStore } from '../../store/useWorkoutStore';
import { useTranslation } from '../../hooks/useTranslation';
import { StatCard } from '../../components/common/StatCard';
import { ACHIEVEMENTS } from '../../constants/achievements';
import { EXERCISES } from '../../constants/exercises';

const { width } = Dimensions.get('window');
const TABS = ['Stats', 'Records', 'Achievements'];

export const ProgressScreen: React.FC = () => {
  const C = useTheme();
  const { user, achievements } = useUserStore();
  const { sessions, personalRecords, getWeeklyStats } = useWorkoutStore();
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState(0);

  const weekly = getWeeklyStats();
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i));
    return sessions.filter(s => s.date === d.toDateString()).length > 0 ? 1 : 0;
  });
  const maxBarHeight = 60;

  const unlockedCount = achievements.filter(a => a.unlocked).length;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: C.background }]}>
      <StatusBar barStyle="light-content" />
      <Text style={[styles.title, { color: C.text }]}>{t.progress}</Text>

      {/* Tab */}
      <View style={[styles.tabs, { backgroundColor: C.backgroundSecondary }]}>
        {TABS.map((tab, i) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === i && { backgroundColor: C.primary, borderRadius: 10 }]}
            onPress={() => setActiveTab(i)}
          >
            <Text style={[styles.tabText, { color: activeTab === i ? '#fff' : C.textSecondary }]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {activeTab === 0 && (
          <>
            {/* Summary */}
            <View style={styles.statsRow}>
              <StatCard icon="🏋️" title={t.totalWorkouts} value={String(user?.totalWorkouts || 0)} color={C.primary} />
              <StatCard icon="🔥" title={t.totalCalories} value={`${Math.round((user?.totalCalories || 0))}k`} color={C.secondary} />
            </View>
            <View style={[styles.statsRow, { marginTop: 8 }]}>
              <StatCard icon="⏱️" title={t.totalMinutes} value={String(user?.totalMinutes || 0)} color={C.accent} />
              <StatCard icon="🔥" title="Best Streak" value={String(user?.longestStreak || 0)} color={C.gold} />
            </View>

            {/* Weekly Bar Chart */}
            <View style={[styles.card, { backgroundColor: C.card, borderColor: C.border }]}>
              <Text style={[styles.cardTitle, { color: C.text }]}>{t.weeklyStats}</Text>
              <Text style={[styles.cardSub, { color: C.textSecondary }]}>{weekly.workouts} workouts · {weekly.minutes} min · {Math.round(weekly.calories)} kcal</Text>
              <View style={styles.barChart}>
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                  <View key={i} style={styles.barCol}>
                    <View style={[styles.barTrack, { height: maxBarHeight }]}>
                      <View style={[styles.bar, { height: last7[i] * maxBarHeight, backgroundColor: last7[i] ? C.primary : C.border }]} />
                    </View>
                    <Text style={[styles.barLabel, { color: C.textSecondary }]}>{day}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Recent Sessions */}
            <Text style={[styles.sectionTitle, { color: C.text }]}>Recent Sessions</Text>
            {sessions.slice(0, 5).map(s => (
              <View key={s.id} style={[styles.sessionRow, { backgroundColor: C.card, borderColor: C.border }]}>
                <Text style={styles.sessionEmoji}>📅</Text>
                <View style={styles.sessionInfo}>
                  <Text style={[styles.sessionDate, { color: C.text }]}>{s.date}</Text>
                  <Text style={[styles.sessionMeta, { color: C.textSecondary }]}>
                    {s.totalSets} sets · {s.totalReps} reps · {Math.floor(s.duration / 60)}min
                  </Text>
                </View>
                <Text style={[styles.sessionCal, { color: C.primary }]}>🔥{Math.round(s.caloriesBurned)}</Text>
              </View>
            ))}
            {sessions.length === 0 && (
              <Text style={[styles.empty, { color: C.textSecondary }]}>No sessions yet. Start training!</Text>
            )}
          </>
        )}

        {activeTab === 1 && (
          <>
            <Text style={[styles.sectionTitle, { color: C.text }]}>{t.personalRecords}</Text>
            {personalRecords.length === 0 && (
              <Text style={[styles.empty, { color: C.textSecondary }]}>Complete workouts to set PRs!</Text>
            )}
            {personalRecords.map(pr => {
              const ex = EXERCISES.find(e => e.id === pr.exerciseId);
              if (!ex) return null;
              return (
                <View key={pr.exerciseId} style={[styles.prRow, { backgroundColor: C.card, borderColor: C.border }]}>
                  <Text style={styles.prIcon}>{ex.icon}</Text>
                  <View style={styles.prInfo}>
                    <Text style={[styles.prName, { color: C.text }]}>{ex.name}</Text>
                    <Text style={[styles.prDate, { color: C.textSecondary }]}>{new Date(pr.date).toLocaleDateString()}</Text>
                  </View>
                  <View style={[styles.prBadge, { backgroundColor: C.primary + '22' }]}>
                    <Text style={[styles.prValue, { color: C.primary }]}>{pr.maxReps} reps</Text>
                  </View>
                </View>
              );
            })}
          </>
        )}

        {activeTab === 2 && (
          <>
            <View style={[styles.achieveHeader, { backgroundColor: C.card, borderColor: C.border }]}>
              <Text style={styles.achieveEmoji}>🏆</Text>
              <Text style={[styles.achieveCount, { color: C.text }]}>{unlockedCount} / {achievements.length}</Text>
              <Text style={[styles.achieveSub, { color: C.textSecondary }]}>Achievements unlocked</Text>
            </View>
            {achievements.map(a => (
              <View key={a.id} style={[styles.achieveRow, { backgroundColor: C.card, borderColor: a.unlocked ? C.gold : C.border, opacity: a.unlocked ? 1 : 0.5 }]}>
                <Text style={styles.achieveIcon}>{a.icon}</Text>
                <View style={styles.achieveInfo}>
                  <Text style={[styles.achieveTitle, { color: C.text }]}>{a.title}</Text>
                  <Text style={[styles.achieveDesc, { color: C.textSecondary }]}>{a.description}</Text>
                  <View style={[styles.achieveBarTrack, { backgroundColor: C.border }]}>
                    <View style={[styles.achieveBar, { width: `${Math.min(a.progress / a.requirement, 1) * 100}%`, backgroundColor: a.unlocked ? C.gold : C.primary }]} />
                  </View>
                </View>
                {a.unlocked && <Text style={styles.achieveDone}>✅</Text>}
              </View>
            ))}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  title: { fontSize: 28, fontWeight: '900', paddingHorizontal: 20, paddingTop: 8, marginBottom: 12 },
  tabs: { flexDirection: 'row', marginHorizontal: 20, borderRadius: 12, padding: 4, marginBottom: 16 },
  tab: { flex: 1, paddingVertical: 10, alignItems: 'center' },
  tabText: { fontSize: 13, fontWeight: '700' },
  scroll: { paddingHorizontal: 20, paddingBottom: 40 },
  statsRow: { flexDirection: 'row', gap: 0 },
  card: { borderRadius: 20, padding: 20, borderWidth: 1, marginTop: 16, marginBottom: 8 },
  cardTitle: { fontSize: 16, fontWeight: '800', marginBottom: 4 },
  cardSub: { fontSize: 12, marginBottom: 16 },
  barChart: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  barCol: { alignItems: 'center', flex: 1 },
  barTrack: { width: 20, justifyContent: 'flex-end', borderRadius: 10 },
  bar: { width: 20, borderRadius: 10, minHeight: 4 },
  barLabel: { fontSize: 11, marginTop: 6 },
  sectionTitle: { fontSize: 18, fontWeight: '800', marginTop: 20, marginBottom: 12 },
  sessionRow: { flexDirection: 'row', alignItems: 'center', borderRadius: 14, padding: 14, borderWidth: 1, marginBottom: 8 },
  sessionEmoji: { fontSize: 22, marginRight: 12 },
  sessionInfo: { flex: 1 },
  sessionDate: { fontSize: 14, fontWeight: '700' },
  sessionMeta: { fontSize: 12, marginTop: 2 },
  sessionCal: { fontSize: 13, fontWeight: '700' },
  empty: { textAlign: 'center', marginTop: 40, fontSize: 15 },
  prRow: { flexDirection: 'row', alignItems: 'center', borderRadius: 14, padding: 14, borderWidth: 1, marginBottom: 8 },
  prIcon: { fontSize: 26, marginRight: 12 },
  prInfo: { flex: 1 },
  prName: { fontSize: 15, fontWeight: '700' },
  prDate: { fontSize: 12, marginTop: 2 },
  prBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  prValue: { fontSize: 14, fontWeight: '800' },
  achieveHeader: { alignItems: 'center', padding: 24, borderRadius: 20, borderWidth: 1, marginBottom: 16 },
  achieveEmoji: { fontSize: 40, marginBottom: 8 },
  achieveCount: { fontSize: 28, fontWeight: '900' },
  achieveSub: { fontSize: 13, marginTop: 4 },
  achieveRow: { flexDirection: 'row', alignItems: 'center', borderRadius: 14, padding: 14, borderWidth: 1.5, marginBottom: 8 },
  achieveIcon: { fontSize: 28, marginRight: 12 },
  achieveInfo: { flex: 1 },
  achieveTitle: { fontSize: 14, fontWeight: '700' },
  achieveDesc: { fontSize: 12, marginTop: 2, marginBottom: 8 },
  achieveBarTrack: { height: 4, borderRadius: 2, overflow: 'hidden' },
  achieveBar: { height: 4, borderRadius: 2 },
  achieveDone: { fontSize: 18, marginLeft: 8 },
});
