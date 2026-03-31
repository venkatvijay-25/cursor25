import { DefaultTheme, Theme } from '@react-navigation/native';
import { TextStyle, ViewStyle } from 'react-native';

export const palette = {
  background: '#F7F1E7',
  backgroundTint: '#EDF8F3',
  surface: '#FFFCF7',
  surfaceMuted: '#F3EBDF',
  surfaceStrong: '#E7DDCE',
  surfaceAccent: '#DFFFF0',
  surfaceAccentStrong: '#C0F7DE',
  text: '#102031',
  textMuted: '#4E5E72',
  textSoft: '#758399',
  primary: '#16D28F',
  primaryDeep: '#035B42',
  secondary: '#2563EB',
  accent: '#F4B451',
  accentSoft: '#FFF1D7',
  success: '#0F9D69',
  warning: '#D88A18',
  danger: '#DD6058',
  borderSoft: 'rgba(16, 32, 49, 0.08)',
  borderStrong: 'rgba(16, 32, 49, 0.16)',
  overlay: 'rgba(16, 32, 49, 0.08)',
  shadow: 'rgba(16, 32, 49, 0.18)',
  tabBackdrop: 'rgba(255, 252, 247, 0.95)',
};

export const gradients = {
  screen: ['#FFF8EE', '#EDF8F3'],
  action: ['#06654B', '#16D28F'],
  cobalt: ['#1D4ED8', '#3B82F6'],
  warmth: ['#FFF8E7', '#FFF0CC'],
  mintGlow: ['rgba(22, 210, 143, 0.24)', 'rgba(22, 210, 143, 0.02)'],
};

export const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
  xxxl: 52,
};

export const radii = {
  sm: 12,
  md: 18,
  lg: 28,
  xl: 36,
  pill: 999,
};

export const fonts = {
  display: 'SpaceGrotesk_700Bold',
  displaySoft: 'SpaceGrotesk_500Medium',
  title: 'Manrope_800ExtraBold',
  body: 'Manrope_500Medium',
  bodyStrong: 'Manrope_700Bold',
  label: 'SpaceGrotesk_500Medium',
  labelStrong: 'SpaceGrotesk_700Bold',
};

export const textStyles: Record<string, TextStyle> = {
  hero: {
    fontFamily: fonts.display,
    fontSize: 40,
    lineHeight: 42,
    letterSpacing: -1.2,
    color: palette.text,
  },
  heroCompact: {
    fontFamily: fonts.display,
    fontSize: 32,
    lineHeight: 36,
    letterSpacing: -0.8,
    color: palette.text,
  },
  title: {
    fontFamily: fonts.title,
    fontSize: 26,
    lineHeight: 30,
    letterSpacing: -0.5,
    color: palette.text,
  },
  sectionTitle: {
    fontFamily: fonts.title,
    fontSize: 20,
    lineHeight: 24,
    letterSpacing: -0.2,
    color: palette.text,
  },
  body: {
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 22,
    color: palette.text,
  },
  bodyMuted: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
    color: palette.textMuted,
  },
  label: {
    fontFamily: fonts.labelStrong,
    fontSize: 11,
    lineHeight: 15,
    letterSpacing: 0.7,
    textTransform: 'uppercase',
    color: palette.textSoft,
  },
  metric: {
    fontFamily: fonts.display,
    fontSize: 32,
    lineHeight: 34,
    letterSpacing: -0.9,
    color: palette.text,
  },
};

export const shadows: Record<string, ViewStyle> = {
  card: {
    shadowColor: palette.shadow,
    shadowOpacity: 0.1,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 14 },
    elevation: 7,
  },
  floating: {
    shadowColor: palette.shadow,
    shadowOpacity: 0.16,
    shadowRadius: 28,
    shadowOffset: { width: 0, height: 18 },
    elevation: 12,
  },
};

export const navigationTheme: Theme = {
  ...DefaultTheme,
  dark: false,
  colors: {
    ...DefaultTheme.colors,
    background: palette.background,
    card: palette.surface,
    text: palette.text,
    border: palette.borderSoft,
    primary: palette.primary,
    notification: palette.accent,
  },
};
