import LeadCaptureForm from '@/components/LeadCaptureForm';

export default function AuditForm({ source }: { source: string }) {
  return (
    <LeadCaptureForm
      source={source}
      askForLink
      projectTypes={['Free ad audit', 'Rebuild existing ads', 'Weekly creative testing', 'YouTube motion graphics']}
      projectTypeLabel="What do you need?"
      budgets={['Under $5k/mo', '$5k-$20k/mo', '$20k-$50k/mo', '$50k+/mo', 'Not running ads yet']}
      budgetLabel="Monthly ad spend"
      timelines={['This week', 'This month', 'Next quarter', 'Just exploring']}
      timelineLabel="When do you want to start?"
      messagePlaceholder="Anything we should know about your ads?"
      submitText="GET MY FREE AUDIT"
      successText="Got it. We'll be in touch about your audit shortly."
    />
  );
}
