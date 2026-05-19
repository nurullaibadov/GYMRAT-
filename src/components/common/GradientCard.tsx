import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { useTheme } from '../../hooks/useTheme';

interface Props {
  title: string;
  subtitle?: string;
  icon?: string;
  color?: string;
  gradient?: [string, string];
  onPress?: () => void;
  style?: ViewStyle;
  right?: React.ReactNode;
  badge?: string;
}

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export const GradientCard: React.FC<Props> = ({
  title, subtitle, icon, color, gradient, onPress, style, right, badge,
}) => {
  const C = useTheme();
  const scale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const handlePressIn = () => { scale.value = withSpring(0.97); };
  const handlePressOut = () => { scale.value = withSpring(1); };

  const inner = (
    <View style={styles.inner}>
      {icon && (
        <View style={[styles.iconWrap, { backgroundColor: (color || C.primary) + '22' }]}>
          <Text style={styles.icon}>{icon}</Text>
        </View>
      )}
      <View style={styles.textWrap}>
        <Text style={[styles.title, { color: C.text }]} numberOfLines={1}>{title}</Text>
        {subtitle && <Text style={[styles.subtitle, { color: C.textSecondary }]} numberOfLines={2}>{subtitle}</Text>}
      </View>
      {badge && (
        <View style={[styles.badge, { backgroundColor: color || C.primary }]}>
          <Text style={styles.badgeText}>{badge}</Text>
        </View>
      )}
      {right}
    </View>
  );

  if (gradient) {
    return (
      <Animated.View style={[{ borderRadius: 16 }, style, animStyle]}>
        <LinearGradient colors={gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[styles.card, { backgroundColor: undefined }]}>
          {onPress ? (
            <TouchableOpacity onPress={onPress} onPressIn={handlePressIn} onPressOut={handlePressOut} activeOpacity={0.9} style={styles.touchable}>
              {inner}
            </TouchableOpacity>
          ) : inner}
        </LinearGradient>
      </Animated.View>
    );
  }

  if (onPress) {
    return (
      <AnimatedTouchable
        style={[styles.card, { backgroundColor: C.card, borderColor: C.border, borderWidth: 1 }, style, animStyle]}
        onPress={onPress} onPressIn={handlePressIn} onPressOut={handlePressOut} activeOpacity={1}
      >
        {inner}
      </AnimatedTouchable>
    );
  }

  return (
    <View style={[styles.card, { backgroundColor: C.card, borderColor: C.border, borderWidth: 1 }, style]}>
      {inner}
    </View>
  );
};

const styles = StyleSheet.create({
  card: { borderRadius: 16, padding: 16 },
  touchable: { flex: 1 },
  inner: { flexDirection: 'row', alignItems: 'center' },
  iconWrap: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  icon: { fontSize: 22 },
  textWrap: { flex: 1 },
  title: { fontSize: 15, fontWeight: '700', marginBottom: 2 },
  subtitle: { fontSize: 12, lineHeight: 16 },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: '700' },
});
