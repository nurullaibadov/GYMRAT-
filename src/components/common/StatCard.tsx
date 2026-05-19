import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

interface Props {
  icon: string;
  title: string;
  value: string;
  subtitle?: string;
  color?: string;
  delay?: number;
}

export const StatCard: React.FC<Props> = ({ icon, title, value, subtitle, color, delay = 0 }) => {
  const C = useTheme();
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(anim, { toValue: 1, delay, useNativeDriver: true, tension: 60, friction: 8 }).start();
  }, []);

  const clr = color || C.primary;

  return (
    <Animated.View style={[styles.card, { backgroundColor: C.card, borderColor: C.border, opacity: anim, transform: [{ scale: anim }] }]}>
      <View style={[styles.iconBg, { backgroundColor: clr + '20' }]}>
        <Text style={styles.icon}>{icon}</Text>
      </View>
      <Text style={[styles.value, { color: C.text }]}>{value}</Text>
      <Text style={[styles.title, { color: C.textSecondary }]}>{title}</Text>
      {subtitle && <Text style={[styles.subtitle, { color: clr }]}>{subtitle}</Text>}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1, borderRadius: 16, padding: 16, alignItems: 'center',
    borderWidth: 1, marginHorizontal: 4,
  },
  iconBg: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  icon: { fontSize: 20 },
  value: { fontSize: 22, fontWeight: '800', marginBottom: 2 },
  title: { fontSize: 11, textAlign: 'center' },
  subtitle: { fontSize: 11, fontWeight: '600', marginTop: 4 },
});
