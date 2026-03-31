import { LinearGradient } from 'expo-linear-gradient';
import { useSegments } from 'expo-router';
import React, { ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { clampProgress } from '@/src/utils/format';
import { fonts, gradients, palette, radii, shadows, spacing, textStyles } from '@/src/design/theme';

type ScreenShellProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  scroll?: boolean;
};

export function ScreenShell({
  title,
  subtitle,
  children,
  footer,
  scroll = true,
}: ScreenShellProps) {
  const insets = useSafeAreaInsets();
  const segments = useSegments();
  const insideTabs = segments.includes('(tabs)');
  const bottomPadding = spacing.xxxl + insets.bottom + (insideTabs ? 108 : spacing.lg);
  const footerPadding = 180 + insets.bottom;

  const content = (
    <>
      <View style={styles.headerShell}>
        <View style={styles.topPills}>
          <View style={styles.topPill}>
            <Text style={styles.topPillText}>VoltFlow Atelier</Text>
          </View>
          <View style={styles.topPillMuted}>
            <Text style={styles.topPillTextMuted}>Live product</Text>
          </View>
        </View>
        <Text style={textStyles.hero}>{title}</Text>
        {subtitle ? <Text style={styles.headerSubtitle}>{subtitle}</Text> : null}
      </View>
      {children}
    </>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right', 'bottom']}>
      <View pointerEvents="none" style={styles.backdrop}>
        <LinearGradient colors={gradients.screen} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.backdropFill} />
        <View style={[styles.orb, styles.orbMint]} />
        <View style={[styles.orb, styles.orbCobalt]} />
        <View style={[styles.orb, styles.orbWarm]} />
      </View>
      {scroll ? (
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: footer ? footerPadding : bottomPadding },
          ]}
          showsVerticalScrollIndicator={false}>
          {content}
        </ScrollView>
      ) : (
        <View style={[styles.scrollContent, { paddingBottom: footer ? footerPadding : bottomPadding }]}>
          {content}
        </View>
      )}
      {footer ? <View style={styles.footer}>{footer}</View> : null}
    </SafeAreaView>
  );
}

export function AppCard({
  children,
  style,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function AppButton({
  label,
  onPress,
  variant = 'primary',
  loading,
  disabled,
  style,
}: {
  label: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const textStyle =
    variant === 'primary'
      ? styles.buttonTextPrimary
      : variant === 'secondary'
        ? styles.buttonTextSecondary
        : styles.buttonTextGhost;

  const content = loading ? (
    <ActivityIndicator color={variant === 'ghost' ? palette.text : palette.surface} />
  ) : (
    <Text style={[styles.buttonText, textStyle]}>{label}</Text>
  );

  if (variant === 'primary') {
    return (
      <Pressable disabled={disabled || loading} onPress={onPress} style={style}>
        <LinearGradient
          colors={gradients.action}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.button, styles.primaryButton, disabled && styles.disabledButton]}>
          {content}
        </LinearGradient>
      </Pressable>
    );
  }

  return (
    <Pressable
      disabled={disabled || loading}
      onPress={onPress}
      style={[
        styles.button,
        variant === 'secondary' ? styles.secondaryButton : styles.ghostButton,
        disabled && styles.disabledButton,
        style,
      ]}>
      {content}
    </Pressable>
  );
}

export function Badge({
  label,
  tone = 'neutral',
}: {
  label: string;
  tone?: 'success' | 'warning' | 'danger' | 'neutral' | 'info';
}) {
  const toneStyle =
    tone === 'success'
      ? styles.badgeSuccess
      : tone === 'warning'
        ? styles.badgeWarning
        : tone === 'danger'
          ? styles.badgeDanger
          : tone === 'info'
            ? styles.badgeInfo
            : styles.badgeNeutral;

  return (
    <View style={[styles.badge, toneStyle]}>
      <Text style={styles.badgeText}>{label}</Text>
    </View>
  );
}

export function SectionTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={textStyles.sectionTitle}>{title}</Text>
      {subtitle ? <Text style={textStyles.bodyMuted}>{subtitle}</Text> : null}
    </View>
  );
}

export function InfoRow({
  label,
  value,
  valueStyle,
}: {
  label: string;
  value: string;
  valueStyle?: StyleProp<TextStyle>;
}) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={[styles.infoValue, valueStyle]}>{value}</Text>
    </View>
  );
}

export function ProgressTrack({
  progress,
  leftLabel,
  rightLabel,
}: {
  progress: number;
  leftLabel?: string;
  rightLabel?: string;
}) {
  return (
    <View style={styles.progressWrap}>
      <View style={styles.progressTrack}>
        <LinearGradient
          colors={gradients.action}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.progressFill, { width: `${clampProgress(progress) * 100}%` }]}
        />
      </View>
      {(leftLabel || rightLabel) ? (
        <View style={styles.progressLabels}>
          <Text style={styles.progressLabel}>{leftLabel}</Text>
          <Text style={styles.progressLabel}>{rightLabel}</Text>
        </View>
      ) : null}
    </View>
  );
}

