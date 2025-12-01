import Link from "next/link";

export default function AboutPage() {
  return (
    <section className="glass-card animate-pop relative z-20 w-full max-w-4xl mt-20 md:mt-0 px-6 py-6 rounded-3xl shadow-2xl overflow-visible mx-auto min-h-[calc(100vh-12rem)]">
      <div className="flex flex-col gap-6 items-center text-center">
        {/* match image sizing to Home to keep layout stable */}
        <img
          src="/profile.jpg"
          alt="Profile"
          width={224}
          height={224}
          className="w-40 h-40 md:w-48 md:h-48 rounded-full object-cover border-4 border-white shadow-lg"
          loading="eager"
        />
        <h1 className="mt-2 text-2xl md:text-3xl font-semibold">About Me</h1>
        <p className="max-w-2xl text-gray-700 dark:text-gray-200">
          I’m John Bladimer Sinson, a second-year Information Technology student at Naga College Foundation. I live in Cararayan, Naga City, and I enjoy reading manga and manhwa, playing games, listening to music, and creating my own game projects.
        </p>

        <div className="w-full mt-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 bg-white/60 dark:bg-gray-800/60 rounded-xl shadow-inner">
            <h2 className="text-lg md:text-xl font-medium">Background</h2>
            <p className="mt-2 text-[14px] text-gray-700 dark:text-gray-300">
              I was born on September 27, 2005, in Novaliches, Quezon City, and grew up in Manila before eventually moving to Naga City. At 20 years old, I now live in Cararayan and continue to pursue my interests while studying. Outside of school, I enjoy listening to music, especially my favorite band, The Backseat Lovers.
            </p>
          </div>

          <div className="p-4 bg-white/60 dark:bg-gray-800/60 rounded-xl shadow-inner">
            <h2 className="text-lg md:text-xl font-medium">Skills</h2>
            <ul className="mt-2 text-[14px] text-gray-700 dark:text-gray-300 flex flex-wrap gap-4 list-disc list-inside">
              <li>Experienced in Web and App Development</li>
              <li>Proficient in Python</li>
              <li>Proficient in HTML and CSS</li>
              <li>Intermediate in C and C++</li>
              <li>Intermediate in Typescript</li>
              <li>Beginner in LUA</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}