import React, { useRef } from 'react';
import { View, Text, ScrollView, StyleSheet, Dimensions, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { useUserStore } from '../../store/useUserStore';

const { width, height } = Dimensions.get('window');

const SLIDES = [
  {
    icon: '🦾',
    title: 'Train Like a Machine',
    subtitle: 'Build raw strength & discipline using only your bodyweight. No gym needed.',
    gradient: ['#6C63FF', '#4F46E5'] as [string, string],
  },
  {
    icon: '🔥',
    title: 'Progressive Overload',
    subtitle: 'Smart workout plans that adapt to your level — Beginner, Intermediate, or Pro.',
    gradient: ['#FF6584', '#FF8C42'] as [string, string],
  },
  {
    icon: '📊',
    title: 'Track Everything',
    subtitle: 'Monitor reps, sets, streaks, calories, and watch yourself transform.',
    gradient: ['#43E97B', '#38F9D7'] as [string, string],
  },
  {
    icon: '🥗',
    title: 'Fuel Your Body',
    subtitle: 'Log meals, track macros, and stay hydrated for maximum performance.',
    gradient: ['#FFD700', '#FF8C42'] as [string, string],
  },
];

export const OnboardingScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { setOnboarded } = useUserStore();
  const scrollRef = useRef<ScrollView>(null);
  const [currentIndex, setCurrentIndex] = React.useState(0);

  const handleNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      scrollRef.current?.scrollTo({ x: (currentIndex + 1) * width, animated: true });
      setCurrentIndex(currentIndex + 1);
    } else {
      setOnboarded(true);
      navigation.replace('LevelSelect');
    }
  };

  const handleSkip = () => {
    setOnboarded(true);
    navigation.replace('LevelSelect');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" />
      <TouchableOpacity style={styles.skip} onPress={handleSkip}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      <ScrollView
        ref={scrollRef}
        horizontal pagingEnabled scrollEnabled={false}
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={e => setCurrentIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
      >
        {SLIDES.map((slide, i) => (
          <LinearGradient key={i} colors={slide.gradient} style={styles.slide}>
            <Text style={styles.slideIcon}>{slide.icon}</Text>
            <Text style={styles.slideTitle}>{slide.title}</Text>
            <Text style={styles.slideSubtitle}>{slide.subtitle}</Text>
          </LinearGradient>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.dots}>
          {SLIDES.map((_, i) => (
            <View key={i} style={[styles.dot, { backgroundColor: i === currentIndex ? '#fff' : 'rgba(255,255,255,0.4)', width: i === currentIndex ? 24 : 8 }]} />
          ))}
        </View>
        <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
          <Text style={styles.nextBtnText}>{currentIndex === SLIDES.length - 1 ? "Let's Go 🚀" : 'Next →'}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0A0A0F' },
  skip: { position: 'absolute', top: 56, right: 24, zIndex: 10 },
  skipText: { color: 'rgba(255,255,255,0.6)', fontSize: 14, fontWeight: '600' },
  slide: { width, height: height * 0.8, alignItems: 'center', justifyContent: 'center', padding: 40 },
  slideIcon: { fontSize: 90, marginBottom: 32 },
  slideTitle: { color: '#fff', fontSize: 32, fontWeight: '900', textAlign: 'center', marginBottom: 16, lineHeight: 40 },
  slideSubtitle: { color: 'rgba(255,255,255,0.8)', fontSize: 16, textAlign: 'center', lineHeight: 26 },
  footer: { position: 'absolute', bottom: 50, left: 0, right: 0, alignItems: 'center', gap: 24 },
  dots: { flexDirection: 'row', gap: 6, alignItems: 'center' },
  dot: { height: 8, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.4)' },
  nextBtn: { backgroundColor: 'rgba(255,255,255,0.2)', borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.5)', paddingHorizontal: 40, paddingVertical: 16, borderRadius: 30 },
  nextBtnText: { color: '#fff', fontSize: 16, fontWeight: '800' },
});
