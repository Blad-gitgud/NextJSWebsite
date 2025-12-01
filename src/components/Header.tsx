'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/education', label: 'Education' },
  { href: '/hobbies', label: 'Hobbies' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const raw = usePathname() || '/';
  const pathname = raw.replace(/\/+$/, '') || '/';

  return (
    // moved header slightly up (top-6) so it sits more like a page bar
    <header className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-4xl">
      <div className="relative flex items-center justify-between gap-4 bg-white/80 dark:bg-gray-900/65 backdrop-blur-sm rounded-xl px-4 py-2 shadow">
        <span className="font-semibold text-lg clickable">BLXD</span>

        <nav className="flex items-center gap-2 nav-stagger" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const linkPath = link.href.replace(/\/+$/, '') || '/';
            const active = linkPath === '/' ? pathname === '/' || pathname === '/home' : pathname.startsWith(linkPath);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={
                  'nav-item clickable text-sm px-3 py-1 rounded-md transition ' +
                  (active
                    ? 'bg-black/10 dark:bg-white/10 text-gray-900 dark:text-white'
                    : 'hover:bg-black/5 dark:hover:bg-white/5')
                }
                aria-label={link.label}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}