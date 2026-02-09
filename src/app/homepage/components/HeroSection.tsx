import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import Link from 'next/link';

interface HeroSectionProps {
  onCrisisClick: () => void;
}

export default function HeroSection({ onCrisisClick }: HeroSectionProps) {
  return (
    <section className="relative min-h-[600px] flex items-center bg-gradient-to-br from-primary/5 via-background to-brand-secondary">
      <div className="absolute inset-0 overflow-hidden">
        <AppImage
          src="https://img.rocket.new/generatedImages/rocket_gen_img_10c73e8e2-1763301564654.png"
          alt="Compassionate female attorney in professional attire sitting at desk with warm lighting and legal books in background"
          fill
          className="object-cover opacity-10"
          priority />

      </div>
      
      <div className="relative w-full max-w-7xl mx-auto px-6 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-brand-secondary border border-primary/20">
              <Icon name="ShieldCheckIcon" size={20} className="text-primary" variant="solid" />
              <span className="text-sm font-medium text-text-primary">Abogacía Especializada en Víctimas</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-headline text-text-primary leading-tight">
              Tu Voz Importa.<br />
              <span className="text-primary">Justicia con Compasión.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-text-secondary leading-relaxed max-w-xl">
              Un refugio seguro donde las víctimas recuperan su poder. Representación legal experta combinada con apoyo emocional para guiarte en cada paso hacia la justicia.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center space-x-2 px-8 py-4 rounded-md bg-cta text-cta-foreground font-cta font-semibold text-base shadow-brand transition-gentle hover:shadow-warm-lg hover:-translate-y-0.5">

                <Icon name="CalendarIcon" size={20} />
                <span>Consulta Gratuita</span>
              </Link>
              
              <button
                onClick={onCrisisClick}
                className="inline-flex items-center justify-center space-x-2 px-8 py-4 rounded-md bg-error text-error-foreground font-cta font-semibold text-base shadow-warm transition-gentle hover:shadow-warm-lg hover:-translate-y-0.5">

                <Icon name="PhoneIcon" size={20} variant="solid" />
                <span>Ayuda de Crisis 24/7</span>
              </button>
            </div>
            
            <div className="flex items-center space-x-6 pt-4">
              <div className="flex items-center space-x-2">
                <Icon name="CheckCircleIcon" size={24} className="text-success" variant="solid" />
                <span className="text-sm text-text-secondary">Confidencial</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="LockClosedIcon" size={24} className="text-success" variant="solid" />
                <span className="text-sm text-text-secondary">Seguro</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="HeartIcon" size={24} className="text-success" variant="solid" />
                <span className="text-sm text-text-secondary">Compasivo</span>
              </div>
            </div>
          </div>
          
          <div className="hidden lg:block">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-brand-accent/20 rounded-2xl blur-2xl"></div>
              <div className="relative bg-card rounded-2xl shadow-warm-lg p-8 space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
                    <Icon name="ScaleIcon" size={32} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold font-headline text-text-primary">500+</h3>
                    <p className="text-sm text-text-secondary">Casos Exitosos</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-16 h-16 rounded-full bg-brand-accent/10">
                    <Icon name="UserGroupIcon" size={32} className="text-brand-accent" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold font-headline text-text-primary">15+</h3>
                    <p className="text-sm text-text-secondary">Años de Experiencia</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-16 h-16 rounded-full bg-success/10">
                    <Icon name="TrophyIcon" size={32} className="text-success" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold font-headline text-text-primary">98%</h3>
                    <p className="text-sm text-text-secondary">Tasa de Satisfacción</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

}