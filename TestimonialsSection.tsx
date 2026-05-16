'use client';
import React, { useEffect, useRef, useState } from 'react';
import Icon from '@/components/ui/AppIcon';

const steps = [
  {
    number: '01',
    icon: 'ChatBubbleLeftRightIcon',
    title: 'Reach Out via WhatsApp',
    description:
      'Send us a message on WhatsApp at +389 78 982 054 or click the button below. Briefly describe your situation — we respond within 24 hours.',
    action: { label: 'Message Us Now', href: 'https://wa.me/38978982054' },
  },
  {
    number: '02',
    icon: 'DocumentMagnifyingGlassIcon',
    title: 'Free Case Assessment',
    description:
      'We review your situation and determine which service fits your needs. We\'ll explain the process, timeline, and what documents are required.',
    action: null,
  },
  {
    number: '03',
    icon: 'CreditCardIcon',
    title: 'Secure Payment',
    description:
      'Pay your selected package securely via PayPal or Wise. You\'ll receive a confirmation and we begin preparing your case file immediately.',
    action: null,
  },
  {
    number: '04',
    icon: 'CheckBadgeIcon',
    title: 'Document Preparation & Support',
    description:
      'We guide you through every document, review your submissions, and remain available via WhatsApp until your case is ready to submit.',
    action: null,
  },
];

export default function BookingProcess() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeStep, setActiveStep] = useState(0);
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    const headerObs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setHeaderVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) headerObs.observe(sectionRef.current);

    const stepObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = stepRefs.current.indexOf(entry.target as HTMLDivElement);
            if (idx !== -1) setActiveStep(idx);
          }
        });
      },
      { rootMargin: '-40% 0px -40% 0px', threshold: 0 }
    );
    stepRefs.current.forEach((el) => { if (el) stepObs.observe(el); });

    return () => { headerObs.disconnect(); stepObs.disconnect(); };
  }, []);

  return (
    <section id="process" ref={sectionRef} className="py-24 md:py-32 border-t border-border relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        {/* Header */}
        <div
          className="mb-20"
          style={{
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s, transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s',
          }}
        >
          <div className="section-label mb-4">Booking Process</div>
          <h2 className="font-display text-section-xl font-semibold text-foreground mb-4">
            From First Message
            <br />
            <span className="text-gold-gradient italic font-light">to Case Ready</span>
          </h2>
          <p className="text-muted font-sans text-base max-w-xl">
            Four simple steps. No complicated intake forms, no waiting rooms — just direct,
            accessible guidance via WhatsApp.
          </p>
        </div>

        {/* Sticky scroll layout */}
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Left: Step indicators (sticky on desktop) */}
          <div className="hidden lg:flex lg:w-2/5 sticky top-28 flex-col gap-0">
            <div className="space-y-0">
              {steps.map((step, i) => (
                <div
                  key={step.number}
                  className="flex items-start gap-4 cursor-pointer group"
                  onClick={() => {
                    stepRefs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                >
                  {/* Line + dot */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-8 h-8 flex items-center justify-center text-xs font-semibold font-sans border transition-all duration-500 ${
                        activeStep === i
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'bg-transparent text-muted border-border'
                      }`}
                    >
                      {step.number}
                    </div>
                    {i < steps.length - 1 && (
                      <div
                        className={`w-0.5 h-14 transition-all duration-500 ${
                          activeStep > i ? 'bg-primary' : 'bg-border'
                        }`}
                      />
                    )}
                  </div>
                  {/* Label */}
                  <div
                    className="pt-1.5 pb-8 transition-all duration-500"
                    style={{ opacity: activeStep === i ? 1 : 0.35 }}
                  >
                    <div className="text-sm font-semibold text-foreground font-sans">{step.title}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Visual panel */}
            <div className="mt-8 bg-card border border-gold-subtle p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-primary/10 flex items-center justify-center">
                  <Icon name={steps[activeStep].icon as 'ChatBubbleLeftRightIcon'} size={16} variant="outline" className="text-primary" />
                </div>
                <span className="text-xs text-primary font-semibold font-sans uppercase tracking-widest">
                  Step {steps[activeStep].number}
                </span>
              </div>
              <div className="font-display text-lg font-semibold text-foreground">
                {steps[activeStep].title}
              </div>
            </div>
          </div>

          {/* Right: Step content */}
          <div className="lg:w-3/5 space-y-0">
            {steps.map((step, i) => (
              <div
                key={step.number}
                ref={(el) => { stepRefs.current[i] = el; }}
                className="min-h-[60vh] lg:min-h-[70vh] flex flex-col justify-center py-12 border-b border-border last:border-0"
              >
                {/* Mobile step number */}
                <div className="flex items-center gap-3 mb-6 lg:hidden">
                  <div className="w-8 h-8 bg-primary text-primary-foreground flex items-center justify-center text-xs font-semibold">
                    {step.number}
                  </div>
                  <div className="h-0.5 flex-1 bg-primary/30" />
                </div>

                <div
                  className="step-reveal"
                  style={{ opacity: activeStep === i ? 1 : 0.15, transform: activeStep === i ? 'translateX(0)' : 'translateX(-8px)', transition: 'all 0.6s cubic-bezier(0.16,1,0.3,1)' }}
                >
                  <span className="font-display text-7xl font-light text-foreground/8 mb-4 block select-none">
                    {step.number}
                  </span>
                  <div className="w-10 h-10 bg-primary/10 flex items-center justify-center mb-6">
                    <Icon name={step.icon as 'ChatBubbleLeftRightIcon'} size={20} variant="outline" className="text-primary" />
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl font-semibold text-foreground mb-4">
                    {step.title}
                  </h3>
                  <p className="text-muted font-sans text-base leading-relaxed max-w-lg mb-8">
                    {step.description}
                  </p>
                  {step.action && (
                    <a
                      href={step.action.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 text-sm font-semibold tracking-widest uppercase hover:bg-accent transition-colors"
                    >
                      <Icon name="ChatBubbleLeftRightIcon" size={16} variant="outline" />
                      {step.action.label}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}