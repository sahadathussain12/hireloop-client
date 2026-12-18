import Link from "next/link";
import {
  FiSearch,
  FiMapPin,
  FiShield,
  FiGlobe,
  FiZap,
  FiArrowRight,
} from "react-icons/fi";

const trending = ["Product Designer", "AI Engineering", "Dev-ops Engineer"];

const highlights = [
  { icon: FiShield, text: "Verified companies" },
  { icon: FiGlobe, text: "Remote friendly" },
  { icon: FiZap, text: "Fast apply" },
];

const Hero = () => {
  return (
    <section className="relative w-full overflow-hidden px-5 pb-20 pt-16 font-normal antialiased md:px-10 md:pt-24">
      {/* Glow background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-[#6254ff]/25 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-40 h-56 w-56 rounded-full bg-orange-500/10 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-40 h-56 w-56 rounded-full bg-[#9d4edd]/15 blur-[100px]"
      />

      <div className="relative mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        {/* Badge */}
        <div className="flex w-full items-center justify-center gap-3">
          <span className="hidden h-px flex-1 bg-gradient-to-r from-transparent to-gray-300 dark:to-white/25 sm:block" />
          <p className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/80 px-4 dark:border-white/10 dark:bg-white/5 py-2 text-xs shadow-lg backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span aria-hidden="true">💼</span>
            <span className="font-semibold text-gray-900 dark:text-white">50,000+</span>
            <span className="font-mono font-normal uppercase text-gray-500 dark:text-gray-400">
              new jobs this month
            </span>
          </p>
          <span className="hidden h-px flex-1 bg-gradient-to-l from-transparent to-gray-300 dark:to-white/25 sm:block" />
        </div>

        {/* Heading */}
        <h1 className="mt-8 text-4xl font-bold leading-tight tracking-tight text-gray-900 dark:text-white sm:text-5xl md:text-6xl">
          Find Your{" "}
          <span className="bg-gradient-to-r from-[#8b7fff] via-[#c084fc] to-orange-400 bg-clip-text text-transparent">
            Dream Job
          </span>{" "}
          Today
        </h1>

        <p className="mt-5 max-w-xl text-sm font-normal leading-relaxed text-gray-600 dark:text-gray-400 md:text-base">
          HireLoop connects top talent with world-class companies. Browse
          thousands of curated opportunities and land your next role — faster.
        </p>

        {/* Search Bar */}
        <form
          action="/jobs"
          method="get"
          className="mt-10 flex w-full max-w-2xl flex-col gap-2 rounded-2xl border border-gray-200 bg-white p-2 shadow-2xl dark:border-white/10 dark:bg-white/5 shadow-black/50 backdrop-blur transition focus-within:border-[#6254ff]/60 focus-within:ring-4 focus-within:ring-[#6254ff]/20 sm:flex-row sm:items-center sm:rounded-full"
        >
          <label className="flex flex-1 items-center gap-3 px-4 py-2.5">
            <FiSearch className="h-4 w-4 shrink-0 text-[#8b7fff]" aria-hidden="true" />
            <input
              type="text"
              name="q"
              placeholder="Job title, skill or company"
              className="w-full bg-transparent text-sm font-normal text-gray-900 placeholder-gray-400 dark:text-gray-100 dark:placeholder-gray-500 outline-none"
            />
          </label>

          <span className="hidden h-6 w-px bg-gray-200 dark:bg-white/10 sm:block" aria-hidden="true" />

          <label className="flex flex-1 items-center gap-3 px-4 py-2.5">
            <FiMapPin className="h-4 w-4 shrink-0 text-orange-400" aria-hidden="true" />
            <input
              type="text"
              name="location"
              placeholder="Location or Remote"
              className="w-full bg-transparent text-sm font-normal text-gray-900 placeholder-gray-400 dark:text-gray-100 dark:placeholder-gray-500 outline-none"
            />
          </label>

          <button
            type="submit"
            aria-label="Search jobs"
            className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#6254ff] to-[#8b5cf6] px-6 text-sm font-semibold text-white shadow-lg shadow-[#6254ff]/40 transition hover:brightness-110 sm:w-auto sm:rounded-full"
          >
            <FiSearch className="h-4 w-4" aria-hidden="true" />
            Search
          </button>
        </form>

        {/* Trending */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          <span className="text-xs font-normal text-gray-500 dark:text-gray-400">
            Trending Position
          </span>

          {trending.map((item) => (
            <Link
              key={item}
              href={`/jobs?q=${encodeURIComponent(item)}`}
              className="group inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white/80 px-3.5 py-1.5 text-xs font-normal text-gray-700 backdrop-blur transition hover:border-[#6254ff]/50 hover:bg-[#6254ff]/10 hover:text-[#6254ff] dark:border-white/10 dark:bg-white/5 dark:text-gray-200 dark:hover:bg-[#6254ff]/15 dark:hover:text-white"
            >
              {item}
              <FiArrowRight
                className="h-3 w-3 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>

        {/* Highlights */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {highlights.map(({ icon: Icon, text }) => (
            <span
              key={text}
              className="inline-flex items-center gap-2 text-xs font-medium text-gray-500 dark:text-gray-400"
            >
              <Icon className="h-4 w-4 text-[#8b7fff]" aria-hidden="true" />
              {text}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
