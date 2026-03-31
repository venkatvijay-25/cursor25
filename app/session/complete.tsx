import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import {
  AppButton,
  AppCard,
  Badge,
  InfoRow,
  ScreenShell,
  SectionTitle,
} from '@/src/components/primitives';
import { fonts, gradients, palette, radii, spacing, textStyles } from '@/src/design/theme';
import { useAppState } from '@/src/state/app-context';
import { formatCurrency, formatMinutes } from '@/src/utils/format';

export default function SessionCompleteScreen() {
  const router = useRouter();
  const { state, stations, selectedStation, actions } = useAppState();
  const latestSession = state.sessionHistory[0];
  const sessionStation =
    stations.find((station) => station.id === latestSession?.stationId) ?? selectedStation;
  const [rating, setRating] = useState(state.feedbackRating ?? 5);

  if (!latestSession) {
    return (
      <ScreenShell title="Session complete" subtitle="No recent session found yet.">
        <AppCard>
          <Text style={textStyles.bodyMuted}>Start and end a session to populate the receipt experience.</Text>
        </AppCard>
      </ScreenShell>
    );
  }

  return (
    <ScreenShell
      title="A polished finish"
      subtitle="Receipt, delight, and feedback now close the experience with stronger emotional payoff.">
      <View style={styles.heroFrame}>
        <LinearGradient colors={gradients.action} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.heroGradient}>
          <Badge label="Charge complete" tone="success" />
          <Text style={styles.heroTitle}>{sessionStation.name}</Text>
          <Text style={styles.heroBody}>
            The session is complete and the user now lands in a celebratory but still practical finish state.
          </Text>
          <View style={styles.heroStats}>
            <View style={styles.heroStat}>
              <Text style={styles.heroStatValue}>{latestSession.energyKwh.toFixed(1)} kWh</Text>
              <Text style={styles.heroStatLabel}>energy</Text>
            </View>
            <View style={styles.heroStat}>
              <Text style={styles.heroStatValue}>{formatCurrency(latestSession.totalInr)}</Text>
              <Text style={styles.heroStatLabel}>total</Text>
            </View>
          </View>
        </LinearGradient>
      </View>

      <AppCard style={styles.receiptCard}>
        <SectionTitle title="Receipt snapshot" />
        <InfoRow label="Session date" value={latestSession.dateLabel} />
        <InfoRow label="Duration" value={formatMinutes(latestSession.durationMinutes)} />
        <InfoRow label="Energy delivered" value={`${latestSession.energyKwh.toFixed(1)} kWh`} />
        <InfoRow label="Invoice" value={latestSession.invoiceId} />
      </AppCard>

      <AppCard>
        <SectionTitle title="Rate the journey" subtitle="A premium product asks for feedback in a way that feels composed." />
        <View style={styles.ratingRow}>
          {[1, 2, 3, 4, 5].map((value) => {
            const active = value === rating;
            return (
              <Pressable
                key={value}
                onPress={() => setRating(value)}
                style={[styles.ratingChip, active && styles.ratingChipActive]}>
                <Text style={[styles.ratingLabel, active && styles.ratingLabelActive]}>{value}</Text>
              </Pressable>
            );
          })}
        </View>
      </AppCard>

      <View style={styles.actionStack}>
        <AppButton
          label="Leave feedback and finish"
          onPress={() => {
            actions.setFeedback(rating);
            router.replace('/payments');
          }}
        />
        <AppButton label="View receipt" variant="secondary" onPress={() => router.replace('/payments')} />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  heroFrame: {
    borderRadius: radii.xl,
    overflow: 'hidden',
  },
  heroGradient: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  heroTitle: {
    color: palette.surface,
    fontFamily: fonts.display,
    fontSize: 34,
    lineHeight: 36,
    letterSpacing: -1,
  },
  heroBody: {
    color: 'rgba(255, 255, 255, 0.84)',
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
  },
  heroStats: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  heroStat: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderRadius: radii.md,
    padding: spacing.md,
    gap: spacing.xxs,
  },
  heroStatValue: {
    color: palette.surface,
    fontFamily: fonts.display,
    fontSize: 24,
    lineHeight: 26,
  },
  heroStatLabel: {
    color: 'rgba(255, 255, 255, 0.78)',
    fontFamily: fonts.labelStrong,
    fontSize: 11,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  receiptCard: {
    backgroundColor: '#F4FFF8',
  },
  ratingRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  ratingChip: {
    width: 52,
    height: 52,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: palette.borderSoft,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 252, 247, 0.74)',
  },
  ratingChipActive: {
    backgroundColor: palette.primaryDeep,
    borderColor: palette.primaryDeep,
  },
  ratingLabel: {
    color: palette.text,
    fontFamily: fonts.displaySoft,
    fontSize: 18,
  },
  ratingLabelActive: {
    color: palette.surface,
  },
  actionStack: {
    gap: spacing.sm,
  },
});
