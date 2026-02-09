import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface TrustBadge {
  id: number;
  name: string;
  image: string;
  alt: string;
}

interface Statistic {
  id: number;
  icon: string;
  value: string;
  label: string;
}

const trustBadges: TrustBadge[] = [
{
  id: 1,
  name: "Colegio de Abogados",
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_11df7637c-1768666177207.png",
  alt: "Official seal of Spanish Bar Association with gold emblem on white background"
},
{
  id: 2,
  name: "Asociación Nacional de Víctimas",
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1d319438f-1768666174798.png",
  alt: "National Victims Association logo with protective shield symbol in blue and gold"
},
{
  id: 3,
  name: "Certificación en Trauma",
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_189e974f0-1768666176612.png",
  alt: "Trauma-informed care certification badge with heart and shield design"
},
{
  id: 4,
  name: "Defensor del Año 2025",
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_134674fee-1765241176607.png",
  alt: "Advocate of the Year 2025 award trophy with golden star on marble base"
}];


const statistics: Statistic[] = [
{
  id: 1,
  icon: "UserGroupIcon",
  value: "500+",
  label: "Clientes Representados"
},
{
  id: 2,
  icon: "TrophyIcon",
  value: "€12M+",
  label: "Recuperado para Clientes"
},
{
  id: 3,
  icon: "StarIcon",
  value: "98%",
  label: "Tasa de Éxito"
},
{
  id: 4,
  icon: "ClockIcon",
  value: "24/7",
  label: "Disponibilidad de Crisis"
}];


export default function TrustSignals() {
  return (
    <section className="py-20 bg-brand-secondary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary/10 mb-6">
            <Icon name="ShieldCheckIcon" size={20} className="text-primary" variant="solid" />
            <span className="text-sm font-medium text-primary">Confianza y Credibilidad</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-headline text-text-primary mb-6">
            Reconocimiento Profesional
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Certificaciones, membresías y premios que demuestran nuestro compromiso con la excelencia en la defensa de víctimas.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {trustBadges.map((badge) =>
          <div
            key={badge.id}
            className="bg-card rounded-lg p-6 shadow-warm transition-gentle hover:shadow-warm-lg flex flex-col items-center text-center">

              <div className="relative w-24 h-24 mb-4 overflow-hidden rounded-full">
                <AppImage
                src={badge.image}
                alt={badge.alt}
                fill
                className="object-cover" />

              </div>
              <p className="text-sm font-medium text-text-primary">{badge.name}</p>
            </div>
          )}
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {statistics.map((stat) =>
          <div
            key={stat.id}
            className="bg-card rounded-lg p-8 shadow-warm text-center">

              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mx-auto mb-4">
                <Icon name={stat.icon as any} size={32} className="text-primary" variant="solid" />
              </div>
              <h3 className="text-3xl font-bold font-headline text-text-primary mb-2">
                {stat.value}
              </h3>
              <p className="text-sm text-text-secondary">{stat.label}</p>
            </div>
          )}
        </div>
      </div>
    </section>);

}