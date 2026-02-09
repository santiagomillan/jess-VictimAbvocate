import Icon from '@/components/ui/AppIcon';
import Link from 'next/link';

interface Service {
  id: number;
  icon: string;
  title: string;
  description: string;
  href: string;
}

const services: Service[] = [
  {
    id: 1,
    icon: "HomeIcon",
    title: "Violencia Doméstica",
    description: "Protección legal y órdenes de alejamiento para víctimas de abuso doméstico. Representación compasiva en casos de violencia familiar.",
    href: "/legal-services"
  },
  {
    id: 2,
    icon: "UserIcon",
    title: "Agresión Sexual",
    description: "Defensa sensible al trauma para sobrevivientes de agresión sexual. Navegación del sistema legal con dignidad y respeto.",
    href: "/legal-services"
  },
  {
    id: 3,
    icon: "BriefcaseIcon",
    title: "Acoso Laboral",
    description: "Representación en casos de acoso sexual, discriminación y ambiente laboral hostil. Protección de tus derechos laborales.",
    href: "/legal-services"
  },
  {
    id: 4,
    icon: "HeartIcon",
    title: "Lesiones Personales",
    description: "Compensación por daños físicos y emocionales. Lucha por la justicia que mereces después de sufrir lesiones.",
    href: "/legal-services"
  },
  {
    id: 5,
    icon: "ScaleIcon",
    title: "Derechos de Víctimas",
    description: "Defensa de tus derechos legales como víctima de crimen. Representación en procedimientos criminales y civiles.",
    href: "/legal-services"
  },
  {
    id: 6,
    icon: "ShieldCheckIcon",
    title: "Órdenes de Protección",
    description: "Obtención rápida de órdenes de restricción y protección. Seguridad legal para ti y tu familia.",
    href: "/legal-services"
  }
];

export default function ServicesOverview() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary/10 mb-6">
            <Icon name="SparklesIcon" size={20} className="text-primary" />
            <span className="text-sm font-medium text-primary">Servicios Especializados</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-headline text-text-primary mb-6">
            Áreas de Práctica Legal
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Representación legal experta en múltiples áreas de defensa de víctimas, con enfoque en trauma-informado y empoderamiento del cliente.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Link
              key={service.id}
              href={service.href}
              className="group bg-card rounded-lg p-8 shadow-warm transition-gentle hover:shadow-warm-lg hover:-translate-y-1"
            >
              <div className="flex items-center justify-center w-16 h-16 rounded-lg bg-primary/10 mb-6 group-hover:bg-primary/20 transition-gentle">
                <Icon name={service.icon as any} size={32} className="text-primary" />
              </div>
              <h3 className="text-xl font-semibold font-headline text-text-primary mb-3 group-hover:text-primary transition-gentle">
                {service.title}
              </h3>
              <p className="text-text-secondary leading-relaxed mb-4">
                {service.description}
              </p>
              <div className="flex items-center space-x-2 text-primary font-medium text-sm">
                <span>Más información</span>
                <Icon name="ArrowRightIcon" size={16} className="group-hover:translate-x-1 transition-gentle" />
              </div>
            </Link>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link
            href="/legal-services"
            className="inline-flex items-center space-x-2 px-8 py-4 rounded-md bg-primary text-primary-foreground font-cta font-semibold text-base shadow-warm transition-gentle hover:shadow-warm-lg hover:-translate-y-0.5"
          >
            <span>Ver Todos los Servicios</span>
            <Icon name="ArrowRightIcon" size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}