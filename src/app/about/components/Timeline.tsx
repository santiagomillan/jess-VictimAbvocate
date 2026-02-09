import Icon from '@/components/ui/AppIcon';

interface TimelineEvent {
  id: number;
  year: string;
  title: string;
  description: string;
  icon: string;
}

interface TimelineProps {
  events: TimelineEvent[];
}

export default function Timeline({ events }: TimelineProps) {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold font-headline text-text-primary mb-4">
            Trayectoria Profesional
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Más de 15 años dedicados a la defensa y protección de víctimas
          </p>
        </div>
        
        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-primary/20 hidden md:block" />
          
          <div className="space-y-12">
            {events.map((event, index) => (
              <div key={event.id} className="relative">
                <div className="flex items-start space-x-6">
                  <div className="hidden md:flex flex-shrink-0 items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground shadow-warm z-10">
                    <Icon name={event.icon as any} size={28} variant="solid" />
                  </div>
                  
                  <div className="flex-1 bg-card rounded-xl p-6 shadow-warm transition-gentle hover:shadow-warm-lg">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground">
                        <Icon name={event.icon as any} size={20} variant="solid" />
                      </div>
                      <span className="inline-block px-3 py-1 rounded-full bg-accent/20 text-accent-foreground text-sm font-semibold">
                        {event.year}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-semibold font-headline text-text-primary mb-3">
                      {event.title}
                    </h3>
                    
                    <p className="text-text-secondary leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}