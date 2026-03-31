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
import { delay } from '@/src/utils/format';

export default function CheckInScreen() {
  const router = useRouter();
  const { actions, selectedStation, state } = useAppState();
  const [loading, setLoading] = useState(false);
  const [arrived, setArrived] = useState(false);

  const reservation = state.reservation;

  return (
    <ScreenShell
      title="Booking confirmed"
      subtitle="This step bridges reservation and session start so the journey feels continuous.">
      <AppCard style={styles.checkInCard}>
        <Badge label="Bay secured" tone="success" />
        <Text style={textStyles.title}>{selectedStation.name}</Text>
        <Text style={textStyles.bodyMuted}>
          Navigation and check-in are combined here so we can show both the happy path and the failure path.
        </Text>
        {reservation ? (
          <>
            <SectionTitle title="Reservation details" />
            <InfoRow label="Bay" value={reservation.bayLabel} />
            <InfoRow label="Window" value={reservation.slotLabel} />
            <InfoRow label="QR label" value={reservation.qrCodeLabel} />
            <InfoRow label="Valid until" value={reservation.validUntil} />
          </>
        ) : null}
      </AppCard>

      {!arrived ? (
        <View style={styles.actionStack}>
          <AppButton
            label="Start navigation to station"
            loading={loading}
            onPress={async () => {
              setLoading(true);
              await delay(900);
              setLoading(false);
              setArrived(true);
            }}
          />
          <AppButton
            label="Need support"
            variant="ghost"
            onPress={() => router.push('/(tabs)/support')}
          />
        </View>
      ) : (
        <AppCard>
          <Badge label="Arrived at charger" tone="info" />
          <Text style={textStyles.title}>You are at {selectedStation.bayLabel}.</Text>
          <Text style={textStyles.bodyMuted}>
            From here the flow branches either into live charging or the recovery path for failed starts.
          </Text>
          <View style={styles.actionStack}>
            <AppButton
              label="Begin charging"
              onPress={() => {
                actions.startSession();
                router.replace('/(tabs)/session');
              }}
            />
            <AppButton
              label="Charge-start issue"
              variant="ghost"
              onPress={() => router.push('/session/failure')}
            />
            <AppButton
              label="Need support"
              variant="ghost"
              onPress={() => router.push('/(tabs)/support')}
            />
          </View>
        </AppCard>
      )}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  checkInCard: {
    backgroundColor: '#EFF6FF',
  },
  actionStack: {
    gap: spacing.sm,
  },
});
