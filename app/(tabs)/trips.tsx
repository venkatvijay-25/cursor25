import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import {
  AppButton,
  AppCard,
  Badge,
  Metric,
  ScreenShell,
  SectionTitle,
} from '@/src/components/primitives';
import { fonts, gradients, palette, radii, spacing, textStyles } from '@/src/design/theme';
import { useAppState } from '@/src/state/app-context';
import { formatDistance, formatMinutes } from '@/src/utils/format';

export default function TripsScreen() {
  const router = useRouter();
  const { actions, backupStop, primaryStop, selectedVehicle, state } = useAppState();
  const { routePlan } = state;

  return (
    <ScreenShell
      title="Smart routing with taste"
      subtitle="This version makes the trip planner feel like a premium mission control layer instead of a plain checklist.">
      <View style={styles.planFrame}>
        <LinearGradient colors={gradients.cobalt} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.planGradient}>
          <View style={styles.planTopRow}>
            <Badge label={routePlan.strategy} tone="info" />
            <Text style={styles.planMeta}>{selectedVehicle.name}</Text>
          </View>
          <Text style={styles.planTitle}>
            {routePlan.origin} to {routePlan.destination}
          </Text>
          <Text style={styles.planBody}>
            We lead with the primary stop, keep a clearly articulated fallback, and make the safest next action feel obvious.
          </Text>
          <View style={styles.metricRow}>
            <Metric label="Journey" value={formatDistance(routePlan.distanceKm)} />
            <Metric label="Current SOC" value={`${routePlan.currentSoc}%`} />
            <Metric label="Arrival SOC" value={`${routePlan.predictedArrivalSoc}%`} />
          </View>
        </LinearGradient>
      </View>

      <AppCard style={styles.timelineCard}>
        <SectionTitle title="Route lane" subtitle="One primary stop and one elegant backup." />
        <View style={styles.timelineRow}>
          <View style={styles.timelineColumn}>
            <View style={[styles.timelineDot, styles.timelineDotPrimary]} />
            <View style={styles.timelineLine} />
            <View style={[styles.timelineDot, styles.timelineDotMuted]} />
          </View>
          <View style={styles.timelineContent}>
            <View style={styles.timelineBlock}>
              <Text style={styles.timelineLabel}>Primary stop</Text>
              <Text style={styles.timelineTitle}>{primaryStop.name}</Text>
              <Text style={textStyles.bodyMuted}>
                {formatMinutes(routePlan.stops[0]?.etaMinutes ?? primaryStop.etaMinutes)} detour *{' '}
                {routePlan.stops[0]?.arrivalSoc ?? 31}% arrival SOC
              </Text>
            </View>
            <View style={styles.timelineBlock}>
              <Text style={styles.timelineLabel}>Fallback</Text>
              <Text style={styles.timelineTitle}>{backupStop.name}</Text>
              <Text style={textStyles.bodyMuted}>
                {formatMinutes(routePlan.stops[1]?.etaMinutes ?? backupStop.etaMinutes)} detour *{' '}
                {routePlan.stops[1]?.arrivalSoc ?? 18}% arrival SOC
              </Text>
            </View>
          </View>
        </View>
      </AppCard>

      <AppCard style={styles.primaryCard}>
        <View style={styles.stopHeader}>
          <View style={styles.stopCopy}>
            <Text style={styles.stopLabel}>Primary stop</Text>
            <Text style={styles.stopTitle}>{primaryStop.name}</Text>
            <Text style={textStyles.bodyMuted}>{primaryStop.address}</Text>
          </View>
          <Badge label="Reserve recommended" tone="success" />
        </View>
        <View style={styles.metricRow}>
          <Metric label="Queue" value={formatMinutes(primaryStop.waitMinutes)} />
          <Metric label="Power" value={primaryStop.powerLabel} />
          <Metric label="Trust" value={`${primaryStop.reliability}%`} />
        </View>
        <Text style={styles.stopNotes}>{primaryStop.notes}</Text>
      </AppCard>

      <AppCard style={styles.backupCard}>
        <View style={styles.stopHeader}>
          <View style={styles.stopCopy}>
            <Text style={styles.stopLabel}>Backup stop</Text>
            <Text style={styles.stopTitle}>{backupStop.name}</Text>
            <Text style={textStyles.bodyMuted}>{backupStop.address}</Text>
          </View>
          <Badge label={backupStop.status} tone={backupStop.status === 'Risky' ? 'danger' : 'warning'} />
        </View>
        <View style={styles.metricRow}>
          <Metric label="Queue" value={formatMinutes(backupStop.waitMinutes)} />
          <Metric label="Support" value={`${backupStop.supportEtaMinutes} min`} />
          <Metric label="Trust" value={`${backupStop.reliability}%`} />
        </View>
        <Text style={styles.stopNotes}>{backupStop.notes}</Text>
      </AppCard>

      <AppCard>
        <SectionTitle title="What happens next" />
        <View style={styles.nextSteps}>
          <Text style={styles.nextStep}>1. Confirming the route carries the charger context into booking.</Text>
          <Text style={styles.nextStep}>2. Reservation protects the arrival window and the bay.</Text>
          <Text style={styles.nextStep}>3. Check-in decides whether the user lands in the live session or recovery path.</Text>
        </View>
      </AppCard>

      <View style={styles.actionStack}>
        <AppButton
          label="Confirm route"
          onPress={() => {
            actions.selectStation(primaryStop.id);
            router.push('/booking');
          }}
        />
        <AppButton
          label="Review fallback"
          variant="secondary"
          onPress={() => router.push('/alerts/low-battery')}
        />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  planFrame: {
    borderRadius: radii.xl,
    overflow: 'hidden',
    shadowColor: palette.shadow,
    shadowOpacity: 0.15,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 18 },
    elevation: 12,
  },
  planGradient: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  planTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
    alignItems: 'center',
  },
  planMeta: {
    color: 'rgba(255, 255, 255, 0.76)',
    fontFamily: fonts.labelStrong,
    fontSize: 11,
    letterSpacing: 0.75,
    textTransform: 'uppercase',
  },
  planTitle: {
    color: palette.surface,
    fontFamily: fonts.display,
    fontSize: 34,
    lineHeight: 36,
    letterSpacing: -1,
  },
  planBody: {
    color: 'rgba(255, 255, 255, 0.84)',
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
  },
  metricRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  timelineCard: {
    backgroundColor: 'rgba(255, 252, 247, 0.82)',
  },
  timelineRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  timelineColumn: {
    alignItems: 'center',
  },
  timelineDot: {
    width: 14,
    height: 14,
    borderRadius: radii.pill,
  },
  timelineDotPrimary: {
    backgroundColor: palette.primary,
  },
  timelineDotMuted: {
    backgroundColor: palette.accent,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    minHeight: 68,
    backgroundColor: palette.surfaceStrong,
    marginVertical: spacing.xs,
  },
  timelineContent: {
    flex: 1,
    gap: spacing.lg,
  },
  timelineBlock: {
    gap: spacing.xxs,
  },
  timelineLabel: {
    color: palette.textSoft,
    fontFamily: fonts.labelStrong,
    fontSize: 11,
    letterSpacing: 0.65,
    textTransform: 'uppercase',
  },
  timelineTitle: {
    color: palette.text,
    fontFamily: fonts.title,
    fontSize: 20,
  },
  primaryCard: {
    backgroundColor: '#F6FFF9',
  },
  backupCard: {
    backgroundColor: '#FFFBF4',
  },
  stopHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  stopCopy: {
    flex: 1,
    gap: spacing.xxs,
  },
  stopLabel: {
    color: palette.textSoft,
    fontFamily: fonts.labelStrong,
    fontSize: 11,
    letterSpacing: 0.65,
    textTransform: 'uppercase',
  },
  stopTitle: {
    color: palette.text,
    fontFamily: fonts.title,
    fontSize: 24,
    lineHeight: 28,
  },
  stopNotes: {
    color: palette.textMuted,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 21,
  },
  nextSteps: {
    gap: spacing.sm,
  },
  nextStep: {
    color: palette.text,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
  },
  actionStack: {
    gap: spacing.sm,
  },
});
