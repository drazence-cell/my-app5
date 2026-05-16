'use client';
import React, { useEffect, useRef, useState } from 'react';
import Icon from '@/components/ui/AppIcon';

// BENTO GRID AUDIT:
// Array has 4 cards: [Affordable, WhatsApp, Experienced, Transparent]
// Row 1: [col-1-2: Affordable cs-2 rs-1] [col-3: WhatsApp cs-1]
// Row 2: [col-1: Experienced cs-1] [col-2-3: Transparent cs-2]
// Placed 4/4 cards ✓

const cards = [
  {
    id: 'affordable',
    icon: 'CurrencyDollarIcon',
    title: 'Attorney-Level Guidance Without Attorney Fees',
    description:
      'Our consultants bring years of hands-on experience with USCIS processes. You get meticulous document guidance starting at $50 — a fraction of what law firms charge for similar preparation support.',
    stat: '$50',
    statLabel: 'Starting price',
    colSpan: 'lg:col-span-2',
    rowSpan: '',
    large: true,
  },
  {
    id: 'whatsapp',
    icon: 'ChatBubbleLeftRightIcon',
    title: 'WhatsApp-First Accessibility',
    description:
      'No office visits, no long hold times. We meet you where you are — on WhatsApp, available when you need us.',
    stat: '24h',
    statLabel: 'Response time',
    colSpan: 'lg:col-span-1',
    rowSpan: '',
    large: false,
  },
  {
    id: 'experienced',
    icon: 'TrophyIcon',
    title: '8+ Years of Case Experience',
    description:
      'We\'ve assisted over 1,200 cases across marriage-based and asylum pathways. That experience is your advantage.',
    stat: '1,200+',
    statLabel: 'Cases assisted',
    colSpan: 'lg:col-span-1',
    rowSpan: '',
    large: false,
  },
  {
    id: 'transparent',
    icon: 'EyeIcon',
    title: 'Radical Transparency & Honest Expectations',
    description:
      'We tell you exactly what we can and cannot do. We are not attorneys. We prepare documents and guide your process — and we\'re honest about the limits of that scope. No false promises.',
    stat: '97%',
    statLabel: 'Client satisfaction',
    colSpan: 'lg:col-span-2',
    rowSpan: '',
    large: true,
  },
];

export default function WhyChooseUs() {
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
    <section id="why" ref={sectionRef} className="py-24 md:py-32 border-t border-border bg-secondary/10 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        {/* Header */}
        <div
          className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s, transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s',
          }}
        >
          <div>
            <div className="section-label mb-4">Why Choose Us</div>
            <h2 className="font-display text-section-xl font-semibold text-foreground">
              The Difference Is
              <br />
              <span className="text-gold-gradient italic font-light">In the Details</span>
            </h2>
          </div>
          <p className="text-muted font-sans text-base max-w-sm leading-relaxed">
            We don't compete with attorneys. We serve the clients who need expert guidance
            without the $5,000 retainer.
          </p>
        </div>

        {/* Bento grid — 3 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Card 1: col-span-2 */}
          {/* Card 2: col-span-1 */}
          {/* Card 3: col-span-1 */}
          {/* Card 4: col-span-2 */}
          {cards.map((card, i) => (
            <div
              key={card.id}
              className={`group bg-card border border-border hover:border-primary/40 card-glow transition-all duration-500 p-8 flex flex-col ${card.colSpan}`}
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(32px)',
                transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${0.15 + i * 0.1}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${0.15 + i * 0.1}s`,
              }}
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Icon name={card.icon as 'CurrencyDollarIcon'} size={22} variant="outline" className="text-primary" />
                </div>
                <div className="text-right">
                  <div className="font-display text-2xl font-semibold text-primary">{card.stat}</div>
                  <div className="text-xs text-muted font-sans uppercase tracking-widest">{card.statLabel}</div>
                </div>
              </div>

              <h3 className={`font-display font-semibold text-foreground mb-3 ${card.large ? 'text-xl' : 'text-lg'}`}>
                {card.title}
              </h3>
              <p className="text-sm text-muted font-sans leading-relaxed flex-1">{card.description}</p>

              {card.large && (
                <div className="mt-6 pt-4 border-t border-border">
                  <a
                    href="#contact"
                    className="flex items-center gap-2 text-primary text-sm font-semibold group-hover:gap-3 transition-all"
                  >
                    Learn More
                    <Icon name="ArrowRightIcon" size={14} variant="outline" className="text-primary" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}