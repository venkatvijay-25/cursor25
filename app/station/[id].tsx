import { useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import {
  AppButton,
  AppCard,
  Badge,
  InfoRow,
  Metric,
  ScreenShell,
  SectionTitle,
} from '@/src/components/primitives';
import { fonts, palette, radii, spacing, textStyles } from '@/src/design/theme';
import { useAppState } from '@/src/state/app-context';
import { formatCurrency, formatDistance, formatMinutes } from '@/src/utils/format';

export default function StationDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { actions, selectedVehicle, stations } = useAppState();

  const station = stations.find((item) => item.id === id) ?? stations[0];
  const isCompatible = station.compatibleModes.includes(selectedVehicle.mode);

  return (
    <ScreenShell
      title="Station details"
      subtitle="A dense, trust-forward view that gives the user enough signal before they commit.">
      <AppCard style={styles.heroCard}>
        <View style={styles.headerRow}>
          <View style={styles.headerCopy}>
            <Badge label={station.status} tone={station.status === 'Available' ? 'success' : station.status === 'Busy' ? 'warning' : 'danger'} />
            <Text style={textStyles.title}>{station.name}</Text>
            <Text style={textStyles.bodyMuted}>
              {station.city} * {station.address}
            </Text>
          </View>
          <Metric label="Reliability" value={`${station.reliability}%`} />
        </View>
        <View style={styles.metricRow}>
          <Metric label="Distance" value={formatDistance(station.distanceKm)} />
          <Metric label="ETA" value={formatMinutes(station.etaMinutes)} />
          <Metric label="Queue" value={formatMinutes(station.waitMinutes)} />
        </View>
      </AppCard>

      <AppCard>
        <SectionTitle title="Compatibility and pricing" />
        <InfoRow label="Vehicle profile" value={selectedVehicle.name} />
        <InfoRow label="Connector support" value={station.connectors.join(', ')} />
        <InfoRow label="Power output" value={station.powerLabel} />
        <InfoRow label="Energy price" value={`${formatCurrency(station.pricePerKwh)}/kWh`} />
        <InfoRow label="Last verified" value={station.lastVerified} />
        <InfoRow label="Compatibility" value={isCompatible ? 'Ready to charge' : 'Not ideal for this vehicle'} />
      </AppCard>

      <AppCard>
        <SectionTitle title="Amenities and confidence notes" />
        <View style={styles.metaWrap}>
          {station.amenities.map((amenity) => (
            <Text key={amenity} style={styles.metaText}>
              {amenity}
            </Text>
          ))}
        </View>
        <Text style={textStyles.bodyMuted}>{station.notes}</Text>
      </AppCard>

      <View style={styles.actionStack}>
        <AppButton
          label={station.reservable ? 'Reserve slot' : 'Start route'}
          onPress={() => {
            actions.selectStation(station.id);
            router.push(station.reservable ? '/booking' : '/(tabs)/trips');
          }}
        />
        <AppButton
          label="Start route"
          variant="ghost"
          onPress={() => {
            actions.selectStation(station.id);
            router.push('/(tabs)/trips');
          }}
        />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    backgroundColor: '#EFF6FF',
  },
  headerRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'flex-start',
  },
  headerCopy: {
    flex: 1,
    gap: spacing.xs,
  },
  metricRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  metaWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  metaText: {
    fontFamily: fonts.label,
    fontSize: 11,
    color: palette.textSoft,
    backgroundColor: palette.surfaceMuted,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
  },
  actionStack: {
    gap: spacing.sm,
  },
});
