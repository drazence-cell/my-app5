'use client';
import React, { useEffect, useRef, useState } from 'react';
import Icon from '@/components/ui/AppIcon';

const faqs = [
  {
    q: 'Are you immigration attorneys?',
    a: 'No. We are not attorneys and do not provide legal advice. We offer consulting services and assistance with document preparation only. For complex legal questions or representation, we recommend consulting a licensed immigration attorney.',
  },
  {
    q: 'How long does the process take?',
    a: 'Timelines vary by case type. Marriage-based green cards typically take 12–24 months depending on your spouse\'s status. Asylum cases can take 1–5+ years. We help you understand your specific timeline during your free assessment.',
  },
  {
    q: 'What forms do you help prepare?',
    a: 'For marriage-based cases: I-130, I-485, I-864, I-131, I-765, and related supporting documents. For asylum: I-589 and supporting evidence packages. We do not file forms on your behalf — we prepare and review them with you.',
  },
  {
    q: 'How does WhatsApp consulting work?',
    a: 'After booking, you\'ll communicate directly with our consultant via WhatsApp. We share documents, checklists, and guidance through the app. It\'s convenient, fast, and available in multiple languages.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept PayPal and Wise (formerly TransferWise). Both are secure international payment platforms. Payment is required before we begin document preparation.',
  },
  {
    q: 'What if my case is more complicated than expected?',
    a: 'If we determine your case requires legal representation beyond our scope, we\'ll tell you honestly and recommend next steps. We never take on cases we cannot help with properly.',
  },
  {
    q: 'Do you offer refunds?',
    a: 'If you\'ve paid for a consultation and we haven\'t yet met, we offer a full refund. For full packages, refunds are considered on a case-by-case basis depending on the work completed.',
  },
];

function FAQItem({ q, a, index, visible }: { q: string; a: string; index: number; visible: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="border border-border hover:border-primary/30 transition-colors bg-card"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(16px)',
        transition: `opacity 0.6s cubic-bezier(0.16,1,0.3,1) ${0.1 + index * 0.07}s, transform 0.6s cubic-bezier(0.16,1,0.3,1) ${0.1 + index * 0.07}s`,
      }}
    >
      <button
        type="button"
        className="w-full flex items-center justify-between p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="font-display text-base font-semibold text-foreground pr-4">{q}</span>
        <span
          className="shrink-0 w-8 h-8 flex items-center justify-center border border-border text-muted transition-transform duration-300"
          style={{ transform: open ? 'rotate(45deg)' : 'rotate(0deg)' }}
        >
          <Icon name="PlusIcon" size={16} variant="outline" className="text-primary" />
        </span>
      </button>
      <div className={`faq-body ${open ? 'open' : ''}`}>
        <div>
          <p className="px-6 pb-6 text-sm text-muted font-sans leading-relaxed">{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQSection() {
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
    <section id="faq" ref={sectionRef} className="py-24 md:py-32 border-t border-border relative">
      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        {/* Header */}
        <div
          className="text-center mb-14"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.8s cubic-bezier(0.16,1,0.3,1) 0.05s, transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.05s',
          }}
        >
          <div className="section-label mb-4">FAQ</div>
          <h2 className="font-display text-section-xl font-semibold text-foreground mb-4">
            Frequently Asked
            <br />
            <span className="text-gold-gradient italic font-light">Questions</span>
          </h2>
          <p className="text-muted font-sans text-base max-w-xl mx-auto">
            Honest answers to the questions we hear most often.
          </p>
        </div>

        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <FAQItem key={faq.q} q={faq.q} a={faq.a} index={i} visible={visible} />
          ))}
        </div>

        {/* CTA below FAQ */}
        <div
          className="mt-12 text-center"
          style={{
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.8s cubic-bezier(0.16,1,0.3,1) 0.8s',
          }}
        >
          <p className="text-muted font-sans text-sm mb-4">
            Still have questions? We're happy to answer them directly.
          </p>
          <a
            href="https://wa.me/38978982054"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-primary text-primary px-8 py-3 text-sm font-semibold tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            <Icon name="ChatBubbleLeftRightIcon" size={16} variant="outline" />
            Ask on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}