'use client';

import React from 'react';

export default function BackgroundEffects() {
  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
      {/* Restrained atmospheric depth */}
      <div
        className="absolute -top-48 left-1/2 -translate-x-1/2 w-[900px] h-[460px] bg-gradient-to-tr from-[#4F6BFF]/10 via-[#7C3AED]/10 to-transparent rounded-full blur-[150px] dark:opacity-75 opacity-25"
        aria-hidden="true"
      />
      <div
        className="absolute top-[55%] -right-48 w-[640px] h-[520px] bg-gradient-to-br from-[#22D3EE]/8 via-[#4F6BFF]/8 to-transparent rounded-full blur-[160px] dark:opacity-50 opacity-15"
        aria-hidden="true"
      />
      {/* Subtle architectural grain */}
      <div className="absolute inset-0 editorial-grain opacity-70" aria-hidden="true" />
    </div>
  );
}
