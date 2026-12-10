import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/layout/Container";
import { Chip } from "@/components/common/Chip";
import { courses } from "@/data/courses";
import { mathEssays } from "@/data/mathNotes";
import { pillars, testimonials } from "@/data/community";
import { siteConfig } from "@/config/site";

const heroStats = [
  { value: "2", label: "Courses" },
  { value: "1", label: "Mentor" },
  { value: "120+", label: "Problem sets" },
  { value: "4", label: "Math notes" },
];

const overviewCards = [
  {
    href: "/courses",
    label: "Courses",
    title: "Code Camp 1.0 & Math Olympiad BaseCamp",
    desc: "Structured courses with a clear weekly plan.",
    linkText: "View courses",
    accent: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
  },
  {
    href: "/mentors",
    label: "Mentor",
    title: "Mahmud Hasan",
    desc: "Learn C++, data structures, and problem solving with clear guidance.",
    linkText: "Meet the mentor",
    accent: "text-violet-400 bg-violet-500/10 border-violet-500/20",
  },
  {
    href: "/math-notes",
    label: "Math Notes",
    title: "4 problem-solving essays",
    desc: "Collatz, Goldbach, P vs NP, and the Riemann Hypothesis.",
    linkText: "Read notes",
    accent: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  },
  {
    href: "/join",
    label: "Enroll",
    title: "Enroll in a course",
    desc: "Choose your course and get a clear learning plan.",
    linkText: "Enroll now",
    accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  },
];

