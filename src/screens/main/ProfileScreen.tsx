import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Switch, Alert, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { useUserStore } from '../../store/useUserStore';
import { useTranslation } from '../../hooks/useTranslation';

export const ProfileScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const C = useTheme();
  const { user, setTheme, setLanguage, logout } = useUserStore();
  const { t } = useTranslation();
  const isDark = user?.theme !== 'light';

  const bmi = (() => {
    if (!user) return 0;
    const h = user.height / 100;
    return parseFloat((user.weight / (h * h)).toFixed(1));
  })();

  const getBMILabel = (bmi: number) => {
    if (bmi < 18.5) return { label: 'Underweight', color: C.cyan };
    if (bmi < 25) return { label: 'Normal', color: C.accent };
    if (bmi < 30) return { label: 'Overweight', color: C.gold };
    return { label: 'Obese', color: C.error };
  };

  const bmiInfo = getBMILabel(bmi);

  const goalLabels: Record<string, string> = {
    build_muscle: '💪 Build Muscle', lose_weight: '🔥 Lose Weight',
    improve_endurance: '⚡ Endurance', get_stronger: '🏋️ Get Stronger', stay_active: '🚀 Stay Active',
  };
  const levelEmojis: Record<string, string> = { beginner: '🟢', intermediate: '🔵', pro: '🔴' };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: logout },
    ]);
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: C.background }]}>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Hero */}
        <LinearGradient colors={C.gradientPrimary as [string, string]} style={styles.hero}>
          <View style={styles.avatarWrap}>
            <Text style={styles.avatarText}>{user?.name?.[0]?.toUpperCase() || 'A'}</Text>
          </View>
          <Text style={styles.heroName}>{user?.name || 'Athlete'}</Text>
          <Text style={styles.heroEmail}>{user?.email || 'Guest User'}</Text>
          <View style={styles.heroMeta}>
            <View style={styles.heroMetaItem}>
              <Text style={styles.heroMetaVal}>{levelEmojis[user?.level || 'beginner']} {user?.level || 'beginner'}</Text>
              <Text style={styles.heroMetaLabel}>Level</Text>
            </View>
            <View style={[styles.heroDivider, { backgroundColor: 'rgba(255,255,255,0.3)' }]} />
            <View style={styles.heroMetaItem}>
              <Text style={styles.heroMetaVal}>{user?.streak || 0}🔥</Text>
              <Text style={styles.heroMetaLabel}>Streak</Text>
            </View>
            <View style={[styles.heroDivider, { backgroundColor: 'rgba(255,255,255,0.3)' }]} />
            <View style={styles.heroMetaItem}>
              <Text style={styles.heroMetaVal}>{user?.totalWorkouts || 0}🏋️</Text>
              <Text style={styles.heroMetaLabel}>Workouts</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Body Stats */}
        <View style={[styles.card, { backgroundColor: C.card, borderColor: C.border }]}>
          <Text style={[styles.cardTitle, { color: C.text }]}>📊 Body Stats</Text>
          <View style={styles.statsGrid}>
            {[
              { label: t.height, value: `${user?.height || 0} cm` },
              { label: t.weight, value: `${user?.weight || 0} kg` },
              { label: t.age, value: `${user?.age || 0} yrs` },
              { label: t.bmi, value: String(bmi) },
            ].map(item => (
              <View key={item.label} style={[styles.statItem, { backgroundColor: C.backgroundTertiary }]}>
                <Text style={[styles.statValue, { color: C.text }]}>{item.value}</Text>
                <Text style={[styles.statLabel, { color: C.textSecondary }]}>{item.label}</Text>
              </View>
            ))}
          </View>
          <View style={[styles.bmiBar, { backgroundColor: C.backgroundTertiary }]}>
            <Text style={[styles.bmiLabel, { color: C.textSecondary }]}>BMI: {bmi}</Text>
            <View style={[styles.bmiChip, { backgroundColor: bmiInfo.color + '22' }]}>
              <Text style={[styles.bmiChipText, { color: bmiInfo.color }]}>{bmiInfo.label}</Text>
            </View>
          </View>
          <TouchableOpacity
            style={[styles.editBtn, { borderColor: C.primary }]}
            onPress={() => navigation.navigate('EditProfile')}
          >
            <Text style={[styles.editBtnText, { color: C.primary }]}>✏️ {t.editProfile}</Text>
          </TouchableOpacity>
        </View>

        {/* Goal */}
        <View style={[styles.card, { backgroundColor: C.card, borderColor: C.border }]}>
          <Text style={[styles.cardTitle, { color: C.text }]}>🎯 {t.goal}</Text>
          <Text style={[styles.goalValue, { color: C.primary }]}>
            {goalLabels[user?.goal || 'build_muscle']}
          </Text>
        </View>

        {/* Appearance */}
        <View style={[styles.card, { backgroundColor: C.card, borderColor: C.border }]}>
          <Text style={[styles.cardTitle, { color: C.text }]}>🎨 Appearance</Text>
          <View style={styles.settingRow}>
            <Text style={[styles.settingLabel, { color: C.text }]}>{t.theme}</Text>
            <Switch
              value={isDark}
              onValueChange={(val) => setTheme(val ? 'dark' : 'light')}
              trackColor={{ false: C.border, true: C.primary }}
              thumbColor="#fff"
            />
          </View>
          <View style={styles.settingRow}>
            <Text style={[styles.settingLabel, { color: C.text }]}>{t.language}</Text>
            <View style={styles.langToggle}>
              {(['en', 'ru'] as const).map(lang => (
                <TouchableOpacity
                  key={lang}
                  style={[styles.langBtn, { backgroundColor: user?.language === lang ? C.primary : C.backgroundTertiary }]}
                  onPress={() => setLanguage(lang)}
                >
                  <Text style={[styles.langBtnText, { color: user?.language === lang ? '#fff' : C.textSecondary }]}>
                    {lang === 'en' ? '🇺🇸 EN' : '🇷🇺 RU'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* Logout */}
        <TouchableOpacity style={[styles.logoutBtn, { borderColor: C.error }]} onPress={handleLogout}>
          <Text style={[styles.logoutText, { color: C.error }]}>🚪 {t.logout}</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { paddingBottom: 40 },
  hero: { padding: 30, alignItems: 'center', paddingTop: 40, paddingBottom: 30 },
  avatarWrap: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  avatarText: { fontSize: 36, fontWeight: '900', color: '#fff' },
  heroName: { color: '#fff', fontSize: 24, fontWeight: '900', marginBottom: 4 },
  heroEmail: { color: 'rgba(255,255,255,0.7)', fontSize: 13, marginBottom: 20 },
  heroMeta: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.15)', borderRadius: 16, padding: 16 },
  heroMetaItem: { flex: 1, alignItems: 'center' },
  heroMetaVal: { color: '#fff', fontSize: 16, fontWeight: '800' },
  heroMetaLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 11, marginTop: 2 },
  heroDivider: { width: 1, height: 36 },
  card: { marginHorizontal: 20, marginTop: 16, borderRadius: 20, padding: 20, borderWidth: 1 },
  cardTitle: { fontSize: 16, fontWeight: '800', marginBottom: 16 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 16 },
  statItem: { width: '47%', borderRadius: 14, padding: 14, alignItems: 'center' },
  statValue: { fontSize: 20, fontWeight: '900' },
  statLabel: { fontSize: 11, marginTop: 4 },
  bmiBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderRadius: 12, padding: 12, marginBottom: 14 },
  bmiLabel: { fontSize: 14, fontWeight: '600' },
  bmiChip: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20 },
  bmiChipText: { fontSize: 13, fontWeight: '700' },
  editBtn: { borderWidth: 1, borderRadius: 12, padding: 12, alignItems: 'center' },
  editBtnText: { fontSize: 14, fontWeight: '700' },
  goalValue: { fontSize: 18, fontWeight: '800' },
  settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  settingLabel: { fontSize: 15, fontWeight: '600' },
  langToggle: { flexDirection: 'row', gap: 8 },
  langBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10 },
  langBtnText: { fontSize: 13, fontWeight: '700' },
  logoutBtn: { marginHorizontal: 20, marginTop: 16, borderWidth: 1, borderRadius: 14, padding: 16, alignItems: 'center' },
  logoutText: { fontSize: 15, fontWeight: '800' },
});
