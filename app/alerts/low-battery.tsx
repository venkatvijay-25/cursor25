import { useRouter } from 'expo-router';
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
import { formatMinutes } from '@/src/utils/format';

export default function LowBatteryAlertScreen() {
  const router = useRouter();
  const { actions, backupStop, primaryStop, state } = useAppState();

  return (
    <ScreenShell
      title="Low battery alert"
      subtitle="The prototype exposes an interrupt state so rerouting is part of the core story.">
      <AppCard style={styles.alertCard}>
        <Badge label="Risk management" tone="warning" />
        <Text style={textStyles.title}>Projected arrival SOC dropped below comfort.</Text>
        <Text style={textStyles.bodyMuted}>
          Current plan now lands at roughly {state.routePlan.predictedArrivalSoc}% SOC. We recommend a safer
          route with stronger support coverage.
        </Text>
      </AppCard>

      <AppCard>
        <SectionTitle title="Current route" />
        <InfoRow label="Primary stop" value={primaryStop.name} />
        <InfoRow label="Primary reliability" value={`${primaryStop.reliability}%`} />
        <InfoRow label="Current detour" value={formatMinutes(primaryStop.etaMinutes)} />
      </AppCard>

      <AppCard>
        <SectionTitle title="Safer fallback" />
        <InfoRow label="Backup stop" value={backupStop.name} />
        <InfoRow label="Support SLA" value={`${backupStop.supportEtaMinutes} min`} />
        <InfoRow label="Alternative detour" value={formatMinutes(backupStop.etaMinutes)} />
      </AppCard>

      <View style={styles.actionStack}>
        <AppButton
          label="Switch to safer route"
          onPress={() => {
            actions.selectStation(backupStop.id);
            router.replace('/(tabs)/trips');
          }}
        />
        <AppButton label="Keep current plan" variant="ghost" onPress={() => router.back()} />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  alertCard: {
    backgroundColor: '#FFFBEB',
  },
  actionStack: {
    gap: spacing.sm,
  },
});
