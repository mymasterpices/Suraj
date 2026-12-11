'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import MagneticButton from './MagneticButton';
import { personalInfo } from '@/data/personal';

const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Stack', href: '#skills' },
  { name: 'Work', href: '#projects' },
  { name: 'Journey', href: '#experience' },
  { name: 'Services', href: '#services' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const sections = ['about', 'skills', 'projects', 'experience', 'services', 'education', 'contact'];
      let current = '';
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 240 && rect.bottom >= 140) {
            current = section;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-[#F6F7FB]/85 dark:bg-[#08090D]/80 backdrop-blur-xl border-b hairline-border'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Minimal Brand Signature */}
          <Link
            href="#"
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="Suraj Sharma Portfolio Home"
          >
            <div className="w-9 h-9 rounded-full border hairline-border bg-white dark:bg-[#10121A] flex items-center justify-center font-display font-bold text-xs tracking-tight text-zinc-950 dark:text-[#F5F5F7] group-hover:border-[#4F6BFF] transition-colors">
              SS
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="font-display font-semibold text-sm tracking-tight text-zinc-950 dark:text-[#F5F5F7]">
                {personalInfo.name}
              </span>
              <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-500 dark:text-[#A1A1AA]">
                Full Stack · New Delhi
              </span>
            </div>
          </Link>

          {/* Floating Pill Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 px-2 py-1.5 rounded-full bg-white/75 dark:bg-[#10121A]/80 border hairline-border backdrop-blur-xl"
          >
            {NAV_LINKS.map((link) => {
              const sectionId = link.href.substring(1);
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors duration-200 ${
                    isActive
                      ? 'text-white bg-[#4F6BFF]'
                      : 'text-zinc-600 dark:text-[#A1A1AA] hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="hidden md:flex items-center gap-2.5">
            <ThemeToggle />
            <MagneticButton strength={0.22}>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-display font-semibold text-white bg-[#4F6BFF] hover:bg-[#3f5cf5] transition-colors shadow-md shadow-[#4F6BFF]/20"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </MagneticButton>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="w-9 h-9 flex items-center justify-center rounded-full border hairline-border bg-white/80 dark:bg-[#10121A] text-zinc-900 dark:text-[#F5F5F7]"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Animated Mobile Navigation Overlay */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
          isOpen ? 'max-h-[460px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="mt-3 mx-4 rounded-2xl border hairline-border bg-white/95 dark:bg-[#10121A]/95 backdrop-blur-xl p-4 shadow-2xl">
          <nav className="flex flex-col divide-y hairline-border">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="py-3.5 px-2 flex items-center justify-between text-sm font-display font-medium text-zinc-800 dark:text-[#F5F5F7] hover:text-[#4F6BFF] transition-colors"
              >
                <span className="flex items-center gap-3">
                  <span className="font-mono text-[10px] text-zinc-400">
                    0{idx + 1}
                  </span>
                  <span>{link.name}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 opacity-50" />
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="mt-4 w-full flex items-center justify-center gap-2 py-3 px-4 rounded-full text-xs font-display font-semibold text-white bg-[#4F6BFF]"
          >
            <span>Start a Conversation</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
}