export function Metric({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <View style={styles.metricCard}>
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: palette.background,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  backdropFill: {
    ...StyleSheet.absoluteFillObject,
  },
  orb: {
    position: 'absolute',
    borderRadius: radii.pill,
  },
  orbMint: {
    width: 220,
    height: 220,
    top: -72,
    right: -32,
    backgroundColor: 'rgba(22, 210, 143, 0.14)',
  },
  orbCobalt: {
    width: 184,
    height: 184,
    top: 92,
    left: -70,
    backgroundColor: 'rgba(37, 99, 235, 0.08)',
  },
  orbWarm: {
    width: 250,
    height: 250,
    bottom: 140,
    right: -118,
    backgroundColor: 'rgba(244, 180, 81, 0.1)',
  },
  scrollContent: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    gap: spacing.lg,
  },
  headerShell: {
    gap: spacing.sm,
    paddingTop: spacing.xs,
  },
  topPills: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  topPill: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.borderSoft,
    ...shadows.card,
  },
  topPillMuted: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
    backgroundColor: 'rgba(255, 252, 247, 0.7)',
    borderWidth: 1,
    borderColor: palette.borderSoft,
  },
  topPillText: {
    fontFamily: fonts.labelStrong,
    fontSize: 11,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: palette.text,
  },
  topPillTextMuted: {
    fontFamily: fonts.labelStrong,
    fontSize: 11,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: palette.textSoft,
  },
  headerSubtitle: {
    ...textStyles.body,
    color: palette.textMuted,
    maxWidth: '92%',
  },
  footer: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
    backgroundColor: 'rgba(247, 241, 231, 0.86)',
  },
  card: {
    backgroundColor: palette.surface,
    borderRadius: radii.lg,
    padding: spacing.md,
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: palette.borderSoft,
    ...shadows.card,
  },
  button: {
    minHeight: 58,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButton: {
    ...shadows.floating,
  },
  secondaryButton: {
    backgroundColor: palette.text,
    borderWidth: 1,
    borderColor: palette.text,
  },
  ghostButton: {
    backgroundColor: 'rgba(255, 252, 247, 0.72)',
    borderWidth: 1,
    borderColor: palette.borderStrong,
  },
  disabledButton: {
    opacity: 0.58,
  },
  buttonText: {
    fontFamily: fonts.bodyStrong,
    fontSize: 15,
    lineHeight: 20,
  },
  buttonTextPrimary: {
    color: palette.surface,
  },
  buttonTextSecondary: {
    color: palette.surface,
  },
  buttonTextGhost: {
    color: palette.text,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
  },
  badgeNeutral: {
    backgroundColor: palette.surfaceMuted,
  },
  badgeSuccess: {
    backgroundColor: 'rgba(15, 157, 105, 0.14)',
  },
  badgeWarning: {
    backgroundColor: 'rgba(216, 138, 24, 0.16)',
  },
  badgeDanger: {
    backgroundColor: 'rgba(221, 96, 88, 0.14)',
  },
  badgeInfo: {
    backgroundColor: 'rgba(37, 99, 235, 0.14)',
  },
  badgeText: {
    fontFamily: fonts.labelStrong,
    fontSize: 10,
    letterSpacing: 0.65,
    textTransform: 'uppercase',
    color: palette.text,
  },
  sectionHeader: {
    gap: spacing.xs,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.xs,
  },
  infoLabel: {
    ...textStyles.bodyMuted,
    flex: 1,
  },
  infoValue: {
    flexShrink: 1,
    textAlign: 'right',
    color: palette.text,
    fontFamily: fonts.bodyStrong,
    fontSize: 14,
  },
  progressWrap: {
    gap: spacing.xs,
  },
  progressTrack: {
    height: 12,
    borderRadius: radii.pill,
    backgroundColor: palette.surfaceMuted,
    overflow: 'hidden',
  },
  progressFill: {
    height: 12,
    borderRadius: radii.pill,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressLabel: {
    fontFamily: fonts.label,
    fontSize: 11,
    letterSpacing: 0.45,
    color: palette.textSoft,
  },
  metricCard: {
    flex: 1,
    minHeight: 96,
    backgroundColor: 'rgba(255, 255, 255, 0.72)',
    borderRadius: radii.md,
    padding: spacing.sm,
    gap: spacing.xs,
    borderWidth: 1,
    borderColor: palette.borderSoft,
  },
  metricValue: {
    ...textStyles.metric,
  },
  metricLabel: {
    ...textStyles.bodyMuted,
    fontSize: 13,
  },
});
