import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import {
  AppButton,
  AppCard,
  Badge,
  InfoRow,
  Metric,
  ProgressTrack,
  ScreenShell,
  SectionTitle,
} from '@/src/components/primitives';
import { fonts, gradients, palette, radii, spacing, textStyles } from '@/src/design/theme';
import { useAppState } from '@/src/state/app-context';
import { formatCurrency, formatMinutes } from '@/src/utils/format';

export default function SessionScreen() {
  const router = useRouter();
  const { actions, selectedStation, state } = useAppState();
  const { activeSession, reservation } = state;

  if (!activeSession) {
    return (
      <ScreenShell
        title="Charging, elevated"
        subtitle="This lane handles the premium pre-session state and the live session state without losing flow context.">
        {reservation ? (
          <AppCard style={styles.readinessCard}>
            <Badge label="Reserved and ready" tone="success" />
            <Text style={textStyles.title}>Your bay is waiting at {selectedStation.name}.</Text>
            <Text style={textStyles.bodyMuted}>
              Check-in stays close to the session so the user always feels one tap away from progress.
            </Text>
            <InfoRow label="Reserved bay" value={reservation.bayLabel} />
            <InfoRow label="Slot window" value={reservation.slotLabel} />
            <InfoRow label="Valid until" value={reservation.validUntil} />
            <View style={styles.actionStack}>
              <AppButton label="Open check-in" onPress={() => router.push('/check-in')} />
              <AppButton
                label="Need support"
                variant="secondary"
                onPress={() => router.push('/(tabs)/support')}
              />
            </View>
          </AppCard>
        ) : (
          <AppCard style={styles.emptyCard}>
            <Badge label="No live charge" tone="neutral" />
            <Text style={textStyles.title}>Nothing is charging right now.</Text>
            <Text style={textStyles.bodyMuted}>
              This empty state still feels intentional, with clear pathways back into discovery or route planning.
            </Text>
            <View style={styles.actionStack}>
              <AppButton label="Find chargers" onPress={() => router.push('/(tabs)')} />
              <AppButton
                label="Trip planner"
                variant="ghost"
                onPress={() => router.push('/(tabs)/trips')}
              />
            </View>
          </AppCard>
        )}
      </ScreenShell>
    );
  }

  return (
    <ScreenShell
      title="Live session control"
      subtitle="A stronger visual rhythm makes the charging state feel like a flagship product moment.">
      <View style={styles.heroFrame}>
        <LinearGradient colors={gradients.action} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.heroGradient}>
          <View style={styles.liveHeader}>
            <View style={styles.liveCopy}>
              <Badge label="Charging live" tone="success" />
              <Text style={styles.heroTitle}>{selectedStation.name}</Text>
              <Text style={styles.heroBody}>
                {activeSession.bayLabel} * {selectedStation.powerLabel}
              </Text>
            </View>
            <View style={styles.socOrb}>
              <Text style={styles.socValue}>{activeSession.socNow}%</Text>
              <Text style={styles.socLabel}>SOC</Text>
            </View>
          </View>
          <ProgressTrack
            progress={activeSession.progress}
            leftLabel={`${activeSession.socStart}% start`}
            rightLabel={`${activeSession.targetSoc}% target`}
          />
          <View style={styles.metricRow}>
            <Metric label="Elapsed" value={formatMinutes(activeSession.elapsedMinutes)} />
            <Metric label="Power" value={`${activeSession.powerKw} kW`} />
            <Metric label="Spend" value={formatCurrency(activeSession.costInr)} />
          </View>
        </LinearGradient>
      </View>

      <AppCard style={styles.detailCard}>
        <SectionTitle
          title="Session intelligence"
          subtitle="Trust data remains visible during the highest-stress moment."
        />
        <InfoRow label="Wait confidence" value={`${selectedStation.reliability}%`} />
        <InfoRow label="Support SLA" value={`${selectedStation.supportEtaMinutes} min`} />
        <InfoRow label="Connector family" value={selectedStation.connectors.join(', ')} />
      </AppCard>

      <AppCard>
        <SectionTitle title="Safeguards" />
        <View style={styles.guardrailList}>
          <Text style={styles.guardrailItem}>Live power and spend are visible at all times.</Text>
          <Text style={styles.guardrailItem}>Issue reporting uses the same recovery language as failed starts.</Text>
          <Text style={styles.guardrailItem}>Ending the session flows directly into receipt and feedback.</Text>
        </View>
      </AppCard>

      <View style={styles.actionStack}>
        <AppButton
          label="End session and view receipt"
          onPress={() => {
            actions.endSession();
            router.push('/session/complete');
          }}
        />
        <AppButton
          label="Report an issue"
          variant="secondary"
          onPress={() => {
            actions.openSupportTicket(
              'Charging session issue',
              `Driver reported an issue while charging at ${selectedStation.name}.`
            );
            router.push('/(tabs)/support');
          }}
        />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  readinessCard: {
    backgroundColor: '#F4FFF9',
  },
  emptyCard: {
    backgroundColor: 'rgba(255, 252, 247, 0.86)',
  },
  heroFrame: {
    borderRadius: radii.xl,
    overflow: 'hidden',
    shadowColor: palette.shadow,
    shadowOpacity: 0.16,
    shadowRadius: 28,
    shadowOffset: { width: 0, height: 18 },
    elevation: 14,
  },
  heroGradient: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  liveHeader: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'center',
  },
  liveCopy: {
    flex: 1,
    gap: spacing.xs,
  },
  heroTitle: {
    color: palette.surface,
    fontFamily: fonts.display,
    fontSize: 34,
    lineHeight: 36,
    letterSpacing: -1,
  },
  heroBody: {
    color: 'rgba(255, 255, 255, 0.82)',
    fontFamily: fonts.body,
    fontSize: 14,
  },
  socOrb: {
    width: 112,
    height: 112,
    borderRadius: radii.pill,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xxs,
  },
  socValue: {
    color: palette.surface,
    fontFamily: fonts.display,
    fontSize: 30,
    lineHeight: 32,
  },
  socLabel: {
    color: 'rgba(255, 255, 255, 0.78)',
    fontFamily: fonts.labelStrong,
    fontSize: 11,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  metricRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  detailCard: {
    backgroundColor: 'rgba(255, 252, 247, 0.84)',
  },
  guardrailList: {
    gap: spacing.sm,
  },
  guardrailItem: {
    color: palette.text,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
  },
  actionStack: {
    gap: spacing.sm,
  },
});
