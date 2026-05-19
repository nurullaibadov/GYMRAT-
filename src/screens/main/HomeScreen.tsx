import React, { useRef, useEffect } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  Animated, Dimensions, StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { useUserStore } from '../../store/useUserStore';
import { useWorkoutStore } from '../../store/useWorkoutStore';
import { useTranslation } from '../../hooks/useTranslation';
import { MOTIVATIONAL_QUOTES } from '../../constants/achievements';
import { WORKOUT_PLANS } from '../../constants/workouts';
import { WorkoutCard } from '../../components/workout/WorkoutCard';
import { StatCard } from '../../components/common/StatCard';
import { ProgressRing } from '../../components/common/ProgressRing';

const { width } = Dimensions.get('window');

const getGreeting = (t: any) => {
  const h = new Date().getHours();
  if (h < 12) return t.goodMorning;
  if (h < 18) return t.goodAfternoon;
  return t.goodEvening;
};

export const HomeScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const C = useTheme();
  const { user } = useUserStore();
  const { sessions, getWeeklyStats } = useWorkoutStore();
  const { t, lang } = useTranslation();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  const todayQuote = MOTIVATIONAL_QUOTES[new Date().getDay() % MOTIVATIONAL_QUOTES.length];
  const weeklyStats = getWeeklyStats();
  const weeklyGoal = user?.level === 'beginner' ? 3 : user?.level === 'intermediate' ? 4 : 5;
  const weekProgress = Math.min(weeklyStats.workouts / weeklyGoal, 1);
  const todayDone = sessions.some(s => s.date === new Date().toDateString());
  const suggestedPlan = WORKOUT_PLANS.find(w => w.level === (user?.level || 'beginner'));

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, useNativeDriver: true, tension: 60 }),
    ]).start();
  }, []);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: C.background }]}>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Header */}
        <Animated.View style={[styles.header, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          <LinearGradient colors={C.gradientPrimary as [string, string]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.headerGrad}>
            <View style={styles.headerTop}>
              <View>
                <Text style={styles.greeting}>{getGreeting(t)} 👋</Text>
                <Text style={styles.userName}>{user?.name || 'Athlete'}</Text>
              </View>
              <TouchableOpacity style={styles.streakBadge} onPress={() => navigation.navigate('Profile')}>
                <Text style={styles.streakFire}>🔥</Text>
                <Text style={styles.streakNum}>{user?.streak || 0}</Text>
                <Text style={styles.streakLabel}>{t.streak}</Text>
              </TouchableOpacity>
            </View>
            {/* Quote */}
            <View style={styles.quoteWrap}>
              <Text style={styles.quote}>"{todayQuote.quote}"</Text>
              <Text style={styles.quoteAuthor}>— {todayQuote.author}</Text>
            </View>
          </LinearGradient>
        </Animated.View>

        {/* Weekly Progress */}
        <Animated.View style={[styles.section, { opacity: fadeAnim }]}>
          <View style={[styles.weeklyCard, { backgroundColor: C.card, borderColor: C.border }]}>
            <View style={styles.weeklyLeft}>
              <Text style={[styles.sectionTitle, { color: C.text }]}>{t.weeklyGoal}</Text>
              <Text style={[styles.weeklySubtitle, { color: C.textSecondary }]}>
                {weeklyStats.workouts} / {weeklyGoal} workouts
              </Text>
              <Text style={[styles.weeklyCalories, { color: C.primary }]}>
                🔥 {Math.round(weeklyStats.calories)} kcal burned
              </Text>
              <Text style={[styles.weeklyMins, { color: C.textSecondary }]}>
                ⏱ {weeklyStats.minutes} min total
              </Text>
            </View>
            <ProgressRing
              progress={weekProgress}
              size={90}
              strokeWidth={9}
              color={C.primary}
              label={`${Math.round(weekProgress * 100)}%`}
              sublabel="done"
            />
          </View>
        </Animated.View>

        {/* Quick Stats */}
        <Animated.View style={[styles.statsRow, { opacity: fadeAnim }]}>
          <StatCard icon="🏋️" title="Workouts" value={String(user?.totalWorkouts || 0)} color={C.primary} delay={100} />
          <StatCard icon="🔥" title="Calories" value={`${Math.round((user?.totalCalories || 0) / 1000)}k`} color={C.secondary} delay={200} />
          <StatCard icon="⏱️" title="Minutes" value={String(user?.totalMinutes || 0)} color={C.accent} delay={300} />
        </Animated.View>

        {/* Today's Workout */}
        <Animated.View style={[styles.section, { opacity: fadeAnim }]}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: C.text }]}>{t.todayWorkout}</Text>
            {todayDone && <Text style={styles.doneBadge}>✅ Done</Text>}
          </View>
          {suggestedPlan ? (
            <WorkoutCard
              workout={suggestedPlan}
              onPress={() => navigation.navigate('WorkoutDetail', { workoutId: suggestedPlan.id })}
            />
          ) : (
            <View style={[styles.restCard, { backgroundColor: C.card, borderColor: C.border }]}>
              <Text style={styles.restEmoji}>😴</Text>
              <Text style={[styles.restText, { color: C.text }]}>{t.restDay}</Text>
            </View>
          )}
        </Animated.View>

        {/* Tools Section */}
        <Animated.View style={[styles.section, { opacity: fadeAnim }]}>
          <Text style={[styles.sectionTitle, { color: C.text }]}>Quick Tools</Text>
          <View style={styles.toolsRow}>
            {[
              { icon: '🔢', label: 'Rep Counter', screen: 'Counter' },
              { icon: '⏱️', label: 'Timer', screen: 'Timer' },
            ].map(tool => (
              <TouchableOpacity
                key={tool.screen}
                style={[styles.toolCard, { backgroundColor: C.card, borderColor: C.border }]}
                onPress={() => navigation.navigate(tool.screen)}
              >
                <Text style={styles.toolIcon}>{tool.icon}</Text>
                <Text style={[styles.toolLabel, { color: C.text }]}>{tool.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { paddingBottom: 30 },
  header: { marginBottom: 20 },
  headerGrad: { padding: 24, paddingTop: 16 },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  greeting: { color: 'rgba(255,255,255,0.8)', fontSize: 14 },
  userName: { color: '#fff', fontSize: 26, fontWeight: '800', marginTop: 2 },
  streakBadge: { alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 14, paddingHorizontal: 14, paddingVertical: 10 },
  streakFire: { fontSize: 22 },
  streakNum: { color: '#fff', fontSize: 22, fontWeight: '900' },
  streakLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 10, marginTop: 2 },
  quoteWrap: { backgroundColor: 'rgba(0,0,0,0.15)', borderRadius: 12, padding: 14 },
  quote: { color: '#fff', fontSize: 13, fontStyle: 'italic', lineHeight: 20 },
  quoteAuthor: { color: 'rgba(255,255,255,0.6)', fontSize: 11, marginTop: 6, textAlign: 'right' },
  section: { paddingHorizontal: 20, marginBottom: 20 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 18, fontWeight: '800' },
  weeklyCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderRadius: 20, padding: 20, borderWidth: 1 },
  weeklyLeft: { flex: 1 },
  weeklySubtitle: { fontSize: 13, marginTop: 4, marginBottom: 10 },
  weeklyCalories: { fontSize: 14, fontWeight: '700', marginBottom: 4 },
  weeklyMins: { fontSize: 13 },
  statsRow: { flexDirection: 'row', paddingHorizontal: 16, marginBottom: 20, gap: 0 },
  doneBadge: { fontSize: 12, color: '#43E97B', fontWeight: '700' },
  restCard: { alignItems: 'center', padding: 32, borderRadius: 20, borderWidth: 1 },
  restEmoji: { fontSize: 40, marginBottom: 10 },
  restText: { fontSize: 16, fontWeight: '600' },
  toolsRow: { flexDirection: 'row', gap: 12 },
  toolCard: { flex: 1, alignItems: 'center', padding: 20, borderRadius: 16, borderWidth: 1 },
  toolIcon: { fontSize: 30, marginBottom: 8 },
  toolLabel: { fontSize: 13, fontWeight: '600' },
});
