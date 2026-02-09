import Icon from '@/components/ui/AppIcon';
import Link from 'next/link';

interface Resource {
  id: number;
  icon: string;
  title: string;
  description: string;
  type: string;
  href: string;
}

const resources: Resource[] = [
  {
    id: 1,
    icon: "DocumentTextIcon",
    title: "Guía de Derechos de Víctimas",
    description: "Comprende tus derechos legales como víctima de crimen. Información clara y accesible sobre el sistema legal español.",
    type: "PDF Descargable",
    href: "#"
  },
  {
    id: 2,
    icon: "ShieldCheckIcon",
    title: "Plan de Seguridad Personal",
    description: "Herramientas prácticas para crear un plan de seguridad personalizado. Protege tu bienestar físico y emocional.",
    type: "Guía Interactiva",
    href: "#"
  },
  {
    id: 3,
    icon: "PhoneIcon",
    title: "Directorio de Líneas de Crisis",
    description: "Acceso inmediato a recursos de emergencia 24/7. Líneas directas, chat en vivo y servicios de apoyo.",
    type: "Directorio",
    href: "#"
  },
  {
    id: 4,
    icon: "UserGroupIcon",
    title: "Grupos de Apoyo",
    description: "Conecta con otros sobrevivientes en un entorno seguro y confidencial. Sanación a través de la comunidad.",
    type: "Recursos Comunitarios",
    href: "#"
  }
];

export default function ResourcesPreview() {
  return (
    <section className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-secondary/10 mb-6">
            <Icon name="BookOpenIcon" size={20} className="text-secondary" />
            <span className="text-sm font-medium text-secondary">Centro de Recursos</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-headline text-text-primary mb-6">
            Herramientas y Apoyo
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Recursos educativos, guías de seguridad y conexiones comunitarias para empoderarte en tu camino hacia la justicia.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {resources.map((resource) => (
            <Link
              key={resource.id}
              href={resource.href}
              className="group bg-background rounded-lg p-8 shadow-warm transition-gentle hover:shadow-warm-lg hover:-translate-y-1"
            >
              <div className="flex items-start space-x-6">
                <div className="flex items-center justify-center w-14 h-14 rounded-lg bg-secondary/10 flex-shrink-0 group-hover:bg-secondary/20 transition-gentle">
                  <Icon name={resource.icon as any} size={28} className="text-secondary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-semibold font-headline text-text-primary group-hover:text-secondary transition-gentle">
                      {resource.title}
                    </h3>
                    <Icon name="ArrowDownTrayIcon" size={20} className="text-secondary group-hover:translate-y-0.5 transition-gentle" />
                  </div>
                  <p className="text-text-secondary leading-relaxed mb-3">
                    {resource.description}
                  </p>
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-secondary/10">
                    <Icon name="TagIcon" size={14} className="text-secondary" />
                    <span className="text-xs font-medium text-secondary">{resource.type}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        <div className="text-center">
          <Link
            href="#"
            className="inline-flex items-center space-x-2 px-8 py-4 rounded-md bg-secondary text-secondary-foreground font-cta font-semibold text-base shadow-warm transition-gentle hover:shadow-warm-lg hover:-translate-y-0.5"
          >
            <span>Explorar Todos los Recursos</span>
            <Icon name="ArrowRightIcon" size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}