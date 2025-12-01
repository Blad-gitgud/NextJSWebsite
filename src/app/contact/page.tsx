import React from 'react';
import ContactForm from '@/components/ContactForm';

export default function ContactPage() {
  return (
    <section className="glass-card animate-pop relative z-20 w-full max-w-4xl mt-20 md:mt-0 px-6 py-6 rounded-3xl shadow-2xl overflow-visible mx-auto min-h-[calc(100vh-12rem)]">
      <div className="flex flex-col gap-6">
        <h1
          className="text-2xl md:text-3xl font-semibold text-center animate-fade-up"
          style={{ animationDelay: '0.04s' }}
        >
          Contact
        </h1>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Left: Get in touch (keep your info) */}
          <div
            className="p-4 bg-white/60 dark:bg-gray-800/60 rounded-xl shadow-inner clickable stagger"
            style={{ animationDelay: '0.08s' }}
          >
            <h2 className="text-lg md:text-xl font-medium">Get in Touch</h2>

            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-3">
                <span className="flex items-center justify-center w-10 h-10 rounded-md bg-black/6 dark:bg-white/6">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 text-gray-800 dark:text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M16 12v6M8 12v6M3 7h18"
                    />
                  </svg>
                </span>

                <div>
                  <div className="text-sm font-medium">Email</div>
                  <a
                    href="mailto:jbsinson@gbox.ncf.edu.ph"
                    className="text-sm text-gray-700 dark:text-gray-300 underline hover:text-gray-900 dark:hover:text-white"
                  >
                    jbsinson@gbox.ncf.edu.ph
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="flex items-center justify-center w-10 h-10 rounded-md bg-black/6 dark:bg-white/6">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 text-gray-800 dark:text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M3 8l9 6 9-6M21 8v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8"
                    />
                  </svg>
                </span>

                <div>
                  <div className="text-sm font-medium">Alternative Email</div>
                  <a
                    href="mailto:johnbladimersinson@gmail.com"
                    className="text-sm text-gray-700 dark:text-gray-300 underline hover:text-gray-900 dark:hover:text-white"
                  >
                    johnbladimersinson@gmail.com
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="flex items-center justify-center w-10 h-10 rounded-md bg-black/6 dark:bg-white/6">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 text-gray-800 dark:text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M3 5.5a2 2 0 012-2h2.2a1 1 0 01.96.73l.7 2.8a1 1 0 01-.24.95l-1.2 1.5a16 16 0 006.1 6.1l1.5-1.2a1 1 0 01.95-.24l2.8.7a1 1 0 01.73.96V19a2 2 0 01-2 2A19 19 0 013 5.5z"
                    />
                  </svg>
                </span>

                <div>
                  <div className="text-sm font-medium">Contact No</div>
                  <a
                    href="tel:09508576249"
                    className="text-sm text-gray-700 dark:text-gray-300 underline hover:text-gray-900 dark:hover:text-white"
                  >
                    0950 857 6249
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="flex items-center justify-center w-10 h-10 rounded-md bg-black/6 dark:bg-white/6">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 text-gray-800 dark:text-white"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 .5a12 12 0 00-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.6-4-1.6-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1 1.6.7 2 .9.1-.8.4-1.4.7-1.8-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.4 1.2-3.3-.1-.4-.5-1.6.1-3.3 0 0 1-.3 3.3 1.2a11.4 11.4 0 016 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.3.8.9 1.2 2 1.2 3.3 0 4.4-2.7 5.4-5.3 5.7.4.4.7 1 .7 2v3c0 .3.2.7.8.6A12 12 0 0012 .5z" />
                  </svg>
                </span>

                <div>
                  <div className="text-sm font-medium">GitHub</div>
                  <a
                    href="https://github.com/Blad-gitgud"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-700 dark:text-gray-300 underline hover:text-gray-900 dark:hover:text-white"
                  >
                    Blad-gitgud
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="flex items-center justify-center w-10 h-10 rounded-md bg-black/6 dark:bg-white/6">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 text-gray-800 dark:text-white"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M22 12a10 10 0 10-11.5 9.9v-7H8.5v-3h2v-2.3c0-2 1.2-3.1 3-3.1.9 0 1.8.1 1.8.1v2h-1c-1 0-1.3.6-1.3 1.2V12h2.2l-.4 3h-1.8v7A10 10 0 0022 12z" />
                  </svg>
                </span>

                <div>
                  <div className="text-sm font-medium">Facebook</div>
                  <a
                    href="https://www.facebook.com/dumboblad.27/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-700 dark:text-gray-300 underline hover:text-gray-900 dark:hover:text-white"
                  >
                    Blad Sinson
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Right: Contact form (client) */}
          <div
            className="p-4 bg-white/60 dark:bg-gray-800/60 rounded-xl shadow-inner transform transition hover:-translate-y-1 hover:shadow-lg"
            style={{ animationDelay: '0.18s' }}
          >
            <h2 className="text-lg md:text-xl font-medium">Contact Form</h2>

            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}