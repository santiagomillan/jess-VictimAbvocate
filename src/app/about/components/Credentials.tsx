import Icon from '@/components/ui/AppIcon';

interface Credential {
  id: number;
  category: string;
  items: string[];
  icon: string;
}

interface CredentialsProps {
  credentials: Credential[];
}

export default function Credentials({ credentials }: CredentialsProps) {
  return (
    <section className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold font-headline text-text-primary mb-4">
            Credenciales Profesionales
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Experiencia certificada y reconocimiento profesional en defensa de víctimas
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {credentials.map((credential) => (
            <div
              key={credential.id}
              className="bg-background rounded-xl p-6 shadow-warm transition-gentle hover:shadow-warm-lg hover:-translate-y-1"
            >
              <div className="flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-6">
                <Icon name={credential.icon as any} size={28} className="text-primary" variant="solid" />
              </div>
              
              <h3 className="text-lg font-semibold font-headline text-text-primary mb-4">
                {credential.category}
              </h3>
              
              <ul className="space-y-3">
                {credential.items.map((item, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <Icon name="CheckCircleIcon" size={20} className="text-success flex-shrink-0 mt-0.5" variant="solid" />
                    <span className="text-sm text-text-secondary">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}