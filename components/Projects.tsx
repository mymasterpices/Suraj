'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ExternalLink, Globe, Search } from 'lucide-react';
import {
  projects,
  projectCategories,
  ProjectCategory,
  Project,
} from '@/data/projects';
import MagneticButton from '@/components/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const ACCENT_MAP: Record<string, string> = {
  'crm-jools': '#4F6BFF',
  'quotation-jools': '#22D3EE',
  'syncdrive-jools': '#38BDF8',
  'nextcloud-jools': '#60A5FA',
  'rk-jewellers': '#F59E0B',
  prakshi: '#EC4899',
  colitco: '#A855F7',
};

function getProjectAccent(project: Project): string {
  if (ACCENT_MAP[project.id]) return ACCENT_MAP[project.id];
  switch (project.category) {
    case 'crm':
      return '#4F6BFF';
    case 'ecommerce':
      return '#F59E0B';
    case 'blog':
      return '#A855F7';
    default:
      return '#22D3EE';
  }
}

function getDomainInfo(url: string): { initials: string; host: string } {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, '');
    const parts = host.split('.');
    const main = parts.length >= 2 ? parts[parts.length - 2] : host;
    return {
      initials: main.substring(0, 2).toUpperCase(),
      host,
    };
  } catch {
    return { initials: 'WB', host: url };
  }
}

