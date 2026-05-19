import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useTheme } from '../../hooks/useTheme';
import { useTranslation } from '../../hooks/useTranslation';

const TABS = [
  { name: 'Home', icon: '🏠', iconActive: '🏠' },
  { name: 'Workout', icon: '🏋️', iconActive: '🏋️' },
  { name: 'Progress', icon: '📊', iconActive: '📊' },
  { name: 'Nutrition', icon: '🥗', iconActive: '🥗' },
  { name: 'Profile', icon: '👤', iconActive: '👤' },
];

export const CustomTabBar: React.FC<BottomTabBarProps> = ({ state, navigation }) => {
  const C = useTheme();
  const { t } = useTranslation();
  const labels: Record<string, string> = {
    Home: t.home, Workout: t.workout, Progress: t.progress, Nutrition: t.nutrition, Profile: t.profile,
  };

  return (
    <View style={[styles.container, { backgroundColor: C.card, borderTopColor: C.border }]}>
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const tab = TABS.find(t => t.name === route.name) || TABS[0];
        return (
          <TouchableOpacity
            key={route.key}
            style={styles.tab}
            onPress={() => navigation.navigate(route.name)}
            activeOpacity={0.7}
          >
            <View style={[styles.iconWrap, isFocused && { backgroundColor: C.primary + '22' }]}>
              <Text style={[styles.icon, isFocused && styles.iconActive]}>{tab.icon}</Text>
            </View>
            <Text style={[styles.label, { color: isFocused ? C.primary : C.textTertiary }]}>
              {labels[route.name] || route.name}
            </Text>
            {isFocused && <View style={[styles.indicator, { backgroundColor: C.primary }]} />}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row', borderTopWidth: 1,
    paddingBottom: Platform.OS === 'ios' ? 20 : 8,
    paddingTop: 8,
  },
  tab: { flex: 1, alignItems: 'center', position: 'relative' },
  iconWrap: { width: 44, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 2 },
  icon: { fontSize: 20, opacity: 0.5 },
  iconActive: { opacity: 1 },
  label: { fontSize: 10, fontWeight: '700' },
  indicator: { position: 'absolute', top: 0, width: 24, height: 3, borderRadius: 2 },
});
