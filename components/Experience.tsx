'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Building2, Calendar, CheckCircle2 } from 'lucide-react';
import { experiences } from '@/data/experience';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      if (prefersReducedMotion) return;

      if (lineFillRef.current) {
        gsap.fromTo(
          lineFillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            transformOrigin: 'top center',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
              end: 'bottom 80%',
              scrub: 0.5,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>('.exp-item').forEach((item) => {
        gsap.from(item, {
          y: 36,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: item,
            start: 'top 82%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="py-24 sm:py-32 relative border-b hairline-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Header (4 cols) */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#4F6BFF] dark:text-[#22D3EE]">
              04 / Professional Journey
            </span>
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.06] text-3xl sm:text-5xl text-zinc-950 dark:text-[#F5F5F7]">
              8.5+ years in{' '}
              <span className="text-gradient-accent">production.</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-[#A1A1AA] leading-relaxed">
              From WordPress and HTML slicing beginnings to leading senior MEAN stack modernization, luxury Shopify Remix apps, and AI workflow automation.
            </p>
          </div>

          {/* Right Scroll-Driven Timeline (8 cols) */}
          <div className="lg:col-span-8 relative pl-7 sm:pl-10">
            {/* Background Hairline Track */}
            <div
              className="absolute left-1.5 sm:left-2 top-2 bottom-4 w-[1px] bg-zinc-300 dark:bg-white/10"
              aria-hidden="true"
            />
            {/* Animated GSAP Scroll Progress Fill */}
            <div
              ref={lineFillRef}
              className="absolute left-1.5 sm:left-2 top-2 bottom-4 w-[2px] -translate-x-[0.5px] bg-gradient-to-b from-[#4F6BFF] via-[#7C3AED] to-[#22D3EE]"
              aria-hidden="true"
            />

            <div className="space-y-12">
              {experiences.map((exp) => (
                <article
                  key={exp.id}
                  className="exp-item relative pb-12 border-b hairline-border last:border-b-0 last:pb-0"
                >
                  {/* Timeline Node */}
                  <span
                    className={`absolute -left-[27px] sm:-left-[37px] top-1.5 w-3.5 h-3.5 rounded-full border-2 ${
                      exp.isCurrent
                        ? 'bg-[#4F6BFF] border-[#22D3EE] shadow-[0_0_16px_rgba(79,107,255,0.7)]'
                        : 'bg-[#08090D] border-zinc-500 dark:border-zinc-400'
                    }`}
                    aria-hidden="true"
                  />

                  {/* Period & Current Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-[#4F6BFF] dark:text-[#22D3EE]">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{exp.period}</span>
                    </span>
                    {exp.isCurrent && (
                      <span className="px-2.5 py-0.5 rounded-full font-mono text-[10px] uppercase tracking-wider bg-emerald-500/15 text-emerald-500 border border-emerald-500/30">
                        Current Role
                      </span>
                    )}
                  </div>

                  {/* Role & Company */}
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-zinc-950 dark:text-[#F5F5F7]">
                    {exp.role}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300 font-medium">
                    <Building2 className="w-4 h-4 text-zinc-400 shrink-0" />
                    <span>{exp.company}</span>
                    {exp.affiliation && (
                      <span className="text-xs font-normal text-zinc-500 dark:text-[#A1A1AA]">
                        ({exp.affiliation})
                      </span>
                    )}
                  </div>

                  {/* Summary */}
                  <p className="mt-4 text-sm sm:text-base text-zinc-600 dark:text-[#A1A1AA] leading-relaxed">
                    {exp.summary}
                  </p>

                  {/* Responsibilities */}
                  <ul className="mt-5 space-y-2.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300">
                    {exp.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#4F6BFF] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Stack Pills */}
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full font-mono text-[11px] bg-zinc-200/70 dark:bg-white/[0.04] border hairline-border text-zinc-700 dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
