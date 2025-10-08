'use client';

import React from 'react';

export default function RightBar() {
  const friends = [
    '/avatars/a1.png',
    '/avatars/a2.png',
    '/avatars/a3.png',
    '/avatars/a4.png',
    '/avatars/a5.png',
  ];

  return (
    <aside className="flex flex-col items-center py-6 space-y-4">
      {friends.map((src, idx) => (
        <img
          key={idx}
          src={src}
          alt={`Friend ${idx}`}
          className="w-10 h-10 rounded-full object-cover border-2 border-gray-200 hover:scale-110 transition"
        />
      ))}
      <button className="bg-red-500 hover:bg-red-600 text-white rounded-full w-10 h-10 flex items-center justify-center text-xl">
        +
      </button>
    </aside>
  );
}
