import Image from "next/image";
import Link from "next/link";
import UselessButton from '@/components/UselessButton';

export default function HomePage() {
  return (
    <section
      className="glass-card animate-pop relative z-20 w-full max-w-4xl mt-20 md:mt-0 px-6 py-4 rounded-3xl shadow-2xl overflow-hidden mx-auto"
      style={{ maxHeight: 'calc(100vh - 6.5rem)' }} // keep content inside viewport beneath header/veil
    >
      <div className="flex flex-col gap-4 h-full justify-between">
        <div className="flex flex-col items-center text-center space-y-3 animate-fade-up" style={{ animationDelay: '0.04s' }}>
          <img
            src="/profile.jpg"
            alt="Profile"
            width={192}
            height={192}
            className="w-36 h-36 md:w-48 md:h-48 rounded-full object-cover border-4 border-white shadow-lg"
            loading="eager"
          />
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold">John Bladimer C. Sinson</h1>
            <p className="mt-1 text-sm md:text-base text-gray-700 dark:text-gray-200 max-w-lg mx-auto">
              Heya! I'm Blad, a passionate student, developer, and tech enthusiast. <br></br>
            Welcome to my personal website where I share my projects, hobbies, and ways to get in touch!what you do.
            </p>
          </div>
        </div>

        <div className="w-full p-3 md:p-4 bg-white/60 dark:bg-gray-800/60 rounded-xl shadow-inner animate-fade-up" style={{ animationDelay: '0.08s' }}>
          <h2 className="text-lg md:text-xl font-medium">Highlights</h2>
          <p className="mt-2 text-sm md:text-base text-gray-700 dark:text-gray-300">
            I've developed some web apps and made UIs for webscraper tools. Check out the Education and Hobbies sections to see what I've been up to!
            <br></br><br></br> I also like to code dumb stuff on my free time. &gt; &lt;
          </p>
        </div>

        <div className="text-center animate-fade-up" style={{ animationDelay: '0.12s' }}>
          <UselessButton />
        </div>
      </div>
    </section>
  );
}
