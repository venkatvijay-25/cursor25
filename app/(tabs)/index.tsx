import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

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
import { formatCurrency, formatDistance, formatMinutes } from '@/src/utils/format';

export default function DiscoverScreen() {
  const router = useRouter();
  const { actions, selectedVehicle, stations, state, vehicles } = useAppState();

  const compatibleStations = stations.filter((station) =>
    station.compatibleModes.includes(selectedVehicle.mode)
  );

  return (
    <ScreenShell
      title="A world-class charging journey"
      subtitle="A richer second cut built around premium hierarchy, stronger storytelling, and a more intentional product feel.">
      <View style={styles.heroFrame}>
        <LinearGradient colors={gradients.action} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.heroGradient}>
          <View style={styles.heroTopRow}>
            <Badge label="Tonight's premium route" tone="success" />
            <Text style={styles.heroMeta}>Confidence score 94</Text>
          </View>
          <Text style={styles.heroTitle}>Your best stop is ready before you even tap.</Text>
          <Text style={styles.heroBody}>
            VoltFlow Atelier prioritizes reliability, arrival confidence, and support quality so the app feels closer to a concierge product than a utility tool.
          </Text>
          <View style={styles.metricRow}>
            <Metric label="Battery" value={`${selectedVehicle.batteryPercent}%`} />
            <Metric label="Range" value={`${selectedVehicle.rangeKm} km`} />
            <Metric label="Open support" value={`${state.supportTickets.length}`} />
          </View>
        </LinearGradient>
      </View>

      <AppCard style={styles.routePulseCard}>
        <SectionTitle
          title="Route pulse"
          subtitle="The app surfaces the next decisive moment instead of making the user hunt for it."
        />
        <View style={styles.routePulseRow}>
          <View style={styles.routePulseNode}>
            <Text style={styles.routePulseLabel}>Origin</Text>
            <Text style={styles.routePulseValue}>{state.routePlan.origin}</Text>
          </View>
          <View style={styles.routePulseLine} />
          <View style={styles.routePulseNode}>
            <Text style={styles.routePulseLabel}>Primary stop</Text>
            <Text style={styles.routePulseValue}>{compatibleStations[0]?.name ?? 'Charging stop'}</Text>
          </View>
        </View>
        <View style={styles.routeHighlights}>
          <Text style={styles.routeHighlight}>{state.routePlan.strategy} routing</Text>
          <Text style={styles.routeHighlight}>{state.routePlan.predictedArrivalSoc}% arrival SOC</Text>
          <Text style={styles.routeHighlight}>{formatDistance(state.routePlan.distanceKm)} journey</Text>
        </View>
      </AppCard>

      <SectionTitle
        title="Vehicle selector"
        subtitle="Each profile shifts the charger shortlist instantly."
      />
      <View style={styles.vehicleGrid}>
        {vehicles.map((vehicle) => {
          const active = vehicle.id === selectedVehicle.id;
          return (
            <Pressable
              key={vehicle.id}
              onPress={() => actions.selectVehicle(vehicle.id)}
              style={[styles.vehicleCard, active && styles.vehicleCardActive]}>
              <Text style={[styles.vehicleName, active && styles.vehicleNameActive]}>{vehicle.name}</Text>
              <Text style={[styles.vehicleMeta, active && styles.vehicleMetaActive]}>{vehicle.tag}</Text>
              <View style={styles.vehicleStats}>
                <Text style={[styles.vehicleStat, active && styles.vehicleStatActive]}>{vehicle.connector}</Text>
                <Text style={[styles.vehicleStat, active && styles.vehicleStatActive]}>{vehicle.rangeKm} km</Text>
              </View>
            </Pressable>
          );
        })}
      </View>

      <SectionTitle
        title="Curated charger picks"
        subtitle="The presentation version leads with the strongest options first."
      />
      {compatibleStations.map((station, index) => (
        <AppCard key={station.id} style={index === 0 ? styles.featuredStationCard : undefined}>
          <View style={styles.stationHeader}>
            <View style={styles.stationCopy}>
              <View style={styles.stationTopLine}>
                <Text style={styles.stationName}>{station.name}</Text>
                <Text style={styles.stationScore}>{station.reliability}%</Text>
              </View>
              <Text style={textStyles.bodyMuted}>
                {station.city} * {station.address}
              </Text>
            </View>
            <Badge
              label={station.status}
              tone={
                station.status === 'Available'
                  ? 'success'
                  : station.status === 'Busy'
                    ? 'warning'
                    : 'danger'
              }
            />
          </View>
          <View style={styles.metricRow}>
            <Metric label="Distance" value={formatDistance(station.distanceKm)} />
            <Metric label="ETA" value={formatMinutes(station.etaMinutes)} />
            <Metric label="Price" value={formatCurrency(station.pricePerKwh)} />
          </View>
          <Text style={styles.stationNotes}>{station.notes}</Text>
          <View style={styles.metaWrap}>
            <Text style={styles.metaChip}>{station.powerLabel}</Text>
            <Text style={styles.metaChip}>{formatMinutes(station.waitMinutes)} queue</Text>
            <Text style={styles.metaChip}>Support in {station.supportEtaMinutes} min</Text>
            <Text style={styles.metaChip}>{station.connectors.join(', ')}</Text>
          </View>
          <View style={styles.actionRow}>
            <AppButton
              label="Open station"
              onPress={() => {
                actions.selectStation(station.id);
                router.push({
                  pathname: '/station/[id]',
                  params: { id: station.id },
                });
              }}
              style={styles.actionButton}
            />
            <AppButton
              label="Plan trip"
              variant="ghost"
              onPress={() => {
                actions.selectStation(station.id);
                router.push('/(tabs)/trips');
              }}
              style={styles.actionButton}
            />
          </View>
        </AppCard>
      ))}

      <AppCard style={styles.conciergeCard}>
        <SectionTitle
          title="Concierge controls"
          subtitle="The app keeps the highest-value next actions together."
        />
        <View style={styles.actionRow}>
          <AppButton
            label="Open trip planner"
            onPress={() => router.push('/(tabs)/trips')}
            style={styles.actionButton}
          />
          <AppButton
            label="Review payments"
            variant="secondary"
            onPress={() => router.push('/payments')}
            style={styles.actionButton}
          />
        </View>
      </AppCard>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  heroFrame: {
    borderRadius: radii.xl,
    overflow: 'hidden',
    shadowColor: palette.shadow,
    shadowOpacity: 0.14,
    shadowRadius: 28,
    shadowOffset: { width: 0, height: 18 },
    elevation: 14,
  },
  heroGradient: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
    alignItems: 'center',
  },
  heroMeta: {
    color: 'rgba(255, 255, 255, 0.78)',
    fontFamily: fonts.labelStrong,
    fontSize: 11,
    letterSpacing: 0.7,
    textTransform: 'uppercase',
  },
  heroTitle: {
    color: palette.surface,
    fontFamily: fonts.display,
    fontSize: 36,
    lineHeight: 38,
    letterSpacing: -1.1,
    maxWidth: '92%',
  },
  heroBody: {
    color: 'rgba(255, 255, 255, 0.84)',
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
    maxWidth: '92%',
  },
  metricRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  routePulseCard: {
    backgroundColor: 'rgba(255, 252, 247, 0.88)',
  },
  routePulseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  routePulseNode: {
    flex: 1,
    gap: spacing.xxs,
  },
  routePulseLine: {
    width: 42,
    height: 2,
    borderRadius: radii.pill,
    backgroundColor: palette.primary,
  },
  routePulseLabel: {
    color: palette.textSoft,
    fontFamily: fonts.label,
    fontSize: 11,
    letterSpacing: 0.7,
    textTransform: 'uppercase',
  },
  routePulseValue: {
    color: palette.text,
    fontFamily: fonts.bodyStrong,
    fontSize: 15,
  },
  routeHighlights: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  routeHighlight: {
    color: palette.text,
    fontFamily: fonts.labelStrong,
    fontSize: 11,
    letterSpacing: 0.55,
    textTransform: 'uppercase',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
    backgroundColor: palette.accentSoft,
  },
  vehicleGrid: {
    gap: spacing.sm,
  },
  vehicleCard: {
    backgroundColor: 'rgba(255, 252, 247, 0.72)',
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: palette.borderSoft,
    padding: spacing.md,
    gap: spacing.xs,
  },
  vehicleCardActive: {
    backgroundColor: palette.surfaceAccent,
    borderColor: 'rgba(22, 210, 143, 0.34)',
  },
  vehicleName: {
    color: palette.text,
    fontFamily: fonts.title,
    fontSize: 20,
  },
  vehicleNameActive: {
    color: palette.primaryDeep,
  },
  vehicleMeta: {
    color: palette.textMuted,
    fontFamily: fonts.body,
    fontSize: 14,
  },
  vehicleMetaActive: {
    color: palette.primaryDeep,
  },
  vehicleStats: {
    flexDirection: 'row',
    gap: spacing.xs,
    flexWrap: 'wrap',
  },
  vehicleStat: {
    color: palette.textSoft,
    fontFamily: fonts.labelStrong,
    fontSize: 11,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
    backgroundColor: palette.surfaceMuted,
  },
  vehicleStatActive: {
    color: palette.primaryDeep,
    backgroundColor: palette.surfaceAccentStrong,
  },
  featuredStationCard: {
    backgroundColor: '#FFFDF8',
  },
  stationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  stationCopy: {
    flex: 1,
    gap: spacing.xxs,
  },
  stationTopLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
    alignItems: 'center',
  },
  stationName: {
    flex: 1,
    color: palette.text,
    fontFamily: fonts.title,
    fontSize: 24,
    lineHeight: 28,
  },
  stationScore: {
    color: palette.primaryDeep,
    fontFamily: fonts.display,
    fontSize: 24,
    lineHeight: 26,
  },
  stationNotes: {
    color: palette.textMuted,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 21,
  },
  metaWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  metaChip: {
    fontFamily: fonts.labelStrong,
    fontSize: 11,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    color: palette.text,
    backgroundColor: palette.surfaceMuted,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
  },
  actionRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  actionButton: {
    flex: 1,
  },
  conciergeCard: {
    backgroundColor: 'rgba(255, 252, 247, 0.78)',
  },
});
