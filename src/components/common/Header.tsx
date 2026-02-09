'use client';

import { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface HeaderProps {
  className?: string;
}

const Header = ({ className = '' }: HeaderProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCrisisModalOpen, setIsCrisisModalOpen] = useState(false);

  const navigationItems = [
    { label: 'Home', href: '/homepage', icon: 'HomeIcon' },
    { label: 'About', href: '/about', icon: 'UserIcon' },
    { label: 'Legal Services', href: '/legal-services', icon: 'ScaleIcon' },
  ];

  const crisisResources = [
    { name: 'National Domestic Violence Hotline', number: '1-800-799-7233', available: '24/7' },
    { name: 'National Sexual Assault Hotline', number: '1-800-656-4673', available: '24/7' },
    { name: 'Crisis Text Line', number: 'Text HOME to 741741', available: '24/7' },
  ];

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 bg-card shadow-md ${className}`}>
        <div className="w-full">
          <div className="flex items-center justify-between h-16 px-6">
            <Link href="/homepage" className="flex items-center space-x-3 transition-gentle hover:opacity-80">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary">
                <Icon name="ShieldCheckIcon" size={24} className="text-primary-foreground" variant="solid" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-semibold font-headline text-text-primary">VictimAdvocate</span>
                <span className="text-xs text-text-secondary">Justice with Compassion</span>
              </div>
            </Link>

            <nav className="hidden md:flex items-center space-x-1">
              {navigationItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium text-text-primary transition-gentle hover:bg-muted hover:text-primary"
                >
                  <Icon name={item.icon as any} size={18} />
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>

            <div className="flex items-center space-x-3">
              <button
                onClick={() => setIsCrisisModalOpen(true)}
                className="hidden sm:flex items-center space-x-2 px-4 py-2 rounded-md bg-error text-error-foreground font-cta font-medium text-sm shadow-warm transition-gentle hover:shadow-warm-lg hover:-translate-y-0.5 animate-pulse-gentle"
              >
                <Icon name="PhoneIcon" size={18} variant="solid" />
                <span>Crisis Help</span>
              </button>

              <Link
                href="/contact"
                className="hidden sm:flex items-center space-x-2 px-5 py-2 rounded-md bg-cta text-cta-foreground font-cta font-semibold text-sm shadow-brand transition-gentle hover:shadow-warm-lg hover:-translate-y-0.5"
              >
                <Icon name="CalendarIcon" size={18} />
                <span>Schedule Consultation</span>
              </Link>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 rounded-md text-text-primary hover:bg-muted transition-gentle"
                aria-label="Toggle mobile menu"
              >
                <Icon name={isMobileMenuOpen ? 'XMarkIcon' : 'Bars3Icon'} size={24} />
              </button>
            </div>
          </div>

          {isMobileMenuOpen && (
            <div className="md:hidden bg-card border-t border-border">
              <nav className="flex flex-col px-4 py-3 space-y-1">
                {navigationItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center space-x-3 px-4 py-3 rounded-md text-sm font-medium text-text-primary transition-gentle hover:bg-muted hover:text-primary"
                  >
                    <Icon name={item.icon as any} size={20} />
                    <span>{item.label}</span>
                  </Link>
                ))}
                <div className="pt-3 space-y-2 border-t border-border">
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setIsCrisisModalOpen(true);
                    }}
                    className="w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-md bg-error text-error-foreground font-cta font-medium text-sm shadow-warm"
                  >
                    <Icon name="PhoneIcon" size={18} variant="solid" />
                    <span>Crisis Help</span>
                  </button>
                  <Link
                    href="/contact"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-md bg-cta text-cta-foreground font-cta font-semibold text-sm shadow-brand"
                  >
                    <Icon name="CalendarIcon" size={18} />
                    <span>Schedule Consultation</span>
                  </Link>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      {isCrisisModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background p-4">
          <div className="w-full max-w-2xl bg-card rounded-lg shadow-warm-lg p-6 md:p-8">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-error">
                  <Icon name="PhoneIcon" size={24} className="text-error-foreground" variant="solid" />
                </div>
                <div>
                  <h2 className="text-2xl font-semibold font-headline text-text-primary">Crisis Resources</h2>
                  <p className="text-sm text-text-secondary">Immediate help is available 24/7</p>
                </div>
              </div>
              <button
                onClick={() => setIsCrisisModalOpen(false)}
                className="p-2 rounded-md text-text-secondary hover:bg-muted transition-gentle"
                aria-label="Close crisis resources"
              >
                <Icon name="XMarkIcon" size={24} />
              </button>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-brand-secondary border border-border">
                <p className="text-sm font-medium text-text-primary mb-2">
                  <Icon name="InformationCircleIcon" size={20} className="inline mr-2 text-primary" />
                  If you are in immediate danger, please call 911
                </p>
              </div>

              {crisisResources.map((resource, index) => (
                <div key={index} className="p-5 rounded-lg bg-background border border-border hover:shadow-warm transition-gentle">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold font-headline text-text-primary mb-2">{resource.name}</h3>
                      <a
                        href={`tel:${resource.number.replace(/\D/g, '')}`}
                        className="text-2xl font-bold text-primary hover:text-brand-accent transition-gentle"
                      >
                        {resource.number}
                      </a>
                      <p className="text-sm text-text-secondary mt-2">Available: {resource.available}</p>
                    </div>
                    <Icon name="PhoneIcon" size={32} className="text-primary" />
                  </div>
                </div>
              ))}

              <div className="pt-4 border-t border-border">
                <p className="text-sm text-text-secondary text-center">
                  Your safety and privacy are our priority. These calls are confidential and free.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsCrisisModalOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center justify-center w-14 h-14 rounded-full bg-error text-error-foreground shadow-warm-lg transition-gentle hover:scale-110 animate-pulse-gentle md:hidden"
        aria-label="Open crisis resources"
      >
        <Icon name="PhoneIcon" size={24} variant="solid" />
      </button>
    </>
  );
};

export default Header;