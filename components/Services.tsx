'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Bot,
  Check,
  Code2,
  Cpu,
  CreditCard,
  Globe,
  ShoppingBag,
} from 'lucide-react';
import { services } from '@/data/services';

gsap.registerPlugin(ScrollTrigger);

function getServiceIcon(iconName: string) {
  switch (iconName) {
    case 'Code2':
      return <Code2 className="w-5 h-5" />;
    case 'ShoppingBag':
      return <ShoppingBag className="w-5 h-5" />;
    case 'Globe':
      return <Globe className="w-5 h-5" />;
    case 'CreditCard':
      return <CreditCard className="w-5 h-5" />;
    case 'Cpu':
      return <Cpu className="w-5 h-5" />;
    case 'Bot':
      return <Bot className="w-5 h-5" />;
    default:
      return <Code2 className="w-5 h-5" />;
  }
}

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number>(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      if (prefersReducedMotion) return;

      gsap.from('.service-row', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="py-24 sm:py-32 relative border-b hairline-border bg-white/40 dark:bg-[#10121A]/45"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#4F6BFF] dark:text-[#22D3EE]">
              05 / Capabilities &amp; Services
            </span>
          </div>
          <div className="lg:col-span-8">
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.06] text-3xl sm:text-5xl text-zinc-950 dark:text-[#F5F5F7]">
              Technical execution tailored for{' '}
              <span className="text-gradient-accent">measurable outcomes.</span>
            </h2>
          </div>
        </div>

        {/* Architectural Interactive Accordion Rows */}
        <div className="divide-y hairline-border border-y hairline-border">
          {services.map((service, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={service.id}
                onMouseEnter={() => setOpenIndex(idx)}
                className={`service-row transition-colors ${
                  isOpen
                    ? 'bg-zinc-900/[0.03] dark:bg-white/[0.03]'
                    : 'hover:bg-zinc-900/[0.02] dark:hover:bg-white/[0.02]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-6 px-2 sm:px-4 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 focus:outline-none"
                >
                  <div className="flex items-center gap-4 sm:gap-6">
                    <span className="font-mono text-xs text-[#4F6BFF] dark:text-[#22D3EE] w-6 shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="w-10 h-10 rounded-xl border hairline-border bg-white/80 dark:bg-[#08090D] flex items-center justify-center text-[#4F6BFF] shrink-0">
                      {getServiceIcon(service.iconName)}
                    </span>
                    <div>
                      <h3 className="font-display font-bold text-lg sm:text-2xl text-zinc-950 dark:text-[#F5F5F7]">
                        {service.title}
                      </h3>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-[#A1A1AA]">
                        {service.shortTag}
                      </span>
                    </div>
                  </div>

                  <span className="font-mono text-xs text-zinc-500 dark:text-[#A1A1AA] self-end sm:self-center">
                    {isOpen ? '— Collapse' : '+ Inspect deliverables'}
                  </span>
                </button>

                {isOpen && (
                  <div className="pb-8 px-2 sm:px-4 sm:pl-[104px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-6 space-y-4">
                      <p className="text-sm sm:text-base text-zinc-600 dark:text-[#A1A1AA] leading-relaxed">
                        {service.description}
                      </p>
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-2 font-mono text-xs text-[#4F6BFF] dark:text-[#22D3EE] hover:underline"
                      >
                        <span>Request {service.title}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    <ul className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.features.map((feat, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 p-3 rounded-xl bg-white/70 dark:bg-[#08090D]/80 border hairline-border text-xs text-zinc-700 dark:text-zinc-300"
                        >
                          <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
