'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { ArrowDownRight, ArrowUpRight, Download, Phone, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { personalInfo } from '@/data/personal';
import { LinkedinIcon, GithubIcon } from '@/components/Icons';
import MagneticButton from '@/components/MagneticButton';

const HeroScene3D = dynamic(() => import('@/components/HeroScene3D'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-48 h-48 rounded-full border border-[#4F6BFF]/20 animate-pulse" />
    </div>
  ),
});

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  // Cycle role cleanly
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalInfo.typingRoles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  // GSAP Hero entrance choreography
  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReducedMotion) return;

      gsap.from('.hero-stagger', {
        y: 34,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] flex flex-col justify-between pt-28 pb-10 sm:pt-36 sm:pb-12 overflow-hidden border-b hairline-border"
    >
      {/* Interactive 3D WebGL Background Stage (Right / Atmospheric) */}
      <div
        className="pointer-events-none lg:pointer-events-auto absolute inset-y-0 right-0 w-full lg:w-[56%] opacity-55 sm:opacity-75 lg:opacity-95 z-0"
        aria-hidden="true"
      >
        <HeroScene3D />
        {/* Soft vignette to guarantee crisp left-side typography readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F6F7FB] via-[#F6F7FB]/70 to-transparent dark:from-[#08090D] dark:via-[#08090D]/65 dark:to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#F6F7FB] dark:from-[#08090D] to-transparent pointer-events-none" />
      </div>

      {/* Foreground Editorial Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 my-auto">
        <div className="max-w-3xl">
          {/* Status & Coordinates Eyebrow */}
          <div className="hero-stagger flex flex-wrap items-center gap-3 mb-8">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-[#10121A]/90 border hairline-border text-xs font-mono text-zinc-700 dark:text-zinc-200 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Available for Lead Roles &amp; High-Impact Projects</span>
            </span>

            <span className="text-xs font-mono text-zinc-500 dark:text-[#A1A1AA]">
              {personalInfo.location} · {personalInfo.experienceYears} Yrs
            </span>
          </div>

          {/* Expressive Oversized Display Typography */}
          <h1 className="hero-stagger font-display font-bold tracking-[-0.04em] leading-[0.94] text-[clamp(3.1rem,8.5vw,6.75rem)] text-zinc-950 dark:text-[#F5F5F7]">
            <span className="block">SURAJ</span>
            <span className="block text-gradient-accent">SHARMA</span>
          </h1>

          {/* Professional Identity & Cycling Role */}
          <div className="hero-stagger mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#4F6BFF] dark:text-[#22D3EE]">
              {personalInfo.title}
            </span>
            <span className="hidden sm:inline-block w-8 h-[1px] bg-zinc-400/40" />
            <span
              key={roleIndex}
              className="font-display text-lg sm:text-xl font-medium text-zinc-800 dark:text-zinc-200 transition-opacity duration-300"
            >
              {personalInfo.typingRoles[roleIndex]}
            </span>
          </div>

          {/* Concise Developer Introduction */}
          <p className="hero-stagger mt-6 text-base sm:text-lg text-zinc-600 dark:text-[#A1A1AA] max-w-xl leading-relaxed">
            {personalInfo.headline} Engineering full-stack Node.js &amp; MEAN applications, bespoke Shopify Remix apps, WordPress systems, and AI-assisted workflows.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <a
                href="#projects"
                data-cursor="EXPLORE"
                className="group inline-flex items-center gap-3 px-7 py-4 rounded-full font-display font-semibold text-sm text-white bg-[#4F6BFF] hover:bg-[#3f5cf5] shadow-lg shadow-[#4F6BFF]/25 transition-all"
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href="#contact"
                data-cursor="TALK"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full font-display font-semibold text-sm text-zinc-900 dark:text-[#F5F5F7] bg-white/75 dark:bg-[#10121A]/85 hover:bg-white dark:hover:bg-[#171A24] border hairline-border transition-all backdrop-blur-md"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="w-4 h-4 text-[#4F6BFF]" />
              </a>
            </MagneticButton>

            <a
              href="/resume.pdf"
              download="Suraj-Sharma-Resume.pdf"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full font-mono text-xs text-zinc-600 dark:text-[#A1A1AA] hover:text-zinc-950 dark:hover:text-white border hairline-border hover:border-[#4F6BFF]/50 transition-colors"
              title="Download Resume (PDF)"
            >
              <Download className="w-3.5 h-3.5 text-[#7C3AED]" />
              <span>Resume</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Editorial Bar: Direct Links & Scroll Cue */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="hero-stagger flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t hairline-border text-xs font-mono">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-600 dark:text-[#A1A1AA] hover:text-[#4F6BFF] dark:hover:text-[#22D3EE] transition-colors"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3 opacity-60" />
            </a>
            <span className="text-zinc-400/40">/</span>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-600 dark:text-[#A1A1AA] hover:text-zinc-950 dark:hover:text-white transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3 opacity-60" />
            </a>
            <span className="text-zinc-400/40">/</span>
            <a
              href={`tel:${personalInfo.phoneRaw}`}
              className="inline-flex items-center gap-1.5 text-zinc-600 dark:text-[#A1A1AA] hover:text-emerald-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{personalInfo.phone}</span>
            </a>
          </div>

          <a
            href="#about"
            className="inline-flex items-center gap-2 text-zinc-500 dark:text-[#A1A1AA] hover:text-[#4F6BFF] transition-colors group"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" />
            <span className="uppercase tracking-[0.18em]">Scroll to explore</span>
            <span className="inline-block w-4 h-[1px] bg-current group-hover:w-7 transition-all" />
          </a>
        </div>
      </div>
    </section>
  );
}
