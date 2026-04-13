"use client";

import { InlineChat } from "./inline-chat";

const LESSONS = [
  {
    title: "Private Masterclass",
    level: "All levels",
    description:
      "1-on-1 coaching, fully tailored to your goals. Dedicated senior instructor, video review of your runs, and flexible meeting point.",
    duration: "3 hours",
    price: "€320",
  },
  {
    title: "Small Group Workshop",
    level: "Grouped by level",
    description:
      "Max 4 skiers per group. Technique drills and guided runs with après-ski hot chocolate included.",
    duration: "2.5 hours",
    price: "€145",
  },
  {
    title: "Family Adventure",
    level: "Mixed ability",
    description:
      "Kids and parents, one crew. Photo stop at the panoramic lookout and kid-sized lunch included.",
    duration: "3.5 hours",
    price: "€280",
  },
];

export function SkiLandingPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              className="text-blue-600"
            >
              <path
                d="M14 2L2 22h24L14 2z"
                fill="currentColor"
                opacity="0.2"
              />
              <path
                d="M14 2L2 22h24L14 2z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
                fill="none"
              />
              <path
                d="M14 8v8M10 16h8"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <span className="text-lg font-bold tracking-tight">Sommet</span>
          </div>
          <div className="hidden sm:flex items-center gap-8 text-sm text-gray-600">
            <a href="#lessons" className="hover:text-gray-900 transition-colors">
              Lessons
            </a>
            <a href="#about" className="hover:text-gray-900 transition-colors">
              About
            </a>
          </div>
        </div>
      </nav>

      {/* Hero with Chat */}
      <section className="relative pt-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-sky-50" />
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
        <div className="relative max-w-7xl mx-auto px-6 py-16 sm:py-20 lg:py-24">
          {/* Title */}
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium mb-6">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
              2025/26 Season Now Open
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-gray-900">
              Ski lessons in the{" "}
              <span className="text-blue-600">French Alps</span>
            </h1>
            <p className="mt-6 text-lg text-gray-500 leading-relaxed mx-auto max-w-lg">
              From first-timers to experts, our certified instructors will help
              you make the most of the mountains. Private and group lessons
              available daily in Chamonix.
            </p>
          </div>

          {/* Chat Card */}
          <div className="max-w-3xl mx-auto">
            <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-xl shadow-blue-600/5 bg-white h-[560px]">
              <InlineChat />
            </div>
          </div>
        </div>

        {/* Mountain silhouette divider */}
        <div className="relative h-24 -mb-1">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            className="absolute bottom-0 w-full"
            preserveAspectRatio="none"
          >
            <path
              d="M0 120L60 105C120 90 240 60 360 52.5C480 45 600 60 720 67.5C840 75 960 75 1080 67.5C1200 60 1320 45 1380 37.5L1440 30V120H0Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* Lessons */}
      <section id="lessons" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-md mb-12">
            <h2 className="text-3xl font-bold tracking-tight">
              Lesson Programs
            </h2>
            <p className="mt-3 text-gray-500">
              Choose the program that fits your group. All lessons include
              equipment tips and slope safety briefing.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {LESSONS.map((lesson) => (
              <div
                key={lesson.title}
                className="group border border-gray-150 rounded-2xl p-6 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-600/5 transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
                    {lesson.level}
                  </span>
                  <span className="text-sm font-semibold text-gray-900">
                    {lesson.price}
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{lesson.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">
                  {lesson.description}
                </p>
                <div className="pt-4 border-t border-gray-100">
                  <span className="text-xs text-gray-400">
                    {lesson.duration}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold tracking-tight">
              Why learn with Sommet?
            </h2>
            <p className="mt-4 text-gray-500 leading-relaxed">
              Based in Chamonix, we&apos;ve been teaching skiing for over 20 years.
              Our instructors hold French national certifications and speak
              English and French.
            </p>
          </div>
          <div className="mt-12 grid sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {[
              {
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"
                  />
                ),
                title: "Small Groups",
                description: "Max 4 skiers per group for personalized attention",
              },
              {
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
                  />
                ),
                title: "Certified Pros",
                description:
                  "All instructors are nationally certified",
              },
              {
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
                  />
                ),
                title: "Flexible Booking",
                description: "Book online 24/7 or chat with our AI assistant",
              },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <div className="mx-auto w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-5 h-5"
                  >
                    {item.icon}
                  </svg>
                </div>
                <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
                <p className="text-xs text-gray-500">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <span className="font-semibold text-gray-600">Sommet</span>
            <span>&middot;</span>
            <span>Ski School &mdash; Chamonix, France</span>
          </div>
          <div className="text-xs text-gray-400">
            Powered by{" "}
            <span className="font-medium text-gray-500">WaniWani</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
