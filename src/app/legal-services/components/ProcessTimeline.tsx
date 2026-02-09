import Icon from '@/components/ui/AppIcon';

interface TimelineStep {
  title: string;
  description: string;
  icon: string;
}

interface ProcessTimelineProps {
  steps: TimelineStep[];
}

export default function ProcessTimeline({ steps }: ProcessTimelineProps) {
  return (
    <div className="relative">
      <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-muted hidden md:block" />
      
      <div className="space-y-8">
        {steps.map((step, index) => (
          <div key={index} className="relative flex items-start space-x-4">
            <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground font-semibold shadow-warm z-10">
              <Icon name={step.icon as any} size={24} variant="solid" />
            </div>
            
            <div className="flex-1 bg-card rounded-lg p-6 shadow-warm">
              <h4 className="text-lg font-semibold font-headline text-text-primary mb-2">
                {index + 1}. {step.title}
              </h4>
              <p className="text-text-secondary leading-relaxed">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}