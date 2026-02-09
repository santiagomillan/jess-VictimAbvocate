import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface Partnership {
  id: number;
  name: string;
  description: string;
  logo: string;
  alt: string;
  type: string;
}

interface CommunityInvolvementProps {
  partnerships: Partnership[];
}

export default function CommunityInvolvement({ partnerships }: CommunityInvolvementProps) {
  return (
    <section className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold font-headline text-text-primary mb-4">
            Compromiso Comunitario
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Colaboraciones con organizaciones dedicadas al apoyo y protección de víctimas
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {partnerships.map((partnership) => (
            <div
              key={partnership.id}
              className="bg-background rounded-xl overflow-hidden shadow-warm transition-gentle hover:shadow-warm-lg hover:-translate-y-1"
            >
              <div className="relative h-48 bg-muted overflow-hidden">
                <AppImage
                  src={partnership.logo}
                  alt={partnership.alt}
                  className="w-full h-full object-contain p-8"
                />
              </div>
              
              <div className="p-6">
                <div className="flex items-center space-x-2 mb-3">
                  <Icon name="BuildingOfficeIcon" size={20} className="text-primary" />
                  <span className="text-xs font-medium text-primary uppercase tracking-wide">
                    {partnership.type}
                  </span>
                </div>
                
                <h3 className="text-lg font-semibold font-headline text-text-primary mb-3">
                  {partnership.name}
                </h3>
                
                <p className="text-sm text-text-secondary leading-relaxed">
                  {partnership.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-2 px-6 py-3 rounded-lg bg-primary/10 text-primary">
            <Icon name="UserGroupIcon" size={24} variant="solid" />
            <span className="font-medium">
              Colaborando con más de 25 organizaciones de apoyo a víctimas
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
