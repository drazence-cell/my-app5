'use client';
import React, { useEffect, useRef, useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const testimonials = [
{
  name: 'Maria Gonzalez',
  caseType: 'Marriage-Based Green Card',
  location: 'Texas, USA',
  quote:
  'I was overwhelmed by all the forms and requirements. The team at US Immigration Help Center walked me through every single document. My I-130 was approved in 7 months. Worth every penny of the $120.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_16317789f-1772100488620.png",
  imageAlt: 'Latina woman smiling warmly, natural light, neutral background',
  rating: 5
},
{
  name: 'Ahmed Hassan',
  caseType: 'Asylum Application',
  location: 'Ohio, USA',
  quote:
  'When I arrived, I had no idea where to start with asylum. They responded on WhatsApp within hours, explained the I-589 process clearly, and helped me prepare a strong personal statement. I am so grateful.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_184e5f4b2-1763294080263.png",
  imageAlt: 'Middle Eastern man in his 30s, professional attire, bright background',
  rating: 5
},
{
  name: 'Linh Nguyen',
  caseType: 'Marriage-Based Immigration',
  location: 'California, USA',
  quote:
  'I appreciated how honest they were. They told me exactly what they could help with and what needed an attorney. That transparency made me trust them completely. Highly recommend.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1da326037-1772142908780.png",
  imageAlt: 'Vietnamese-American woman smiling, professional photo, light background',
  rating: 5
}];


export default function TestimonialsSection() {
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
    <section id="testimonials" ref={sectionRef} className="py-24 md:py-32 border-t border-border relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/4 blur-[140px] pointer-events-none rounded-full" />
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        {/* Header */}
        <div
          className="text-center mb-16"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s, transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s'
          }}>
          
          <div className="section-label mb-4">Client Stories</div>
          <h2 className="font-display text-section-xl font-semibold text-foreground mb-4">
            Real People,
            <br />
            <span className="text-gold-gradient italic font-light">Real Outcomes</span>
          </h2>
          <p className="text-muted font-sans text-base max-w-xl mx-auto">
            Our clients come from all over the world. These are their words.
          </p>
        </div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials?.map((t, i) =>
          <div
            key={t?.name}
            className="testimonial-card p-8 flex flex-col"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(32px)',
              transition: `opacity 0.8s cubic-bezier(0.16,1,0.3,1) ${0.2 + i * 0.12}s, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${0.2 + i * 0.12}s`
            }}>
            
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: t?.rating })?.map((_, si) =>
              <Icon key={si} name="StarIcon" size={14} variant="solid" className="text-primary" />
              )}
              </div>

              {/* Quote mark */}
              <div className="font-display text-5xl text-primary/30 leading-none mb-4 select-none">"</div>

              {/* Quote */}
              <p className="text-sm text-muted font-sans leading-relaxed flex-1 mb-6">{t?.quote}</p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-4 border-t border-border/50">
                <div className="w-12 h-12 overflow-hidden border border-primary/30 shrink-0">
                  <AppImage
                  src={t?.image}
                  alt={t?.imageAlt}
                  width={48}
                  height={48}
                  className="object-cover w-full h-full" />
                
                </div>
                <div>
                  <div className="font-display text-sm font-semibold text-foreground">{t?.name}</div>
                  <div className="text-xs text-primary font-sans">{t?.caseType}</div>
                  <div className="text-xs text-muted font-sans">{t?.location}</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}