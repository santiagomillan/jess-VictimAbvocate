'use client';

import { useState, useEffect } from 'react';
import ServiceCard from './ServiceCard';
import ProcessTimeline from './ProcessTimeline';
import TestimonialCard from './TestimonialCard';
import ResourceCard from './ResourceCard';
import ConsultationCTA from './ConsultationCTA';
import Icon from '@/components/ui/AppIcon';

interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  imageAlt: string;
  features: string[];
  detailedInfo: string;
  timeline: string;
  feeStructure: string;
}

interface TimelineStep {
  title: string;
  description: string;
  icon: string;
}

interface Testimonial {
  quote: string;
  serviceType: string;
  outcome: string;
  rating: number;
}

interface Resource {
  title: string;
  description: string;
  icon: string;
  downloadable: boolean;
}

export default function LegalServicesInteractive() {
  const [isHydrated, setIsHydrated] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'process' | 'testimonials' | 'resources'>('overview');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const services: Service[] = [
  {
    id: 'domestic-violence',
    title: 'Domestic Violence Advocacy',
    description: 'Comprehensive legal support for survivors of domestic abuse, including protective orders, custody matters, and safety planning.',
    icon: 'ShieldCheckIcon',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1b1775b3e-1768445970714.png",
    imageAlt: 'Compassionate female attorney in professional attire sitting at desk with legal documents and laptop',
    features: [
    'Emergency protective order assistance',
    'Child custody and visitation advocacy',
    'Property and financial protection',
    'Safety planning and resource coordination'],

    detailedInfo: 'Our domestic violence advocacy services provide comprehensive legal protection for survivors. We understand the courage it takes to seek help, and we\'re here to support you every step of the way. Our approach combines legal expertise with trauma-informed care, ensuring your safety and dignity remain our top priorities.',
    timeline: '2-6 weeks for protective orders; custody matters vary',
    feeStructure: 'Sliding scale available; emergency consultations always free'
  },
  {
    id: 'sexual-assault',
    title: 'Sexual Assault Legal Support',
    description: 'Sensitive, trauma-informed representation for sexual assault survivors navigating criminal and civil legal systems.',
    icon: 'HeartIcon',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1f0381e86-1763300454222.png",
    imageAlt: 'Professional woman attorney with warm expression in modern office with natural lighting',
    features: [
    'Criminal case victim advocacy',
    'Civil litigation representation',
    'Victim compensation claims',
    'Privacy protection and confidentiality'],

    detailedInfo: 'Sexual assault survivors deserve compassionate, expert legal representation. We provide trauma-informed advocacy throughout criminal proceedings and civil litigation, always prioritizing your emotional well-being alongside legal strategy. Your voice matters, and we\'re here to amplify it.',
    timeline: 'Criminal cases: 6-18 months; Civil cases: 1-3 years',
    feeStructure: 'Contingency fees available for civil cases; victim advocacy services subsidized'
  },
  {
    id: 'workplace-harassment',
    title: 'Workplace Harassment Claims',
    description: 'Expert representation for victims of workplace sexual harassment, discrimination, and hostile work environments.',
    icon: 'BriefcaseIcon',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1fbaa900e-1767459288239.png",
    imageAlt: 'Confident professional woman in business suit standing in modern corporate office',
    features: [
    'EEOC complaint filing and representation',
    'Hostile work environment claims',
    'Retaliation protection',
    'Settlement negotiation and litigation'],

    detailedInfo: 'Workplace harassment can devastate your career and well-being. We fight to hold employers accountable while protecting your professional reputation. Our approach combines aggressive legal advocacy with strategic career counseling to help you move forward with dignity.',
    timeline: '3-12 months for EEOC process; litigation 1-2 years',
    feeStructure: 'Contingency fees standard; initial consultation free'
  },
  {
    id: 'personal-injury',
    title: 'Personal Injury for Victims',
    description: 'Dedicated representation for injury victims, focusing on maximum compensation and comprehensive recovery support.',
    icon: 'HandRaisedIcon',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_157ab3c9e-1764651562342.png",
    imageAlt: 'Empathetic attorney reviewing medical documents with client in comfortable consultation room',
    features: [
    'Medical expense recovery',
    'Lost wages and future earnings claims',
    'Pain and suffering compensation',
    'Rehabilitation and therapy coordination'],

    detailedInfo: 'Personal injury cases require both legal expertise and genuine compassion. We handle all aspects of your claim while you focus on healing. Our network of medical professionals and rehabilitation specialists ensures you receive comprehensive care throughout your recovery.',
    timeline: '6-18 months average; complex cases may take longer',
    feeStructure: 'Contingency fee basis - no recovery, no fee'
  },
  {
    id: 'criminal-victim-rights',
    title: 'Criminal Victim Rights',
    description: 'Protecting and enforcing the legal rights of crime victims throughout criminal justice proceedings.',
    icon: 'ScaleIcon',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1034468f2-1766495623376.png",
    imageAlt: 'Professional attorney in formal attire standing in courthouse with scales of justice visible',
    features: [
    'Victim impact statement assistance',
    'Restitution claim advocacy',
    'Court proceeding accompaniment',
    'Rights enforcement and protection'],

    detailedInfo: 'Crime victims have legal rights that must be protected and enforced. We ensure your voice is heard in criminal proceedings, advocate for appropriate restitution, and stand by your side throughout the justice process. Your rights matter, and we\'re here to defend them.',
    timeline: 'Varies with criminal case timeline; typically 6-24 months',
    feeStructure: 'Victim advocacy services often covered by state programs; consultation free'
  }];


  const processSteps: TimelineStep[] = [
  {
    title: 'Initial Confidential Consultation',
    description: 'We begin with a safe, private conversation where you share your story at your own pace. This consultation is always free and confidential, with no obligation to proceed.',
    icon: 'ChatBubbleLeftRightIcon'
  },
  {
    title: 'Case Assessment & Strategy',
    description: 'We thoroughly review your situation, explain your legal options, and develop a personalized strategy that prioritizes your safety, well-being, and goals.',
    icon: 'DocumentMagnifyingGlassIcon'
  },
  {
    title: 'Evidence Gathering & Documentation',
    description: 'We carefully collect and preserve evidence, coordinate with support services, and build a strong foundation for your case while protecting your privacy.',
    icon: 'FolderIcon'
  },
  {
    title: 'Legal Action & Advocacy',
    description: 'We file necessary legal documents, represent you in court proceedings, and advocate fiercely for your rights while keeping you informed every step of the way.',
    icon: 'ScaleIcon'
  },
  {
    title: 'Resolution & Support',
    description: 'We work toward the best possible outcome for your case and connect you with ongoing support resources to help you move forward with confidence.',
    icon: 'CheckBadgeIcon'
  }];


  const testimonials: Testimonial[] = [
  {
    quote: 'After years of abuse, I finally found the courage to seek help. This attorney not only protected me legally but made me feel safe and heard throughout the entire process. I have my life back.',
    serviceType: 'Domestic Violence Advocacy',
    outcome: 'Protective order granted; full custody awarded',
    rating: 5
  },
  {
    quote: 'The compassion and expertise I received made an unbearable situation manageable. My attorney fought for me when I couldn\'t fight for myself, and justice was served.',
    serviceType: 'Sexual Assault Legal Support',
    outcome: 'Successful civil settlement; criminal conviction',
    rating: 5
  },
  {
    quote: 'I was terrified to speak up about workplace harassment, but this attorney gave me the strength and legal support I needed. My career is back on track, and my harasser was held accountable.',
    serviceType: 'Workplace Harassment Claims',
    outcome: 'Substantial settlement; policy changes implemented',
    rating: 5
  },
  {
    quote: 'The accident changed my life, but this attorney ensured I received the compensation and medical care I needed to rebuild. The personal attention and dedication were extraordinary.',
    serviceType: 'Personal Injury for Victims',
    outcome: 'Maximum policy limits recovered; ongoing care secured',
    rating: 5
  }];


  const resources: Resource[] = [
  {
    title: 'Know Your Rights Guide',
    description: 'Comprehensive overview of victim rights in legal proceedings',
    icon: 'DocumentTextIcon',
    downloadable: true
  },
  {
    title: 'Safety Planning Toolkit',
    description: 'Step-by-step guide for creating a personal safety plan',
    icon: 'ShieldCheckIcon',
    downloadable: true
  },
  {
    title: 'Legal Process Explained',
    description: 'Clear explanations of what to expect in various legal proceedings',
    icon: 'InformationCircleIcon',
    downloadable: true
  },
  {
    title: 'Support Group Directory',
    description: 'Local and online support groups for survivors',
    icon: 'UserGroupIcon',
    downloadable: false
  },
  {
    title: 'Crisis Hotline List',
    description: '24/7 emergency resources and immediate help contacts',
    icon: 'PhoneIcon',
    downloadable: false
  },
  {
    title: 'Financial Assistance Programs',
    description: 'Information on victim compensation and financial support',
    icon: 'CurrencyDollarIcon',
    downloadable: true
  }];


  const handleLearnMore = (service: Service) => {
    setSelectedService(service);
    setIsModalOpen(true);
    setActiveTab('overview');
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedService(null), 300);
  };

  const handleScheduleConsultation = () => {
    if (!isHydrated) return;
    alert('Consultation scheduling feature would redirect to contact page or open booking calendar. For demo purposes, this shows an alert.');
  };

  const handleResourceAccess = (resource: Resource) => {
    if (!isHydrated) return;
    alert(`Accessing resource: ${resource.title}. In production, this would ${resource.downloadable ? 'download the PDF' : 'open the resource page'}.`);
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="animate-pulse space-y-8 p-6">
          <div className="h-64 bg-muted rounded-lg" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) =>
            <div key={i} className="h-96 bg-muted rounded-lg" />
            )}
          </div>
        </div>
      </div>);

  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-secondary py-20 md:py-32">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] bg-repeat" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="flex items-center justify-center w-20 h-20 rounded-full bg-background/90 backdrop-blur-sm">
                <Icon name="ScaleIcon" size={40} className="text-primary" variant="solid" />
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-headline text-white mb-6">
              Specialized Legal Services for Victims
            </h1>
            
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              Compassionate advocacy across five core practice areas, each designed to protect your rights, restore your dignity, and support your journey toward justice and healing.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleScheduleConsultation}
                className="flex items-center space-x-2 px-8 py-4 rounded-md bg-cta text-cta-foreground font-cta font-semibold text-base shadow-brand transition-gentle hover:shadow-warm-lg hover:-translate-y-0.5">

                <Icon name="CalendarIcon" size={20} />
                <span>Schedule Free Consultation</span>
              </button>
              
              <a
                href="#services"
                className="flex items-center space-x-2 px-8 py-4 rounded-md bg-white text-primary font-cta font-medium text-base shadow-warm transition-gentle hover:shadow-warm-lg hover:-translate-y-0.5">

                <span>Explore Services</span>
                <Icon name="ArrowDownIcon" size={20} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <Icon name="ShieldCheckIcon" size={32} className="text-success" variant="solid" />
              </div>
              <div className="text-3xl font-bold font-headline text-text-primary mb-1">15+</div>
              <div className="text-sm text-text-secondary">Years Experience</div>
            </div>
            
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <Icon name="UserGroupIcon" size={32} className="text-primary" variant="solid" />
              </div>
              <div className="text-3xl font-bold font-headline text-text-primary mb-1">500+</div>
              <div className="text-sm text-text-secondary">Clients Served</div>
            </div>
            
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <Icon name="TrophyIcon" size={32} className="text-accent" variant="solid" />
              </div>
              <div className="text-3xl font-bold font-headline text-text-primary mb-1">95%</div>
              <div className="text-sm text-text-secondary">Success Rate</div>
            </div>
            
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <Icon name="HeartIcon" size={32} className="text-error" variant="solid" />
              </div>
              <div className="text-3xl font-bold font-headline text-text-primary mb-1">24/7</div>
              <div className="text-sm text-text-secondary">Crisis Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-text-primary mb-4">
              Our Practice Areas
            </h2>
            <p className="text-lg text-text-secondary leading-relaxed">
              Each service area combines legal expertise with trauma-informed care, ensuring you receive both the advocacy you deserve and the compassion you need.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) =>
            <ServiceCard
              key={service.id}
              title={service.title}
              description={service.description}
              icon={service.icon}
              image={service.image}
              imageAlt={service.imageAlt}
              features={service.features}
              onLearnMore={() => handleLearnMore(service)} />

            )}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-text-primary mb-4">
              Our Compassionate Process
            </h2>
            <p className="text-lg text-text-secondary leading-relaxed max-w-2xl mx-auto">
              Every case follows a thoughtful, trauma-informed approach designed to protect your well-being while pursuing justice.
            </p>
          </div>
          
          <ProcessTimeline steps={processSteps} />
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-text-primary mb-4">
              Client Success Stories
            </h2>
            <p className="text-lg text-text-secondary leading-relaxed max-w-2xl mx-auto">
              Real outcomes from real people who found justice and healing through our advocacy. All testimonials are anonymous to protect client privacy.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((testimonial, index) =>
            <TestimonialCard
              key={index}
              quote={testimonial.quote}
              serviceType={testimonial.serviceType}
              outcome={testimonial.outcome}
              rating={testimonial.rating} />

            )}
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-text-primary mb-4">
              Free Resources & Support
            </h2>
            <p className="text-lg text-text-secondary leading-relaxed max-w-2xl mx-auto">
              Access educational materials, safety planning tools, and support connections to help you understand your rights and options.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.map((resource, index) =>
            <ResourceCard
              key={index}
              title={resource.title}
              description={resource.description}
              icon={resource.icon}
              downloadable={resource.downloadable}
              onAccess={() => handleResourceAccess(resource)} />

            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <ConsultationCTA onSchedule={handleScheduleConsultation} />
        </div>
      </section>

      {/* Service Detail Modal */}
      {isModalOpen && selectedService &&
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/95 p-4 overflow-y-auto">
          <div className="w-full max-w-4xl bg-card rounded-lg shadow-warm-lg my-8">
            <div className="sticky top-0 bg-card border-b border-border rounded-t-lg z-10">
              <div className="flex items-center justify-between p-6">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary">
                    <Icon name={selectedService.icon as any} size={24} className="text-primary-foreground" variant="solid" />
                  </div>
                  <h2 className="text-2xl font-semibold font-headline text-text-primary">
                    {selectedService.title}
                  </h2>
                </div>
                <button
                onClick={handleCloseModal}
                className="p-2 rounded-md text-text-secondary hover:bg-muted transition-gentle"
                aria-label="Close service details">

                  <Icon name="XMarkIcon" size={24} />
                </button>
              </div>
              
              <div className="flex border-t border-border">
                <button
                onClick={() => setActiveTab('overview')}
                className={`flex-1 px-4 py-3 text-sm font-medium transition-gentle ${
                activeTab === 'overview' ? 'text-primary border-b-2 border-primary bg-primary/5' : 'text-text-secondary hover:text-text-primary hover:bg-muted'}`
                }>

                  Overview
                </button>
                <button
                onClick={() => setActiveTab('process')}
                className={`flex-1 px-4 py-3 text-sm font-medium transition-gentle ${
                activeTab === 'process' ? 'text-primary border-b-2 border-primary bg-primary/5' : 'text-text-secondary hover:text-text-primary hover:bg-muted'}`
                }>

                  Process
                </button>
                <button
                onClick={() => setActiveTab('testimonials')}
                className={`flex-1 px-4 py-3 text-sm font-medium transition-gentle ${
                activeTab === 'testimonials' ? 'text-primary border-b-2 border-primary bg-primary/5' : 'text-text-secondary hover:text-text-primary hover:bg-muted'}`
                }>

                  Testimonials
                </button>
                <button
                onClick={() => setActiveTab('resources')}
                className={`flex-1 px-4 py-3 text-sm font-medium transition-gentle ${
                activeTab === 'resources' ? 'text-primary border-b-2 border-primary bg-primary/5' : 'text-text-secondary hover:text-text-primary hover:bg-muted'}`
                }>

                  Resources
                </button>
              </div>
            </div>
            
            <div className="p-6 md:p-8">
              {activeTab === 'overview' &&
            <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold font-headline text-text-primary mb-3">
                      About This Service
                    </h3>
                    <p className="text-text-secondary leading-relaxed mb-6">
                      {selectedService.detailedInfo}
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold font-headline text-text-primary mb-3">
                      What We Provide
                    </h3>
                    <div className="space-y-3">
                      {selectedService.features.map((feature, index) =>
                  <div key={index} className="flex items-start space-x-3 p-4 rounded-lg bg-background">
                          <Icon name="CheckCircleIcon" size={20} className="text-success flex-shrink-0 mt-0.5" variant="solid" />
                          <span className="text-text-primary">{feature}</span>
                        </div>
                  )}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-border">
                    <div className="p-5 rounded-lg bg-background border border-border">
                      <div className="flex items-center space-x-2 mb-2">
                        <Icon name="ClockIcon" size={20} className="text-primary" />
                        <h4 className="font-semibold text-text-primary">Estimated Timeline</h4>
                      </div>
                      <p className="text-sm text-text-secondary">{selectedService.timeline}</p>
                    </div>
                    
                    <div className="p-5 rounded-lg bg-background border border-border">
                      <div className="flex items-center space-x-2 mb-2">
                        <Icon name="CurrencyDollarIcon" size={20} className="text-primary" />
                        <h4 className="font-semibold text-text-primary">Fee Structure</h4>
                      </div>
                      <p className="text-sm text-text-secondary">{selectedService.feeStructure}</p>
                    </div>
                  </div>
                </div>
            }
              
              {activeTab === 'process' &&
            <div>
                  <h3 className="text-xl font-semibold font-headline text-text-primary mb-6">
                    How We Work Together
                  </h3>
                  <ProcessTimeline steps={processSteps} />
                </div>
            }
              
              {activeTab === 'testimonials' &&
            <div>
                  <h3 className="text-xl font-semibold font-headline text-text-primary mb-6">
                    Client Experiences
                  </h3>
                  <div className="space-y-6">
                    {testimonials.
                filter((t) => t.serviceType === selectedService.title).
                map((testimonial, index) =>
                <TestimonialCard
                  key={index}
                  quote={testimonial.quote}
                  serviceType={testimonial.serviceType}
                  outcome={testimonial.outcome}
                  rating={testimonial.rating} />

                )}
                  </div>
                </div>
            }
              
              {activeTab === 'resources' &&
            <div>
                  <h3 className="text-xl font-semibold font-headline text-text-primary mb-6">
                    Related Resources
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {resources.slice(0, 4).map((resource, index) =>
                <ResourceCard
                  key={index}
                  title={resource.title}
                  description={resource.description}
                  icon={resource.icon}
                  downloadable={resource.downloadable}
                  onAccess={() => handleResourceAccess(resource)} />

                )}
                  </div>
                </div>
            }
              
              <div className="mt-8 pt-6 border-t border-border">
                <button
                onClick={handleScheduleConsultation}
                className="w-full flex items-center justify-center space-x-2 px-6 py-4 rounded-md bg-cta text-cta-foreground font-cta font-semibold text-base shadow-brand transition-gentle hover:shadow-warm-lg hover:-translate-y-0.5">

                  <Icon name="CalendarIcon" size={20} />
                  <span>Schedule Consultation for This Service</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      }
    </div>);

}