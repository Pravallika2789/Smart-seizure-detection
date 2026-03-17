import { CheckCircle2, AlertCircle, Phone, Calendar, FileText, Users } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface NextStepsProps {
  isSeizure: boolean;
}

export default function NextSteps({ isSeizure }: NextStepsProps) {
  const steps = isSeizure ? [
    {
      icon: Phone,
      title: 'Contact Medical Professional',
      description: 'Reach out to your neurologist or primary care physician immediately to discuss these results.',
      urgent: true,
    },
    {
      icon: AlertCircle,
      title: 'Monitor Symptoms',
      description: 'Keep a detailed log of any unusual symptoms, their duration, and triggering factors.',
      urgent: true,
    },
    {
      icon: Calendar,
      title: 'Schedule Follow-up',
      description: 'Book an appointment for comprehensive neurological evaluation and additional testing.',
      urgent: false,
    },
    {
      icon: FileText,
      title: 'Prepare Medical History',
      description: 'Compile your medical records, medications, and recent EEG results for your appointment.',
      urgent: false,
    },
  ] : [
    {
      icon: CheckCircle2,
      title: 'Continue Regular Monitoring',
      description: 'Maintain your current monitoring schedule as recommended by your healthcare provider.',
      urgent: false,
    },
    {
      icon: Calendar,
      title: 'Schedule Routine Check-up',
      description: 'Book a regular follow-up appointment to review overall neurological health.',
      urgent: false,
    },
    {
      icon: FileText,
      title: 'Keep Records',
      description: 'Save this analysis report for your medical records and future reference.',
      urgent: false,
    },
    {
      icon: Users,
      title: 'Share with Healthcare Team',
      description: 'Provide these results to your medical team during your next scheduled visit.',
      urgent: false,
    },
  ];

  return (
    <Card className="p-6 backdrop-blur-sm bg-card/60 border-card-border">
      <h3 className="font-heading font-semibold text-lg mb-6 flex items-center gap-2" data-testid="text-next-steps-title">
        {isSeizure ? (
          <>
            <AlertCircle className="w-5 h-5 text-destructive" />
            Immediate Next Steps
          </>
        ) : (
          <>
            <CheckCircle2 className="w-5 h-5 text-chart-3" />
            Recommended Next Steps
          </>
        )}
      </h3>

      <div className="space-y-4">
        {steps.map((step, index) => (
          <div
            key={index}
            className={`
              flex gap-4 p-4 rounded-lg border transition-all hover-elevate
              ${step.urgent 
                ? 'border-destructive/30 bg-destructive/5' 
                : 'border-border bg-background/40'
              }
            `}
            data-testid={`step-${index}`}
          >
            <div className={`
              w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0
              ${step.urgent ? 'bg-destructive/10 text-destructive' : 'bg-primary/10 text-primary'}
            `}>
              <step.icon className="w-5 h-5" strokeWidth={1.5} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-medium text-sm">{step.title}</h4>
                {step.urgent && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-destructive/20 text-destructive font-medium">
                    Urgent
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {isSeizure && (
        <div className="mt-6 p-4 bg-destructive/10 border border-destructive/30 rounded-lg">
          <p className="text-sm font-medium text-destructive mb-2">Emergency Contacts</p>
          <div className="space-y-1.5 text-sm text-muted-foreground">
            <p>• Emergency Services: 911</p>
            <p>• Epilepsy Foundation Helpline: 1-800-332-1000</p>
            <p>• National Suicide Prevention Lifeline: 988</p>
          </div>
        </div>
      )}
    </Card>
  );
}
