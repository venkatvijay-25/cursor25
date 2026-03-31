import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import {
  AppButton,
  AppCard,
  Badge,
  InfoRow,
  ScreenShell,
  SectionTitle,
} from '@/src/components/primitives';
import { spacing, textStyles } from '@/src/design/theme';
import { useAppState } from '@/src/state/app-context';
import { delay, formatCurrency, formatMinutes } from '@/src/utils/format';

export default function BookingScreen() {
  const router = useRouter();
  const { actions, selectedStation } = useAppState();
  const [loading, setLoading] = useState(false);

  return (
    <ScreenShell
      title="Reserve your slot"
      subtitle="Booking makes the prototype feel dependable by eliminating charger uncertainty.">
      <AppCard style={styles.bookingCard}>
        <Badge label="Reservation ready" tone="success" />
        <Text style={textStyles.title}>{selectedStation.name}</Text>
        <Text style={textStyles.bodyMuted}>
          The bay is held for a short arrival window so the next step transitions cleanly into check-in.
        </Text>
        <SectionTitle title="Booking summary" />
        <InfoRow label="Reserved bay" value={selectedStation.bayLabel} />
        <InfoRow label="Estimated wait" value={formatMinutes(selectedStation.waitMinutes)} />
        <InfoRow label="Energy price" value={`${formatCurrency(selectedStation.pricePerKwh)}/kWh`} />
        <InfoRow label="Support SLA" value={`${selectedStation.supportEtaMinutes} min`} />
      </AppCard>

      <AppCard>
        <SectionTitle title="Why this matters" />
        <View style={styles.reasons}>
          <Text style={textStyles.bodyMuted}>The route planner and reservation stay connected.</Text>
          <Text style={textStyles.bodyMuted}>Failed starts can recover without losing journey context.</Text>
          <Text style={textStyles.bodyMuted}>Support inherits the exact station and slot information.</Text>
        </View>
      </AppCard>

      <View style={styles.actionStack}>
        <AppButton
          label="Reserve slot"
          loading={loading}
          onPress={async () => {
            setLoading(true);
            await delay();
            actions.createReservation(selectedStation.id);
            setLoading(false);
            router.push('/check-in');
          }}
        />
        <AppButton label="Back to route" variant="ghost" onPress={() => router.back()} />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  bookingCard: {
    backgroundColor: '#ECFDF5',
  },
  reasons: {
    gap: spacing.xs,
  },
  actionStack: {
    gap: spacing.sm,
  },
});
