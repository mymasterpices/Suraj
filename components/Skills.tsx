'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Layers,
  Code2,
  Palette,
  ShoppingBag,
  Database,
  Bot,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { skillCategories } from '@/data/skills';

gsap.registerPlugin(ScrollTrigger);

function getCategoryIcon(name: string) {
  switch (name) {
    case 'Layers':
      return <Layers className="w-4 h-4" />;
    case 'Code2':
      return <Code2 className="w-4 h-4" />;
    case 'Palette':
      return <Palette className="w-4 h-4" />;
    case 'ShoppingBag':
      return <ShoppingBag className="w-4 h-4" />;
    case 'Database':
      return <Database className="w-4 h-4" />;
    case 'Bot':
      return <Bot className="w-4 h-4" />;
    default:
      return <CheckCircle2 className="w-4 h-4" />;
  }
}

const LAYER_ACCENTS = [
  '#4F6BFF',
  '#7C3AED',
  '#22D3EE',
  '#10B981',
  '#F59E0B',
  '#A855F7',
  '#38BDF8',
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const activeCategory = skillCategories[activeIndex] || skillCategories[0];
  const activeAccent = LAYER_ACCENTS[activeIndex % LAYER_ACCENTS.length];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      if (prefersReducedMotion) return;

      gsap.from('.skills-reveal', {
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
      id="skills"
      className="py-24 sm:py-32 relative border-b hairline-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="skills-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#4F6BFF] dark:text-[#22D3EE]">
              02 / Technical Architecture
            </span>
          </div>
          <div className="lg:col-span-8">
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.06] text-3xl sm:text-5xl text-zinc-950 dark:text-[#F5F5F7]">
              An interconnected stack across{' '}
              <span className="text-gradient-accent">full-stack &amp; commerce.</span>
            </h2>
          </div>
        </div>

        {/* Interactive Layered Architecture + Constellation */}
        <div className="skills-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Layer Selector List (5 cols) */}
          <div className="lg:col-span-5 flex flex-col divide-y hairline-border border-y hairline-border">
            {skillCategories.map((cat, idx) => {
              const isActive = idx === activeIndex;
              const accent = LAYER_ACCENTS[idx % LAYER_ACCENTS.length];
              return (
                <button
                  key={cat.category}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`w-full text-left py-4 px-3 sm:px-4 flex items-center justify-between gap-4 transition-colors ${
                    isActive
                      ? 'bg-zinc-900/5 dark:bg-white/[0.04]'
                      : 'hover:bg-zinc-900/[0.02] dark:hover:bg-white/[0.02]'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className="font-mono text-[11px] w-6 shrink-0 transition-colors"
                      style={{ color: isActive ? accent : undefined }}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border hairline-border transition-colors"
                      style={{
                        backgroundColor: isActive ? `${accent}20` : undefined,
                        color: isActive ? accent : undefined,
                        borderColor: isActive ? `${accent}55` : undefined,
                      }}
                    >
                      {getCategoryIcon(cat.iconName)}
                    </span>
                    <div className="min-w-0">
                      <div className="font-display font-semibold text-sm sm:text-base text-zinc-950 dark:text-[#F5F5F7] truncate">
                        {cat.category}
                      </div>
                      <div className="text-xs text-zinc-500 dark:text-[#A1A1AA] truncate">
                        {cat.skills.length} core technologies
                      </div>
                    </div>
                  </div>
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 transition-transform ${
                      isActive ? 'scale-125' : 'scale-75 opacity-30'
                    }`}
                    style={{ backgroundColor: accent }}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Interactive Technology Constellation Stage (7 cols) */}
          <div className="lg:col-span-7 rounded-2xl editorial-surface p-6 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            {/* Subtle connected SVG constellation lines */}
            <svg
              className="pointer-events-none absolute inset-0 w-full h-full opacity-25 dark:opacity-35"
              viewBox="0 0 600 400"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <circle
                cx="300"
                cy="200"
                r="145"
                fill="none"
                stroke={activeAccent}
                strokeWidth="0.75"
                strokeDasharray="4 6"
              />
              <circle
                cx="300"
                cy="200"
                r="85"
                fill="none"
                stroke={activeAccent}
                strokeWidth="0.6"
                strokeOpacity="0.5"
              />
              <line
                x1="80"
                y1="90"
                x2="300"
                y2="200"
                stroke={activeAccent}
                strokeWidth="0.6"
                strokeOpacity="0.45"
              />
              <line
                x1="520"
                y1="100"
                x2="300"
                y2="200"
                stroke={activeAccent}
                strokeWidth="0.6"
                strokeOpacity="0.45"
              />
              <line
                x1="120"
                y1="320"
                x2="300"
                y2="200"
                stroke={activeAccent}
                strokeWidth="0.6"
                strokeOpacity="0.45"
              />
              <line
                x1="490"
                y1="310"
                x2="300"
                y2="200"
                stroke={activeAccent}
                strokeWidth="0.6"
                strokeOpacity="0.45"
              />
            </svg>

            {/* Layer Header */}
            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <span
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full font-mono text-[11px] uppercase tracking-wider border"
                  style={{
                    backgroundColor: `${activeAccent}15`,
                    color: activeAccent,
                    borderColor: `${activeAccent}40`,
                  }}
                >
                  {getCategoryIcon(activeCategory.iconName)}
                  <span>Layer 0{activeIndex + 1}</span>
                </span>

                <span className="font-mono text-[11px] text-zinc-500 dark:text-[#A1A1AA]">
                  {hoveredSkill ? `Focused: ${hoveredSkill}` : 'Hover nodes to inspect'}
                </span>
              </div>

              <h3 className="font-display font-bold text-2xl sm:text-3xl text-zinc-950 dark:text-[#F5F5F7]">
                {activeCategory.category}
              </h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-[#A1A1AA] max-w-xl leading-relaxed">
                {activeCategory.description}
              </p>
            </div>

            {/* Interactive Connected Nodes */}
            <div className="relative z-10 my-8 flex flex-wrap gap-3">
              {activeCategory.skills.map((skill) => {
                const isFocused = hoveredSkill === skill.name;
                return (
                  <div
                    key={skill.name}
                    onMouseEnter={() => setHoveredSkill(skill.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    className="group relative px-4 py-3 rounded-xl bg-white/80 dark:bg-[#08090D]/80 border hairline-border transition-all duration-200 cursor-default"
                    style={{
                      borderColor: isFocused ? activeAccent : undefined,
                      transform: isFocused ? 'translateY(-3px)' : undefined,
                    }}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-2 h-2 rounded-full transition-transform group-hover:scale-125"
                        style={{ backgroundColor: activeAccent }}
                      />
                      <span className="font-display font-semibold text-sm text-zinc-950 dark:text-[#F5F5F7]">
                        {skill.name}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-zinc-100 dark:bg-white/5 text-zinc-500 dark:text-[#A1A1AA]">
                        {skill.level}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom AI Agents & Modernization Note */}
            <div className="relative z-10 pt-5 border-t hairline-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-xs text-zinc-600 dark:text-[#A1A1AA]">
                <Bot className="w-4 h-4 text-[#7C3AED] shrink-0" />
                <span>
                  Expanding into AI agent tool-calling &amp; automated CRM workflows.
                </span>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#4F6BFF] dark:text-[#22D3EE] hover:underline shrink-0"
              >
                <span>Discuss architecture</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
