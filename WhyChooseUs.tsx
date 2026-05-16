'use client';
import React, { useEffect, useRef, useState } from 'react';
import Icon from '@/components/ui/AppIcon';

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    caseType: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Netlify-ready: form has name attribute and hidden input
    setSubmitted(true);
  };

  return (
    <section id="contact" ref={sectionRef} className="py-24 md:py-32 border-t border-border bg-secondary/10 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/30 blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          {/* Left: Info */}
          <div
            className="lg:w-2/5"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateX(0)' : 'translateX(-24px)',
              transition: 'opacity 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s, transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s',
            }}
          >
            <div className="section-label mb-4">Get in Touch</div>
            <h2 className="font-display text-section-xl font-semibold text-foreground mb-6">
              Start Your
              <br />
              <span className="text-gold-gradient italic font-light">Free Assessment</span>
            </h2>
            <div className="divider-gold mb-8" />
            <p className="text-muted font-sans text-base leading-relaxed mb-10">
              Fill out the form or reach us directly via WhatsApp. We'll review your situation
              and respond within 24 hours with a clear assessment of how we can help.
            </p>

            {/* Contact details */}
            <div className="space-y-5 mb-10">
              <a
                href="https://wa.me/38978982054"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Icon name="ChatBubbleLeftRightIcon" size={20} variant="outline" className="text-primary" />
                </div>
                <div>
                  <div className="text-xs text-muted font-sans uppercase tracking-widest mb-0.5">WhatsApp / Phone</div>
                  <div className="text-foreground font-sans font-medium group-hover:text-primary transition-colors">
                    +389 78 982 054
                  </div>
                </div>
              </a>

              <a
                href="mailto:usimmigration.helpcenter@gmail.com"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Icon name="EnvelopeIcon" size={20} variant="outline" className="text-primary" />
                </div>
                <div>
                  <div className="text-xs text-muted font-sans uppercase tracking-widest mb-0.5">Email</div>
                  <div className="text-foreground font-sans font-medium text-sm group-hover:text-primary transition-colors break-all">
                    usimmigration.helpcenter@gmail.com
                  </div>
                </div>
              </a>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/38978982054"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#25D366] text-white px-8 py-4 text-sm font-semibold tracking-widest uppercase hover:bg-[#1ebe5d] transition-colors w-full md:w-auto"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat on WhatsApp
            </a>

            {/* Disclaimer */}
            <div className="mt-8 p-4 border border-primary/20 bg-primary/5">
              <p className="text-xs text-muted font-sans leading-relaxed">
                <span className="text-primary font-semibold">Disclaimer: </span>
                We are not attorneys and do not provide legal advice. We offer consulting
                services and assistance with document preparation only.
              </p>
            </div>
          </div>

          {/* Right: Form */}
          <div
            className="lg:w-3/5"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(24px)',
              transition: 'opacity 0.8s cubic-bezier(0.16,1,0.3,1) 0.3s, transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.3s',
            }}
          >
            <div className="bg-card border border-gold-subtle p-8 md:p-10">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center gap-6">
                  <div className="w-16 h-16 bg-primary/10 flex items-center justify-center">
                    <Icon name="CheckCircleIcon" size={32} variant="solid" className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                      Message Received!
                    </h3>
                    <p className="text-muted font-sans text-sm leading-relaxed max-w-sm">
                      Thank you for reaching out. We'll review your case details and respond
                      within 24 hours via email or WhatsApp.
                    </p>
                  </div>
                  <a
                    href="https://wa.me/38978982054"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-sm font-semibold tracking-widest uppercase hover:bg-accent transition-colors"
                  >
                    Also Message on WhatsApp
                  </a>
                </div>
              ) : (
                <>
                  <div className="mb-8">
                    <h3 className="font-display text-xl font-semibold text-foreground mb-1">
                      Request Free Case Assessment
                    </h3>
                    <p className="text-xs text-muted font-sans">
                      We'll respond within 24 hours.
                    </p>
                  </div>

                  {/* Netlify-ready form */}
                  <form
                    name="contact"
                    method="POST"
                    data-netlify="true"
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <input type="hidden" name="form-name" value="contact" />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="name" className="block text-xs text-muted font-sans uppercase tracking-widest mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formState.name}
                          onChange={handleChange}
                          placeholder="Your full name"
                          className="form-input"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-xs text-muted font-sans uppercase tracking-widest mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formState.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          className="form-input"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="phone" className="block text-xs text-muted font-sans uppercase tracking-widest mb-2">
                          Phone / WhatsApp
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formState.phone}
                          onChange={handleChange}
                          placeholder="+1 (555) 000-0000"
                          className="form-input"
                        />
                      </div>
                      <div>
                        <label htmlFor="caseType" className="block text-xs text-muted font-sans uppercase tracking-widest mb-2">
                          Case Type *
                        </label>
                        <select
                          id="caseType"
                          name="caseType"
                          required
                          value={formState.caseType}
                          onChange={handleChange}
                          className="form-input"
                          style={{ appearance: 'none' }}
                        >
                          <option value="" disabled>Select service...</option>
                          <option value="30-min-consultation">30-Min Consultation ($50)</option>
                          <option value="marriage-based">Marriage-Based Consulting ($120)</option>
                          <option value="asylum">Asylum Consulting ($150)</option>
                          <option value="not-sure">Not sure yet</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-xs text-muted font-sans uppercase tracking-widest mb-2">
                        Brief Case Description *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formState.message}
                        onChange={handleChange}
                        placeholder="Briefly describe your situation and what help you need..."
                        className="form-input resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-4 text-sm font-semibold tracking-widest uppercase hover:bg-accent transition-colors"
                    >
                      <Icon name="PaperAirplaneIcon" size={16} variant="outline" />
                      Send Assessment Request
                    </button>

                    <p className="text-xs text-muted font-sans text-center leading-relaxed">
                      By submitting, you confirm this is a consulting inquiry only.
                      We are not attorneys.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}