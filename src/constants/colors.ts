export const DARK_COLORS = {
  // Backgrounds
  background: '#0A0A0F',
  backgroundSecondary: '#12121A',
  backgroundTertiary: '#1A1A28',
  card: '#15151F',
  cardSecondary: '#1E1E2E',

  // Accents
  primary: '#6C63FF',
  primaryLight: '#8B84FF',
  primaryDark: '#4F46E5',
  secondary: '#FF6584',
  secondaryLight: '#FF8FA3',
  accent: '#43E97B',
  accentLight: '#6EFFA0',
  gold: '#FFD700',
  orange: '#FF8C42',
  cyan: '#00D4FF',

  // Text
  text: '#FFFFFF',
  textSecondary: '#B0B0C8',
  textTertiary: '#6B6B8A',
  textMuted: '#444466',

  // UI Elements
  border: '#2A2A3E',
  borderLight: '#3A3A52',
  divider: '#1E1E2E',
  overlay: 'rgba(10,10,15,0.8)',
  shadow: 'rgba(0,0,0,0.5)',

  // Status
  success: '#43E97B',
  warning: '#FFD700',
  error: '#FF6584',
  info: '#00D4FF',

  // Gradients (used as arrays)
  gradientPrimary: ['#6C63FF', '#4F46E5'],
  gradientSecondary: ['#FF6584', '#FF8C42'],
  gradientSuccess: ['#43E97B', '#38F9D7'],
  gradientGold: ['#FFD700', '#FF8C42'],
  gradientCard: ['#1A1A28', '#12121A'],
  gradientDark: ['#0A0A0F', '#12121A'],

  // Exercise categories
  push: '#FF6584',
  pull: '#6C63FF',
  legs: '#43E97B',
  core: '#FFD700',
  cardio: '#00D4FF',
  flexibility: '#FF8C42',
};

export const LIGHT_COLORS = {
  // Backgrounds
  background: '#F0F0F8',
  backgroundSecondary: '#FFFFFF',
  backgroundTertiary: '#E8E8F5',
  card: '#FFFFFF',
  cardSecondary: '#F5F5FF',

  // Accents
  primary: '#6C63FF',
  primaryLight: '#8B84FF',
  primaryDark: '#4F46E5',
  secondary: '#FF6584',
  secondaryLight: '#FF8FA3',
  accent: '#2DBE6C',
  accentLight: '#43E97B',
  gold: '#E6B800',
  orange: '#E5762A',
  cyan: '#0095B3',

  // Text
  text: '#12121A',
  textSecondary: '#4A4A6A',
  textTertiary: '#8080A0',
  textMuted: '#B0B0C8',

  // UI Elements
  border: '#E0E0F0',
  borderLight: '#EBEBFF',
  divider: '#F0F0F8',
  overlay: 'rgba(240,240,248,0.8)',
  shadow: 'rgba(100,100,150,0.15)',

  // Status
  success: '#2DBE6C',
  warning: '#E6B800',
  error: '#FF6584',
  info: '#0095B3',

  // Gradients
  gradientPrimary: ['#6C63FF', '#4F46E5'],
  gradientSecondary: ['#FF6584', '#FF8C42'],
  gradientSuccess: ['#2DBE6C', '#1ECEBE'],
  gradientGold: ['#E6B800', '#E5762A'],
  gradientCard: ['#FFFFFF', '#F5F5FF'],
  gradientDark: ['#F0F0F8', '#E8E8F5'],

  // Exercise categories
  push: '#FF6584',
  pull: '#6C63FF',
  legs: '#2DBE6C',
  core: '#E6B800',
  cardio: '#0095B3',
  flexibility: '#E5762A',
};

export type ColorTheme = typeof DARK_COLORS;
