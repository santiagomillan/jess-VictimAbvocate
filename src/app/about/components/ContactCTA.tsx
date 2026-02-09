import Icon from '@/components/ui/AppIcon';
import Link from 'next/link';

export default function ContactCTA() {
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-primary to-brand-primary">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <div className="flex items-center justify-center w-20 h-20 rounded-full bg-primary-foreground/10 mx-auto mb-8">
          <Icon name="PhoneIcon" size={40} className="text-primary-foreground" variant="solid" />
        </div>
        
        <h2 className="text-3xl lg:text-4xl font-bold font-headline text-primary-foreground mb-6">
          ¿Necesita Ayuda Legal?
        </h2>
        
        <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
          Estoy aquí para escuchar su historia y ayudarle a encontrar el camino hacia la justicia. Su primera consulta es confidencial y sin compromiso.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center space-x-2 px-8 py-4 rounded-md bg-cta text-cta-foreground font-cta font-semibold text-lg shadow-brand transition-gentle hover:shadow-warm-lg hover:-translate-y-0.5"
          >
            <Icon name="CalendarIcon" size={24} />
            <span>Agendar Consulta Gratuita</span>
          </Link>
          
          <a
            href="tel:+34900123456"
            className="inline-flex items-center space-x-2 px-8 py-4 rounded-md bg-primary-foreground text-primary font-semibold text-lg transition-gentle hover:bg-primary-foreground/90"
          >
            <Icon name="PhoneIcon" size={24} />
            <span>+34 900 123 456</span>
          </a>
        </div>
        
        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <div className="grid sm:grid-cols-3 gap-6 text-primary-foreground/90">
            <div className="flex flex-col items-center space-y-2">
              <Icon name="ClockIcon" size={28} variant="solid" />
              <p className="text-sm font-medium">Respuesta en 24 horas</p>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <Icon name="ShieldCheckIcon" size={28} variant="solid" />
              <p className="text-sm font-medium">Consulta confidencial</p>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <Icon name="HeartIcon" size={28} variant="solid" />
              <p className="text-sm font-medium">Atención compasiva</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}