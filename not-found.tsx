'use client';
import React, { useEffect, useRef, useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const stats = [
{ value: 8, suffix: '+', label: 'Years Experience' },
{ value: 1200, suffix: '+', label: 'Cases Assisted' },
{ value: 97, suffix: '%', label: 'Client Satisfaction' },
{ value: 50, prefix: 'From $', suffix: '', label: 'Starting Price' }];


function useCountUp(target: number, duration = 1800, start = false) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!start || !ref.current) return;
    const el = ref.current;
    const startTime = performance.now();
    const update = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 4);
      el.textContent = Math.floor(target * ease).toString();
      if (progress < 1) requestAnimationFrame(update);else
      el.textContent = target.toString();
    };
    requestAnimationFrame(update);
  }, [start, target, duration]);
  return ref;
}

function StatCounter({
  value,
  suffix,
  prefix,
  label,
  started






}: {value: number;suffix: string;prefix?: string;label: string;started: boolean;}) {
  const ref = useCountUp(value, 1800, started);
  return (
    <div className="flex flex-col items-center md:items-start gap-1 py-6 md:py-0">
      <div className="font-display text-2xl md:text-3xl font-semibold text-primary tracking-tight">
        {prefix && <span>{prefix}</span>}
        <span ref={ref}>{started ? value : 0}</span>
        {suffix && <span>{suffix}</span>}
      </div>
      <div className="text-xs text-muted font-sans uppercase tracking-widest">{label}</div>
    </div>);

}

export default function HeroSection() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsStarted, setStatsStarted] = React.useState(false);
  const [visible, setVisible] = React.useState(false);

  useEffect(() => {
    setVisible(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <AppImage
          src="https://images.unsplash.com/photo-1665271308885-e6dc859661d2"
          alt="American flag waving against clear blue sky, bright daylight, patriotic setting"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center" />
        
        {/* Dark scrim for white text legibility */}
        <div className="absolute inset-0 hero-scrim" />
        {/* Bottom fade into background */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-background to-transparent" />
      </div>

      {/* Grid background pattern overlay */}
      <div className="absolute inset-0 z-0 grid-bg opacity-30" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 max-w-7xl pt-32 pb-0">
        <div className="flex flex-col lg:flex-row items-start lg:items-end gap-12 lg:gap-20 pb-16">
          {/* Left: Main text */}
          <div className="lg:w-3/5 space-y-6">
            {/* Label */}
            <div
              className="flex items-center gap-3"
              style={{ animation: visible ? 'animationIn 0.7s cubic-bezier(0.16,1,0.3,1) 0.1s both' : 'none' }}>
              
              <div className="w-2 h-2 bg-primary pulse-gold rounded-full" />
              <span className="section-label">Immigration Consulting Services</span>
            </div>

            {/* Headline */}
            <h1
              className="font-display text-hero-xl font-semibold text-foreground leading-none"
              style={{ animation: visible ? 'animationIn 0.8s cubic-bezier(0.16,1,0.3,1) 0.25s both' : 'none' }}>
              
              Navigate Your
              <br />
              <span className="text-gold-gradient italic font-light">Path to America</span>
              <br />
              With Confidence
            </h1>

            {/* Subheadline */}
            <p
              className="text-base md:text-lg text-muted font-sans leading-relaxed max-w-xl"
              style={{ animation: visible ? 'animationIn 0.8s cubic-bezier(0.16,1,0.3,1) 0.4s both' : 'none' }}>
              
              Professional document preparation and consulting for marriage-based immigration
              and asylum cases. Affordable, transparent, and accessible — starting at{' '}
              <span className="text-primary font-semibold">$50</span>.
            </p>

            {/* CTAs */}
            <div
              className="flex flex-col sm:flex-row gap-3 pt-2"
              style={{ animation: visible ? 'animationIn 0.8s cubic-bezier(0.16,1,0.3,1) 0.55s both' : 'none' }}>
              
              <a
                href="https://wa.me/38978982054"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 text-sm font-semibold tracking-widest uppercase hover:bg-accent transition-all duration-200 min-w-[200px]">
                
                <Icon name="ChatBubbleLeftRightIcon" size={18} variant="outline" />
                Book via WhatsApp
              </a>
              <a
                href="#services"
                className="flex items-center justify-center gap-2 border border-primary/50 text-primary px-8 py-4 text-sm font-semibold tracking-widest uppercase hover:bg-primary/10 transition-all duration-200">
                
                Explore Services
                <Icon name="ArrowDownIcon" size={16} variant="outline" />
              </a>
            </div>

            {/* Disclaimer pill */}
            <div
              className="inline-flex items-center gap-2 bg-secondary/50 border border-primary/20 px-4 py-2 text-xs text-muted font-sans"
              style={{ animation: visible ? 'animationIn 0.8s cubic-bezier(0.16,1,0.3,1) 0.7s both' : 'none' }}>
              
              <Icon name="InformationCircleIcon" size={14} variant="outline" className="text-primary shrink-0" />
              Not a law firm. We provide consulting and document preparation only.
            </div>
          </div>

          {/* Right: Floating credential card */}
          <div
            className="lg:w-2/5 w-full"
            style={{ animation: visible ? 'animationIn 0.9s cubic-bezier(0.16,1,0.3,1) 0.6s both' : 'none' }}>
            
            <div className="float-card bg-card/90 backdrop-blur-xl border border-gold-subtle p-6 shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
              <div className="flex items-center justify-between mb-5 pb-4 border-b border-border">
                <div>
                  <div className="section-label mb-1">Free Assessment</div>
                  <div className="font-display text-lg font-semibold text-foreground">
                    Start Your Case Review
                  </div>
                </div>
                <div className="w-10 h-10 bg-primary/10 flex items-center justify-center">
                  <Icon name="DocumentCheckIcon" size={20} variant="outline" className="text-primary" />
                </div>
              </div>
              <div className="space-y-3 mb-5">
                {[
                'Marriage-Based Green Card',
                'Asylum Application',
                'Document Preparation',
                'Case Status Guidance'].
                map((item) =>
                <div key={item} className="flex items-center gap-3 text-sm text-muted font-sans">
                    <Icon name="CheckCircleIcon" size={16} variant="solid" className="text-primary shrink-0" />
                    {item}
                  </div>
                )}
              </div>
              <a
                href="#contact"
                className="block text-center bg-primary text-primary-foreground py-3 text-sm font-semibold tracking-widest uppercase hover:bg-accent transition-colors">
                
                Get Free Assessment
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div
        ref={statsRef}
        className="relative z-10 border-t border-primary/20 bg-background/80 backdrop-blur-xl">
        
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-border">
            {stats.map((stat) =>
            <div key={stat.label} className="px-6 py-5 text-center md:text-left hover:bg-secondary/20 transition-colors">
                <StatCounter {...stat} started={statsStarted} />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>);

}