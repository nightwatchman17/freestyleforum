import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/layout/Container";
import { Chip } from "@/components/common/Chip";

export const metadata: Metadata = {
  title: "Why us",
  description:
    "Built for the joy of solving — not for a certificate. Learn how Freestyle Forum trains competitive programmers and olympiad students.",
};

const pillars = [
  {
    num: "01",
    title: "Practice with purpose",
    desc: "Every week brings a curated set of problems, a short editorial and a live session. You always know what to solve next and why it matters.",
  },
  {
    num: "02",
    title: "Feedback that teaches",
    desc: "Mentors read your solution, not just your answer. Expect comments on complexity, proof gaps and the one observation that would have made it click.",
  },
  {
    num: "03",
    title: "Math and code together",
    desc: "The same habits serve both: abstraction, invariants, counterexamples. Train one and the other gets stronger — that is the point of the forum.",
  },
  {
    num: "04",
    title: "A community that shows up",
    desc: "Weekly contests, team rounds and problem clinics keep momentum alive. No gatekeeping, no pretending that talent is something you either have or lack.",
  },
];

const testimonials = [
  {
    initials: "AR",
    name: "Alex R.",
    role: "Competitive programming",
    quote:
      "I stopped memorising solutions and started asking why they work. The proof clinics changed the way I approach every problem.",
    color: "bg-blue-500/20 text-blue-400",
  },
  {
    initials: "SM",
    name: "Sara M.",
    role: "Math olympiad",
    quote:
      "The weekly contest round is the best part of my week. Upsolving with a mentor turns a bad score into the most useful hour of training.",
    color: "bg-emerald-500/20 text-emerald-400",
  },
  {
    initials: "JT",
    name: "Jordan T.",
    role: "Olympiad foundations",
    quote:
      "Nobody hands you the editorial. They ask questions until you find the idea — and then you own it.",
    color: "bg-violet-500/20 text-violet-400",
  },
];

export default function WhyUsPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <section className="border-b border-borderDefault bg-surface/40 py-16 md:py-24">
          <Container className="max-w-[1180px]">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Chip className="mb-4">Why Freestyle Forum</Chip>
                <h1 className="font-display text-3xl font-bold tracking-tight text-textPrimary sm:text-5xl">
                  Built for the joy of solving — not for a certificate.
                </h1>
                <p className="mt-4 text-base leading-relaxed text-textSecondary">
                  We are a community, not a course catalogue. Come with
                  curiosity, leave with sharper instincts, better proofs and
                  friends who push you to think again.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/courses"
                    className="btn-gradient inline-flex items-center justify-center rounded-[10px] px-5 py-2.5 text-sm font-semibold text-white"
                  >
                    Find your track
                  </Link>
                  <Link
                    href="/mentors"
                    className="inline-flex items-center justify-center rounded-[10px] border border-borderDefault bg-surface px-5 py-2.5 text-sm font-medium text-textPrimary transition-colors hover:bg-surfaceElevated"
                  >
                    Meet the mentors
                  </Link>
                </div>
              </div>

              <div className="space-y-4 lg:col-span-7">
                {pillars.map((item) => (
                  <div
                    key={item.num}
                    className="flex gap-5 rounded-2xl border border-borderDefault bg-surface p-6"
                  >
                    <span className="font-mono text-sm font-bold text-accent">
                      {item.num}
                    </span>
                    <div>
                      <h2 className="font-display text-lg font-bold text-textPrimary">
                        {item.title}
                      </h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-textSecondary">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <section className="py-16 md:py-24" id="testimonials">
          <Container className="max-w-[1180px]">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <Chip className="mb-4">Community</Chip>
              <h2 className="font-display text-3xl font-bold tracking-tight text-textPrimary sm:text-4xl">
                Problem by problem, we get better.
              </h2>
              <p className="mt-3 text-base text-textSecondary">
                Notes from students and competitors who train with the forum.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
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
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-borderDefault pt-4">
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
      </main>
      <Footer />
    </>
  );
}
