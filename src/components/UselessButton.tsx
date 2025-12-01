'use client';

import React from 'react';

const SITES = [
  'https://theuselessweb.com',
  'https://pointerpointer.com',
  'https://www.koalastothemax.com',
  'https://www.zoomquilt.org',
  'https://randomcolour.com',
  'https://findtheinvisiblecow.com',
];

export default function UselessButton() {
  const openRandom = () => {
    const url = SITES[Math.floor(Math.random() * SITES.length)];
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const openTheUseless = () => {
    window.open('https://theuselessweb.com', '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="flex justify-center gap-3">
      <button
        type="button"
        onClick={openRandom}
        className="clickable animate-pop inline-flex items-center gap-2 px-4 py-2 rounded-md bg-black/10 dark:bg-white/10 text-gray-900 dark:text-white"
        aria-label="Surprise me — open a random fun website"
        title="Surprise me"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 5v14M5 12h14" />
        </svg>
        Surprise me
      </button>

      <button
        type="button"
        onClick={openTheUseless}
        className="clickable inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white/60 dark:bg-gray-800/60 text-sm text-gray-700 dark:text-gray-200 border border-transparent hover:border-black/10"
        aria-label="Open The Useless Web"
        title="Open The Useless Web"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M3 12a9 9 0 1118 0 9 9 0 01-18 0zm9-4a1 1 0 100 2 1 1 0 000-2zm0 4a3 3 0 00-2.83 2H14.8A3 3 0 0012 12z"/>
        </svg>
        Open The Useless Web
      </button>
    </div>
  );
}