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
import { fonts, palette, spacing, textStyles } from '@/src/design/theme';
import { useAppState } from '@/src/state/app-context';

export default function ProfileScreen() {
  const router = useRouter();
  const { selectedVehicle, stations, state } = useAppState();

  return (
    <ScreenShell
      title="Driver profile, refined"
      subtitle="Vehicles, chargers, payment methods, and fleet details now feel assembled into one premium account space.">
      <AppCard style={styles.heroCard}>
        <Badge label="Primary vehicle" tone="success" />
        <Text style={styles.heroTitle}>{selectedVehicle.name}</Text>
        <Text style={textStyles.bodyMuted}>
          {selectedVehicle.connector} connector * {selectedVehicle.rangeKm} km range *{' '}
          {selectedVehicle.batteryPercent}% live battery
        </Text>
        <View style={styles.metricRow}>
          <Metric label="Saved chargers" value={`${state.savedChargers.length}`} />
          <Metric label="Payment methods" value={`${state.paymentMethods.length}`} />
          <Metric label="Fleet vehicles" value={`${state.fleetVehicles.length}`} />
        </View>
      </AppCard>

      <SectionTitle
        title="Fleet lane"
        subtitle="A light fleet capability broadens the product without breaking the design language."
      />
      {state.fleetVehicles.map((vehicle) => (
        <AppCard key={vehicle.id}>
          <View style={styles.listHeader}>
            <View style={styles.listCopy}>
              <Text style={styles.listTitle}>{vehicle.name}</Text>
              <Text style={textStyles.bodyMuted}>{vehicle.nextDuty}</Text>
            </View>
            <Badge label={`${vehicle.liveSoc}% SOC`} tone="info" />
          </View>
        </AppCard>
      ))}

      <SectionTitle title="Saved chargers" subtitle="Favorites make the app feel remembered and habit-forming." />
      {state.savedChargers.map((saved) => {
        const station = stations.find((item) => item.id === saved.stationId);
        if (!station) {
          return null;
        }

        return (
          <AppCard key={saved.stationId} style={styles.savedCard}>
            <View style={styles.listHeader}>
              <View style={styles.listCopy}>
                <Text style={styles.listTitle}>{saved.label}</Text>
                <Text style={textStyles.bodyMuted}>
                  {station.name} * {station.city} * {station.powerLabel}
                </Text>
              </View>
              <Badge label={station.status} tone={station.status === 'Available' ? 'success' : 'warning'} />
            </View>
          </AppCard>
        );
      })}

      <SectionTitle title="Payment methods" />
      {state.paymentMethods.map((method) => (
        <AppCard key={method.id}>
          <View style={styles.listHeader}>
            <View style={styles.listCopy}>
              <Text style={styles.listTitle}>{method.label}</Text>
              <Text style={textStyles.bodyMuted}>
                {method.preferred ? 'Preferred checkout for faster sessions.' : 'Available for checkout.'}
              </Text>
            </View>
            <Badge label={method.type} tone={method.preferred ? 'success' : 'neutral'} />
          </View>
        </AppCard>
      ))}

      <AppCard style={styles.feedbackCard}>
        <SectionTitle title="Experience memory" subtitle="Sentiment still persists across runs even without backend data." />
        <Text style={styles.feedbackText}>
          {state.feedbackRating
            ? `Latest session rating: ${state.feedbackRating}/5`
            : 'No rating recorded yet. Complete one charging cycle to close the loop.'}
        </Text>
        <View style={styles.actionStack}>
          <AppButton label="Open payments" onPress={() => router.push('/payments')} />
          <AppButton
            label="Open support"
            variant="secondary"
            onPress={() => router.push('/(tabs)/support')}
          />
        </View>
      </AppCard>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    backgroundColor: '#F3FFF8',
  },
  heroTitle: {
    color: palette.text,
    fontFamily: fonts.display,
    fontSize: 32,
    lineHeight: 34,
    letterSpacing: -0.8,
  },
  metricRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
    alignItems: 'center',
  },
  listCopy: {
    flex: 1,
    gap: spacing.xxs,
  },
  listTitle: {
    color: palette.text,
    fontFamily: fonts.title,
    fontSize: 22,
    lineHeight: 26,
  },
  savedCard: {
    backgroundColor: 'rgba(255, 252, 247, 0.84)',
  },
  feedbackCard: {
    backgroundColor: '#FFF8EC',
  },
  feedbackText: {
    color: palette.text,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
  },
  actionStack: {
    gap: spacing.sm,
  },
});
