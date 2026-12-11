'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2, MapPin } from 'lucide-react';
import { personalInfo } from '@/data/personal';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      if (prefersReducedMotion) return;

      gsap.from('.about-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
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
      id="about"
      className="py-24 sm:py-32 relative border-b hairline-border bg-white/40 dark:bg-[#10121A]/45"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="about-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#4F6BFF] dark:text-[#22D3EE]">
              01 / Identity &amp; Philosophy
            </span>
          </div>
          <div className="lg:col-span-8">
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.06] text-3xl sm:text-5xl text-zinc-950 dark:text-[#F5F5F7]">
              Engineering scalable systems for{' '}
              <span className="text-gradient-accent">over 8.5 years.</span>
            </h2>
          </div>
        </div>

        {/* Main 12-Column Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Identity Dossier (4 cols) */}
          <div className="about-reveal lg:col-span-4 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl editorial-surface">
              <div className="flex items-center gap-4 pb-6 border-b hairline-border">
                <div className="w-14 h-14 rounded-2xl bg-[#08090D] border border-white/15 flex items-center justify-center font-display font-bold text-lg text-[#F5F5F7]">
                  SS
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-zinc-950 dark:text-[#F5F5F7]">
                    {personalInfo.name}
                  </h3>
                  <p className="font-mono text-[11px] text-[#4F6BFF] dark:text-[#22D3EE]">
                    {personalInfo.title}
                  </p>
                </div>
              </div>

              <div className="pt-5 space-y-3 text-xs text-zinc-600 dark:text-[#A1A1AA]">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-3.5 h-3.5 text-[#4F6BFF] shrink-0" />
                  <span>{personalInfo.location}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>8.5+ years production engineering</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>30+ live websites &amp; custom platforms</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>MEAN Stack, Shopify (Remix), WordPress</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Narrative & Real Metrics (8 cols) */}
          <div className="lg:col-span-8 space-y-10">
            <div className="about-reveal space-y-5 text-base sm:text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
              <p className="text-zinc-900 dark:text-[#F5F5F7] font-medium text-lg sm:text-xl leading-relaxed">
                {personalInfo.summary}
              </p>
              <p className="text-zinc-600 dark:text-[#A1A1AA] text-base">
                Over nearly a decade in production, I have evolved from crafting responsive HTML/CSS and custom WordPress ecosystems to leading full-stack Node.js, TypeScript, and MEAN stack modernization initiatives alongside custom Remix apps for luxury Shopify storefronts and intelligent AI agent workflows.
              </p>
            </div>

            {/* Minimal Architectural Stat Grid (Data from personal.ts) */}
            <div className="about-reveal grid grid-cols-2 sm:grid-cols-4 gap-px bg-zinc-200 dark:bg-white/10 rounded-2xl overflow-hidden border hairline-border">
              {personalInfo.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="p-5 sm:p-6 bg-white dark:bg-[#0B0D14] flex flex-col justify-between"
                >
                  <span className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-zinc-950 dark:text-[#F5F5F7]">
                    {stat.value}
                  </span>
                  <div className="mt-4">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#4F6BFF] dark:text-[#22D3EE]">
                      {stat.label}
                    </div>
                    <p className="mt-1 text-xs text-zinc-500 dark:text-[#A1A1AA] leading-snug">
                      {stat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
