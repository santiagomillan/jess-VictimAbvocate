import Icon from '@/components/ui/AppIcon';

interface ResourceCardProps {
  title: string;
  description: string;
  icon: string;
  downloadable: boolean;
  onAccess: () => void;
}

export default function ResourceCard({
  title,
  description,
  icon,
  downloadable,
  onAccess
}: ResourceCardProps) {
  return (
    <div className="bg-background rounded-lg p-5 border border-border hover:shadow-warm transition-gentle">
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-lg bg-secondary/20">
          <Icon name={icon as any} size={20} className="text-secondary" />
        </div>
        
        <div className="flex-1">
          <h4 className="text-base font-semibold font-headline text-text-primary mb-1">
            {title}
          </h4>
          <p className="text-sm text-text-secondary mb-3">{description}</p>
          
          <button
            onClick={onAccess}
            className="flex items-center space-x-2 text-sm font-medium text-primary hover:text-brand-accent transition-gentle"
          >
            <span>{downloadable ? 'Download' : 'Access'}</span>
            <Icon name={downloadable ? 'ArrowDownTrayIcon' : 'ArrowRightIcon'} size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}