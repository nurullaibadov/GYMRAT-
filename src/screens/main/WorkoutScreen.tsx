import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../hooks/useTheme';
import { useUserStore } from '../../store/useUserStore';
import { useTranslation } from '../../hooks/useTranslation';
import { WORKOUT_PLANS } from '../../constants/workouts';
import { EXERCISES } from '../../constants/exercises';
import { WorkoutCard } from '../../components/workout/WorkoutCard';
import { ExerciseCard } from '../../components/workout/ExerciseCard';
import { SkillLevel } from '../../types';

const LEVELS: SkillLevel[] = ['beginner', 'intermediate', 'pro'];
const TABS = ['Plans', 'Exercises'];

export const WorkoutScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const C = useTheme();
  const { user } = useUserStore();
  const { t, lang } = useTranslation();
  const [activeTab, setActiveTab] = useState(0);
  const [activeLevel, setActiveLevel] = useState<SkillLevel>(user?.level || 'beginner');
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredPlans = WORKOUT_PLANS.filter(w => w.level === activeLevel);
  const categories = ['all', 'push', 'pull', 'legs', 'core', 'cardio'];
  const filteredExercises = activeCategory === 'all'
    ? EXERCISES
    : EXERCISES.filter(e => e.category === activeCategory);

  const levelColors: Record<SkillLevel, string> = {
    beginner: C.accent,
    intermediate: C.primary,
    pro: C.gold,
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: C.background }]}>
      <StatusBar barStyle="light-content" />
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.title, { color: C.text }]}>{t.workout}</Text>
        <TouchableOpacity
          style={[styles.counterBtn, { backgroundColor: C.primary + '22', borderColor: C.primary }]}
          onPress={() => navigation.navigate('Counter')}
        >
          <Text style={[styles.counterBtnText, { color: C.primary }]}>🔢 Tools</Text>
        </TouchableOpacity>
      </View>

      {/* Tab switcher */}
      <View style={[styles.tabs, { backgroundColor: C.backgroundSecondary }]}>
        {TABS.map((tab, i) => (
          <TouchableOpacity
            key={tab} style={[styles.tab, activeTab === i && { backgroundColor: C.primary, borderRadius: 10 }]}
            onPress={() => setActiveTab(i)}
          >
            <Text style={[styles.tabText, { color: activeTab === i ? '#fff' : C.textSecondary }]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {activeTab === 0 ? (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {/* Level filter */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.levelRow} contentContainerStyle={styles.levelContent}>
            {LEVELS.map(lv => (
              <TouchableOpacity
                key={lv}
                style={[styles.levelChip, { borderColor: levelColors[lv], backgroundColor: activeLevel === lv ? levelColors[lv] : 'transparent' }]}
                onPress={() => setActiveLevel(lv)}
              >
                <Text style={[styles.levelChipText, { color: activeLevel === lv ? '#fff' : levelColors[lv] }]}>
                  {lv === 'beginner' ? '🟢' : lv === 'intermediate' ? '🔵' : '🔴'} {lang === 'ru' ? (lv === 'beginner' ? 'Начинающий' : lv === 'intermediate' ? 'Средний' : 'Профи') : lv.charAt(0).toUpperCase() + lv.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Plans */}
          <View style={styles.plans}>
            {filteredPlans.map(plan => (
              <WorkoutCard
                key={plan.id}
                workout={plan}
                onPress={() => navigation.navigate('WorkoutDetail', { workoutId: plan.id })}
              />
            ))}
            {filteredPlans.length === 0 && (
              <Text style={[styles.empty, { color: C.textSecondary }]}>No plans available</Text>
            )}
          </View>
        </ScrollView>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {/* Category filter */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.levelRow} contentContainerStyle={styles.levelContent}>
            {categories.map(cat => (
              <TouchableOpacity
                key={cat}
                style={[styles.levelChip, { borderColor: C.primary, backgroundColor: activeCategory === cat ? C.primary : 'transparent' }]}
                onPress={() => setActiveCategory(cat)}
              >
                <Text style={[styles.levelChipText, { color: activeCategory === cat ? '#fff' : C.primary }]}>
                  {cat === 'all' ? '⚡ All' : cat.charAt(0).toUpperCase() + cat.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.plans}>
            {filteredExercises.map(ex => (
              <ExerciseCard
                key={ex.id}
                exercise={ex}
                onPress={() => navigation.navigate('ExerciseDetail', { exerciseId: ex.id })}
              />
            ))}
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 8, paddingBottom: 12 },
  title: { fontSize: 28, fontWeight: '900' },
  counterBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12, borderWidth: 1 },
  counterBtnText: { fontSize: 13, fontWeight: '700' },
  tabs: { flexDirection: 'row', marginHorizontal: 20, borderRadius: 12, padding: 4, marginBottom: 12 },
  tab: { flex: 1, paddingVertical: 10, alignItems: 'center' },
  tabText: { fontSize: 14, fontWeight: '700' },
  scroll: { paddingHorizontal: 20, paddingBottom: 30 },
  levelRow: { marginBottom: 16 },
  levelContent: { paddingRight: 16, gap: 8 },
  levelChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 1.5, marginRight: 8 },
  levelChipText: { fontSize: 13, fontWeight: '700' },
  plans: { gap: 0 },
  empty: { textAlign: 'center', marginTop: 40, fontSize: 15 },
});
