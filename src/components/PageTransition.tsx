'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

const ROUTE_ORDER = ['/', '/about', '/education', '/hobbies', '/contact'];
const EXIT_MS = 140;
const ENTER_MS = 260;

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '/';
  const prevRef = useRef<string>(pathname);
  const [animClass, setAnimClass] = useState<string>('');
  const [keyId, setKeyId] = useState<number>(0);
  const normalize = (p: string) => (p ? p.replace(/\/+$/, '') || '/' : '/');

  useEffect(() => {
    const from = normalize(prevRef.current || '/');
    const to = normalize(pathname || '/');
    if (from === to) return;

    const fromIndex = ROUTE_ORDER.indexOf(from);
    const toIndex = ROUTE_ORDER.indexOf(to);
    const n = ROUTE_ORDER.length;

    // circular (cylinder) direction: choose shortest path
    let dir: 'forward' | 'back' = 'forward';
    if (fromIndex !== -1 && toIndex !== -1) {
      const delta = (toIndex - fromIndex + n) % n;
      dir = delta === 0 ? 'forward' : delta <= Math.floor(n / 2) ? 'forward' : 'back';
    }

    // play exit
    setAnimClass(dir === 'forward' ? 'slide-out-left' : 'slide-out-right');

    const t1 = setTimeout(() => {
      // swap content
      prevRef.current = pathname;
      setKeyId((s) => s + 1);

      // play enter (opposite direction)
      setAnimClass(dir === 'forward' ? 'slide-in-right' : 'slide-in-left');

      const t2 = setTimeout(() => setAnimClass(''), ENTER_MS + 10);
      return () => clearTimeout(t2);
    }, EXIT_MS);

    return () => clearTimeout(t1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <div key={keyId} className={`page-slide ${animClass}`} aria-live="polite">
      <div className="slide-inner">{children}</div>
    </div>
  );
}