import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { WorkoutPlan } from '../../types';
import { useTranslation } from '../../hooks/useTranslation';

interface Props {
  workout: WorkoutPlan;
  onPress: () => void;
}

export const WorkoutCard: React.FC<Props> = ({ workout, onPress }) => {
  const C = useTheme();
  const { lang } = useTranslation();
  const name = lang === 'ru' ? workout.nameRu : workout.name;
  const desc = lang === 'ru' ? workout.descriptionRu : workout.description;

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={styles.wrapper}>
      <LinearGradient
        colors={[workout.color + 'CC', workout.color + '44']}
        start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
        style={[styles.card, { borderColor: workout.color + '55' }]}
      >
        <View style={styles.top}>
          <Text style={styles.icon}>{workout.icon}</Text>
          <View style={[styles.levelBadge, { backgroundColor: '#fff2' }]}>
            <Text style={styles.levelText}>{workout.level.toUpperCase()}</Text>
          </View>
        </View>
        <Text style={styles.name} numberOfLines={1}>{name}</Text>
        <Text style={styles.desc} numberOfLines={2}>{desc}</Text>
        <View style={styles.meta}>
          <View style={styles.metaItem}>
            <Text style={styles.metaIcon}>⏱️</Text>
            <Text style={styles.metaText}>{workout.estimatedMinutes}min</Text>
          </View>
          <View style={styles.metaItem}>
            <Text style={styles.metaIcon}>📅</Text>
            <Text style={styles.metaText}>{workout.daysPerWeek}d/wk</Text>
          </View>
          <View style={styles.metaItem}>
            <Text style={styles.metaIcon}>🏋️</Text>
            <Text style={styles.metaText}>{workout.exercises.length} ex</Text>
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  wrapper: { marginBottom: 12 },
  card: { borderRadius: 20, padding: 20, borderWidth: 1 },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  icon: { fontSize: 32 },
  levelBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  levelText: { color: '#fff', fontSize: 10, fontWeight: '700', letterSpacing: 1 },
  name: { color: '#fff', fontSize: 20, fontWeight: '800', marginBottom: 6 },
  desc: { color: 'rgba(255,255,255,0.75)', fontSize: 13, lineHeight: 18, marginBottom: 14 },
  meta: { flexDirection: 'row', gap: 16 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaIcon: { fontSize: 12 },
  metaText: { color: 'rgba(255,255,255,0.9)', fontSize: 12, fontWeight: '600' },
});
