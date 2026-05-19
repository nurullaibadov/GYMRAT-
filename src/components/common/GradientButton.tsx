import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { useTheme } from '../../hooks/useTheme';

interface Props {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  icon?: string;
}

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export const GradientButton: React.FC<Props> = ({
  title, onPress, variant = 'primary', size = 'md',
  disabled, loading, style, textStyle, icon,
}) => {
  const C = useTheme();
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const handlePressIn = () => { scale.value = withSpring(0.95); };
  const handlePressOut = () => { scale.value = withSpring(1); };

  const heights = { sm: 40, md: 52, lg: 60 };
  const fontSizes = { sm: 13, md: 15, lg: 17 };

  const isOutline = variant === 'outline';
  const isGhost = variant === 'ghost';

  const content = (
    <AnimatedTouchable
      style={[styles.base, { height: heights[size], borderRadius: heights[size] / 2, opacity: disabled ? 0.5 : 1 }, isOutline && { borderWidth: 1.5, borderColor: C.primary }, isGhost && { backgroundColor: 'transparent' }, style, animStyle]}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || loading}
      activeOpacity={1}
    >
      {loading ? (
        <ActivityIndicator color={isOutline || isGhost ? C.primary : '#fff'} />
      ) : (
        <Text style={[styles.text, { fontSize: fontSizes[size], color: isOutline || isGhost ? C.primary : '#fff' }, textStyle]}>
          {icon ? `${icon}  ` : ''}{title}
        </Text>
      )}
    </AnimatedTouchable>
  );

  if (variant === 'primary') {
    return (
      <Animated.View style={[{ borderRadius: heights[size] / 2 }, style, animStyle]}>
        <LinearGradient colors={C.gradientPrimary as [string, string]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={[styles.base, { height: heights[size], borderRadius: heights[size] / 2, opacity: disabled ? 0.5 : 1 }]}>
          <TouchableOpacity style={styles.inner} onPress={onPress} onPressIn={handlePressIn} onPressOut={handlePressOut} disabled={disabled || loading} activeOpacity={0.9}>
            {loading ? <ActivityIndicator color="#fff" /> : (
              <Text style={[styles.text, { fontSize: fontSizes[size] }, textStyle]}>{icon ? `${icon}  ` : ''}{title}</Text>
            )}
          </TouchableOpacity>
        </LinearGradient>
      </Animated.View>
    );
  }

  if (variant === 'secondary') {
    return (
      <Animated.View style={[{ borderRadius: heights[size] / 2 }, style, animStyle]}>
        <LinearGradient colors={C.gradientSecondary as [string, string]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={[styles.base, { height: heights[size], borderRadius: heights[size] / 2, opacity: disabled ? 0.5 : 1 }]}>
          <TouchableOpacity style={styles.inner} onPress={onPress} disabled={disabled || loading} activeOpacity={0.9}>
            {loading ? <ActivityIndicator color="#fff" /> : (
              <Text style={[styles.text, { fontSize: fontSizes[size] }, textStyle]}>{icon ? `${icon}  ` : ''}{title}</Text>
            )}
          </TouchableOpacity>
        </LinearGradient>
      </Animated.View>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  base: { justifyContent: 'center', alignItems: 'center', paddingHorizontal: 24 },
  inner: { flex: 1, width: '100%', justifyContent: 'center', alignItems: 'center' },
  text: { fontWeight: '700', letterSpacing: 0.5 },
});
