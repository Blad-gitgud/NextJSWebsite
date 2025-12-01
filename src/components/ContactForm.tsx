'use client';

import React from 'react';

export default function ContactForm() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = (data.get('name') || '').toString();
    const email = (data.get('email') || '').toString();
    const message = (data.get('message') || '').toString();

    const subject = encodeURIComponent('Contact from ' + name);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    const mailto = `mailto:your.email@example.com?subject=${subject}&body=${body}`;

    window.open(mailto, '_blank');
  };

  return (
    <form
      className="mt-3 flex flex-col gap-3"
      onSubmit={handleSubmit}
    >
      <label className="text-sm font-medium">Name</label>
      <div className="flex items-center gap-2">
        <span className="flex items-center justify-center w-9 h-9 rounded-md bg-black/6 dark:bg-white/6">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-gray-700 dark:text-gray-200" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 12a4 4 0 100-8 4 4 0 000 8zM6 20a6 6 0 0112 0" />
          </svg>
        </span>
        <input
          name="name"
          defaultValue="your name"
          type="text"
          className="w-full px-3 py-2 rounded-md clickable border-2 border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800"
        />
      </div>

      <label className="text-sm font-medium">Email</label>
      <div className="flex items-center gap-2">
        <span className="flex items-center justify-center w-9 h-9 rounded-md bg-black/6 dark:bg-white/6">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-gray-700 dark:text-gray-200" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l9 6 9-6M21 8v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8" />
          </svg>
        </span>
        <input
          name="email"
          defaultValue="your.email@example.com"
          type="email"
          className="w-full px-3 py-2 rounded-md clickable border-2 border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800"
        />
      </div>

      <label className="text-sm font-medium">Message</label>
      <textarea
        name="message"
        defaultValue={`Hi — feel free to reach out via phone or GitHub.\n\nContact No: 09508576249\nGitHub: https://github.com/Blad-gitgud\nFacebook: https://www.facebook.com/dumboblad.27/`}
        className="w-full h-28 px-3 py-2 rounded-md clickable border-2 border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 resize-none"
      />

      <div className="flex items-center justify-between pt-2">
        <div className="flex items-center gap-3 text-sm">
          <a href="tel:09508576249" className="clickable flex items-center gap-2 underline text-gray-700 dark:text-gray-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h2.6a1 1 0 01.9.55L10 6.4a1 1 0 01-.2.9l-1.2 1.5a14 14 0 006 6l1.5-1.2a1 1 0 01.95-.24l2.8.7A1 1 0 0121 15V18a2 2 0 01-2 2 19 19 0 01-16-14z" />
            </svg>
            0950 857 6249
          </a>

          <a href="https://github.com/Blad-gitgud" target="_blank" rel="noopener noreferrer" className="clickable flex items-center gap-2 underline text-gray-700 dark:text-gray-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 .5a12 12 0 00-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.6-4-1.6-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1 1.6.7 2 .9.1-.8.4-1.4.7-1.8-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.4 1.2-3.3-.1-.4-.5-1.6.1-3.3 0 0 1-.3 3.3 1.2a11.4 11.4 0 016 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.3.8.9 1.2 2 1.2 3.3 0 4.4-2.7 5.4-5.3 5.7.4.4.7 1 .7 2v3c0 .3.2.7.8.6A12 12 0 0012 .5z" />
            </svg>
            GitHub
          </a>
        </div>

        <button type="submit" className="clickable bg-black/10 dark:bg-white/10 text-gray-900 dark:text-white px-4 py-2 rounded-md">
          Send
        </button>
      </div>
    </form>
  );
}