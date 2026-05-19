import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { useTranslation } from '../../hooks/useTranslation';
import { getExerciseById } from '../../constants/exercises';

const DIFF_COLORS: Record<string, string> = { easy: '#43E97B', medium: '#FFD700', hard: '#FF6584', extreme: '#9B59B6' };
const CAT_COLORS: Record<string, string> = { push: '#FF6584', pull: '#6C63FF', legs: '#43E97B', core: '#FFD700', cardio: '#00D4FF', flexibility: '#FF8C42' };

export const ExerciseDetailScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const C = useTheme();
  const { lang } = useTranslation();
  const { exerciseId } = route.params;
  const ex = getExerciseById(exerciseId);

  if (!ex) return (
    <SafeAreaView style={[styles.safe, { backgroundColor: C.background }]}>
      <Text style={[{ color: C.text, textAlign: 'center', marginTop: 40 }]}>Exercise not found</Text>
    </SafeAreaView>
  );

  const name = lang === 'ru' ? ex.nameRu : ex.name;
  const desc = lang === 'ru' ? ex.descriptionRu : ex.description;
  const instructions = lang === 'ru' ? ex.instructionsRu : ex.instructions;
  const tips = lang === 'ru' ? ex.tipsRu : ex.tips;
  const catColor = CAT_COLORS[ex.category] || C.primary;
  const diffColor = DIFF_COLORS[ex.difficulty];

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: C.background }]}>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Hero */}
        <LinearGradient colors={[catColor + 'CC', catColor + '22']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.hero}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.heroIcon}>{ex.icon}</Text>
          <Text style={styles.heroName}>{name}</Text>
          <View style={styles.badges}>
            <View style={[styles.badge, { backgroundColor: diffColor + '33', borderColor: diffColor }]}>
              <Text style={[styles.badgeText, { color: diffColor }]}>{ex.difficulty}</Text>
            </View>
            <View style={[styles.badge, { backgroundColor: 'rgba(255,255,255,0.15)', borderColor: 'rgba(255,255,255,0.3)' }]}>
              <Text style={[styles.badgeText, { color: '#fff' }]}>{ex.category}</Text>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.body}>
          {/* Stats */}
          <View style={styles.statsRow}>
            {[
              { icon: '🔄', label: 'Reps', val: ex.reps || `${ex.duration}s` },
              { icon: '📦', label: 'Sets', val: String(ex.sets || '—') },
              { icon: '⏸️', label: 'Rest', val: `${ex.restTime}s` },
              { icon: '🔥', label: 'Cal/Rep', val: String(ex.caloriesPerRep) },
            ].map(s => (
              <View key={s.label} style={[styles.statBox, { backgroundColor: C.card, borderColor: C.border }]}>
                <Text style={styles.statIcon}>{s.icon}</Text>
                <Text style={[styles.statVal, { color: C.text }]}>{s.val}</Text>
                <Text style={[styles.statLabel, { color: C.textSecondary }]}>{s.label}</Text>
              </View>
            ))}
          </View>

          {/* Muscles */}
          <View style={[styles.section, { backgroundColor: C.card, borderColor: C.border }]}>
            <Text style={[styles.sectionTitle, { color: C.text }]}>💪 Target Muscles</Text>
            <View style={styles.musclesWrap}>
              {ex.muscles.map(m => (
                <View key={m} style={[styles.muscleChip, { backgroundColor: catColor + '22' }]}>
                  <Text style={[styles.muscleChipText, { color: catColor }]}>{m.replace('_', ' ')}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Description */}
          <View style={[styles.section, { backgroundColor: C.card, borderColor: C.border }]}>
            <Text style={[styles.sectionTitle, { color: C.text }]}>📖 About</Text>
            <Text style={[styles.desc, { color: C.textSecondary }]}>{desc}</Text>
          </View>

          {/* Instructions */}
          <View style={[styles.section, { backgroundColor: C.card, borderColor: C.border }]}>
            <Text style={[styles.sectionTitle, { color: C.text }]}>📋 Instructions</Text>
            {instructions.map((step, i) => (
              <View key={i} style={styles.stepRow}>
                <View style={[styles.stepNum, { backgroundColor: catColor }]}>
                  <Text style={styles.stepNumText}>{i + 1}</Text>
                </View>
                <Text style={[styles.stepText, { color: C.textSecondary }]}>{step}</Text>
              </View>
            ))}
          </View>

          {/* Tips */}
          <View style={[styles.section, { backgroundColor: C.card, borderColor: C.border }]}>
            <Text style={[styles.sectionTitle, { color: C.text }]}>💡 Pro Tips</Text>
            {tips.map((tip, i) => (
              <View key={i} style={styles.tipRow}>
                <Text style={[styles.tipBullet, { color: C.gold }]}>★</Text>
                <Text style={[styles.tipText, { color: C.textSecondary }]}>{tip}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { paddingBottom: 40 },
  hero: { padding: 24, paddingTop: 16, paddingBottom: 30 },
  backBtn: { marginBottom: 16 },
  backText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  heroIcon: { fontSize: 60, marginBottom: 12 },
  heroName: { color: '#fff', fontSize: 28, fontWeight: '900', marginBottom: 14 },
  badges: { flexDirection: 'row', gap: 8 },
  badge: { paddingHorizontal: 14, paddingVertical: 5, borderRadius: 20, borderWidth: 1 },
  badgeText: { fontSize: 12, fontWeight: '700', textTransform: 'capitalize' },
  body: { paddingHorizontal: 16, marginTop: -10 },
  statsRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  statBox: { flex: 1, alignItems: 'center', padding: 12, borderRadius: 14, borderWidth: 1 },
  statIcon: { fontSize: 16, marginBottom: 4 },
  statVal: { fontSize: 16, fontWeight: '900' },
  statLabel: { fontSize: 10, marginTop: 2 },
  section: { borderRadius: 18, padding: 18, borderWidth: 1, marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '800', marginBottom: 12 },
  musclesWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  muscleChip: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20 },
  muscleChipText: { fontSize: 13, fontWeight: '700', textTransform: 'capitalize' },
  desc: { fontSize: 14, lineHeight: 22 },
  stepRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 },
  stepNum: { width: 26, height: 26, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  stepNumText: { color: '#fff', fontSize: 13, fontWeight: '900' },
  stepText: { flex: 1, fontSize: 14, lineHeight: 20 },
  tipRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8 },
  tipBullet: { fontSize: 14, marginRight: 10, marginTop: 2 },
  tipText: { flex: 1, fontSize: 14, lineHeight: 20 },
});
