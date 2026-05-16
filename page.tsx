'use client';
import React, { useEffect, useRef, useState } from 'react';
import Icon from '@/components/ui/AppIcon';

const plans = [
  {
    name: '30-Minute Consultation',
    price: '$50',
    period: 'per session',
    description: 'Quick guidance call to understand your case, options, and next steps.',
    featured: false,
    features: [
      '30-minute WhatsApp call',
      'Case overview assessment',
      'Next steps guidance',
      'Document checklist (basic)',
    ],
    cta: 'Book Now',
    icon: 'ClockIcon',
  },
  {
    name: 'Marriage-Based Consulting',
    price: '$120',
    period: 'full package',
    description: 'Complete consulting for spousal visa and marriage-based green card cases.',
    featured: true,
    features: [
      'Everything in Consultation',
      'I-130 document review',
      'I-864 Affidavit guidance',
      'Full document checklist',
      'Interview preparation',
      'Ongoing WhatsApp support',
    ],
    cta: 'Get Started',
    icon: 'HomeIcon',
  },
  {
    name: 'Full Asylum Consulting',
    price: '$150',
    period: 'full package',
    description: 'Comprehensive consulting for asylum seekers navigating the I-589 process.',
    featured: false,
    features: [
      'Everything in Consultation',
      'I-589 application assistance',
      'Personal statement review',
      'Evidence documentation',
      'Country conditions guidance',
      'Ongoing WhatsApp support',
    ],
    cta: 'Get Started',
    icon: 'ShieldCheckIcon',
  },
];

const paymentMethods = [
  { name: 'PayPal', icon: 'CreditCardIcon' },
  { name: 'Wise', icon: 'BanknotesIcon' },
];

export default function PricingSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="pricing" ref={sectionRef} className="py-24 md:py-32 border-t border-border bg-secondary/10 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        {/* Header */}
        <div
          className="text-center mb-16"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s, transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s',
          }}
        >
          <div className="section-label mb-4">Transparent Pricing</div>
          <h2 className="font-display text-section-xl font-semibold text-foreground mb-4">
            Honest Rates,
            <br />
            <span className="text-gold-gradient italic font-light">No Hidden Fees</span>
          </h2>
          <p className="text-muted font-sans text-base max-w-xl mx-auto">
            You know exactly what you pay before we start. All payments via PayPal or Wise.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`relative flex flex-col p-8 transition-all duration-500 ${
                plan.featured
                  ? 'pricing-featured scale-[1.02]'
                  : 'bg-card border border-border hover:border-primary/30 card-glow'
              }`}
              style={{
                opacity: visible ? 1 : 0,
                transform: visible
                  ? plan.featured ? 'translateY(0) scale(1.02)' : 'translateY(0)'
                  : 'translateY(32px)',
                transition: `opacity 0.8s cubic-bezier(0.16,1,0.3,1) ${0.2 + i * 0.12}s, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${0.2 + i * 0.12}s`,
              }}
            >
              {plan.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 text-xs font-semibold tracking-widest uppercase">
                  Most Popular
                </div>
              )}

              <div className="flex items-center justify-between mb-6">
                <div className="w-10 h-10 bg-primary/10 flex items-center justify-center">
                  <Icon name={plan.icon as 'ClockIcon'} size={18} variant="outline" className="text-primary" />
                </div>
                {plan.featured && (
                  <div className="flex items-center gap-1 text-xs text-primary font-semibold">
                    <Icon name="StarIcon" size={12} variant="solid" className="text-primary" />
                    Recommended
                  </div>
                )}
              </div>

              <h3 className="font-display text-base font-semibold text-foreground mb-2">{plan.name}</h3>
              <p className="text-xs text-muted font-sans mb-6 leading-relaxed">{plan.description}</p>

              <div className="mb-6">
                <span className="font-display text-4xl font-semibold text-primary">{plan.price}</span>
                <span className="text-xs text-muted ml-2 font-sans">{plan.period}</span>
              </div>

              <div className="divider-gold mb-6" />

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-muted font-sans">
                    <Icon name="CheckIcon" size={14} variant="outline" className="text-primary shrink-0 mt-0.5" />
                    {feat}
                  </li>
                ))}
              </ul>

              <a
                href="https://wa.me/38978982054"
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-center gap-2 py-3.5 text-sm font-semibold tracking-widest uppercase transition-colors ${
                  plan.featured
                    ? 'bg-primary text-primary-foreground hover:bg-accent'
                    : 'border border-primary text-primary hover:bg-primary hover:text-primary-foreground'
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        {/* Payment methods */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8 border-t border-border"
          style={{
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.8s cubic-bezier(0.16,1,0.3,1) 0.7s',
          }}
        >
          <span className="text-xs text-muted font-sans uppercase tracking-widest">Accepted Payments:</span>
          {paymentMethods.map((method) => (
            <div
              key={method.name}
              className="flex items-center gap-2 border border-border px-5 py-2.5 text-sm text-muted font-sans hover:border-primary/40 hover:text-foreground transition-colors"
            >
              <Icon name={method.icon as 'CreditCardIcon'} size={16} variant="outline" className="text-primary" />
              {method.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}