import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/layout/Container";
import { Chip } from "@/components/common/Chip";
import { EnrollForm } from "@/components/join/EnrollForm";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Enroll",
  description:
    "Enroll in Code Camp 1.0 or Math Olympiad BaseCamp at Freestyle Forum.",
};

const points = [
  "Simple enrollment by email",
  "Beginner-friendly guidance and clear module plan",
  "Mentor support from an experienced contestant",
];

export default function JoinPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="py-16 md:py-24">
        <Container className="max-w-[1180px]">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Chip className="mb-4">Enrollment</Chip>
              <h1 className="font-display text-3xl font-bold tracking-tight text-textPrimary sm:text-5xl">
                Enroll in a course.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-textSecondary">
                Tell us which course you want to join. We&apos;ll reply with the
                schedule, enrollment details, and the right starting plan for
                your level.
              </p>

              <ul className="mt-7 space-y-3">
                {points.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-3 text-sm text-textSecondary"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-accent/40 text-[11px] font-bold text-accent">
                      ✓
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex items-center gap-4 rounded-2xl border border-borderDefault bg-surface p-4">
                <Image
                  src="/assets/logo-emblem.png"
                  alt=""
                  width={44}
                  height={39}
                  className="h-9 w-auto"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-textMuted">
                    Prefer email?
                  </p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-sm font-medium text-accent underline underline-offset-4"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-borderDefault bg-surface p-7 shadow-sm sm:p-8 lg:col-span-7">
              <Suspense
                fallback={
                  <div className="py-12 text-center text-sm text-textMuted">
                    Loading enrollment form...
                  </div>
                }
              >
                <EnrollForm />
              </Suspense>
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
