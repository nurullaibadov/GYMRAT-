import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, SkillLevel, FitnessGoal, Theme, Language } from '../types';
import { ACHIEVEMENTS } from '../constants/achievements';

interface UserStore {
  user: User | null;
  isOnboarded: boolean;
  isAuthenticated: boolean;
  achievements: typeof ACHIEVEMENTS;
  setUser: (user: User) => void;
  updateUser: (updates: Partial<User>) => void;
  setLevel: (level: SkillLevel) => void;
  setGoal: (goal: FitnessGoal) => void;
  setTheme: (theme: Theme) => void;
  setLanguage: (lang: Language) => void;
  setOnboarded: (val: boolean) => void;
  setAuthenticated: (val: boolean) => void;
  logout: () => void;
  unlockAchievement: (id: string) => void;
  updateAchievementProgress: (id: string, progress: number) => void;
  incrementStreak: () => void;
  resetStreak: () => void;
  addWorkoutStats: (calories: number, minutes: number) => void;
  getBMI: () => number;
}

const DEFAULT_USER: User = {
  id: 'guest',
  name: 'Athlete',
  email: '',
  height: 175,
  weight: 75,
  age: 25,
  level: 'beginner',
  goal: 'build_muscle',
  joinDate: new Date().toISOString(),
  streak: 0,
  longestStreak: 0,
  totalWorkouts: 0,
  totalMinutes: 0,
  totalCalories: 0,
  language: 'en',
  theme: 'dark',
  notifications: {
    workoutReminder: true,
    waterReminder: true,
    motivational: true,
    achievements: true,
    streakReminder: true,
    workoutReminderTime: '08:00',
  },
};

export const useUserStore = create<UserStore>()(
  persist(
    (set, get) => ({
      user: null,
      isOnboarded: false,
      isAuthenticated: false,
      achievements: ACHIEVEMENTS,

      setUser: (user) => set({ user }),
      updateUser: (updates) =>
        set((s) => ({ user: s.user ? { ...s.user, ...updates } : null })),
      setLevel: (level) =>
        set((s) => ({ user: s.user ? { ...s.user, level } : { ...DEFAULT_USER, level } })),
      setGoal: (goal) =>
        set((s) => ({ user: s.user ? { ...s.user, goal } : { ...DEFAULT_USER, goal } })),
      setTheme: (theme) =>
        set((s) => ({ user: s.user ? { ...s.user, theme } : null })),
      setLanguage: (language) =>
        set((s) => ({ user: s.user ? { ...s.user, language } : null })),
      setOnboarded: (isOnboarded) => set({ isOnboarded }),
      setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
      logout: () => set({ user: null, isAuthenticated: false }),

      unlockAchievement: (id) =>
        set((s) => ({
          achievements: s.achievements.map((a) =>
            a.id === id ? { ...a, unlocked: true, unlockedDate: new Date().toISOString(), progress: a.requirement } : a
          ),
        })),

      updateAchievementProgress: (id, progress) =>
        set((s) => ({
          achievements: s.achievements.map((a) => {
            if (a.id !== id) return a;
            const updated = { ...a, progress };
            if (progress >= a.requirement && !a.unlocked) {
              updated.unlocked = true;
              updated.unlockedDate = new Date().toISOString();
            }
            return updated;
          }),
        })),

      incrementStreak: () =>
        set((s) => {
          if (!s.user) return s;
          const newStreak = s.user.streak + 1;
          return {
            user: {
              ...s.user,
              streak: newStreak,
              longestStreak: Math.max(newStreak, s.user.longestStreak),
            },
          };
        }),

      resetStreak: () =>
        set((s) => ({
          user: s.user ? { ...s.user, streak: 0 } : null,
        })),

      addWorkoutStats: (calories, minutes) =>
        set((s) => ({
          user: s.user
            ? {
                ...s.user,
                totalWorkouts: s.user.totalWorkouts + 1,
                totalCalories: s.user.totalCalories + calories,
                totalMinutes: s.user.totalMinutes + minutes,
              }
            : null,
        })),

      getBMI: () => {
        const { user } = get();
        if (!user) return 0;
        const heightM = user.height / 100;
        return parseFloat((user.weight / (heightM * heightM)).toFixed(1));
      },
    }),
    {
      name: 'user-store',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
