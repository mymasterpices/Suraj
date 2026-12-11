'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Building,
  Calendar,
  GraduationCap,
  HeartHandshake,
  Trophy,
} from 'lucide-react';
import { educationList, achievements } from '@/data/education';

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      if (prefersReducedMotion) return;

      gsap.from('.edu-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.8,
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

  return (
    <section
      ref={sectionRef}
      id="education"
      className="py-24 sm:py-32 relative border-b hairline-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="edu-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#4F6BFF] dark:text-[#22D3EE]">
              06 / Education &amp; Honors
            </span>
          </div>
          <div className="lg:col-span-8">
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.06] text-3xl sm:text-5xl text-zinc-950 dark:text-[#F5F5F7]">
              Academic foundation &amp;{' '}
              <span className="text-gradient-accent">peer recognition.</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Education (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="edu-reveal font-mono text-xs uppercase tracking-[0.18em] text-zinc-500 dark:text-[#A1A1AA] flex items-center gap-2 mb-4">
              <GraduationCap className="w-4 h-4 text-[#4F6BFF]" />
              <span>Academic &amp; Technical Training</span>
            </h3>

            <div className="divide-y hairline-border border-y hairline-border">
              {educationList.map((item) => (
                <div key={item.id} className="edu-reveal py-6 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#4F6BFF] dark:text-[#22D3EE] inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.period}
                    </span>
                    <span className="font-mono text-xs text-zinc-500 dark:text-[#A1A1AA]">
                      {item.location}
                    </span>
                  </div>
                  <h4 className="font-display font-bold text-lg text-zinc-950 dark:text-[#F5F5F7]">
                    {item.degree}
                  </h4>
                  <div className="text-xs font-medium text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5 text-zinc-400" />
                    <span>{item.institution}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-[#A1A1AA] leading-relaxed">
                    {item.details}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Awards (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <h3 className="edu-reveal font-mono text-xs uppercase tracking-[0.18em] text-zinc-500 dark:text-[#A1A1AA] flex items-center gap-2 mb-4">
              <Trophy className="w-4 h-4 text-amber-400" />
              <span>Industry Awards</span>
            </h3>

            {achievements.map((award) => (
              <div
                key={award.id}
                className="edu-reveal p-6 rounded-2xl editorial-surface space-y-3"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center shrink-0">
                    {award.id === 'client-comforter' ? (
                      <HeartHandshake className="w-5 h-5" />
                    ) : (
                      <Trophy className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-amber-500">
                      {award.badge} · {award.year}
                    </span>
                    <h4 className="font-display font-bold text-lg text-zinc-950 dark:text-[#F5F5F7] mt-0.5">
                      {award.title}
                    </h4>
                    <div className="text-xs text-zinc-500 dark:text-[#A1A1AA]">
                      {award.organization}
                    </div>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-[#A1A1AA] leading-relaxed">
                  {award.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
