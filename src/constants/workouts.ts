import { WorkoutPlan } from '../types';

export const WORKOUT_PLANS: WorkoutPlan[] = [
  {
    id: 'beginner_foundation',
    name: 'Foundation Builder',
    nameRu: 'Фундамент',
    description: 'Build your base strength with essential calisthenics movements.',
    descriptionRu: 'Создайте базовую силу с помощью основных движений калистеники.',
    level: 'beginner', durationWeeks: 4, daysPerWeek: 3, estimatedMinutes: 25,
    category: 'Full Body', icon: '🏁', color: '#43E97B',
    exercises: [
      { exerciseId: 'jumping_jack', sets: 2, reps: '20', rest: 30 },
      { exerciseId: 'pushup', sets: 3, reps: '8-10', rest: 60 },
      { exerciseId: 'squat', sets: 3, reps: '15', rest: 60 },
      { exerciseId: 'plank', sets: 3, reps: '1', duration: 30, rest: 45 },
      { exerciseId: 'lunge', sets: 2, reps: '10', rest: 60 },
      { exerciseId: 'mountain_climber', sets: 2, reps: '20', rest: 60 },
    ],
  },
  {
    id: 'beginner_push',
    name: 'Push Day Starter',
    nameRu: 'Начало Push-дня',
    description: 'Focus on chest, shoulders, and triceps.',
    descriptionRu: 'Акцент на грудь, плечи, трицепсы.',
    level: 'beginner', durationWeeks: 4, daysPerWeek: 3, estimatedMinutes: 20,
    category: 'Push', icon: '💪', color: '#FF6584',
    exercises: [
      { exerciseId: 'wide_pushup', sets: 3, reps: '8', rest: 60 },
      { exerciseId: 'pushup', sets: 3, reps: '10', rest: 60 },
      { exerciseId: 'diamond_pushup', sets: 2, reps: '6', rest: 90 },
    ],
  },
  {
    id: 'beginner_core',
    name: 'Core Activation',
    nameRu: 'Активация кора',
    description: 'Strengthen your core for better performance.',
    descriptionRu: 'Укрепите кор для улучшения производительности.',
    level: 'beginner', durationWeeks: 4, daysPerWeek: 3, estimatedMinutes: 20,
    category: 'Core', icon: '⚡', color: '#FFD700',
    exercises: [
      { exerciseId: 'plank', sets: 3, reps: '1', duration: 45, rest: 45 },
      { exerciseId: 'hollow_body', sets: 3, reps: '1', duration: 20, rest: 60 },
      { exerciseId: 'mountain_climber', sets: 3, reps: '20', rest: 60 },
    ],
  },
  {
    id: 'intermediate_ppl',
    name: 'Push Pull Legs',
    nameRu: 'Жим, тяга, ноги',
    description: 'Classic PPL split for intermediate athletes.',
    descriptionRu: 'Классический сплит PPL для атлетов среднего уровня.',
    level: 'intermediate', durationWeeks: 6, daysPerWeek: 4, estimatedMinutes: 40,
    category: 'Full Body', icon: '🔥', color: '#6C63FF',
    exercises: [
      { exerciseId: 'pullup', sets: 4, reps: '6-8', rest: 120 },
      { exerciseId: 'chinup', sets: 3, reps: '8', rest: 90 },
      { exerciseId: 'diamond_pushup', sets: 4, reps: '10-12', rest: 90 },
      { exerciseId: 'dip', sets: 3, reps: '10', rest: 90 },
      { exerciseId: 'squat', sets: 4, reps: '20', rest: 60 },
      { exerciseId: 'hollow_body', sets: 3, reps: '1', duration: 45, rest: 60 },
    ],
  },
  {
    id: 'intermediate_strength',
    name: 'Strength Builder',
    nameRu: 'Построение силы',
    description: 'Progressive overload for serious strength gains.',
    descriptionRu: 'Прогрессивная нагрузка для серьёзного прироста силы.',
    level: 'intermediate', durationWeeks: 8, daysPerWeek: 4, estimatedMinutes: 45,
    category: 'Strength', icon: '💎', color: '#00D4FF',
    exercises: [
      { exerciseId: 'pullup', sets: 5, reps: '5', rest: 150 },
      { exerciseId: 'dip', sets: 5, reps: '8', rest: 120 },
      { exerciseId: 'pistol_squat', sets: 3, reps: '3-5', rest: 120 },
      { exerciseId: 'plank', sets: 3, reps: '1', duration: 60, rest: 60 },
    ],
  },
  {
    id: 'pro_elite',
    name: 'Elite Athlete',
    nameRu: 'Элитный атлет',
    description: 'Advanced calisthenics for the dedicated practitioner.',
    descriptionRu: 'Продвинутая калистеника для преданного практика.',
    level: 'pro', durationWeeks: 12, daysPerWeek: 5, estimatedMinutes: 60,
    category: 'Full Body', icon: '👑', color: '#FFD700',
    exercises: [
      { exerciseId: 'pullup', sets: 5, reps: '10-15', rest: 90 },
      { exerciseId: 'dip', sets: 5, reps: '15', rest: 90 },
      { exerciseId: 'l_sit', sets: 4, reps: '1', duration: 20, rest: 90 },
      { exerciseId: 'pistol_squat', sets: 4, reps: '8', rest: 90 },
      { exerciseId: 'diamond_pushup', sets: 4, reps: '15', rest: 60 },
      { exerciseId: 'burpee', sets: 3, reps: '15', rest: 90 },
    ],
  },
  {
    id: 'pro_skill',
    name: 'Skill Development',
    nameRu: 'Развитие навыков',
    description: 'Master advanced skills: L-sit and muscle-up progressions.',
    descriptionRu: 'Освойте продвинутые навыки: уголок и выход силой.',
    level: 'pro', durationWeeks: 16, daysPerWeek: 5, estimatedMinutes: 75,
    category: 'Skills', icon: '🎯', color: '#FF6584',
    exercises: [
      { exerciseId: 'l_sit', sets: 5, reps: '1', duration: 30, rest: 120 },
      { exerciseId: 'pistol_squat', sets: 5, reps: '10', rest: 90 },
      { exerciseId: 'pullup', sets: 6, reps: '12', rest: 90 },
      { exerciseId: 'dip', sets: 6, reps: '15', rest: 90 },
    ],
  },
];

export const getWorkoutsByLevel = (level: string) =>
  WORKOUT_PLANS.filter(w => w.level === level);

export const getWorkoutById = (id: string) =>
  WORKOUT_PLANS.find(w => w.id === id);
