import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

interface Props {
  value: number;
  max: number;
  label?: string;
  color?: string;
  height?: number;
  showPercent?: boolean;
}

export const MacroBar: React.FC<Props> = ({ value, max, label, color, height = 8, showPercent }) => {
  const C = useTheme();
  const anim = useRef(new Animated.Value(0)).current;
  const pct = Math.min(value / Math.max(max, 1), 1);

  useEffect(() => {
    Animated.timing(anim, { toValue: pct, duration: 800, useNativeDriver: false }).start();
  }, [pct]);

  const width = anim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });

  return (
    <View style={styles.wrap}>
      {label && (
        <View style={styles.row}>
          <Text style={[styles.label, { color: C.textSecondary }]}>{label}</Text>
          <Text style={[styles.value, { color: C.text }]}>
            {value}g {showPercent && `(${Math.round(pct * 100)}%)`}
          </Text>
        </View>
      )}
      <View style={[styles.track, { height, backgroundColor: C.border, borderRadius: height / 2 }]}>
        <Animated.View style={[styles.fill, { width, height, backgroundColor: color || C.primary, borderRadius: height / 2 }]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: { marginBottom: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  label: { fontSize: 12 },
  value: { fontSize: 12, fontWeight: '600' },
  track: { overflow: 'hidden' },
  fill: {},
});
