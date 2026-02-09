'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  organization: string;
}

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold font-headline text-text-primary mb-4">
            Reconocimiento Profesional
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Testimonios de colegas y organizaciones comunitarias
          </p>
        </div>
        
        <div className="relative">
          <div className="bg-card rounded-2xl p-8 lg:p-12 shadow-warm-lg">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-accent/20 mx-auto mb-8">
              <Icon name="ChatBubbleLeftRightIcon" size={32} className="text-accent" variant="solid" />
            </div>
            
            <blockquote className="text-center mb-8">
              <p className="text-xl lg:text-2xl text-text-primary font-serif italic leading-relaxed mb-6">
                "{currentTestimonial.quote}"
              </p>
              
              <footer className="space-y-2">
                <p className="text-lg font-semibold text-text-primary">
                  {currentTestimonial.author}
                </p>
                <p className="text-sm text-text-secondary">
                  {currentTestimonial.role}
                </p>
                <p className="text-sm text-primary font-medium">
                  {currentTestimonial.organization}
                </p>
              </footer>
            </blockquote>
            
            <div className="flex items-center justify-center space-x-4">
              <button
                onClick={handlePrevious}
                className="flex items-center justify-center w-12 h-12 rounded-full bg-muted text-text-primary transition-gentle hover:bg-primary hover:text-primary-foreground"
                aria-label="Testimonio anterior"
              >
                <Icon name="ChevronLeftIcon" size={24} />
              </button>
              
              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-gentle ${
                      index === currentIndex ? 'bg-primary w-8' : 'bg-muted'
                    }`}
                    aria-label={`Ir al testimonio ${index + 1}`}
                  />
                ))}
              </div>
              
              <button
                onClick={handleNext}
                className="flex items-center justify-center w-12 h-12 rounded-full bg-muted text-text-primary transition-gentle hover:bg-primary hover:text-primary-foreground"
                aria-label="Siguiente testimonio"
              >
                <Icon name="ChevronRightIcon" size={24} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}