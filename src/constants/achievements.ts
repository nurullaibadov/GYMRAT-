import { Achievement } from '../types';

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first_workout', title: 'First Step', titleRu: 'Первый шаг', description: 'Complete your first workout', descriptionRu: 'Завершите первую тренировку', icon: '🏁', category: 'workout', requirement: 1, unlocked: false, progress: 0 },
  { id: 'streak_3', title: '3-Day Warrior', titleRu: '3-дневный воин', description: '3-day workout streak', descriptionRu: '3 дня тренировок подряд', icon: '🔥', category: 'streak', requirement: 3, unlocked: false, progress: 0 },
  { id: 'streak_7', title: 'Week Champion', titleRu: 'Чемпион недели', description: '7-day workout streak', descriptionRu: '7 дней тренировок подряд', icon: '⚡', category: 'streak', requirement: 7, unlocked: false, progress: 0 },
  { id: 'streak_30', title: 'Iron Discipline', titleRu: 'Железная дисциплина', description: '30-day workout streak', descriptionRu: '30 дней тренировок подряд', icon: '💎', category: 'streak', requirement: 30, unlocked: false, progress: 0 },
  { id: 'pushup_100', title: 'Century Club', titleRu: 'Клуб сотни', description: 'Do 100 push-ups total', descriptionRu: 'Сделайте 100 отжиманий всего', icon: '💪', category: 'reps', requirement: 100, unlocked: false, progress: 0 },
  { id: 'pushup_1000', title: 'Push-Up Master', titleRu: 'Мастер отжиманий', description: 'Do 1000 push-ups total', descriptionRu: 'Сделайте 1000 отжиманий всего', icon: '🏆', category: 'reps', requirement: 1000, unlocked: false, progress: 0 },
  { id: 'pullup_50', title: 'Pull-Up Pro', titleRu: 'Профи подтягиваний', description: 'Do 50 pull-ups total', descriptionRu: 'Сделайте 50 подтягиваний всего', icon: '🎯', category: 'reps', requirement: 50, unlocked: false, progress: 0 },
  { id: 'workout_10', title: 'Getting Serious', titleRu: 'Всерьёз', description: 'Complete 10 workouts', descriptionRu: 'Завершите 10 тренировок', icon: '⭐', category: 'workout', requirement: 10, unlocked: false, progress: 0 },
  { id: 'workout_50', title: 'Dedicated Athlete', titleRu: 'Преданный атлет', description: 'Complete 50 workouts', descriptionRu: 'Завершите 50 тренировок', icon: '🥇', category: 'workout', requirement: 50, unlocked: false, progress: 0 },
  { id: 'calorie_10000', title: 'Calorie Crusher', titleRu: 'Сжигатель калорий', description: 'Burn 10,000 calories total', descriptionRu: 'Сожгите 10 000 калорий всего', icon: '🔥', category: 'workout', requirement: 10000, unlocked: false, progress: 0 },
];

export const MOTIVATIONAL_QUOTES = [
  { quote: "Pain is weakness leaving the body.", author: "Unknown" },
  { quote: "The body achieves what the mind believes.", author: "Unknown" },
  { quote: "No pain, no gain.", author: "Unknown" },
  { quote: "Train insane or remain the same.", author: "Unknown" },
  { quote: "Champions are made from something they have deep inside them.", author: "Muhammad Ali" },
  { quote: "Don't wish for a good body. Work for it.", author: "Unknown" },
  { quote: "Push yourself because no one else is going to do it for you.", author: "Unknown" },
  { quote: "Success is what happens after you have survived all your mistakes.", author: "Unknown" },
];

export const LEVEL_REQUIREMENTS = {
  beginner: { maxStreak: 0, minWorkouts: 0, description: 'Perfect for those just starting out', descriptionRu: 'Идеально для начинающих' },
  intermediate: { maxStreak: 7, minWorkouts: 20, description: 'For those with some training experience', descriptionRu: 'Для тех, кто имеет опыт тренировок' },
  pro: { maxStreak: 30, minWorkouts: 100, description: 'For elite calisthenics athletes', descriptionRu: 'Для элитных атлетов калистеники' },
};