function BrowserPreview({
  project,
  accent,
  aspectClass = 'aspect-[16/9]',
}: {
  project: Project;
  accent: string;
  aspectClass?: string;
}) {
  const [imgState, setImgState] = useState<'loading' | 'loaded' | 'error'>('loading');
  const { initials, host } = getDomainInfo(project.url);

  const previewUrl =
    project.image ||
    `https://v1.screenshot.11ty.dev/${encodeURIComponent(project.url)}/opengraph/`;

  useEffect(() => {
    setImgState('loading');
  }, [previewUrl]);

  return (
    <div className="relative rounded-2xl overflow-hidden border hairline-border bg-[#0B0D14] shadow-2xl group/preview">
      {/* Minimal Browser Chrome */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#10121A] border-b hairline-border">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
        </div>
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border hairline-border text-[11px] font-mono text-[#A1A1AA] max-w-[65%] truncate">
          <Globe className="w-3 h-3 shrink-0" style={{ color: accent }} />
          <span className="truncate">{host}</span>
        </div>
        <span
          className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full"
          style={{
            backgroundColor: `${accent}20`,
            color: accent,
          }}
        >
          {imgState === 'loaded' ? 'Live' : 'Web'}
        </span>
      </div>

      {/* Viewport Canvas */}
      <div className={`relative w-full ${aspectClass} overflow-hidden bg-gradient-to-br ${project.gradient}`}>
        {imgState !== 'error' && (
          <img
            src={previewUrl}
            alt={`${project.title} preview`}
            loading="lazy"
            decoding="async"
            onLoad={() => setImgState('loaded')}
            onError={() => setImgState('error')}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover/preview:scale-[1.03] ${
              imgState === 'loaded' ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* Fallback Emblem when loading or blocked */}
        {imgState !== 'loaded' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-white">
            <div
              className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:18px_18px]"
              aria-hidden="true"
            />
            <div className="relative z-10 w-20 h-20 rounded-2xl bg-black/30 backdrop-blur-md border border-white/25 flex items-center justify-center shadow-xl">
              <span className="font-display font-bold text-3xl tracking-wider">
                {initials}
              </span>
            </div>
            <span className="relative z-10 mt-3 font-mono text-xs text-white/80">
              {host}
            </span>
          </div>
        )}

        {/* Subtle bottom scrim */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#08090D]/75 to-transparent"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const featuredProjects = useMemo(
    () => projects.filter((p) => p.featured),
    []
  );

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === 'all' || project.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.url.toLowerCase().includes(q) ||
        project.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const [activeArchiveProject, setActiveArchiveProject] = useState<Project>(
    projects[0]
  );

  useEffect(() => {
    if (filteredProjects.length > 0) {
      setActiveArchiveProject((prev) =>
        filteredProjects.some((p) => p.id === prev.id) ? prev : filteredProjects[0]
      );
    }
  }, [filteredProjects]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      if (prefersReducedMotion) return;

      gsap.utils.toArray<HTMLElement>('.flagship-row').forEach((row) => {
        gsap.from(row, {
          y: 44,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: row,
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
      id="projects"
      className="py-24 sm:py-32 relative border-b hairline-border bg-white/40 dark:bg-[#10121A]/45"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Editorial Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-20">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#4F6BFF] dark:text-[#22D3EE]">
              03 / Selected Production Work
            </span>
          </div>
          <div className="lg:col-span-8">
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.06] text-3xl sm:text-5xl text-zinc-950 dark:text-[#F5F5F7]">
              Flagship builds &amp;{' '}
              <span className="text-gradient-accent">
                {projects.length} live platforms.
              </span>
            </h2>
            <p className="mt-4 text-base text-zinc-600 dark:text-[#A1A1AA] max-w-2xl">
              From enterprise CRM engines and automated B2B quotation apps to luxury Shopify storefronts and corporate portals.
            </p>
          </div>
        </div>

        {/* Part 1: Full-Width Alternating Asymmetric Flagship Showcases */}
        <div className="space-y-24 sm:space-y-32 mb-28">
          {featuredProjects.map((project, index) => {
            const isReversed = index % 2 === 1;
            const accent = getProjectAccent(project);
            const { host } = getDomainInfo(project.url);

            return (
              <article
                key={project.id}
                className="flagship-row grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Interactive Browser Preview (7 cols) */}
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="VISIT"
                    aria-label={`Visit ${project.title}`}
                    className="block transition-transform duration-500 hover:-translate-y-1"
                  >
                    <BrowserPreview project={project} accent={accent} />
                  </a>
                </div>

                {/* Editorial Details (5 cols) */}
                <div
                  className={`lg:col-span-5 space-y-5 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="font-mono text-xs font-semibold px-2.5 py-1 rounded-full border"
                      style={{
                        color: accent,
                        backgroundColor: `${accent}14`,
                        borderColor: `${accent}40`,
                      }}
                    >
                      0{index + 1} · {project.categoryLabel}
                    </span>
                    <span className="font-mono text-xs text-zinc-500 dark:text-[#A1A1AA]">
                      {host}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-2xl sm:text-4xl tracking-tight text-zinc-950 dark:text-[#F5F5F7]">
                    {project.title}
                  </h3>

                  <p className="text-sm sm:text-base text-zinc-600 dark:text-[#A1A1AA] leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Labels */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full font-mono text-[11px] bg-zinc-200/70 dark:bg-white/[0.04] border hairline-border text-zinc-700 dark:text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3">
                    <MagneticButton strength={0.2}>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="OPEN"
                        className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full font-display font-semibold text-xs sm:text-sm text-white transition-all shadow-lg"
                        style={{
                          backgroundColor: accent,
                          boxShadow: `0 10px 30px -10px ${accent}80`,
                        }}
                      >
                        <span>Visit Live Platform</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </MagneticButton>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Part 2: Interactive Complete Production Archive */}
        <div className="pt-16 border-t hairline-border">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#4F6BFF] dark:text-[#22D3EE]">
                Complete Production Index ({projects.length})
              </span>
              <h3 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-zinc-950 dark:text-[#F5F5F7]">
                Filter &amp; inspect all shipped websites
              </h3>
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search title, domain, stack..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search projects"
                className="w-full pl-10 pr-8 py-2.5 rounded-full text-xs font-mono bg-white dark:bg-[#0B0D14] border hairline-border text-zinc-900 dark:text-[#F5F5F7] placeholder-zinc-500 focus:outline-none focus:border-[#4F6BFF]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-10">
            {projectCategories.map((cat) => {
              const isSelected = selectedCategory === cat.key;
              const count =
                cat.key === 'all'
                  ? projects.length
                  : projects.filter((p) => p.category === cat.key).length;

              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`px-4 py-2 rounded-full text-xs font-mono transition-all flex items-center gap-2 border ${
                    isSelected
                      ? 'bg-[#4F6BFF] border-[#4F6BFF] text-white'
                      : 'bg-white/70 dark:bg-[#0B0D14] hairline-border text-zinc-600 dark:text-[#A1A1AA] hover:border-[#4F6BFF]/50'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className="opacity-70">{count}</span>
                </button>
              );
            })}
          </div>

          {/* Interactive List + Sticky Preview Monitor */}
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Interactive Project Index Rows (7 cols) */}
              <div className="lg:col-span-7 divide-y hairline-border border-y hairline-border">
                {filteredProjects.map((project, idx) => {
                  const isActive = activeArchiveProject.id === project.id;
                  const accent = getProjectAccent(project);
                  const { host } = getDomainInfo(project.url);

                  return (
                    <div
                      key={project.id}
                      onMouseEnter={() => setActiveArchiveProject(project)}
                      onFocus={() => setActiveArchiveProject(project)}
                      className={`group py-4 px-3 sm:px-4 transition-colors ${
                        isActive
                          ? 'bg-zinc-900/[0.04] dark:bg-white/[0.04]'
                          : 'hover:bg-zinc-900/[0.02] dark:hover:bg-white/[0.02]'
                      }`}
                    >
                      <div className="flex items-start sm:items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => setActiveArchiveProject(project)}
                          className="text-left flex-1 min-w-0 focus:outline-none"
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className="font-mono text-[11px] w-6 shrink-0"
                              style={{ color: isActive ? accent : undefined }}
                            >
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="font-display font-semibold text-base text-zinc-950 dark:text-[#F5F5F7] truncate group-hover:text-[#4F6BFF] transition-colors">
                              {project.title}
                            </span>
                          </div>
                          <div className="mt-1 pl-9 flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-[#A1A1AA]">
                            <span className="font-mono text-[11px]">{host}</span>
                            <span>·</span>
                            <span>{project.categoryLabel}</span>
                          </div>
                        </button>

                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="OPEN"
                          aria-label={`Open ${project.title} in new tab`}
                          className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-[11px] border hairline-border text-zinc-700 dark:text-zinc-300 hover:bg-[#4F6BFF] hover:text-white hover:border-[#4F6BFF] transition-colors"
                        >
                          <span className="hidden sm:inline">Live</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>

                      {/* Mobile inline description for active row */}
                      {isActive && (
                        <div className="lg:hidden mt-3 pl-9 space-y-2">
                          <p className="text-xs text-zinc-600 dark:text-[#A1A1AA] leading-relaxed">
                            {project.description}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-0.5 rounded font-mono text-[10px] bg-zinc-200/70 dark:bg-white/5 text-zinc-700 dark:text-zinc-300"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Sticky Preview Monitor on Desktop (5 cols) */}
              <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24 space-y-5">
                <BrowserPreview
                  project={activeArchiveProject}
                  accent={getProjectAccent(activeArchiveProject)}
                  aspectClass="aspect-[16/11]"
                />
                <div className="p-5 rounded-2xl editorial-surface space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display font-bold text-lg text-zinc-950 dark:text-[#F5F5F7]">
                      {activeArchiveProject.title}
                    </h4>
                    <span className="font-mono text-[11px] text-[#4F6BFF] dark:text-[#22D3EE]">
                      {activeArchiveProject.categoryLabel}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-[#A1A1AA] leading-relaxed">
                    {activeArchiveProject.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {activeArchiveProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full font-mono text-[10px] bg-zinc-200/70 dark:bg-white/5 border hairline-border text-zinc-700 dark:text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="py-16 text-center rounded-2xl border border-dashed hairline-border">
              <p className="text-sm text-zinc-500 dark:text-[#A1A1AA]">
                No projects found matching &quot;{searchQuery}&quot;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="mt-4 px-5 py-2 rounded-full text-xs font-mono bg-[#4F6BFF] text-white"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
