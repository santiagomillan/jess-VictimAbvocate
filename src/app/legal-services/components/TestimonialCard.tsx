import Icon from '@/components/ui/AppIcon';

interface TestimonialCardProps {
  quote: string;
  serviceType: string;
  outcome: string;
  rating: number;
}

export default function TestimonialCard({
  quote,
  serviceType,
  outcome,
  rating
}: TestimonialCardProps) {
  return (
    <div className="bg-card rounded-lg p-6 shadow-warm border border-border">
      <div className="flex items-center space-x-1 mb-4">
        {[...Array(5)].map((_, index) => (
          <Icon
            key={index}
            name="StarIcon"
            size={20}
            className={index < rating ? 'text-accent' : 'text-muted'}
            variant={index < rating ? 'solid' : 'outline'}
          />
        ))}
      </div>
      
      <blockquote className="text-text-primary italic mb-4 leading-relaxed font-serif">
        "{quote}"
      </blockquote>
      
      <div className="space-y-2 pt-4 border-t border-border">
        <div className="flex items-center space-x-2">
          <Icon name="ScaleIcon" size={16} className="text-primary" />
          <span className="text-sm font-medium text-text-primary">{serviceType}</span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="CheckBadgeIcon" size={16} className="text-success" variant="solid" />
          <span className="text-sm text-text-secondary">{outcome}</span>
        </div>
      </div>
    </div>
  );
}