import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
  image: string;
  imageAlt: string;
  features: string[];
  onLearnMore: () => void;
}

export default function ServiceCard({
  title,
  description,
  icon,
  image,
  imageAlt,
  features,
  onLearnMore
}: ServiceCardProps) {
  return (
    <div className="bg-card rounded-lg shadow-warm overflow-hidden transition-therapeutic hover:shadow-warm-lg group">
      <div className="relative h-48 overflow-hidden">
        <AppImage
          src={image}
          alt={imageAlt}
          className="w-full h-full object-cover transition-therapeutic group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
        <div className="absolute bottom-4 left-4 flex items-center space-x-3">
          <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-background/90 backdrop-blur-sm">
            <Icon name={icon as any} size={24} className="text-primary" variant="solid" />
          </div>
          <h3 className="text-xl font-semibold font-headline text-white">{title}</h3>
        </div>
      </div>
      
      <div className="p-6">
        <p className="text-text-secondary mb-4 leading-relaxed">{description}</p>
        
        <div className="space-y-2 mb-6">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start space-x-2">
              <Icon name="CheckCircleIcon" size={20} className="text-success flex-shrink-0 mt-0.5" variant="solid" />
              <span className="text-sm text-text-primary">{feature}</span>
            </div>
          ))}
        </div>
        
        <button
          onClick={onLearnMore}
          className="w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-md bg-primary text-primary-foreground font-cta font-medium text-sm shadow-warm transition-gentle hover:shadow-warm-lg hover:-translate-y-0.5"
        >
          <span>Learn More</span>
          <Icon name="ArrowRightIcon" size={18} />
        </button>
      </div>
    </div>
  );
}