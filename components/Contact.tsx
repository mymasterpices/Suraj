'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Copy, MapPin, Phone } from 'lucide-react';
import { personalInfo } from '@/data/personal';
import { GithubIcon, LinkedinIcon } from '@/components/Icons';
import MagneticButton from '@/components/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [copiedPhone, setCopiedPhone] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      if (prefersReducedMotion) return;

      gsap.from('.contact-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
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

  const copyPhone = () => {
    navigator.clipboard.writeText(personalInfo.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-28 sm:py-36 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="contact-reveal mb-8">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#4F6BFF] dark:text-[#22D3EE]">
            07 / Start a Conversation
          </span>
        </div>

        {/* Monumental Closing Display Statement */}
        <div className="contact-reveal max-w-5xl">
          <h2 className="font-display font-bold tracking-[-0.04em] leading-[0.95] text-[clamp(2.5rem,7vw,5.5rem)] text-zinc-950 dark:text-[#F5F5F7]">
            LET&apos;S BUILD SOMETHING{' '}
            <span className="text-gradient-accent">REMARKABLE.</span>
          </h2>
          <p className="mt-6 text-base sm:text-lg text-zinc-600 dark:text-[#A1A1AA] max-w-2xl leading-relaxed">
            Available for senior full-stack leadership, Shopify Remix apps, MEAN stack modernization, and AI workflow automation. Reach out directly by phone, WhatsApp, or LinkedIn.
          </p>
        </div>

        {/* Primary Magnetic CTA Row */}
        <div className="contact-reveal mt-10 flex flex-wrap items-center gap-4">
          <MagneticButton>
            <a
              href={`tel:${personalInfo.phoneRaw}`}
              data-cursor="CALL"
              className="inline-flex items-center gap-3 px-7 py-4 rounded-full font-display font-semibold text-sm text-white bg-[#4F6BFF] hover:bg-[#3f5cf5] shadow-lg shadow-[#4F6BFF]/25 transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>Call {personalInfo.phone}</span>
            </a>
          </MagneticButton>

          <MagneticButton>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="CONNECT"
              className="inline-flex items-center gap-3 px-7 py-4 rounded-full font-display font-semibold text-sm text-zinc-950 dark:text-[#F5F5F7] bg-white dark:bg-[#10121A] border hairline-border hover:border-[#4F6BFF] transition-all"
            >
              <LinkedinIcon className="w-4 h-4 text-[#4F6BFF]" />
              <span>Message on LinkedIn</span>
              <ArrowUpRight className="w-4 h-4 opacity-70" />
            </a>
          </MagneticButton>

          <button
            type="button"
            onClick={copyPhone}
            className="inline-flex items-center gap-2 px-5 py-4 rounded-full font-mono text-xs text-zinc-600 dark:text-[#A1A1AA] border hairline-border hover:border-[#22D3EE] transition-colors"
          >
            {copiedPhone ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span className="text-emerald-500">Number copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Phone</span>
              </>
            )}
          </button>
        </div>

        {/* Architectural Contact Grid (Zero Fabricated Data) */}
        <div className="contact-reveal mt-16 grid grid-cols-1 md:grid-cols-3 gap-px bg-zinc-200 dark:bg-white/10 rounded-2xl overflow-hidden border hairline-border">
          <a
            href={`tel:${personalInfo.phoneRaw}`}
            className="p-6 sm:p-8 bg-white dark:bg-[#0B0D14] hover:bg-zinc-50 dark:hover:bg-[#10121A] transition-colors group"
          >
            <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-[#A1A1AA] flex items-center justify-between">
              <span>Phone / WhatsApp</span>
              <Phone className="w-4 h-4 text-emerald-500" />
            </div>
            <div className="mt-4 font-display font-bold text-xl text-zinc-950 dark:text-[#F5F5F7] group-hover:text-[#4F6BFF] transition-colors">
              {personalInfo.phone}
            </div>
            <p className="mt-1 text-xs text-zinc-500 dark:text-[#A1A1AA]">
              Mon–Sat · 10:00 AM – 8:00 PM IST
            </p>
          </a>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 sm:p-8 bg-white dark:bg-[#0B0D14] hover:bg-zinc-50 dark:hover:bg-[#10121A] transition-colors group"
          >
            <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-[#A1A1AA] flex items-center justify-between">
              <span>LinkedIn</span>
              <LinkedinIcon className="w-4 h-4 text-[#4F6BFF]" />
            </div>
            <div className="mt-4 font-display font-bold text-xl text-zinc-950 dark:text-[#F5F5F7] group-hover:text-[#4F6BFF] transition-colors inline-flex items-center gap-1.5">
              <span>suraj-sharma-076588178</span>
              <ArrowUpRight className="w-4 h-4 opacity-60" />
            </div>
            <p className="mt-1 text-xs text-zinc-500 dark:text-[#A1A1AA]">
              Direct messages &amp; professional network
            </p>
          </a>

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 sm:p-8 bg-white dark:bg-[#0B0D14] hover:bg-zinc-50 dark:hover:bg-[#10121A] transition-colors group"
          >
            <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-[#A1A1AA] flex items-center justify-between">
              <span>GitHub &amp; Location</span>
              <GithubIcon className="w-4 h-4 text-zinc-400" />
            </div>
            <div className="mt-4 font-display font-bold text-xl text-zinc-950 dark:text-[#F5F5F7] group-hover:text-[#4F6BFF] transition-colors inline-flex items-center gap-1.5">
              <span>github.com/mymasterpices</span>
              <ArrowUpRight className="w-4 h-4 opacity-60" />
            </div>
            <p className="mt-1 text-xs text-zinc-500 dark:text-[#A1A1AA] inline-flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              <span>{personalInfo.location} (UTC+5:30)</span>
            </p>
          </a>
        </div>
      </div>
    </section>
  );
}
