import Link from "next/link";

export default function HobbiesPage() {
  return (
    <section className="glass-card relative z-20 w-full max-w-4xl mt-24 md:mt-0 px-6 py-6 rounded-3xl shadow-2xl overflow-visible mx-auto min-h-[calc(100vh-12rem)]">
      <div className="flex flex-col gap-6">
        <h1 className="text-2xl md:text-3xl font-semibold text-center">Hobbies</h1>

        <div className="grid gap-6">
          <div className="p-4 bg-white/60 dark:bg-gray-800/60 rounded-xl shadow-inner">
            <h2 className="text-lg md:text-xl font-medium">Reading</h2>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">I read a lot of comics (manga, manhwa, and manhua), books and light novels.</p>
          </div>

          <div className="p-4 bg-white/60 dark:bg-gray-800/60 rounded-xl shadow-inner">
            <h2 className="text-lg md:text-xl font-medium">Working Out</h2>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">I work out 2-3 times a week, I mostly do home workouts and ride my bicycle.</p>
          </div>

          <div className="p-4 bg-white/60 dark:bg-gray-800/60 rounded-xl shadow-inner">
            <h2 className="text-lg md:text-xl font-medium">Games</h2>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">I love playing games, from table top rpg, board games, and online games.</p>
          </div>

          <div className="p-4 bg-white/60 dark:bg-gray-800/60 rounded-xl shadow-inner">
            <h2 className="text-lg md:text-xl font-medium">Developing Games</h2>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Not only do I love to play games, I also make them and other web apps.  </p>
          </div>
        </div>
      </div>
    </section>
  );
}