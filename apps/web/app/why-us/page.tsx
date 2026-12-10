import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/layout/Container";
import { Chip } from "@/components/common/Chip";
import { pillars, testimonials } from "@/data/community";

export const metadata: Metadata = {
  title: "Why us",
  description:
    "Built for the joy of solving — not for a certificate. Learn how Freestyle Forum trains competitive programmers and olympiad students.",
};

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
