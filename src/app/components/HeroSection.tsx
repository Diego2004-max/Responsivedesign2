'use client';

import React from 'react';

export default function HeroSection() {
  return (
    <section className="relative rounded-2xl overflow-hidden mb-8 shadow-md">
      <img
        src="/thewitcher.jpg"
        alt="The Witcher"
        className="w-full h-64 md:h-96 object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
      <div className="absolute bottom-6 left-6 text-white">
        <h1 className="text-3xl md:text-5xl font-bold">The Witcher</h1>
        <p className="text-sm md:text-base mb-3">98% Match • 2 seasons</p>
        <button className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg font-semibold">
          Watch
        </button>
      </div>
    </section>
  );
}
