'use client';

import Sidebar from './components/Sidebar';
import RightBar from './components/RightBar';
import HeroSection from './components/HeroSection';
import PartiesSection from './components/PartiesSection';
import ContinueWatching from './components/ContinueWatching';

export default function Home() {
  return (
    <div className="flex min-h-screen bg-[#f5f7fa] text-gray-900">
      {/* Sidebar (solo desktop) */}
      <div className="hidden md:flex w-60">
        <Sidebar />
      </div>

      {/* Contenido principal */}
      <main className="flex-1 px-4 md:px-8 py-6 overflow-y-auto">
        <HeroSection />
        <PartiesSection />
        <ContinueWatching />
      </main>

      {/* RightBar (solo desktop grande) */}
      <div className="hidden xl:flex w-20">
        <RightBar />
      </div>
    </div>
  );
}
