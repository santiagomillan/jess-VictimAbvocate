'use client';

import { useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface CrisisResource {
  id: number;
  name: string;
  number: string;
  available: string;
  description: string;
}

interface CrisisModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const crisisResources: CrisisResource[] = [
  {
    id: 1,
    name: "Emergencias 112",
    number: "112",
    available: "24/7",
    description: "Para situaciones de peligro inmediato. Policía, ambulancia y bomberos."
  },
  {
    id: 2,
    name: "Línea Nacional contra la Violencia de Género",
    number: "016",
    available: "24/7",
    description: "Atención especializada para víctimas de violencia de género. Confidencial y no deja rastro en la factura."
  },
  {
    id: 3,
    name: "Teléfono de la Esperanza",
    number: "717 003 717",
    available: "24/7",
    description: "Apoyo emocional y prevención del suicidio. Atención psicológica inmediata."
  },
  {
    id: 4,
    name: "Línea de Atención a Víctimas",
    number: "900 100 009",
    available: "24/7",
    description: "Información y orientación para víctimas de cualquier delito."
  }
];

export default function CrisisModal({ isOpen, onClose }: CrisisModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-text-primary/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-4xl bg-card rounded-2xl shadow-warm-lg max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-card border-b border-border p-6 flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center justify-center w-14 h-14 rounded-full bg-error">
              <Icon name="PhoneIcon" size={28} className="text-error-foreground" variant="solid" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold font-headline text-text-primary">
                Recursos de Crisis 24/7
              </h2>
              <p className="text-sm text-text-secondary mt-1">
                Ayuda inmediata disponible en cualquier momento
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-md text-text-secondary hover:bg-muted transition-gentle"
            aria-label="Cerrar recursos de crisis"
          >
            <Icon name="XMarkIcon" size={28} />
          </button>
        </div>
        
        <div className="p-6 space-y-6">
          <div className="p-5 rounded-lg bg-error/10 border-2 border-error">
            <div className="flex items-start space-x-3">
              <Icon name="ExclamationTriangleIcon" size={24} className="text-error flex-shrink-0 mt-1" variant="solid" />
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">
                  ¿En Peligro Inmediato?
                </h3>
                <p className="text-text-secondary mb-3">
                  Si estás en peligro inmediato, llama al 112 ahora. No esperes.
                </p>
                <a
                  href="tel:112"
                  className="inline-flex items-center space-x-2 px-6 py-3 rounded-md bg-error text-error-foreground font-cta font-semibold shadow-warm transition-gentle hover:shadow-warm-lg"
                >
                  <Icon name="PhoneIcon" size={20} variant="solid" />
                  <span>Llamar 112 Ahora</span>
                </a>
              </div>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {crisisResources.map((resource) => (
              <div
                key={resource.id}
                className="bg-background rounded-lg p-6 border border-border hover:shadow-warm transition-gentle"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-semibold font-headline text-text-primary pr-4">
                    {resource.name}
                  </h3>
                  <div className="flex items-center space-x-1 px-3 py-1 rounded-full bg-success/10 flex-shrink-0">
                    <Icon name="ClockIcon" size={14} className="text-success" />
                    <span className="text-xs font-medium text-success">{resource.available}</span>
                  </div>
                </div>
                
                <a
                  href={`tel:${resource.number.replace(/\s/g, '')}`}
                  className="text-2xl md:text-3xl font-bold text-primary hover:text-brand-accent transition-gentle block mb-3"
                >
                  {resource.number}
                </a>
                
                <p className="text-sm text-text-secondary leading-relaxed mb-4">
                  {resource.description}
                </p>
                
                <a
                  href={`tel:${resource.number.replace(/\s/g, '')}`}
                  className="inline-flex items-center space-x-2 text-primary font-medium text-sm hover:text-brand-accent transition-gentle"
                >
                  <Icon name="PhoneIcon" size={18} />
                  <span>Llamar Ahora</span>
                  <Icon name="ArrowRightIcon" size={16} />
                </a>
              </div>
            ))}
          </div>
          
          <div className="p-6 rounded-lg bg-brand-secondary border border-border">
            <div className="flex items-start space-x-4">
              <Icon name="InformationCircleIcon" size={24} className="text-primary flex-shrink-0 mt-1" />
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-text-primary">
                  Información Importante sobre Privacidad
                </h3>
                <ul className="space-y-2 text-sm text-text-secondary">
                  <li className="flex items-start space-x-2">
                    <Icon name="CheckCircleIcon" size={16} className="text-success flex-shrink-0 mt-0.5" variant="solid" />
                    <span>Todas las llamadas son confidenciales y gratuitas</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Icon name="CheckCircleIcon" size={16} className="text-success flex-shrink-0 mt-0.5" variant="solid" />
                    <span>El 016 no deja rastro en la factura telefónica</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Icon name="CheckCircleIcon" size={16} className="text-success flex-shrink-0 mt-0.5" variant="solid" />
                    <span>Atención disponible en múltiples idiomas</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Icon name="CheckCircleIcon" size={16} className="text-success flex-shrink-0 mt-0.5" variant="solid" />
                    <span>No necesitas identificarte para recibir ayuda</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="text-center pt-4">
            <p className="text-sm text-text-secondary mb-4">
              ¿Necesitas hablar con un abogado especializado?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center space-x-2 px-8 py-4 rounded-md bg-cta text-cta-foreground font-cta font-semibold shadow-brand transition-gentle hover:shadow-warm-lg"
            >
              <Icon name="CalendarIcon" size={20} />
              <span>Agendar Consulta Legal Gratuita</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}