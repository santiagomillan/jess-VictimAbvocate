import Icon from '@/components/ui/AppIcon';
import Link from 'next/link';

interface ContactMethod {
  id: number;
  icon: string;
  title: string;
  description: string;
  action: string;
  href: string;
  isPrimary?: boolean;
}

const contactMethods: ContactMethod[] = [
  {
    id: 1,
    icon: "CalendarIcon",
    title: "Agendar Consulta",
    description: "Primera consulta gratuita y confidencial",
    action: "Reservar Ahora",
    href: "/contact",
    isPrimary: true
  },
  {
    id: 2,
    icon: "PhoneIcon",
    title: "Llamar Ahora",
    description: "+34 900 123 456",
    action: "Llamar",
    href: "tel:+34900123456"
  },
  {
    id: 3,
    icon: "EnvelopeIcon",
    title: "Enviar Email",
    description: "contacto@victimadvocate.es",
    action: "Escribir",
    href: "mailto:contacto@victimadvocate.es"
  }
];

export default function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary via-primary to-brand-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-headline mb-6">
            Da el Primer Paso Hacia la Justicia
          </h2>
          <p className="text-lg md:text-xl opacity-90 max-w-3xl mx-auto leading-relaxed">
            No tienes que enfrentar esto solo. Estoy aquí para escucharte, apoyarte y luchar por tus derechos. Tu consulta es completamente confidencial y sin compromiso.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {contactMethods.map((method) => (
            <Link
              key={method.id}
              href={method.href}
              className={`group bg-primary-foreground rounded-lg p-8 shadow-warm-lg transition-gentle hover:shadow-brand hover:-translate-y-1 ${
                method.isPrimary ? 'md:col-span-3 lg:col-span-1' : ''
              }`}
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className={`flex items-center justify-center w-16 h-16 rounded-full ${
                  method.isPrimary ? 'bg-cta' : 'bg-primary/10'
                } group-hover:scale-110 transition-gentle`}>
                  <Icon 
                    name={method.icon as any} 
                    size={32} 
                    className={method.isPrimary ? 'text-cta-foreground' : 'text-primary'} 
                    variant={method.isPrimary ? 'solid' : 'outline'}
                  />
                </div>
                <div>
                  <h3 className="text-xl font-semibold font-headline text-text-primary mb-2">
                    {method.title}
                  </h3>
                  <p className="text-text-secondary mb-4">{method.description}</p>
                  <div className={`inline-flex items-center space-x-2 px-6 py-3 rounded-md ${
                    method.isPrimary 
                      ? 'bg-cta text-cta-foreground' 
                      : 'bg-primary text-primary-foreground'
                  } font-cta font-semibold text-sm transition-gentle group-hover:shadow-warm`}>
                    <span>{method.action}</span>
                    <Icon name="ArrowRightIcon" size={16} className="group-hover:translate-x-1 transition-gentle" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        <div className="flex flex-col items-center space-y-6">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <Icon name="LockClosedIcon" size={24} variant="solid" />
              <span className="text-sm font-medium">100% Confidencial</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="ShieldCheckIcon" size={24} variant="solid" />
              <span className="text-sm font-medium">Seguro y Privado</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="ClockIcon" size={24} variant="solid" />
              <span className="text-sm font-medium">Respuesta en 24h</span>
            </div>
          </div>
          
          <p className="text-sm opacity-80 text-center max-w-2xl">
            Tu privacidad y seguridad son nuestra máxima prioridad. Todas las comunicaciones están protegidas por el secreto profesional abogado-cliente.
          </p>
        </div>
      </div>
    </section>
  );
}