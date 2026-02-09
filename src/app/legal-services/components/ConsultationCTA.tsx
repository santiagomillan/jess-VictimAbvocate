import Icon from '@/components/ui/AppIcon';

interface ConsultationCTAProps {
  onSchedule: () => void;
}

export default function ConsultationCTA({ onSchedule }: ConsultationCTAProps) {
  return (
    <div className="bg-gradient-to-br from-primary to-secondary rounded-lg p-8 md:p-12 text-center shadow-warm-lg">
      <div className="flex justify-center mb-6">
        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-background/90 backdrop-blur-sm">
          <Icon name="CalendarDaysIcon" size={32} className="text-primary" variant="solid" />
        </div>
      </div>
      
      <h2 className="text-2xl md:text-3xl font-semibold font-headline text-white mb-4">
        Ready to Take the Next Step?
      </h2>
      
      <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
        Schedule a confidential consultation to discuss your case. We're here to listen, support, and advocate for your rights with compassion and expertise.
      </p>
      
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          onClick={onSchedule}
          className="flex items-center space-x-2 px-8 py-4 rounded-md bg-cta text-cta-foreground font-cta font-semibold text-base shadow-brand transition-gentle hover:shadow-warm-lg hover:-translate-y-0.5"
        >
          <Icon name="CalendarIcon" size={20} />
          <span>Schedule Free Consultation</span>
        </button>
        
        <a
          href="tel:1-800-555-0123"
          className="flex items-center space-x-2 px-8 py-4 rounded-md bg-white text-primary font-cta font-medium text-base shadow-warm transition-gentle hover:shadow-warm-lg hover:-translate-y-0.5"
        >
          <Icon name="PhoneIcon" size={20} />
          <span>Call Now: 1-800-555-0123</span>
        </a>
      </div>
      
      <p className="text-sm text-white/80 mt-6">
        <Icon name="LockClosedIcon" size={16} className="inline mr-1" />
        All consultations are confidential and protected by attorney-client privilege
      </p>
    </div>
  );
}