import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, StatusBar, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useUserStore } from '../../store/useUserStore';
import { SkillLevel, FitnessGoal } from '../../types';

const { width } = Dimensions.get('window');

const LEVELS = [
  { id: 'beginner' as SkillLevel, icon: '🟢', title: 'Beginner', titleRu: 'Начинающий', desc: 'Just starting out. Build your foundation.', gradient: ['#43E97B', '#38F9D7'] as [string, string] },
  { id: 'intermediate' as SkillLevel, icon: '🔵', title: 'Intermediate', titleRu: 'Средний', desc: 'Some experience. Ready to level up.', gradient: ['#6C63FF', '#4F46E5'] as [string, string] },
  { id: 'pro' as SkillLevel, icon: '🔴', title: 'Pro', titleRu: 'Профи', desc: 'Experienced athlete. Push your limits.', gradient: ['#FFD700', '#FF8C42'] as [string, string] },
];

const GOALS = [
  { id: 'build_muscle' as FitnessGoal, icon: '💪', title: 'Build Muscle', desc: 'Grow strength & size with progressive training' },
  { id: 'lose_weight' as FitnessGoal, icon: '🔥', title: 'Lose Weight', desc: 'Burn fat while maintaining lean muscle' },
  { id: 'improve_endurance' as FitnessGoal, icon: '⚡', title: 'Improve Endurance', desc: 'Build stamina for longer, harder workouts' },
  { id: 'get_stronger' as FitnessGoal, icon: '🏋️', title: 'Get Stronger', desc: 'Max out your strength with power training' },
  { id: 'stay_active' as FitnessGoal, icon: '🚀', title: 'Stay Active', desc: 'Maintain a healthy, consistent routine' },
];

export const LevelSelectScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { setLevel, setGoal, setUser } = useUserStore();
  const [step, setStep] = useState<'level' | 'goal'>('level');
  const [selectedLevel, setSelectedLevel] = useState<SkillLevel>('beginner');
  const [selectedGoal, setSelectedGoal] = useState<FitnessGoal>('build_muscle');

  const handleContinue = () => {
    if (step === 'level') { setStep('goal'); return; }
    setLevel(selectedLevel);
    setGoal(selectedGoal);
    setUser({
      id: 'user_' + Date.now(),
      name: 'Athlete',
      email: '',
      height: 175, weight: 75, age: 25,
      level: selectedLevel,
      goal: selectedGoal,
      joinDate: new Date().toISOString(),
      streak: 0, longestStreak: 0,
      totalWorkouts: 0, totalMinutes: 0, totalCalories: 0,
      language: 'en', theme: 'dark',
      notifications: { workoutReminder: true, waterReminder: true, motivational: true, achievements: true, streakReminder: true, workoutReminderTime: '08:00' },
    });
    navigation.replace('Main');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={['#0A0A0F', '#12121A']} style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.step}>{step === 'level' ? 'Step 1 of 2' : 'Step 2 of 2'}</Text>
          <Text style={styles.title}>{step === 'level' ? 'Choose Your Level' : 'What is your goal?'}</Text>
          <Text style={styles.subtitle}>
            {step === 'level' ? 'Pick the level that matches your current fitness.' : 'We will personalize your plan around this.'}
          </Text>
        </View>

        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          {step === 'level' ? (
            LEVELS.map(lv => (
              <TouchableOpacity key={lv.id} onPress={() => setSelectedLevel(lv.id)} style={[styles.card, selectedLevel === lv.id && styles.cardSelected]}>
                <LinearGradient colors={selectedLevel === lv.id ? lv.gradient : ['#1A1A28', '#12121A']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.cardInner}>
                  <Text style={styles.cardIcon}>{lv.icon}</Text>
                  <View style={styles.cardText}>
                    <Text style={styles.cardTitle}>{lv.title}</Text>
                    <Text style={styles.cardDesc}>{lv.desc}</Text>
                  </View>
                  {selectedLevel === lv.id && <Text style={styles.check}>✓</Text>}
                </LinearGradient>
              </TouchableOpacity>
            ))
          ) : (
            GOALS.map(g => (
              <TouchableOpacity key={g.id} onPress={() => setSelectedGoal(g.id)} style={[styles.card, selectedGoal === g.id && styles.cardSelected]}>
                <LinearGradient colors={selectedGoal === g.id ? ['#6C63FF', '#4F46E5'] : ['#1A1A28', '#12121A']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.cardInner}>
                  <Text style={styles.cardIcon}>{g.icon}</Text>
                  <View style={styles.cardText}>
                    <Text style={styles.cardTitle}>{g.title}</Text>
                    <Text style={styles.cardDesc}>{g.desc}</Text>
                  </View>
                  {selectedGoal === g.id && <Text style={styles.check}>✓</Text>}
                </LinearGradient>
              </TouchableOpacity>
            ))
          )}
        </ScrollView>

        <TouchableOpacity style={styles.btn} onPress={handleContinue}>
          <LinearGradient colors={['#6C63FF', '#4F46E5']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.btnGrad}>
            <Text style={styles.btnText}>{step === 'level' ? 'Continue →' : "Let's Train! 🚀"}</Text>
          </LinearGradient>
        </TouchableOpacity>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0A0A0F' },
  container: { flex: 1 },
  header: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 24 },
  step: { color: '#6C63FF', fontSize: 12, fontWeight: '700', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 8 },
  title: { color: '#fff', fontSize: 30, fontWeight: '900', marginBottom: 8 },
  subtitle: { color: 'rgba(255,255,255,0.6)', fontSize: 14, lineHeight: 22 },
  scroll: { paddingHorizontal: 24, paddingBottom: 20 },
  card: { marginBottom: 12, borderRadius: 20, overflow: 'hidden', borderWidth: 1.5, borderColor: 'transparent' },
  cardSelected: { borderColor: '#6C63FF' },
  cardInner: { flexDirection: 'row', alignItems: 'center', padding: 20 },
  cardIcon: { fontSize: 32, marginRight: 16 },
  cardText: { flex: 1 },
  cardTitle: { color: '#fff', fontSize: 18, fontWeight: '800', marginBottom: 4 },
  cardDesc: { color: 'rgba(255,255,255,0.7)', fontSize: 13, lineHeight: 18 },
  check: { color: '#fff', fontSize: 20, fontWeight: '900' },
  btn: { margin: 24, borderRadius: 18, overflow: 'hidden' },
  btnGrad: { paddingVertical: 18, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 17, fontWeight: '900' },
});
