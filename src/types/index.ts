export type SkillLevel = 'beginner' | 'intermediate' | 'pro';
export type Language = 'en' | 'ru';
export type Theme = 'dark' | 'light';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  height: number; // cm
  weight: number; // kg
  age: number;
  level: SkillLevel;
  goal: FitnessGoal;
  joinDate: string;
  streak: number;
  longestStreak: number;
  totalWorkouts: number;
  totalMinutes: number;
  totalCalories: number;
  language: Language;
  theme: Theme;
  notifications: NotificationSettings;
}

export type FitnessGoal =
  | 'build_muscle'
  | 'lose_weight'
  | 'improve_endurance'
  | 'get_stronger'
  | 'stay_active';

export interface NotificationSettings {
  workoutReminder: boolean;
  waterReminder: boolean;
  motivational: boolean;
  achievements: boolean;
  streakReminder: boolean;
  workoutReminderTime: string;
}

export type MuscleGroup =
  | 'chest'
  | 'back'
  | 'shoulders'
  | 'arms'
  | 'core'
  | 'legs'
  | 'full_body';

export type ExerciseCategory =
  | 'push'
  | 'pull'
  | 'legs'
  | 'core'
  | 'cardio'
  | 'flexibility';

export type Difficulty = 'easy' | 'medium' | 'hard' | 'extreme';

export interface Exercise {
  id: string;
  name: string;
  nameRu: string;
  category: ExerciseCategory;
  muscles: MuscleGroup[];
  difficulty: Difficulty;
  description: string;
  descriptionRu: string;
  instructions: string[];
  instructionsRu: string[];
  tips: string[];
  tipsRu: string[];
  sets?: number;
  reps?: string;
  duration?: number; // seconds
  restTime: number; // seconds
  caloriesPerRep: number;
  icon: string;
  animationPhases: string[];
}

export interface WorkoutPlan {
  id: string;
  name: string;
  nameRu: string;
  description: string;
  descriptionRu: string;
  level: SkillLevel;
  durationWeeks: number;
  daysPerWeek: number;
  estimatedMinutes: number;
  exercises: WorkoutExercise[];
  category: string;
  icon: string;
  color: string;
}

export interface WorkoutExercise {
  exerciseId: string;
  sets: number;
  reps: string;
  duration?: number;
  rest: number;
  notes?: string;
}

export interface WorkoutSession {
  id: string;
  planId?: string;
  date: string;
  startTime: string;
  endTime: string;
  duration: number; // seconds
  exercises: CompletedExercise[];
  totalReps: number;
  totalSets: number;
  caloriesBurned: number;
  notes?: string;
}

export interface CompletedExercise {
  exerciseId: string;
  sets: CompletedSet[];
}

export interface CompletedSet {
  reps: number;
  duration?: number;
  weight?: number;
  completed: boolean;
}

export interface PersonalRecord {
  exerciseId: string;
  maxReps: number;
  maxSets: number;
  date: string;
}

export interface Achievement {
  id: string;
  title: string;
  titleRu: string;
  description: string;
  descriptionRu: string;
  icon: string;
  category: 'streak' | 'workout' | 'reps' | 'strength' | 'nutrition' | 'social';
  requirement: number;
  unlocked: boolean;
  unlockedDate?: string;
  progress: number;
}

export interface NutritionEntry {
  id: string;
  date: string;
  meals: Meal[];
  waterIntake: number; // ml
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
}

export interface Meal {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  time: string;
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
}

export interface FoodItem {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  servingSize: number;
  servingUnit: string;
}

export interface WeeklyStats {
  week: string;
  workouts: number;
  totalReps: number;
  totalMinutes: number;
  caloriesBurned: number;
  averageStreak: number;
}

export interface DailySchedule {
  day: string;
  dayRu: string;
  workout?: WorkoutPlan;
  isRestDay: boolean;
  completed: boolean;
}

export type RootStackParamList = {
  Onboarding: undefined;
  LevelSelect: undefined;
  GoalSelect: undefined;
  Auth: undefined;
  Main: undefined;
  WorkoutDetail: { workoutId: string };
  ActiveWorkout: { workoutId: string };
  ExerciseDetail: { exerciseId: string };
  Counter: undefined;
  Timer: undefined;
  AchievementDetail: { achievementId: string };
  EditProfile: undefined;
  Settings: undefined;
  NutritionDetail: undefined;
  AddMeal: undefined;
  LeaderBoard: undefined;
};

export type TabParamList = {
  Home: undefined;
  Workout: undefined;
  Progress: undefined;
  Nutrition: undefined;
  Profile: undefined;
};
