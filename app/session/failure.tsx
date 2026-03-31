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

export default function SessionFailureScreen() {
  const router = useRouter();
  const { actions, backupStop, selectedStation } = useAppState();
  const [loading, setLoading] = useState(false);

  return (
    <ScreenShell
      title="Charge-start recovery"
      subtitle="The workflow keeps the user in control with retry, switch-bay, support, and reroute options.">
      <AppCard style={styles.failureCard}>
        <Badge label="Failed start" tone="danger" />
        <Text style={textStyles.title}>The charger never completed its start handshake.</Text>
        <Text style={textStyles.bodyMuted}>
          We hold the station context, show the recovery options clearly, and keep a fallback charger visible.
        </Text>
        <SectionTitle title="Failure snapshot" />
        <InfoRow label="Station" value={selectedStation.name} />
        <InfoRow label="Impacted bay" value={selectedStation.bayLabel} />
        <InfoRow label="Fallback charger" value={backupStop.name} />
      </AppCard>

      <View style={styles.actionStack}>
        <AppButton
          label="Retry start"
          loading={loading}
          onPress={async () => {
            setLoading(true);
            await delay();
            actions.startSession();
            setLoading(false);
            router.replace('/(tabs)/session');
          }}
        />
        <AppButton
          label="Switch to Bay 05"
          variant="ghost"
          onPress={() => {
            actions.switchBayAndStart();
            router.replace('/(tabs)/session');
          }}
        />
        <AppButton
          label="Contact support"
          variant="ghost"
          onPress={() => {
            actions.openSupportTicket(
              'Charge start failure',
              `Driver could not start a session at ${selectedStation.name}.`
            );
            router.replace('/(tabs)/support');
          }}
        />
        <AppButton
          label="Reroute to backup charger"
          variant="ghost"
          onPress={() => {
            actions.selectStation(backupStop.id);
            router.replace('/(tabs)');
          }}
        />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  failureCard: {
    backgroundColor: '#FEF2F2',
  },
  actionStack: {
    gap: spacing.sm,
  },
});
