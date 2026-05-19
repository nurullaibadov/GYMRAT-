import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Vibration, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { useWorkoutStore } from '../../store/useWorkoutStore';
import { useUserStore } from '../../store/useUserStore';
import { getWorkoutById } from '../../constants/workouts';
import { getExerciseById } from '../../constants/exercises';
import { CountdownTimer, RepCounter } from '../../components/workout/TimerWidgets';
import { ProgressRing } from '../../components/common/ProgressRing';

export const ActiveWorkoutScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const C = useTheme();
  const { workoutId } = route.params;
  const workout = getWorkoutById(workoutId);
  const { startSession, endSession, logSet, addWorkoutStats } = useWorkoutStore();
  const { addWorkoutStats: userStats, incrementStreak } = useUserStore();

  const [started, setStarted] = useState(false);
  const [exIdx, setExIdx] = useState(0);
  const [setIdx, setSetIdx] = useState(0);
  const [isResting, setIsResting] = useState(false);
  const [repsThisSet, setRepsThisSet] = useState(0);
  const [completed, setCompleted] = useState(false);
  const startTime = useRef(Date.now());

  const exercises = workout?.exercises || [];
  const currentWE = exercises[exIdx];
  const currentEx = currentWE ? getExerciseById(currentWE.exerciseId) : null;
  const totalSteps = exercises.reduce((acc, e) => acc + e.sets, 0);
  const doneSteps = exercises.slice(0, exIdx).reduce((acc, e) => acc + e.sets, 0) + setIdx;
  const progress = totalSteps > 0 ? doneSteps / totalSteps : 0;

  useEffect(() => {
    if (!started) { startSession(workoutId); setStarted(true); }
  }, []);

  const handleSetDone = () => {
    if (!currentEx || !currentWE) return;
    logSet(currentEx.id, repsThisSet);
    Vibration.vibrate(200);
    const nextSet = setIdx + 1;
    if (nextSet < currentWE.sets) {
      setSetIdx(nextSet);
      setIsResting(true);
      setRepsThisSet(0);
    } else {
      const nextEx = exIdx + 1;
      if (nextEx < exercises.length) {
        setExIdx(nextEx);
        setSetIdx(0);
        setRepsThisSet(0);
        setIsResting(true);
      } else {
        finishWorkout();
      }
    }
  };

  const finishWorkout = () => {
    const session = endSession();
    const mins = Math.floor((Date.now() - startTime.current) / 60000);
    const cals = session?.caloriesBurned || 0;
    userStats(cals, mins);
    incrementStreak();
    setCompleted(true);
  };

  if (!workout || !currentEx) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: C.background }]}>
        <Text style={[styles.notFound, { color: C.text }]}>Workout not found</Text>
      </SafeAreaView>
    );
  }

  if (completed) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: C.background }]}>
        <LinearGradient colors={['#43E97B', '#38F9D7']} style={styles.completeScreen}>
          <Text style={styles.completeIcon}>🏆</Text>
          <Text style={styles.completeTitle}>Workout Complete!</Text>
          <Text style={styles.completeSub}>Incredible work. You crushed it!</Text>
          <TouchableOpacity style={styles.completeBtn} onPress={() => navigation.navigate('Main')}>
            <Text style={styles.completeBtnText}>Back to Home</Text>
          </TouchableOpacity>
        </LinearGradient>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: C.background }]}>
      <StatusBar barStyle="light-content" />
      {/* Header */}
      <LinearGradient colors={[currentEx.category === 'push' ? '#FF6584' : currentEx.category === 'pull' ? '#6C63FF' : '#43E97B', '#0A0A0F']} style={styles.topBar}>
        <TouchableOpacity onPress={() => Alert.alert('Quit?', 'Quit this workout?', [{ text: 'Cancel' }, { text: 'Quit', onPress: () => navigation.goBack() }])}>
          <Text style={styles.quitText}>✕ Quit</Text>
        </TouchableOpacity>
        <Text style={styles.workoutName}>{workout.name}</Text>
        <ProgressRing progress={progress} size={50} strokeWidth={5} color="#fff" label={`${exIdx + 1}/${exercises.length}`} />
      </LinearGradient>

      {/* Exercise Info */}
      <View style={styles.exInfo}>
        <Text style={styles.exIcon}>{currentEx.icon}</Text>
        <Text style={[styles.exName, { color: C.text }]}>{currentEx.name}</Text>
        <Text style={[styles.exSet, { color: C.textSecondary }]}>Set {setIdx + 1} of {currentWE.sets} · Target: {currentWE.reps}</Text>
      </View>

      {/* Main content */}
      {isResting ? (
        <View style={styles.restArea}>
          <Text style={[styles.restTitle, { color: C.textSecondary }]}>Rest Time</Text>
          <CountdownTimer
            initialSeconds={currentWE.rest}
            autoStart
            onComplete={() => setIsResting(false)}
            color={C.primary}
          />
          <TouchableOpacity style={[styles.skipRestBtn, { backgroundColor: C.primary }]} onPress={() => setIsResting(false)}>
            <Text style={styles.skipRestText}>Skip Rest →</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.repArea}>
          <RepCounter
            label={`Count your reps (target: ${currentWE.reps})`}
            color={C.primary}
            onCountChange={setRepsThisSet}
          />
          <TouchableOpacity style={[styles.doneBtn]} onPress={handleSetDone}>
            <LinearGradient colors={C.gradientPrimary as [string, string]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.doneBtnGrad}>
              <Text style={styles.doneBtnText}>✓ Set Done</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  notFound: { textAlign: 'center', marginTop: 40, fontSize: 16 },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingBottom: 24 },
  quitText: { color: 'rgba(255,255,255,0.7)', fontSize: 14, fontWeight: '600' },
  workoutName: { color: '#fff', fontSize: 15, fontWeight: '800' },
  exInfo: { alignItems: 'center', paddingVertical: 24 },
  exIcon: { fontSize: 56, marginBottom: 12 },
  exName: { fontSize: 26, fontWeight: '900', marginBottom: 8 },
  exSet: { fontSize: 15 },
  restArea: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  restTitle: { fontSize: 18, fontWeight: '700', marginBottom: 20 },
  skipRestBtn: { marginTop: 20, paddingHorizontal: 32, paddingVertical: 14, borderRadius: 16 },
  skipRestText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  repArea: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  doneBtn: { width: '100%', borderRadius: 18, overflow: 'hidden', marginTop: 24 },
  doneBtnGrad: { paddingVertical: 18, alignItems: 'center' },
  doneBtnText: { color: '#fff', fontSize: 18, fontWeight: '900' },
  completeScreen: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 },
  completeIcon: { fontSize: 80, marginBottom: 20 },
  completeTitle: { color: '#fff', fontSize: 32, fontWeight: '900', marginBottom: 12 },
  completeSub: { color: 'rgba(255,255,255,0.85)', fontSize: 16, marginBottom: 40 },
  completeBtn: { backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: 16, paddingHorizontal: 40, paddingVertical: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.4)' },
  completeBtnText: { color: '#fff', fontSize: 16, fontWeight: '800' },
});
