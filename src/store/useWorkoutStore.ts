import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { WorkoutSession, CompletedExercise, PersonalRecord } from '../types';

interface WorkoutStore {
  sessions: WorkoutSession[];
  currentSession: WorkoutSession | null;
  personalRecords: PersonalRecord[];
  activeWorkoutId: string | null;
  currentExerciseIndex: number;
  currentSetIndex: number;
  isResting: boolean;
  restTimeLeft: number;
  startSession: (planId?: string) => void;
  endSession: () => WorkoutSession | null;
  logSet: (exerciseId: string, reps: number, duration?: number) => void;
  nextExercise: () => void;
  setResting: (val: boolean, time?: number) => void;
  setActiveWorkout: (id: string | null) => void;
  updatePersonalRecord: (exerciseId: string, reps: number) => void;
  getWeeklyStats: () => { workouts: number; calories: number; minutes: number };
  getTodaySession: () => WorkoutSession | undefined;
  clearCurrentSession: () => void;
}

export const useWorkoutStore = create<WorkoutStore>()(
  persist(
    (set, get) => ({
      sessions: [],
      currentSession: null,
      personalRecords: [],
      activeWorkoutId: null,
      currentExerciseIndex: 0,
      currentSetIndex: 0,
      isResting: false,
      restTimeLeft: 0,

      startSession: (planId) => {
        const session: WorkoutSession = {
          id: Date.now().toString(),
          planId,
          date: new Date().toDateString(),
          startTime: new Date().toISOString(),
          endTime: '',
          duration: 0,
          exercises: [],
          totalReps: 0,
          totalSets: 0,
          caloriesBurned: 0,
        };
        set({ currentSession: session, currentExerciseIndex: 0, currentSetIndex: 0 });
      },

      endSession: () => {
        const { currentSession } = get();
        if (!currentSession) return null;
        const finished = {
          ...currentSession,
          endTime: new Date().toISOString(),
          duration: Math.floor((Date.now() - new Date(currentSession.startTime).getTime()) / 1000),
        };
        set((s) => ({ sessions: [finished, ...s.sessions], currentSession: null }));
        return finished;
      },

      logSet: (exerciseId, reps, duration) => {
        set((s) => {
          if (!s.currentSession) return s;
          const exercises = [...s.currentSession.exercises];
          const idx = exercises.findIndex((e) => e.exerciseId === exerciseId);
          const newSet = { reps, duration, completed: true };
          if (idx >= 0) {
            exercises[idx] = { ...exercises[idx], sets: [...exercises[idx].sets, newSet] };
          } else {
            exercises.push({ exerciseId, sets: [newSet] });
          }
          return {
            currentSession: {
              ...s.currentSession,
              exercises,
              totalReps: s.currentSession.totalReps + reps,
              totalSets: s.currentSession.totalSets + 1,
              caloriesBurned: s.currentSession.caloriesBurned + reps * 0.5,
            },
          };
        });
      },

      nextExercise: () =>
        set((s) => ({ currentExerciseIndex: s.currentExerciseIndex + 1, currentSetIndex: 0 })),

      setResting: (isResting, restTimeLeft = 0) => set({ isResting, restTimeLeft }),

      setActiveWorkout: (activeWorkoutId) => set({ activeWorkoutId }),

      updatePersonalRecord: (exerciseId, reps) =>
        set((s) => {
          const existing = s.personalRecords.find((r) => r.exerciseId === exerciseId);
          if (existing && existing.maxReps >= reps) return s;
          const records = s.personalRecords.filter((r) => r.exerciseId !== exerciseId);
          return {
            personalRecords: [
              ...records,
              { exerciseId, maxReps: reps, maxSets: 1, date: new Date().toISOString() },
            ],
          };
        }),

      getWeeklyStats: () => {
        const { sessions } = get();
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        const weekSessions = sessions.filter((s) => new Date(s.startTime) >= weekAgo);
        return {
          workouts: weekSessions.length,
          calories: weekSessions.reduce((acc, s) => acc + s.caloriesBurned, 0),
          minutes: weekSessions.reduce((acc, s) => acc + Math.floor(s.duration / 60), 0),
        };
      },

      getTodaySession: () => {
        const { sessions } = get();
        const today = new Date().toDateString();
        return sessions.find((s) => s.date === today);
      },

      clearCurrentSession: () => set({ currentSession: null }),
    }),
    {
      name: 'workout-store',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
