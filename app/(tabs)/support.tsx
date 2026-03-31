import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

import {
  AppButton,
  AppCard,
  Badge,
  ScreenShell,
  SectionTitle,
} from '@/src/components/primitives';
import { fonts, gradients, palette, radii, spacing, textStyles } from '@/src/design/theme';
import { useAppState } from '@/src/state/app-context';

const quickIssues = [
  {
    title: 'Charger not starting',
    summary: 'Handshake failed after plug-in and payment authorization.',
  },
  {
    title: 'Payment issue',
    summary: 'A charge was attempted but the session state never advanced.',
  },
  {
    title: 'Reservation help',
    summary: 'The bay is blocked, occupied, or the booking timer is expiring.',
  },
  {
    title: 'Connector stuck',
    summary: 'The cable release failed after stop and the driver needs remote help.',
  },
];

export default function SupportScreen() {
  const { actions, state } = useAppState();

  return (
    <ScreenShell
      title="Support with polish"
      subtitle="The recovery system now feels more like a premium service desk than a generic help center.">
      <View style={styles.heroFrame}>
        <LinearGradient colors={gradients.warmth} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.heroGradient}>
          <Badge label="Human help, fast" tone="warning" />
          <Text style={styles.heroTitle}>Support remains elegant even when something goes wrong.</Text>
          <Text style={styles.heroBody}>
            Tickets persist locally, so the prototype keeps its sense of memory and operational realism across refreshes.
          </Text>
          <AppButton
            label="Start support chat"
            onPress={() =>
              actions.openSupportTicket(
                'Live support requested',
                'Driver opened support chat from the premium support hub.'
              )
            }
          />
        </LinearGradient>
      </View>

      <SectionTitle
        title="Quick launchers"
        subtitle="Common issues are framed as premium shortcuts, not buried support forms."
      />
      <View style={styles.quickGrid}>
        {quickIssues.map((issue) => (
          <AppCard key={issue.title} style={styles.quickCard}>
            <Text style={styles.quickTitle}>{issue.title}</Text>
            <Text style={textStyles.bodyMuted}>{issue.summary}</Text>
            <AppButton
              label="Open ticket"
              variant="secondary"
              onPress={() => actions.openSupportTicket(issue.title, issue.summary)}
            />
          </AppCard>
        ))}
      </View>

      <SectionTitle
        title="Active ticket lane"
        subtitle="A visible queue makes the product feel operationally mature."
      />
      {state.supportTickets.map((ticket) => (
        <AppCard key={ticket.id}>
          <View style={styles.ticketHeader}>
            <View style={styles.ticketCopy}>
              <Text style={styles.ticketTitle}>{ticket.title}</Text>
              <Text style={textStyles.bodyMuted}>{ticket.summary}</Text>
            </View>
            <Badge
              label={ticket.status}
              tone={
                ticket.status === 'Resolved'
                  ? 'success'
                  : ticket.status === 'In progress'
                    ? 'warning'
                    : 'info'
              }
            />
          </View>
          <Text style={styles.ticketEta}>{ticket.etaLabel}</Text>
        </AppCard>
      ))}

      <AppCard style={styles.conciergeCard}>
        <SectionTitle title="Escalation path" subtitle="The support experience still ends in confident human resolution." />
        <View style={styles.escalationWrap}>
          <Text style={styles.escalationItem}>Priority hotline: 1800-200-VOLT</Text>
          <Text style={styles.escalationItem}>WhatsApp concierge: under 5 minutes average response</Text>
          <Text style={styles.escalationItem}>Refund review desk: 14 minute average closure</Text>
        </View>
      </AppCard>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  heroFrame: {
    borderRadius: radii.xl,
    overflow: 'hidden',
  },
  heroGradient: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  heroTitle: {
    color: palette.text,
    fontFamily: fonts.display,
    fontSize: 32,
    lineHeight: 34,
    letterSpacing: -0.9,
  },
  heroBody: {
    color: palette.textMuted,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 21,
  },
  quickGrid: {
    gap: spacing.sm,
  },
  quickCard: {
    backgroundColor: 'rgba(255, 252, 247, 0.84)',
    gap: spacing.md,
  },
  quickTitle: {
    color: palette.text,
    fontFamily: fonts.title,
    fontSize: 22,
    lineHeight: 26,
  },
  ticketHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
    alignItems: 'flex-start',
  },
  ticketCopy: {
    flex: 1,
    gap: spacing.xxs,
  },
  ticketTitle: {
    color: palette.text,
    fontFamily: fonts.bodyStrong,
    fontSize: 16,
  },
  ticketEta: {
    color: palette.textSoft,
    fontFamily: fonts.labelStrong,
    fontSize: 11,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
    backgroundColor: palette.surfaceMuted,
    alignSelf: 'flex-start',
  },
  conciergeCard: {
    backgroundColor: '#FFF8EC',
  },
  escalationWrap: {
    gap: spacing.sm,
  },
  escalationItem: {
    color: palette.text,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
  },
});
