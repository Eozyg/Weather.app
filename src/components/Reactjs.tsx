import React from 'react';
import '../styles/global.css';

export default function Navbar() {
  return (
    <nav className="shadow-sm sticky top-0 left-0 z-50 bg-white">
      <div className="h-[64px] w-full flex justify-between items-center max-w-5xl px-4 mx-auto">
        <p className="flex items-center gap-2">
          <span className="text-gray-700 text-xl font-semibold">Weather</span>
          <span className="text-gray-400 text-sm">Argentina</span>
        </p>
      </div>
    </nav>
  );
}
