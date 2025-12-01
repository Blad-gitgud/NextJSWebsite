import Link from "next/link";

export default function EducationPage() {
  return (
    <section className="glass-card relative z-20 w-full max-w-4xl mt-24 md:mt-0 px-6 py-6 rounded-3xl shadow-2xl overflow-visible mx-auto min-h-[calc(100vh-12rem)]">
      <div className="flex flex-col gap-6">
        <h1 className="text-2xl md:text-3xl font-semibold text-center">Education</h1>

        <div className="grid gap-6">
          <div className="p-4 bg-white/60 dark:bg-gray-800/60 rounded-xl shadow-inner">
            <h2 className="text-lg md:text-xl font-medium">Degree / Institution</h2>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
              <ul className="list-disc pl-6">
                <li>Elementary: Apolinario Mabini Elementary School (2012-2018) </li>
                <li>High School: Tala High School & Cararayan National High School (2018-2024) </li>
                <li>College: Naga College Foundation (2024-Present)</li>
              </ul>
            </p>
          </div>

          <div className="p-4 bg-white/60 dark:bg-gray-800/60 rounded-xl shadow-inner">
            <h2 className="text-lg md:text-xl font-medium">Certificates</h2>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
              <ul className="list-disc pl-6">
                <li>CSS NC II Certified</li>
                <li>DAHUA Roadshow Attendee 2024</li>
              </ul>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}