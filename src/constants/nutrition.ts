import { FoodItem } from '../types';

export const FOOD_DATABASE: FoodItem[] = [
  { id: 'chicken_breast', name: 'Chicken Breast', calories: 165, protein: 31, carbs: 0, fat: 3.6, servingSize: 100, servingUnit: 'g' },
  { id: 'eggs', name: 'Eggs (whole)', calories: 155, protein: 13, carbs: 1.1, fat: 11, servingSize: 100, servingUnit: 'g' },
  { id: 'oats', name: 'Oats', calories: 389, protein: 17, carbs: 66, fat: 7, servingSize: 100, servingUnit: 'g' },
  { id: 'rice', name: 'White Rice (cooked)', calories: 130, protein: 2.7, carbs: 28, fat: 0.3, servingSize: 100, servingUnit: 'g' },
  { id: 'brown_rice', name: 'Brown Rice (cooked)', calories: 112, protein: 2.6, carbs: 23, fat: 0.9, servingSize: 100, servingUnit: 'g' },
  { id: 'banana', name: 'Banana', calories: 89, protein: 1.1, carbs: 23, fat: 0.3, servingSize: 100, servingUnit: 'g' },
  { id: 'tuna', name: 'Tuna (canned)', calories: 116, protein: 26, carbs: 0, fat: 1, servingSize: 100, servingUnit: 'g' },
  { id: 'broccoli', name: 'Broccoli', calories: 34, protein: 2.8, carbs: 7, fat: 0.4, servingSize: 100, servingUnit: 'g' },
  { id: 'sweet_potato', name: 'Sweet Potato', calories: 86, protein: 1.6, carbs: 20, fat: 0.1, servingSize: 100, servingUnit: 'g' },
  { id: 'greek_yogurt', name: 'Greek Yogurt', calories: 59, protein: 10, carbs: 3.6, fat: 0.4, servingSize: 100, servingUnit: 'g' },
  { id: 'almonds', name: 'Almonds', calories: 579, protein: 21, carbs: 22, fat: 50, servingSize: 100, servingUnit: 'g' },
  { id: 'salmon', name: 'Salmon', calories: 208, protein: 20, carbs: 0, fat: 13, servingSize: 100, servingUnit: 'g' },
  { id: 'cottage_cheese', name: 'Cottage Cheese', calories: 98, protein: 11, carbs: 3.4, fat: 4.3, servingSize: 100, servingUnit: 'g' },
  { id: 'spinach', name: 'Spinach', calories: 23, protein: 2.9, carbs: 3.6, fat: 0.4, servingSize: 100, servingUnit: 'g' },
  { id: 'whey_protein', name: 'Whey Protein', calories: 359, protein: 75, carbs: 6, fat: 5, servingSize: 100, servingUnit: 'g' },
  { id: 'peanut_butter', name: 'Peanut Butter', calories: 588, protein: 25, carbs: 20, fat: 50, servingSize: 100, servingUnit: 'g' },
  { id: 'milk', name: 'Whole Milk', calories: 61, protein: 3.2, carbs: 4.8, fat: 3.3, servingSize: 100, servingUnit: 'ml' },
  { id: 'beef', name: 'Lean Beef (ground)', calories: 215, protein: 26, carbs: 0, fat: 12, servingSize: 100, servingUnit: 'g' },
  { id: 'lentils', name: 'Lentils (cooked)', calories: 116, protein: 9, carbs: 20, fat: 0.4, servingSize: 100, servingUnit: 'g' },
  { id: 'avocado', name: 'Avocado', calories: 160, protein: 2, carbs: 9, fat: 15, servingSize: 100, servingUnit: 'g' },
];

export const MEAL_PLANS = {
  muscle_gain: {
    name: 'Muscle Gain',
    nameRu: 'Набор массы',
    targetCalories: 3000,
    macros: { protein: 40, carbs: 40, fat: 20 },
    meals: [
      { time: '07:00', name: 'Power Breakfast', foods: ['oats', 'eggs', 'banana', 'milk'] },
      { time: '10:00', name: 'Morning Snack', foods: ['greek_yogurt', 'almonds'] },
      { time: '13:00', name: 'Muscle Lunch', foods: ['chicken_breast', 'brown_rice', 'broccoli'] },
      { time: '16:00', name: 'Pre-Workout', foods: ['banana', 'peanut_butter'] },
      { time: '19:00', name: 'Protein Dinner', foods: ['salmon', 'sweet_potato', 'spinach'] },
      { time: '21:00', name: 'Night Protein', foods: ['cottage_cheese'] },
    ],
  },
  fat_loss: {
    name: 'Fat Loss',
    nameRu: 'Сжигание жира',
    targetCalories: 1800,
    macros: { protein: 45, carbs: 30, fat: 25 },
    meals: [
      { time: '07:00', name: 'Light Breakfast', foods: ['eggs', 'spinach'] },
      { time: '12:00', name: 'Lean Lunch', foods: ['tuna', 'broccoli', 'lentils'] },
      { time: '15:00', name: 'Afternoon Snack', foods: ['greek_yogurt'] },
      { time: '19:00', name: 'Lean Dinner', foods: ['chicken_breast', 'broccoli', 'spinach'] },
    ],
  },
};

export const WATER_GOALS = {
  beginner: 2000,
  intermediate: 2500,
  pro: 3000,
};
