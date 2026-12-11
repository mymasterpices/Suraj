'use client';

import React from 'react';
import { ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/Icons';
import { useSmoothScroll } from '@/components/SmoothScrollProvider';
import { personalInfo } from '@/data/personal';

export default function Footer() {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="border-t hairline-border bg-white/60 dark:bg-[#06070B] text-zinc-600 dark:text-[#A1A1AA] text-xs py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Identity */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2.5">
              <span className="font-display font-bold text-base text-zinc-950 dark:text-[#F5F5F7]">
                {personalInfo.name}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border hairline-border text-[#4F6BFF] dark:text-[#22D3EE]">
                Full Stack Developer
              </span>
            </div>
            <p className="mt-1.5 text-xs text-zinc-500 dark:text-[#A1A1AA]">
              {personalInfo.location} · MEAN Stack · Shopify (Remix) · WordPress · AI Agents
            </p>
          </div>

          {/* Quick Anchor Navigation */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center justify-center gap-5 font-mono text-[11px]"
          >
            <a href="#about" className="hover:text-[#4F6BFF] transition-colors">
              About
            </a>
            <a href="#skills" className="hover:text-[#4F6BFF] transition-colors">
              Stack
            </a>
            <a href="#projects" className="hover:text-[#4F6BFF] transition-colors">
              Work
            </a>
            <a href="#experience" className="hover:text-[#4F6BFF] transition-colors">
              Journey
            </a>
            <a href="#services" className="hover:text-[#4F6BFF] transition-colors">
              Services
            </a>
            <a href="#contact" className="hover:text-[#4F6BFF] transition-colors">
              Contact
            </a>
          </nav>

          {/* Socials & Back to Top */}
          <div className="flex items-center gap-2">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border hairline-border flex items-center justify-center hover:border-[#4F6BFF] hover:text-[#4F6BFF] transition-colors"
              aria-label="Suraj Sharma GitHub Profile"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border hairline-border flex items-center justify-center hover:border-[#4F6BFF] hover:text-[#4F6BFF] transition-colors"
              aria-label="Suraj Sharma LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => scrollTo(0)}
              className="w-9 h-9 rounded-full border hairline-border flex items-center justify-center hover:border-[#4F6BFF] hover:text-[#4F6BFF] transition-colors"
              aria-label="Scroll back to top"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t hairline-border flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[11px] text-zinc-500">
          <span>
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
