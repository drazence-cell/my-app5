'use client';
import React, { useEffect, useRef, useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const pillars = [
{
  icon: 'ShieldCheckIcon',
  title: 'Transparent Process',
  desc: 'No hidden fees. Clear pricing, clear steps, clear communication at every stage.'
},
{
  icon: 'GlobeAltIcon',
  title: 'Accessible Support',
  desc: 'We communicate via WhatsApp, making expert guidance available wherever you are.'
},
{
  icon: 'DocumentTextIcon',
  title: 'Document Expertise',
  desc: 'Years of experience preparing immigration documents to USCIS standards.'
}];


export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {setVisible(true);observer.disconnect();}
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 md:py-32 relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          {/* Left: Image */}
          <div
            className="lg:w-2/5 w-full"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateX(0)' : 'translateX(-24px)',
              transition: 'opacity 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s, transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s'
            }}>
            
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden border border-gold-subtle">
                <AppImage
                  src="https://img.rocket.new/generatedImages/rocket_gen_img_1e71bafee-1772138143250.png"
                  alt="Professional immigration consultant at desk reviewing documents, warm office lighting, dark wood furniture"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center hover:scale-105 transition-transform duration-700" />
                
              </div>
              {/* Gold accent corner */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-primary" />
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-primary" />
              {/* Floating badge */}
              <div className="absolute bottom-8 -right-6 bg-card border border-gold-subtle px-5 py-3 shadow-xl">
                <div className="font-display text-2xl font-semibold text-primary">8+</div>
                <div className="text-xs text-muted uppercase tracking-widest">Years Serving</div>
                <div className="text-xs text-muted uppercase tracking-widest">Immigrants</div>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div
            className="lg:w-3/5"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(24px)',
              transition: 'opacity 0.8s cubic-bezier(0.16,1,0.3,1) 0.25s, transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.25s'
            }}>
            
            <div className="section-label mb-4">About Us</div>
            <h2 className="font-display text-section-xl font-semibold text-foreground mb-6">
              Dedicated to Making
              <br />
              <span className="text-gold-gradient italic font-light">Immigration Accessible</span>
            </h2>
            <div className="divider-gold mb-8" />
            <p className="text-muted font-sans text-base leading-relaxed mb-6">
              At US Immigration Help Center, we believe that navigating the US immigration
              system shouldn't require a six-figure legal bill. For over 8 years, we've helped
              hundreds of families and individuals prepare their documents and understand their
              options — affordably and honestly.
            </p>
            <p className="text-muted font-sans text-base leading-relaxed mb-10">
              We specialize in marriage-based immigration and asylum consulting, offering
              personalized guidance through WhatsApp, transparent pricing, and meticulous
              document preparation. We are not attorneys, and we never pretend to be — our
              strength is expertise, accessibility, and genuine care.
            </p>

            {/* Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {pillars.map((p, i) =>
              <div
                key={p.title}
                className="border border-border p-4 hover:border-primary/40 transition-colors duration-300 group"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateY(0)' : 'translateY(16px)',
                  transition: `opacity 0.6s cubic-bezier(0.16,1,0.3,1) ${0.4 + i * 0.1}s, transform 0.6s cubic-bezier(0.16,1,0.3,1) ${0.4 + i * 0.1}s`
                }}>
                
                  <div className="w-8 h-8 bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                    <Icon name={p.icon as 'ShieldCheckIcon'} size={16} variant="outline" className="text-primary" />
                  </div>
                  <div className="font-display text-sm font-semibold text-foreground mb-1">{p.title}</div>
                  <div className="text-xs text-muted font-sans leading-relaxed">{p.desc}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>);

}