'use client';

import React from 'react';
import { Search, Menu } from 'lucide-react';

export default function Topbar() {
  return (
    <header className="flex items-center justify-between mb-6">
      {/* Mobile menu icon */}
      <button className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition">
        <Menu className="w-6 h-6 text-gray-700" />
      </button>

      {/* Search bar (hidden in mobile) */}
      <div className="hidden md:flex items-center bg-white shadow-sm rounded-full px-4 py-2 w-1/2">
        <Search className="w-5 h-5 text-gray-500" />
        <input
          type="text"
          placeholder="Search movies, series..."
          className="ml-3 outline-none w-full text-sm text-gray-700 placeholder-gray-400"
        />
      </div>

      {/* User avatar */}
      <div className="flex items-center gap-3">
        <img
          src="/avatars/a1.png"
          alt="User"
          className="w-10 h-10 rounded-full border-2 border-gray-200 object-cover"
        />
      </div>
    </header>
  );
}
