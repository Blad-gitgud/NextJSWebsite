import './globals.css';
import type { ReactNode } from 'react';
import Header from '@/components/Header';
import PageTransition from '@/components/PageTransition';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen relative">
        <div
          className="fixed inset-0 bg-fixed bg-center bg-cover -z-10"
          style={{ backgroundImage: "url('/bg.jpg')" }}
        />
        <div className="fixed inset-0 bg-black/30 -z-5 pointer-events-none" />

        <Header />

        {/* page wrapper - children animate into view on initial load / tab switch */}
        <main className="flex items-start justify-center p-6 pt-18">
          <div className="w-full max-w-4xl page-animate">
            <PageTransition>{children}</PageTransition>
          </div>
        </main>
      </body>
    </html>
  );
}
