import Icon from '@/components/ui/AppIcon';

interface Value {
  id: number;
  title: string;
  description: string;
  icon: string;
}

interface ValuesSectionProps {
  values: Value[];
}

export default function ValuesSection({ values }: ValuesSectionProps) {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-brand-secondary">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold font-headline text-text-primary mb-4">
            Nuestros Valores
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Principios que guían cada caso y cada interacción con nuestros clientes
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value) => (
            <div
              key={value.id}
              className="bg-background rounded-xl p-8 shadow-warm transition-gentle hover:shadow-warm-lg"
            >
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary to-brand-accent mb-6">
                <Icon name={value.icon as any} size={32} className="text-primary-foreground" variant="solid" />
              </div>
              
              <h3 className="text-xl font-semibold font-headline text-text-primary mb-4">
                {value.title}
              </h3>
              
              <p className="text-text-secondary leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}