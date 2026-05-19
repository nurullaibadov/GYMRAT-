import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { Exercise } from '../../types';
import { useTranslation } from '../../hooks/useTranslation';

interface Props {
  exercise: Exercise;
  onPress: () => void;
  showSets?: boolean;
  sets?: number;
  reps?: string;
  rest?: number;
}

const DIFF_COLORS: Record<string, string> = {
  easy: '#43E97B', medium: '#FFD700', hard: '#FF6584', extreme: '#9B59B6',
};
const CAT_COLORS: Record<string, string> = {
  push: '#FF6584', pull: '#6C63FF', legs: '#43E97B', core: '#FFD700', cardio: '#00D4FF', flexibility: '#FF8C42',
};

export const ExerciseCard: React.FC<Props> = ({ exercise, onPress, showSets, sets, reps, rest }) => {
  const C = useTheme();
  const { lang } = useTranslation();
  const name = lang === 'ru' ? exercise.nameRu : exercise.name;
  const diffColor = DIFF_COLORS[exercise.difficulty];
  const catColor = CAT_COLORS[exercise.category] || C.primary;

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={[styles.card, { backgroundColor: C.card, borderColor: C.border }]}>
      <View style={[styles.iconWrap, { backgroundColor: catColor + '22' }]}>
        <Text style={styles.icon}>{exercise.icon}</Text>
      </View>
      <View style={styles.content}>
        <View style={styles.top}>
          <Text style={[styles.name, { color: C.text }]} numberOfLines={1}>{name}</Text>
          <View style={[styles.diffBadge, { backgroundColor: diffColor + '22' }]}>
            <Text style={[styles.diffText, { color: diffColor }]}>{exercise.difficulty}</Text>
          </View>
        </View>
        <View style={styles.muscles}>
          {exercise.muscles.slice(0, 3).map(m => (
            <View key={m} style={[styles.muscleTag, { backgroundColor: C.backgroundTertiary }]}>
              <Text style={[styles.muscleText, { color: C.textSecondary }]}>{m}</Text>
            </View>
          ))}
        </View>
        {showSets && (
          <View style={styles.meta}>
            {sets && <Text style={[styles.metaText, { color: C.textSecondary }]}>{sets} sets</Text>}
            {reps && <Text style={[styles.metaText, { color: C.textSecondary }]}>× {reps} reps</Text>}
            {rest && <Text style={[styles.metaText, { color: C.textSecondary }]}>{rest}s rest</Text>}
          </View>
        )}
      </View>
      <Text style={[styles.arrow, { color: C.textTertiary }]}>›</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, padding: 14, marginBottom: 10, borderWidth: 1 },
  iconWrap: { width: 52, height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  icon: { fontSize: 24 },
  content: { flex: 1 },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 },
  name: { fontSize: 15, fontWeight: '700', flex: 1 },
  diffBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8, marginLeft: 8 },
  diffText: { fontSize: 10, fontWeight: '700', textTransform: 'capitalize' },
  muscles: { flexDirection: 'row', flexWrap: 'wrap', gap: 4 },
  muscleTag: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  muscleText: { fontSize: 10 },
  meta: { flexDirection: 'row', gap: 10, marginTop: 6 },
  metaText: { fontSize: 12 },
  arrow: { fontSize: 22, marginLeft: 8 },
});
