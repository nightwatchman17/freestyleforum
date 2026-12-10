import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/layout/Container";
import { Chip } from "@/components/common/Chip";
import { mathEssays } from "@/data/mathNotes";

export const metadata: Metadata = {
  title: "Math notes",
  description:
    "Four open questions that shape how we think about computation: Collatz, Goldbach, P vs NP, and the Riemann Hypothesis.",
};

export default function MathNotesPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="py-16 md:py-24">
        <Container className="max-w-[1180px]">
          <div className="mb-14 max-w-3xl">
            <Chip className="mb-4">Math notes · Free</Chip>
            <h1 className="font-display text-3xl font-bold tracking-tight text-textPrimary sm:text-5xl">
              Conjectures, <span className="grad-text">plainly explained.</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-textSecondary sm:text-lg">
              Four open questions that shape how we think about computation —
              written for problem solvers who want the <em>why</em>, not just
              the theorem. No sign-up, no paywall.
            </p>
            <div className="mt-6 flex flex-wrap gap-6 text-xs font-medium text-textMuted sm:text-sm">
              <span>4 essays</span>
              <span>•</span>
              <span>About 30 minutes total</span>
              <span>•</span>
              <span>Reviewed by our mentors</span>
            </div>
          </div>

          <div className="grid gap-12 lg:grid-cols-12">
            <aside
              className="lg:col-span-3"
              aria-label="On this page"
            >
              <div className="sticky top-24 rounded-2xl border border-borderDefault bg-surface p-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-textMuted">
                  On this page
                </p>
                <nav>
                  <ul className="space-y-2.5 text-sm">
                    {mathEssays.map((essay) => (
                      <li key={essay.id}>
                        <a
                          href={`#${essay.id}`}
                          className="block text-textSecondary transition-colors hover:text-accent"
                        >
                          {essay.tocTitle}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
                <Link
                  href="/"
                  className="mt-5 inline-block border-t border-borderDefault pt-4 text-xs font-medium text-textMuted transition-colors hover:text-textPrimary"
                >
                  ← Back to the homepage
                </Link>
              </div>
            </aside>

            <div className="space-y-16 lg:col-span-9">
              {mathEssays.map((essay) => (
                <article
                  key={essay.id}
                  id={essay.id}
                  className="scroll-mt-24 rounded-2xl border border-borderDefault bg-surface p-7 sm:p-10"
                >
                  <div className="mb-4 flex items-center gap-3 text-xs font-medium text-textMuted">
                    <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-accent">
                      {essay.tag}
                    </span>
                    <span>{essay.readTime}</span>
                  </div>

                  <h2 className="font-display text-2xl font-bold text-textPrimary sm:text-3xl">
                    {essay.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-textSecondary">
                    {essay.dek}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1 border-b border-borderDefault pb-5 text-xs text-textMuted">
                    <span>
                      By <strong className="text-textPrimary">{essay.author}</strong>
                    </span>
                    <span>{essay.reviewer}</span>
                    <span>{essay.updated}</span>
                  </div>

                  <div className="mt-6 space-y-5 text-sm leading-relaxed text-textSecondary sm:text-base">
                    {essay.blocks.map((block, idx) => {
                      switch (block.type) {
                        case "p":
                          return <p key={idx}>{block.text}</p>;
                        case "h3":
                          return (
                            <h3
                              key={idx}
                              className="pt-2 font-display text-xl font-bold text-textPrimary"
                            >
                              {block.text}
                            </h3>
                          );
                        case "formula":
                          return (
                            <div
                              key={idx}
                              className="rounded-xl border border-borderDefault bg-surfaceElevated px-5 py-4 font-mono text-sm text-accent"
                            >
                              {block.lines.map((line) => (
                                <div key={line}>{line}</div>
                              ))}
                            </div>
                          );
                        case "ul":
                          return (
                            <ul
                              key={idx}
                              className="list-disc space-y-2 pl-5 text-textSecondary"
                            >
                              {block.items.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          );
                        case "code":
                          return (
                            <pre
                              key={idx}
                              className="overflow-x-auto rounded-xl border border-gray-800 bg-[#0b1220] p-5 font-mono text-xs leading-relaxed text-slate-200 sm:text-sm"
                            >
                              <code>{block.code}</code>
                            </pre>
                          );
                        case "callout":
                          return (
                            <div
                              key={idx}
                              className="rounded-xl border border-accent/25 bg-accent/10 p-5"
                            >
                              <p className="mb-1 text-sm font-bold text-textPrimary">
                                {block.title}
                              </p>
                              <p className="text-sm text-textSecondary">
                                {block.text}
                              </p>
                            </div>
                          );
                        case "quote":
                          return (
                            <blockquote
                              key={idx}
                              className="border-l-2 border-accent pl-4 italic text-textSecondary"
                            >
                              <p>{block.text}</p>
                              <footer className="mt-2 text-xs font-medium not-italic text-textMuted">
                                {block.author}
                              </footer>
                            </blockquote>
                          );
                      }
                    })}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
