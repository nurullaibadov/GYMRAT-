import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput, Alert, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../hooks/useTheme';
import { useNutritionStore } from '../../store/useNutritionStore';
import { useUserStore } from '../../store/useUserStore';
import { useTranslation } from '../../hooks/useTranslation';
import { MacroBar } from '../../components/common/MacroBar';
import { FOOD_DATABASE, WATER_GOALS } from '../../constants/nutrition';
import { ProgressRing } from '../../components/common/ProgressRing';

export const NutritionScreen: React.FC = () => {
  const C = useTheme();
  const { user } = useUserStore();
  const { getTodayEntry, addMeal, addWater, calorieGoal, waterGoal } = useNutritionStore();
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState(0);

  const today = getTodayEntry();
  const wGoal = waterGoal || WATER_GOALS[user?.level || 'beginner'];
  const waterPct = Math.min(today.waterIntake / wGoal, 1);
  const calPct = Math.min(today.totalCalories / (calorieGoal || 2500), 1);

  const filteredFoods = FOOD_DATABASE.filter(f =>
    f.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddFood = (food: typeof FOOD_DATABASE[0]) => {
    addMeal({
      name: food.name,
      calories: food.calories,
      protein: food.protein,
      carbs: food.carbs,
      fat: food.fat,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'snack',
    });
    Alert.alert('Added!', `${food.name} added to today's log`);
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: C.background }]}>
      <StatusBar barStyle="light-content" />
      <Text style={[styles.title, { color: C.text }]}>{t.nutrition}</Text>

      <View style={[styles.tabs, { backgroundColor: C.backgroundSecondary }]}>
        {['Today', 'Search', 'Meal Plans'].map((tab, i) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === i && { backgroundColor: C.primary, borderRadius: 10 }]}
            onPress={() => setActiveTab(i)}
          >
            <Text style={[styles.tabText, { color: activeTab === i ? '#fff' : C.textSecondary }]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {activeTab === 0 && (
          <>
            {/* Summary Rings */}
            <View style={[styles.summaryCard, { backgroundColor: C.card, borderColor: C.border }]}>
              <View style={styles.ringsRow}>
                <View style={styles.ringWrap}>
                  <ProgressRing progress={calPct} size={90} strokeWidth={9} color={C.secondary}
                    label={String(today.totalCalories)} sublabel="kcal" />
                  <Text style={[styles.ringLabel, { color: C.textSecondary }]}>Calories</Text>
                </View>
                <View style={styles.ringWrap}>
                  <ProgressRing progress={waterPct} size={90} strokeWidth={9} color={C.cyan}
                    label={`${today.waterIntake}`} sublabel="ml" />
                  <Text style={[styles.ringLabel, { color: C.textSecondary }]}>Water</Text>
                </View>
              </View>
              <View style={styles.macros}>
                <MacroBar label={t.protein} value={Math.round(today.totalProtein)} max={180} color={C.secondary} showPercent />
                <MacroBar label={t.carbs} value={Math.round(today.totalCarbs)} max={300} color={C.accent} showPercent />
                <MacroBar label={t.fat} value={Math.round(today.totalFat)} max={80} color={C.gold} showPercent />
              </View>
            </View>

            {/* Water intake */}
            <View style={[styles.waterCard, { backgroundColor: C.card, borderColor: C.border }]}>
              <Text style={[styles.cardTitle, { color: C.text }]}>💧 Water Intake</Text>
              <Text style={[styles.waterGoalText, { color: C.textSecondary }]}>Goal: {wGoal}ml</Text>
              <View style={styles.waterBtns}>
                {[150, 250, 350, 500].map(ml => (
                  <TouchableOpacity
                    key={ml}
                    style={[styles.waterBtn, { backgroundColor: C.cyan + '22', borderColor: C.cyan }]}
                    onPress={() => addWater(ml)}
                  >
                    <Text style={[styles.waterBtnText, { color: C.cyan }]}>+{ml}ml</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Meals */}
            <Text style={[styles.sectionTitle, { color: C.text }]}>Today's Meals</Text>
            {today.meals.length === 0 && (
              <Text style={[styles.empty, { color: C.textSecondary }]}>No meals logged. Search and add food!</Text>
            )}
            {today.meals.map(meal => (
              <View key={meal.id} style={[styles.mealRow, { backgroundColor: C.card, borderColor: C.border }]}>
                <Text style={styles.mealEmoji}>🍽️</Text>
                <View style={styles.mealInfo}>
                  <Text style={[styles.mealName, { color: C.text }]}>{meal.name}</Text>
                  <Text style={[styles.mealMacros, { color: C.textSecondary }]}>
                    P:{meal.protein}g · C:{meal.carbs}g · F:{meal.fat}g
                  </Text>
                </View>
                <Text style={[styles.mealCal, { color: C.primary }]}>{meal.calories} kcal</Text>
              </View>
            ))}
          </>
        )}

        {activeTab === 1 && (
          <>
            <TextInput
              style={[styles.searchInput, { backgroundColor: C.card, color: C.text, borderColor: C.border }]}
              placeholder={t.searchFood}
              placeholderTextColor={C.textMuted}
              value={search}
              onChangeText={setSearch}
            />
            {filteredFoods.map(food => (
              <View key={food.id} style={[styles.foodRow, { backgroundColor: C.card, borderColor: C.border }]}>
                <View style={styles.foodInfo}>
                  <Text style={[styles.foodName, { color: C.text }]}>{food.name}</Text>
                  <Text style={[styles.foodMacros, { color: C.textSecondary }]}>
                    per {food.servingSize}{food.servingUnit} · P:{food.protein}g C:{food.carbs}g F:{food.fat}g
                  </Text>
                </View>
                <View style={styles.foodRight}>
                  <Text style={[styles.foodCal, { color: C.primary }]}>{food.calories}</Text>
                  <Text style={[styles.foodCalLabel, { color: C.textSecondary }]}>kcal</Text>
                  <TouchableOpacity
                    style={[styles.addBtn, { backgroundColor: C.primary }]}
                    onPress={() => handleAddFood(food)}
                  >
                    <Text style={styles.addBtnText}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </>
        )}

        {activeTab === 2 && (
          <>
            {[
              { emoji: '💪', name: 'Muscle Gain', cal: 3000, desc: 'High protein, moderate carbs for mass building' },
              { emoji: '🔥', name: 'Fat Loss', cal: 1800, desc: 'Caloric deficit with high protein to preserve muscle' },
              { emoji: '⚡', name: 'Performance', cal: 2500, desc: 'Balanced macros for endurance and strength' },
            ].map(plan => (
              <View key={plan.name} style={[styles.planCard, { backgroundColor: C.card, borderColor: C.border }]}>
                <Text style={styles.planEmoji}>{plan.emoji}</Text>
                <View style={styles.planInfo}>
                  <Text style={[styles.planName, { color: C.text }]}>{plan.name}</Text>
                  <Text style={[styles.planCal, { color: C.primary }]}>{plan.cal} kcal/day</Text>
                  <Text style={[styles.planDesc, { color: C.textSecondary }]}>{plan.desc}</Text>
                </View>
              </View>
            ))}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  title: { fontSize: 28, fontWeight: '900', paddingHorizontal: 20, paddingTop: 8, marginBottom: 12 },
  tabs: { flexDirection: 'row', marginHorizontal: 20, borderRadius: 12, padding: 4, marginBottom: 16 },
  tab: { flex: 1, paddingVertical: 10, alignItems: 'center' },
  tabText: { fontSize: 12, fontWeight: '700' },
  scroll: { paddingHorizontal: 20, paddingBottom: 40 },
  summaryCard: { borderRadius: 20, padding: 20, borderWidth: 1, marginBottom: 16 },
  ringsRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 20 },
  ringWrap: { alignItems: 'center' },
  ringLabel: { fontSize: 12, marginTop: 8 },
  macros: {},
  waterCard: { borderRadius: 20, padding: 20, borderWidth: 1, marginBottom: 16 },
  cardTitle: { fontSize: 16, fontWeight: '800', marginBottom: 4 },
  waterGoalText: { fontSize: 12, marginBottom: 12 },
  waterBtns: { flexDirection: 'row', gap: 8 },
  waterBtn: { flex: 1, paddingVertical: 10, borderRadius: 12, borderWidth: 1, alignItems: 'center' },
  waterBtnText: { fontSize: 13, fontWeight: '700' },
  sectionTitle: { fontSize: 18, fontWeight: '800', marginBottom: 12 },
  empty: { textAlign: 'center', marginTop: 20, fontSize: 14 },
  mealRow: { flexDirection: 'row', alignItems: 'center', borderRadius: 14, padding: 14, borderWidth: 1, marginBottom: 8 },
  mealEmoji: { fontSize: 22, marginRight: 12 },
  mealInfo: { flex: 1 },
  mealName: { fontSize: 14, fontWeight: '700' },
  mealMacros: { fontSize: 11, marginTop: 2 },
  mealCal: { fontSize: 14, fontWeight: '800' },
  searchInput: { borderRadius: 14, padding: 14, borderWidth: 1, fontSize: 14, marginBottom: 16 },
  foodRow: { flexDirection: 'row', alignItems: 'center', borderRadius: 14, padding: 14, borderWidth: 1, marginBottom: 8 },
  foodInfo: { flex: 1 },
  foodName: { fontSize: 14, fontWeight: '700' },
  foodMacros: { fontSize: 11, marginTop: 2 },
  foodRight: { alignItems: 'center', gap: 2 },
  foodCal: { fontSize: 16, fontWeight: '900' },
  foodCalLabel: { fontSize: 10 },
  addBtn: { width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginTop: 4 },
  addBtnText: { color: '#fff', fontSize: 18, fontWeight: '900', lineHeight: 20 },
  planCard: { flexDirection: 'row', borderRadius: 16, padding: 16, borderWidth: 1, marginBottom: 10 },
  planEmoji: { fontSize: 32, marginRight: 14 },
  planInfo: { flex: 1 },
  planName: { fontSize: 16, fontWeight: '800' },
  planCal: { fontSize: 14, fontWeight: '700', marginVertical: 4 },
  planDesc: { fontSize: 12, lineHeight: 18 },
});
