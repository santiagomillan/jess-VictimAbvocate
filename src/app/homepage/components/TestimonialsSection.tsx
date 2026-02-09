import Icon from '@/components/ui/AppIcon';

interface Testimonial {
  id: number;
  quote: string;
  outcome: string;
  caseType: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: "Después de años de abuso, finalmente encontré a alguien que me escuchó sin juzgarme. La abogada no solo ganó mi caso, sino que me ayudó a recuperar mi dignidad y mi voz. Nunca me sentí sola en este proceso.",
    outcome: "Orden de protección permanente obtenida",
    caseType: "Violencia Doméstica",
    rating: 5
  },
  {
    id: 2,
    quote: "El proceso legal después de mi agresión fue aterrador, pero la compasión y profesionalismo que recibí hicieron toda la diferencia. Me trataron con respeto en cada paso y lucharon incansablemente por mi justicia.",
    outcome: "Compensación de €85.000 recuperada",
    caseType: "Agresión Sexual",
    rating: 5
  },
  {
    id: 3,
    quote: "Pensé que tendría que elegir entre mi carrera y mi seguridad. Esta abogada me mostró que podía tener ambas. Su conocimiento del derecho laboral y su empatía fueron invaluables.",
    outcome: "Acuerdo favorable y cambio de políticas",
    caseType: "Acoso Laboral",
    rating: 5
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-brand-accent/10 mb-6">
            <Icon name="ChatBubbleLeftRightIcon" size={20} className="text-brand-accent" />
            <span className="text-sm font-medium text-brand-accent">Historias de Clientes</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-headline text-text-primary mb-6">
            Voces de Esperanza y Justicia
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Testimonios anónimos de clientes que encontraron justicia y sanación a través de nuestra representación legal compasiva.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-card rounded-lg p-8 shadow-warm transition-gentle hover:shadow-warm-lg"
            >
              <div className="flex items-center space-x-1 mb-6">
                {[...Array(testimonial.rating)].map((_, index) => (
                  <Icon key={index} name="StarIcon" size={20} className="text-warning" variant="solid" />
                ))}
              </div>
              
              <blockquote className="font-testimonial text-text-primary text-lg leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </blockquote>
              
              <div className="space-y-3 pt-6 border-t border-border">
                <div className="flex items-center space-x-2">
                  <Icon name="CheckCircleIcon" size={20} className="text-success" variant="solid" />
                  <p className="text-sm font-medium text-text-primary">{testimonial.outcome}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="ScaleIcon" size={20} className="text-primary" />
                  <p className="text-sm text-text-secondary">{testimonial.caseType}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <div className="inline-flex items-center space-x-2 px-6 py-3 rounded-lg bg-brand-secondary">
            <Icon name="LockClosedIcon" size={20} className="text-primary" variant="solid" />
            <p className="text-sm text-text-secondary">
              Todos los testimonios son anónimos para proteger la privacidad del cliente
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
