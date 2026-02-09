import Icon from '@/components/ui/AppIcon';

interface CrisisResourcesBarProps {
  onCrisisClick: () => void;
}

export default function CrisisResourcesBar({ onCrisisClick }: CrisisResourcesBarProps) {
  return (
    <div className="bg-error text-error-foreground py-3 px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          <Icon name="ExclamationTriangleIcon" size={24} variant="solid" />
          <p className="text-sm font-medium">
            ¿En peligro inmediato? Llama al 112 o contacta recursos de crisis
          </p>
        </div>
        <button
          onClick={onCrisisClick}
          className="inline-flex items-center space-x-2 px-6 py-2 rounded-md bg-error-foreground text-error font-cta font-semibold text-sm transition-gentle hover:bg-opacity-90"
        >
          <Icon name="PhoneIcon" size={18} variant="solid" />
          <span>Ver Recursos</span>
        </button>
      </div>
    </div>
  );
}