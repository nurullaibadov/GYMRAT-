import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { useTranslation } from '../../hooks/useTranslation';
import { getWorkoutById } from '../../constants/workouts';
import { getExerciseById } from '../../constants/exercises';
import { ExerciseCard } from '../../components/workout/ExerciseCard';
import { GradientButton } from '../../components/common/GradientButton';

export const WorkoutDetailScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const C = useTheme();
  const { lang } = useTranslation();
  const { workoutId } = route.params;
  const workout = getWorkoutById(workoutId);

  if (!workout) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: C.background }]}>
        <Text style={[styles.notFound, { color: C.text }]}>Workout not found</Text>
      </SafeAreaView>
    );
  }

  const name = lang === 'ru' ? workout.nameRu : workout.name;
  const desc = lang === 'ru' ? workout.descriptionRu : workout.description;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: C.background }]}>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Hero */}
        <LinearGradient colors={[workout.color + 'DD', workout.color + '44']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.hero}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.heroIcon}>{workout.icon}</Text>
          <Text style={styles.heroName}>{name}</Text>
          <Text style={styles.heroDesc}>{desc}</Text>
          <View style={styles.heroBadges}>
            <View style={styles.badge}><Text style={styles.badgeText}>{workout.level.toUpperCase()}</Text></View>
            <View style={styles.badge}><Text style={styles.badgeText}>{workout.category}</Text></View>
            <View style={styles.badge}><Text style={styles.badgeText}>{workout.durationWeeks}W</Text></View>
          </View>
        </LinearGradient>

        {/* Stats */}
        <View style={styles.statsRow}>
          {[
            { icon: '⏱️', val: `${workout.estimatedMinutes}`, label: 'min/session' },
            { icon: '📅', val: `${workout.daysPerWeek}`, label: 'days/week' },
            { icon: '🏋️', val: `${workout.exercises.length}`, label: 'exercises' },
            { icon: '📆', val: `${workout.durationWeeks}`, label: 'weeks' },
          ].map(s => (
            <View key={s.label} style={[styles.statBox, { backgroundColor: C.card, borderColor: C.border }]}>
              <Text style={styles.statIcon}>{s.icon}</Text>
              <Text style={[styles.statVal, { color: C.text }]}>{s.val}</Text>
              <Text style={[styles.statLabel, { color: C.textSecondary }]}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Exercises */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: C.text }]}>Exercises</Text>
          {workout.exercises.map((we, i) => {
            const ex = getExerciseById(we.exerciseId);
            if (!ex) return null;
            return (
              <ExerciseCard
                key={we.exerciseId + i}
                exercise={ex}
                showSets
                sets={we.sets}
                reps={we.reps}
                rest={we.rest}
                onPress={() => navigation.navigate('ExerciseDetail', { exerciseId: ex.id })}
              />
            );
          })}
        </View>
      </ScrollView>

      {/* Start Button */}
      <View style={[styles.footer, { backgroundColor: C.background, borderTopColor: C.border }]}>
        <GradientButton
          title="🚀 Start Workout"
          onPress={() => navigation.navigate('ActiveWorkout', { workoutId })}
          size="lg"
          style={styles.startBtn}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { paddingBottom: 100 },
  notFound: { fontSize: 16, textAlign: 'center', marginTop: 40 },
  hero: { padding: 24, paddingTop: 16 },
  backBtn: { marginBottom: 16 },
  backText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  heroIcon: { fontSize: 52, marginBottom: 12 },
  heroName: { color: '#fff', fontSize: 26, fontWeight: '900', marginBottom: 8 },
  heroDesc: { color: 'rgba(255,255,255,0.8)', fontSize: 14, lineHeight: 22, marginBottom: 16 },
  heroBadges: { flexDirection: 'row', gap: 8 },
  badge: { backgroundColor: 'rgba(0,0,0,0.25)', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20 },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  statsRow: { flexDirection: 'row', paddingHorizontal: 16, paddingTop: 16, gap: 8 },
  statBox: { flex: 1, alignItems: 'center', padding: 12, borderRadius: 14, borderWidth: 1 },
  statIcon: { fontSize: 18, marginBottom: 4 },
  statVal: { fontSize: 18, fontWeight: '900' },
  statLabel: { fontSize: 10, marginTop: 2 },
  section: { paddingHorizontal: 16, marginTop: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '800', marginBottom: 12 },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, borderTopWidth: 1 },
  startBtn: { width: '100%' },
});