const mentorTags = [
  "ICT Lecturer",
  "Asia West finalist",
  "3× ICPC Dhaka Regional finalist",
  "Codeforces Specialist",
];

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        {/* Hero */}
        <section className="relative py-16 md:py-24" id="home">
          <Container className="max-w-[1180px]">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <Chip className="mb-6">
                  Competitive programming · Math olympiads · Problem solving
                </Chip>
                <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-textPrimary sm:text-5xl lg:text-[3.5rem]">
                  Sharpen your mind.
                  <br />
                  <span className="grad-text">Solve the hard problems.</span>
                </h1>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-textSecondary sm:text-lg">
                  A focused learning community for competitive programming and
                  math olympiads. Learn with structured courses, guided practice,
                  and mentorship from an experienced contestant.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href="/courses"
                    className="btn-gradient inline-flex items-center justify-center rounded-[10px] px-6 py-3 text-sm font-semibold text-white transition-all"
                  >
                    Explore training
                  </Link>
                  <Link
                    href="/math-notes"
                    className="inline-flex items-center gap-2 rounded-[10px] px-4 py-3 text-sm font-medium text-textPrimary transition-colors hover:bg-surfaceElevated"
                  >
                    Read the math notes
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>

                <ul
                  className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4"
                  aria-label="Freestyle Forum in numbers"
                >
                  {heroStats.map((stat) => (
                    <li key={stat.label}>
                      <strong className="block font-display text-2xl font-bold text-textPrimary sm:text-3xl">
                        {stat.value}
                      </strong>
                      <span className="mt-1 block text-xs font-medium uppercase tracking-wider text-textMuted">
                        {stat.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="relative lg:col-span-6 lg:pl-6"
                aria-hidden="true"
              >
                <div className="overflow-hidden rounded-2xl border border-gray-800/80 bg-[#0b1220] shadow-[0_24px_70px_-20px_rgba(0,0,0,0.75)]">
                  <div className="flex items-center gap-2 border-b border-gray-800/80 bg-[#080d18] px-4 py-3">
                    <span className="h-3 w-3 rounded-full bg-rose-500/85" />
                    <span className="h-3 w-3 rounded-full bg-amber-400/85" />
                    <span className="h-3 w-3 rounded-full bg-emerald-500/85" />
                    <span className="ml-2 font-mono text-xs text-gray-400">
                      solution.py
                    </span>
                  </div>
                  <pre className="overflow-x-auto p-6 font-mono text-xs leading-[1.7] text-slate-200 sm:text-[13px]">
                    <code>
                      <span className="text-slate-500">
                        # Fast power — O(log n)
                      </span>
                      {"\n"}
                      <span className="text-sky-400">def</span>{" "}
                      <span className="text-indigo-300">power</span>(base, exp,
                      mod):{"\n"}
                      {"    "}result = <span className="text-amber-300">1</span>
                      {"\n"}
                      {"    "}
                      <span className="text-sky-400">while</span> exp:{"\n"}
                      {"        "}
                      <span className="text-sky-400">if</span> exp &amp;{" "}
                      <span className="text-amber-300">1</span>:{"\n"}
                      {"            "}result = result * base % mod{"\n"}
                      {"        "}base = base * base % mod{"\n"}
                      {"        "}exp &gt;&gt;={" "}
                      <span className="text-amber-300">1</span>
                      {"\n"}
                      {"    "}
                      <span className="text-sky-400">return</span> result
                      {"\n\n"}
                      <span className="text-indigo-300">print</span>(
                      <span className="text-indigo-300">power</span>(
                      <span className="text-amber-300">2</span>,{" "}
                      <span className="text-amber-300">10</span>**
                      <span className="text-amber-300">9</span>,{" "}
                      <span className="text-amber-300">10</span>**
                      <span className="text-amber-300">9</span> +{" "}
                      <span className="text-amber-300">7</span>))
                    </code>
                  </pre>
                </div>

                {/* Floating Accepted Card */}
                <div className="mt-4 flex items-center gap-3 rounded-xl border border-gray-800/80 bg-[#0d1526]/95 px-4 py-3 shadow-xl backdrop-blur-md sm:absolute sm:-top-5 sm:-right-3 sm:mt-0">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M5 13l4 4L19 7"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                      Accepted
                    </p>
                    <p className="text-xs font-medium text-white">
                      Binary search · 0.08 s
                    </p>
                  </div>
                  <span className="ml-2 flex h-7 w-7 items-center justify-center rounded-full bg-blue-600/30 text-[11px] font-bold text-blue-300">
                    AK
                  </span>
                </div>

                {/* Floating Next Live Session Card */}
                <div className="mt-3 flex items-center gap-3 rounded-xl border border-gray-800/80 bg-[#0d1526]/95 px-4 py-3 shadow-xl backdrop-blur-md sm:absolute sm:-bottom-5 sm:-left-3 sm:mt-0">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-400">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <rect
                        x="3"
                        y="5"
                        width="18"
                        height="16"
                        rx="2"
                        stroke="currentColor"
                        strokeWidth="1.7"
                      />
                      <path
                        d="M3 10h18M8 3v4M16 3v4"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                      Next live session
                    </p>
                    <p className="text-xs font-medium text-white">
                      Olympiad circle · Thu 18:00 GMT
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Highlights strip */}
        <div
          className="border-y border-borderDefault bg-surface/50 py-5"
          aria-label="What makes Freestyle Forum different"
        >
          <Container className="max-w-[1180px]">
            <div className="grid grid-cols-1 gap-4 text-sm text-textSecondary sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex items-center gap-3">
                <svg
                  className="h-5 w-5 shrink-0 text-accent"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M16 18l2 2 4-4"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 11a4 4 0 100-8 4 4 0 000 8zM4 20a8 8 0 0113.3-3"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
                <span>Weekly contest practice</span>
              </div>
              <div className="flex items-center gap-3">
                <svg
                  className="h-5 w-5 shrink-0 text-accent"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M8 16l-4-4 4-4M16 8l4 4-4 4M13 6l-2 12"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Olympiad-style proofs</span>
              </div>
              <div className="flex items-center gap-3">
                <svg
                  className="h-5 w-5 shrink-0 text-accent"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M12 3l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 15.4 7.2 17.9l.9-5.4L4.2 8.7l5.4-.8L12 3z"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Mentors who compete and coach</span>
              </div>
              <div className="flex items-center gap-3">
                <svg
                  className="h-5 w-5 shrink-0 text-accent"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M12 6v6l4 2"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="9"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                </svg>
                <span>Structured courses for every level</span>
              </div>
            </div>
          </Container>
        </div>

        {/* Overview */}
        <section className="py-20 md:py-24" id="overview">
          <Container className="max-w-[1180px]">
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <Chip className="mb-4">Explore</Chip>
                <h2 className="font-display text-3xl font-bold tracking-tight text-textPrimary sm:text-4xl">
                  Everything you need, in one place.
                </h2>
              </div>
              <p className="max-w-md text-base text-textSecondary">
                Courses, mentorship, and math resources — built for serious
                practice.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {overviewCards.map((card) => (
                <Link
                  key={card.href}
                  href={card.href}
                  className="group flex flex-col justify-between rounded-2xl border border-borderDefault bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-borderStrong hover:bg-surfaceElevated"
                >
                  <div>
                    <div
                      className={`mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border ${card.accent}`}
                    >
                      <span className="text-sm font-bold">{card.label[0]}</span>
                    </div>
                    <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-textMuted">
                      {card.label}
                    </p>
                    <h3 className="mb-2 font-display text-lg font-bold text-textPrimary">
                      {card.title}
                    </h3>
                    <p className="mb-5 text-sm leading-relaxed text-textSecondary">
                      {card.desc}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-transform group-hover:translate-x-0.5">
                    {card.linkText} <span aria-hidden="true">→</span>
                  </span>
                </Link>
              ))}
            </div>
          </Container>
        </section>

        {/* Courses */}
        <section
          className="border-t border-borderDefault bg-surface/40 py-20 md:py-24"
          id="training"
        >
          <Container className="max-w-[1180px]">
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <Chip className="mb-4">Courses</Chip>
                <h2 className="font-display text-3xl font-bold tracking-tight text-textPrimary sm:text-4xl">
                  Two courses. A clear plan.
                </h2>
              </div>
              <Link
                href="/courses"
                className="text-sm font-semibold text-accent transition-colors hover:underline"
              >
                View full syllabus →
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {courses.map((course) => (
                <article
                  key={course.id}
                  className="flex flex-col justify-between rounded-2xl border border-borderDefault bg-surface p-7 shadow-sm transition-colors hover:border-borderStrong"
                >
                  <div>
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-borderStrong bg-surfaceElevated px-3 py-1 text-xs font-medium text-textSecondary">
                        {course.badge}
                      </span>
                      <span className="rounded-full border border-amber-500/30 bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-500 dark:text-amber-300">
                        {course.discount}
                      </span>
                    </div>

                    <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
                      {course.level}
                    </p>
                    <h3 className="font-display text-2xl font-bold text-textPrimary">
                      {course.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-textSecondary">
                      {course.description}
                    </p>

                    <ul className="mt-5 grid grid-cols-1 gap-2.5 border-t border-borderDefault pt-5 sm:grid-cols-2">
                      {course.modules.map((mod) => (
                        <li
                          key={mod.name}
                          className="rounded-xl border border-borderDefault bg-surfaceElevated/60 p-3"
                        >
                          <span className="block font-mono text-[11px] font-semibold text-accent">
                            {mod.name}
                          </span>
                          <span className="mt-0.5 block text-sm font-semibold text-textPrimary">
                            {mod.title}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-borderDefault pt-5">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-display text-2xl font-bold text-textPrimary">
                        {course.priceNow}
                      </span>
                      <span className="text-sm text-textMuted line-through">
                        {course.priceWas}
                      </span>
                    </div>
                    <Link
                      href={`/join?track=${encodeURIComponent(course.title)}`}
                      className="btn-gradient inline-flex items-center justify-center rounded-[10px] px-5 py-2.5 text-sm font-semibold text-white transition-all"
                    >
                      Enroll now
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>

        {/* Mentor */}
        <section className="border-t border-borderDefault py-20 md:py-24" id="mentor">
          <Container className="max-w-[1180px]">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Chip className="mb-4">Mentor</Chip>
                <h2 className="font-display text-3xl font-bold tracking-tight text-textPrimary sm:text-4xl">
                  Learn from someone who competes.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-textSecondary">
                  A competitive programmer and coach who still solves problems
                  for fun — and knows how to explain the idea you are missing.
                </p>
                <div className="mt-6">
                  <Link
                    href="/mentors"
                    className="text-sm font-semibold text-accent transition-colors hover:underline"
                  >
                    Read full mentor profile →
                  </Link>
                </div>
              </div>

              <article className="rounded-2xl border border-borderDefault bg-surface p-7 shadow-sm lg:col-span-7">
                <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                  <Image
                    src="/assets/mentor-mahmud.jpg"
                    alt="Portrait of Mahmud Hasan"
                    width={84}
                    height={84}
                    className="h-20 w-20 rounded-2xl border border-borderStrong object-cover"
                  />
                  <div>
                    <h3 className="font-display text-2xl font-bold text-textPrimary">
                      Mahmud Hasan
                    </h3>
                    <p className="mt-1 text-sm font-medium text-accent">
                      Competitive Programming Mentor
                    </p>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-textSecondary">
                  Mahmud teaches with a clear, practical approach that helps
                  students understand concepts quickly and apply them in real
                  problems. In his classes, he focuses on building strong
                  fundamentals in C++, problem solving, and data structures.
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {mentorTags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-borderDefault bg-surfaceElevated px-3 py-1 text-xs font-medium text-textSecondary"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </Container>
        </section>

        {/* Why Us + Testimonials */}
        <section
          className="border-t border-borderDefault bg-surface/40 py-20 md:py-24"
          id="why-us"
        >
          <Container className="max-w-[1180px]">
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <Chip className="mb-4">Why Freestyle Forum</Chip>
                <h2 className="font-display text-3xl font-bold tracking-tight text-textPrimary sm:text-4xl">
                  Built for the joy of solving — not for a certificate.
                </h2>
              </div>
              <Link
                href="/why-us"
                className="text-sm font-semibold text-accent transition-colors hover:underline"
              >
                About our approach →
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {pillars.map((item) => (
                <div
                  key={item.num}
                  className="flex gap-5 rounded-2xl border border-borderDefault bg-surface p-6"
                >
                  <span className="font-mono text-sm font-bold text-accent">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-textPrimary">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-textSecondary">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {testimonials.map((t) => (
                <figure
                  key={t.name}
                  className="flex flex-col justify-between rounded-2xl border border-borderDefault bg-surface p-6"
                >
                  <div>
                    <div
                      className="mb-3 text-sm tracking-widest text-amber-400"
                      aria-label="5 out of 5 stars"
                    >
                      ★★★★★
                    </div>
                    <blockquote className="text-sm leading-relaxed text-textSecondary">
                      “{t.quote}”
                    </blockquote>
                  </div>
                  <figcaption className="mt-5 flex items-center gap-3 border-t border-borderDefault pt-4">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold ${t.color}`}
                      aria-hidden="true"
                    >
                      {t.initials}
                    </span>
                    <div>
                      <strong className="block text-sm text-textPrimary">
                        {t.name}
                      </strong>
                      <span className="block text-xs text-textMuted">
                        {t.role}
                      </span>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </Container>
        </section>

        {/* Math Notes */}
        <section className="border-t border-borderDefault py-20 md:py-24" id="notes">
          <Container className="max-w-[1180px]">
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <Chip className="mb-4">Math notes · Free</Chip>
                <h2 className="font-display text-3xl font-bold tracking-tight text-textPrimary sm:text-4xl">
                  Conjectures, <span className="grad-text">plainly explained.</span>
                </h2>
              </div>
              <Link
                href="/math-notes"
                className="text-sm font-semibold text-accent transition-colors hover:underline"
              >
                Read all 4 essays →
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {mathEssays.map((essay) => (
                <Link
                  key={essay.id}
                  href={`/math-notes#${essay.id}`}
                  className="group rounded-2xl border border-borderDefault bg-surface p-6 transition-all hover:border-borderStrong hover:bg-surfaceElevated"
                >
                  <div className="mb-3 flex items-center gap-3 text-xs font-medium text-textMuted">
                    <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-accent">
                      {essay.tag}
                    </span>
                    <span>{essay.readTime}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-textPrimary transition-colors group-hover:text-accent">
                    {essay.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-textSecondary">
                    {essay.dek}
                  </p>
                </Link>
              ))}
            </div>
          </Container>
        </section>

        {/* Enrollment CTA */}
        <section
          className="border-t border-borderDefault bg-surface/40 py-20"
          id="enroll"
        >
          <Container className="max-w-[1180px]">
            <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-borderStrong bg-surface p-8 sm:p-10 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <Chip className="mb-4">Enrollment open</Chip>
                <h2 className="font-display text-2xl font-bold text-textPrimary sm:text-3xl">
                  Ready to build real problem-solving habits?
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-textSecondary sm:text-base">
                  Choose Code Camp 1.0 or Math Olympiad BaseCamp and get a
                  clear weekly plan with direct mentor feedback.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/join"
                  className="btn-gradient inline-flex items-center justify-center rounded-[10px] px-6 py-3 text-sm font-semibold text-white transition-all"
                >
                  Enroll now
                </Link>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="rounded-[10px] border border-borderDefault bg-surfaceElevated px-5 py-3 text-sm font-medium text-textPrimary transition-colors hover:border-borderStrong"
                >
                  Email mentor
                </a>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
