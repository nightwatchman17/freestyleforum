export type Pillar = {
  num: string;
  title: string;
  desc: string;
};

export type Testimonial = {
  initials: string;
  name: string;
  role: string;
  quote: string;
  color: string;
};

export const pillars: Pillar[] = [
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

export const testimonials: Testimonial[] = [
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
