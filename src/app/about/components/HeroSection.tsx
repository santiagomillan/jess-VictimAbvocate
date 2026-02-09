import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface HeroSectionProps {
  attorney: {
    name: string;
    title: string;
    image: string;
    alt: string;
    quote: string;
  };
}

export default function HeroSection({ attorney }: HeroSectionProps) {
  return (
    <section className="relative bg-gradient-to-br from-primary to-brand-primary py-20 lg:py-32">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent)]" />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-accent/20 text-accent-foreground mb-6">
              <Icon name="ShieldCheckIcon" size={20} variant="solid" />
              <span className="text-sm font-medium">Defensor de Víctimas Certificado</span>
            </div>
            
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold font-headline text-primary-foreground mb-6 leading-tight">
              {attorney.name}
            </h1>
            
            <p className="text-xl lg:text-2xl text-primary-foreground/90 font-medium mb-8">
              {attorney.title}
            </p>
            
            <blockquote className="border-l-4 border-accent pl-6 py-2 mb-8">
              <p className="text-lg lg:text-xl text-primary-foreground/95 italic font-serif leading-relaxed">
                "{attorney.quote}"
              </p>
            </blockquote>
            
            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-flex items-center space-x-2 px-6 py-3 rounded-md bg-cta text-cta-foreground font-cta font-semibold shadow-brand transition-gentle hover:shadow-warm-lg hover:-translate-y-0.5"
              >
                <Icon name="CalendarIcon" size={20} />
                <span>Agendar Consulta</span>
              </a>
              
              <a
                href="#story"
                className="inline-flex items-center space-x-2 px-6 py-3 rounded-md bg-primary-foreground/10 text-primary-foreground font-medium border-2 border-primary-foreground/20 transition-gentle hover:bg-primary-foreground/20"
              >
                <Icon name="BookOpenIcon" size={20} />
                <span>Mi Historia</span>
              </a>
            </div>
          </div>
          
          <div className="order-1 lg:order-2">
            <div className="relative">
              <div className="absolute -inset-4 bg-accent/20 rounded-2xl blur-2xl" />
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-warm-lg">
                <AppImage
                  src={attorney.image}
                  alt={attorney.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="absolute -bottom-6 -right-6 bg-card rounded-xl shadow-warm-lg p-6 max-w-xs">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-success/10 flex items-center justify-center">
                    <Icon name="CheckBadgeIcon" size={24} className="text-success" variant="solid" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-text-primary">15+ Años</p>
                    <p className="text-xs text-text-secondary">Defendiendo Víctimas</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}