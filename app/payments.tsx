import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import {
  AppButton,
  AppCard,
  Badge,
  InfoRow,
  Metric,
  ScreenShell,
  SectionTitle,
} from '@/src/components/primitives';
import { fonts, palette, spacing, textStyles } from '@/src/design/theme';
import { useAppState } from '@/src/state/app-context';
import { formatCurrency, formatMinutes } from '@/src/utils/format';

export default function PaymentsScreen() {
  const { actions, stations, state } = useAppState();
  const [expandedSessionId, setExpandedSessionId] = useState<string | null>(
    state.sessionHistory[0]?.id ?? null
  );

  const totalSpend = state.sessionHistory.reduce((sum, session) => sum + session.totalInr, 0);

  return (
    <ScreenShell
      title="Payments with confidence"
      subtitle="Receipts, refunds, and charging history now feel like a premium financial ledger instead of a utility log.">
      <AppCard style={styles.summaryCard}>
        <Badge label="Wallet overview" tone="info" />
        <Text style={styles.summaryTitle}>Everything commercial stays visible and calm.</Text>
        <View style={styles.metricRow}>
          <Metric label="Sessions" value={`${state.sessionHistory.length}`} />
          <Metric label="Total spend" value={formatCurrency(totalSpend)} />
          <Metric label="Saved methods" value={`${state.paymentMethods.length}`} />
        </View>
      </AppCard>

      <AppCard>
        <SectionTitle title="Preferred checkout stack" />
        {state.paymentMethods.map((method) => (
          <InfoRow
            key={method.id}
            label={method.preferred ? `${method.label} (preferred)` : method.label}
            value={method.type}
          />
        ))}
      </AppCard>

      <SectionTitle title="Session ledger" subtitle="The failed-start entry keeps the recovery story grounded in the product." />
      {state.sessionHistory.map((session) => {
        const station = stations.find((item) => item.id === session.stationId);
        const expanded = expandedSessionId === session.id;

        return (
          <AppCard key={session.id} style={expanded ? styles.expandedCard : undefined}>
            <View style={styles.sessionHeader}>
              <View style={styles.sessionCopy}>
                <Text style={styles.sessionTitle}>{station?.name ?? 'Unknown station'}</Text>
                <Text style={textStyles.bodyMuted}>{session.dateLabel}</Text>
              </View>
              <Badge
                label={session.status}
                tone={
                  session.status === 'Completed'
                    ? 'success'
                    : session.status === 'Refund pending'
                      ? 'warning'
                      : 'danger'
                }
              />
            </View>
            <View style={styles.metricRow}>
              <Metric label="Energy" value={`${session.energyKwh.toFixed(1)} kWh`} />
              <Metric label="Time" value={formatMinutes(session.durationMinutes)} />
              <Metric label="Total" value={formatCurrency(session.totalInr)} />
            </View>
            <Pressable
              onPress={() => setExpandedSessionId(expanded ? null : session.id)}
              style={styles.expandButton}>
              <Text style={styles.expandLabel}>
                {expanded ? 'Hide details' : 'Open details'}
              </Text>
            </Pressable>
            {expanded ? (
              <View style={styles.expandedBlock}>
                <InfoRow label="Invoice ID" value={session.invoiceId} />
                <InfoRow label="Station city" value={station?.city ?? 'Unknown'} />
                {session.refundEta ? <InfoRow label="Refund ETA" value={session.refundEta} /> : null}
                {session.status === 'Failed start' ? (
                  <AppButton
                    label="Retry failed payment"
                    variant="secondary"
                    onPress={() => actions.retryFailedPayment(session.id)}
                  />
                ) : (
                  <AppButton label="Download invoice" variant="ghost" />
                )}
              </View>
            ) : null}
          </AppCard>
        );
      })}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  summaryCard: {
    backgroundColor: '#EFF7FF',
  },
  summaryTitle: {
    color: palette.text,
    fontFamily: fonts.display,
    fontSize: 30,
    lineHeight: 32,
    letterSpacing: -0.8,
  },
  metricRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  expandedCard: {
    backgroundColor: '#FFFDF8',
  },
  sessionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  sessionCopy: {
    flex: 1,
    gap: spacing.xxs,
  },
  sessionTitle: {
    color: palette.text,
    fontFamily: fonts.title,
    fontSize: 22,
    lineHeight: 26,
  },
  expandButton: {
    paddingVertical: spacing.xs,
  },
  expandLabel: {
    color: palette.secondary,
    fontFamily: fonts.labelStrong,
    fontSize: 11,
    letterSpacing: 0.65,
    textTransform: 'uppercase',
  },
  expandedBlock: {
    gap: spacing.sm,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: palette.borderSoft,
  },
});
