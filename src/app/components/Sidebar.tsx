'use client';

import React from 'react';
import { Home, Clock, Users, Settings, LogOut } from 'lucide-react';

export default function Sidebar() {
  const menuItems = [
    { name: 'Browse', icon: <Home className="w-5 h-5" /> },
    { name: 'Watchlist', icon: <Clock className="w-5 h-5" /> },
    { name: 'Coming soon', icon: <Clock className="w-5 h-5" /> },
  ];

  const socialItems = [
    { name: 'Friends', icon: <Users className="w-5 h-5" /> },
    { name: 'Parties', icon: <Users className="w-5 h-5" /> },
  ];

  const generalItems = [
    { name: 'Settings', icon: <Settings className="w-5 h-5" /> },
    { name: 'Log out', icon: <LogOut className="w-5 h-5" /> },
  ];

  return (
    <aside className="flex flex-col justify-between w-full p-6 bg-white border-r shadow-sm">
      {/* Top Menu */}
      <div>
        <h1 className="text-2xl font-bold mb-6 text-red-600">Netflix</h1>

        <nav className="mb-6">
          <p className="text-xs text-gray-400 uppercase mb-2">Menu</p>
          <ul className="space-y-3">
            {menuItems.map((item) => (
              <li key={item.name} className="flex items-center gap-3 cursor-pointer hover:text-red-600 transition">
                {item.icon}
                <span>{item.name}</span>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="mb-6">
          <p className="text-xs text-gray-400 uppercase mb-2">Social</p>
          <ul className="space-y-3">
            {socialItems.map((item) => (
              <li key={item.name} className="flex items-center gap-3 cursor-pointer hover:text-red-600 transition">
                {item.icon}
                <span>{item.name}</span>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Bottom Settings */}
      <div>
        <p className="text-xs text-gray-400 uppercase mb-2">General</p>
        <ul className="space-y-3">
          {generalItems.map((item) => (
            <li key={item.name} className="flex items-center gap-3 cursor-pointer hover:text-red-600 transition">
              {item.icon}
              <span>{item.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
