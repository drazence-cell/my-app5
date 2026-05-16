'use client';
import React, { useEffect, useRef, useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const services = [
{
  id: 'marriage',
  label: 'Service 01',
  title: 'Marriage-Based Immigration Consulting',
  subtitle: 'For couples navigating the spousal visa & green card process',
  image:
  "https://images.unsplash.com/photo-1570589131537-c375029528fc",
  imageAlt:
  'Couple holding hands across a table with documents, warm indoor lighting, dark background',
  price: '$120',
  priceNote: 'Full consulting package',
  features: [
  'I-130 Petition document review',
  'Affidavit of Support guidance (I-864)',
  'Interview preparation checklist',
  'Document checklist & organization',
  'Timeline & process walkthrough',
  'WhatsApp support throughout'],

  accent: 'from-primary/10 to-transparent'
},
{
  id: 'asylum',
  label: 'Service 02',
  title: 'Asylum Consulting',
  subtitle: 'For individuals seeking protection under US asylum law',
  image:
  "https://img.rocket.new/generatedImages/rocket_gen_img_17ba04e6b-1772096976667.png",
  imageAlt:
  'Person filling out legal documents at desk under dim lamp light, focused expression, dark moody office',
  price: '$150',
  priceNote: 'Full consulting package',
  features: [
  'I-589 Application assistance',
  'Personal statement guidance',
  'Supporting evidence checklist',
  'Country conditions documentation',
  'Interview preparation',
  'WhatsApp support throughout'],

  accent: 'from-secondary/30 to-transparent'
}];


export default function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {setVisible(true);observer.disconnect();}
      },
      { threshold: 0.1 }
    );
    if (sectionRef?.current) observer?.observe(sectionRef?.current);
    return () => observer?.disconnect();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="py-24 md:py-32 border-t border-border relative">
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        {/* Header */}
        <div
          className="text-center mb-16"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s, transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s'
          }}>
          
          <div className="section-label mb-4">Our Services</div>
          <h2 className="font-display text-section-xl font-semibold text-foreground mb-4">
            Expert Consulting for
            <br />
            <span className="text-gold-gradient italic font-light">Your Immigration Journey</span>
          </h2>
          <p className="text-muted font-sans text-base max-w-2xl mx-auto leading-relaxed">
            We offer two focused services, each with dedicated document preparation support,
            WhatsApp guidance, and transparent pricing — no surprises.
          </p>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {services?.map((service, i) =>
          <div
            key={service?.id}
            className="group bg-card border border-border hover:border-primary/40 card-glow transition-all duration-500 overflow-hidden flex flex-col"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(32px)',
              transition: `opacity 0.8s cubic-bezier(0.16,1,0.3,1) ${0.2 + i * 0.15}s, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${0.2 + i * 0.15}s`
            }}>
            
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <AppImage
                src={service?.image}
                alt={service?.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700" />
              
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                <div className="absolute top-4 left-4 section-label bg-background/80 backdrop-blur-sm px-3 py-1 border border-primary/30">
                  {service?.label}
                </div>
                <div className="absolute bottom-4 right-4 bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold font-display">
                  {service?.price}
                </div>
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col flex-1">
                <div className="mb-6">
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    {service?.title}
                  </h3>
                  <p className="text-sm text-muted font-sans">{service?.subtitle}</p>
                </div>

                <div className="divider-gold mb-6" />

                <ul className="space-y-3 mb-8 flex-1">
                  {service?.features?.map((feat) =>
                <li key={feat} className="flex items-start gap-3 text-sm text-muted font-sans">
                      <Icon
                    name="CheckCircleIcon"
                    size={16}
                    variant="solid"
                    className="text-primary shrink-0 mt-0.5" />
                  
                      {feat}
                    </li>
                )}
                </ul>

                <a
                href="https://wa.me/38978982054"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3.5 text-sm font-semibold tracking-widest uppercase hover:bg-accent transition-colors mt-auto">
                
                  <Icon name="ChatBubbleLeftRightIcon" size={16} variant="outline" />
                  Book This Service
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}