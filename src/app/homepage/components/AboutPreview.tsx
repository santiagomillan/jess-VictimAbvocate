import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import Link from 'next/link';

interface Credential {
  id: number;
  icon: string;
  text: string;
}

const credentials: Credential[] = [
{
  id: 1,
  icon: "AcademicCapIcon",
  text: "Licenciada en Derecho, Universidad Complutense de Madrid"
},
{
  id: 2,
  icon: "ShieldCheckIcon",
  text: "Certificación en Práctica Informada en Trauma"
},
{
  id: 3,
  icon: "TrophyIcon",
  text: "Defensora del Año 2025 - Asociación Nacional de Víctimas"
},
{
  id: 4,
  icon: "UserGroupIcon",
  text: "15+ años especializándose en defensa de víctimas"
}];


export default function AboutPreview() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-brand-accent/20 rounded-2xl blur-2xl"></div>
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-warm-lg">
              <AppImage
                src="https://img.rocket.new/generatedImages/rocket_gen_img_19a40f242-1763300507237.png"
                alt="Professional Hispanic female attorney in navy blazer sitting at desk with law books and warm office lighting"
                fill
                className="object-cover" />

            </div>
            <div className="absolute -bottom-6 -right-6 bg-card rounded-lg p-6 shadow-warm-lg max-w-xs">
              <div className="flex items-center space-x-3 mb-2">
                <Icon name="ChatBubbleLeftRightIcon" size={24} className="text-primary" variant="solid" />
                <p className="text-sm font-medium text-text-primary">Consulta Gratuita</p>
              </div>
              <p className="text-xs text-text-secondary">
                Primera consulta sin costo. Conversación confidencial y sin compromiso.
              </p>
            </div>
          </div>
          
          <div className="space-y-8">
            <div>
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary/10 mb-6">
                <Icon name="HeartIcon" size={20} className="text-primary" variant="solid" />
                <span className="text-sm font-medium text-primary">Sobre la Abogada</span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-headline text-text-primary mb-6">
                Protección Feroz con Guía Gentil
              </h2>
              <p className="text-lg text-text-secondary leading-relaxed mb-6">
                Como sobreviviente que se convirtió en defensora, entiendo profundamente el coraje que se necesita para buscar justicia. Mi práctica no se trata solo de ganar casos—se trata de restaurar la dignidad, reclamar el poder y crear caminos hacia la sanación.
              </p>
              <p className="text-lg text-text-secondary leading-relaxed">
                Cada cliente es tratado con la compasión que merecen y la representación legal feroz que necesitan. Tu historia importa. Tu voz será escuchada. Tu justicia será perseguida.
              </p>
            </div>
            
            <div className="space-y-4">
              {credentials.map((credential) =>
              <div key={credential.id} className="flex items-start space-x-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 flex-shrink-0">
                    <Icon name={credential.icon as any} size={20} className="text-primary" />
                  </div>
                  <p className="text-text-primary pt-2">{credential.text}</p>
                </div>
              )}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/about"
                className="inline-flex items-center justify-center space-x-2 px-8 py-4 rounded-md bg-primary text-primary-foreground font-cta font-semibold text-base shadow-warm transition-gentle hover:shadow-warm-lg hover:-translate-y-0.5">

                <span>Conoce Más Sobre Mí</span>
                <Icon name="ArrowRightIcon" size={20} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center space-x-2 px-8 py-4 rounded-md border-2 border-primary text-primary font-cta font-semibold text-base transition-gentle hover:bg-primary hover:text-primary-foreground">

                <Icon name="CalendarIcon" size={20} />
                <span>Agendar Consulta</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>);

}