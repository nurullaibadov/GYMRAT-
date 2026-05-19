import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NutritionEntry, Meal } from '../types';

interface NutritionStore {
  entries: NutritionEntry[];
  waterGoal: number;
  calorieGoal: number;
  getTodayEntry: () => NutritionEntry;
  addMeal: (meal: Omit<Meal, 'id'>) => void;
  removeMeal: (mealId: string) => void;
  addWater: (ml: number) => void;
  setGoals: (calories: number, water: number) => void;
  getWeeklyCalories: () => number[];
}

const createTodayEntry = (): NutritionEntry => ({
  id: new Date().toDateString(),
  date: new Date().toDateString(),
  meals: [],
  waterIntake: 0,
  totalCalories: 0,
  totalProtein: 0,
  totalCarbs: 0,
  totalFat: 0,
});

export const useNutritionStore = create<NutritionStore>()(
  persist(
    (set, get) => ({
      entries: [],
      waterGoal: 2500,
      calorieGoal: 2500,

      getTodayEntry: () => {
        const today = new Date().toDateString();
        return get().entries.find((e) => e.date === today) || createTodayEntry();
      },

      addMeal: (meal) => {
        const today = new Date().toDateString();
        const newMeal: Meal = { ...meal, id: Date.now().toString() };
        set((s) => {
          const entries = [...s.entries];
          const idx = entries.findIndex((e) => e.date === today);
          if (idx >= 0) {
            const entry = { ...entries[idx] };
            entry.meals = [...entry.meals, newMeal];
            entry.totalCalories += meal.calories;
            entry.totalProtein += meal.protein;
            entry.totalCarbs += meal.carbs;
            entry.totalFat += meal.fat;
            entries[idx] = entry;
          } else {
            entries.unshift({
              id: today,
              date: today,
              meals: [newMeal],
              waterIntake: 0,
              totalCalories: meal.calories,
              totalProtein: meal.protein,
              totalCarbs: meal.carbs,
              totalFat: meal.fat,
            });
          }
          return { entries };
        });
      },

      removeMeal: (mealId) => {
        const today = new Date().toDateString();
        set((s) => {
          const entries = [...s.entries];
          const idx = entries.findIndex((e) => e.date === today);
          if (idx < 0) return s;
          const meal = entries[idx].meals.find((m) => m.id === mealId);
          if (!meal) return s;
          const entry = { ...entries[idx] };
          entry.meals = entry.meals.filter((m) => m.id !== mealId);
          entry.totalCalories -= meal.calories;
          entry.totalProtein -= meal.protein;
          entry.totalCarbs -= meal.carbs;
          entry.totalFat -= meal.fat;
          entries[idx] = entry;
          return { entries };
        });
      },

      addWater: (ml) => {
        const today = new Date().toDateString();
        set((s) => {
          const entries = [...s.entries];
          const idx = entries.findIndex((e) => e.date === today);
          if (idx >= 0) {
            entries[idx] = { ...entries[idx], waterIntake: entries[idx].waterIntake + ml };
          } else {
            entries.unshift({ ...createTodayEntry(), waterIntake: ml });
          }
          return { entries };
        });
      },

      setGoals: (calorieGoal, waterGoal) => set({ calorieGoal, waterGoal }),

      getWeeklyCalories: () => {
        const { entries } = get();
        return Array.from({ length: 7 }, (_, i) => {
          const d = new Date();
          d.setDate(d.getDate() - (6 - i));
          const entry = entries.find((e) => e.date === d.toDateString());
          return entry?.totalCalories || 0;
        });
      },
    }),
    { name: 'nutrition-store', storage: createJSONStorage(() => AsyncStorage) }
  )
);
