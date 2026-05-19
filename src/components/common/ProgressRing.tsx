import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import Animated, { useSharedValue, useAnimatedProps, withTiming } from 'react-native-reanimated';
import { useTheme } from '../../hooks/useTheme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface Props {
  progress: number; // 0-1
  size?: number;
  strokeWidth?: number;
  color?: string;
  label?: string;
  sublabel?: string;
  style?: ViewStyle;
}

export const ProgressRing: React.FC<Props> = ({
  progress, size = 100, strokeWidth = 8, color, label, sublabel, style,
}) => {
  const C = useTheme();
  const clr = color || C.primary;
  const r = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * r;
  const animProgress = useSharedValue(0);

  React.useEffect(() => {
    animProgress.value = withTiming(progress, { duration: 1000 });
  }, [progress]);

  const animProps = useAnimatedProps(() => ({
    strokeDashoffset: circumference * (1 - animProgress.value),
  }));

  return (
    <View style={[styles.container, { width: size, height: size }, style]}>
      <Svg width={size} height={size}>
        <Circle
          cx={size / 2} cy={size / 2} r={r}
          stroke={C.border} strokeWidth={strokeWidth} fill="transparent"
        />
        <AnimatedCircle
          cx={size / 2} cy={size / 2} r={r}
          stroke={clr} strokeWidth={strokeWidth} fill="transparent"
          strokeDasharray={circumference}
          animatedProps={animProps}
          strokeLinecap="round"
          rotation="-90" origin={`${size / 2}, ${size / 2}`}
        />
      </Svg>
      <View style={styles.center}>
        {label && <Text style={[styles.label, { color: C.text }]}>{label}</Text>}
        {sublabel && <Text style={[styles.sublabel, { color: C.textSecondary }]}>{sublabel}</Text>}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center' },
  center: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  label: { fontSize: 16, fontWeight: '700' },
  sublabel: { fontSize: 11, marginTop: 2 },
});
