export type MathEssayBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "formula"; lines: string[] }
  | { type: "ul"; items: string[] }
  | { type: "code"; code: string }
  | { type: "callout"; title: string; text: string }
  | { type: "quote"; text: string; author: string };

export type MathEssay = {
  id: string;
  tocTitle: string;
  tag: string;
  readTime: string;
  title: string;
  dek: string;
  author: string;
  reviewer: string;
  updated: string;
  blocks: MathEssayBlock[];
};

export const mathEssays: MathEssay[] = [
  {
    id: "collatz",
    tocTitle: "The Collatz conjecture",
    tag: "Number theory",
    readTime: "7 min read",
    title: "The Collatz Conjecture: a two-line rule with no proof",
    dek: "Halve even numbers. Triple and add one to odd numbers. The rule fits in a sentence; a proof has eluded mathematics since 1937.",
    author: "Freestyle Forum Editorial",
    reviewer: "Reviewed by Dr. Elena Voss",
    updated: "Updated 1 December 2026",
    blocks: [
      {
        type: "p",
        text: "Pick any positive whole number. If it is even, divide it by two. If it is odd, multiply it by three and add one. Then repeat. The Collatz conjecture says that no matter where you start, you will eventually land on 1 — and then cycle forever through 4, 2, 1.",
      },
      {
        type: "p",
        text: "That is the whole statement. It is easy enough to explain to a child, and it has resisted every serious attempt at a proof for nearly ninety years.",
      },
      {
        type: "formula",
        lines: ["n → n / 2   if n is even", "n → 3n + 1   if n is odd"],
      },
      {
        type: "p",
        text: "Start with 27 and the sequence wanders unexpectedly: it climbs to 9,232 before finally collapsing to 1 after 111 steps. Small inputs do not guarantee short journeys. Start with 97 and the numbers jump around again. Start with a million and you still — as far as anyone has ever checked — end at 1.",
      },
      { type: "h3", text: "Why is it so hard?" },
      {
        type: "p",
        text: "Most hard problems in mathematics have a structure you can grab hold of: a symmetry, an invariant, a quantity that always moves in one direction. Collatz offers almost nothing of the sort. The even step shrinks the number; the odd step grows it. The two operations fight each other, and the outcome depends on the exact pattern of parities along the way, which in turn depends on the number itself.",
      },
      {
        type: "p",
        text: "Mathematicians describe the process as a discrete dynamical system, and the honesty of the situation is that we cannot yet control its long-term behaviour. Paul Erdős reportedly said that “mathematics is not yet ready for such problems.”",
      },
      { type: "h3", text: "What do we actually know?" },
      {
        type: "ul",
        items: [
          "The conjecture has been verified computationally for every starting value up to roughly 2.95 × 10²⁰.",
          "Almost every number is known to have a finite stopping time — a result going back to Riho Terras in 1976.",
          "In 2019, Terence Tao proved that almost all Collatz orbits attain almost bounded values, a deep result that still stops short of the full conjecture.",
          "The only cycle ever found is 1 → 4 → 2 → 1. Any other cycle would have to be extraordinarily long.",
        ],
      },
      { type: "h3", text: "The programmer's version" },
      {
        type: "code",
        code: `def collatz(n):\n    steps = 0\n    while n != 1:\n        n = n // 2 if n % 2 == 0 else 3 * n + 1\n        steps += 1\n    return steps`,
      },
      {
        type: "callout",
        title: "Why it matters to programmers",
        text: "Termination is one of the first properties we are asked to argue about, and Collatz is a reminder that “it stops for every input I tried” is not the same as “it always stops.” The same instinct — distinguish evidence from proof — is what keeps production systems honest.",
      },
      {
        type: "quote",
        text: "A problem can be elementary to state and still sit beyond the reach of current mathematics. Collatz is the friendliest example we have.",
        author: "— Dr. Elena Voss, discrete maths mentor",
      },
    ],
  },
  {
    id: "goldbach",
    tocTitle: "Goldbach's conjecture",
    tag: "Number theory",
    readTime: "6 min read",
    title: "Goldbach's Conjecture: the oldest promise about even numbers",
    dek: "Every even number after two is the sum of two primes. We have checked unimaginably far — and still cannot say why.",
    author: "Freestyle Forum Editorial",
    reviewer: "Reviewed by Dr. Elena Voss",
    updated: "Updated 18 November 2026",
    blocks: [
      {
        type: "p",
        text: "In 1742, Christian Goldbach wrote to Leonhard Euler with an observation about whole numbers. Every even number greater than two, he suggested, can be written as the sum of two primes. Four is 2 + 2. Ten is 3 + 7. Twenty-eight is 5 + 23 (or 11 + 17). The pattern holds every time we look.",
      },
      {
        type: "formula",
        lines: ["2n = p + q   for primes p, q   (n > 1)"],
      },
      {
        type: "p",
        text: "Euler called it a completely certain theorem, even though he could not prove it. Nearly three centuries later, the statement remains open — verified for every even integer up to 4 × 10¹⁸, and still without a general proof.",
      },
      {
        type: "callout",
        title: "The weak version is solved",
        text: "In 2013, Harald Helfgott proved Goldbach's weak conjecture: every odd integer greater than 5 is the sum of three primes. The binary even-number version, however, remains one of number theory's hardest prizes.",
      },
    ],
  },
  {
    id: "p-vs-np",
    tocTitle: "P vs NP",
    tag: "Complexity",
    readTime: "8 min read",
    title: "P vs NP: the question that decides what computers can do",
    dek: "Checking an answer is easy; finding one may not be. A million-dollar question sits underneath every hard problem you will meet.",
    author: "Freestyle Forum Editorial",
    reviewer: "Reviewed by Dr. Ayaan Rahman",
    updated: "Updated 4 November 2026",
    blocks: [
      {
        type: "p",
        text: "Some problems are easy to solve. Sorting a list, searching a sorted array, finding the shortest path in a graph with non-negative weights — these have algorithms whose running time grows politely with the size of the input. Computer scientists group them into a class called P, for polynomial time.",
      },
      {
        type: "p",
        text: "Other problems are easy to check. Give me a proposed route through fifty cities and I can verify its total length quickly. Give me a filled-in Sudoku grid and I can check the rules in seconds. But finding that route or that solution can feel hopeless. This is the class NP: problems where a proposed answer, called a certificate, can be verified in polynomial time.",
      },
      {
        type: "formula",
        lines: ["P = NP ?"],
      },
      { type: "h3", text: "What NP-completeness means" },
      {
        type: "p",
        text: "In 1971, Stephen Cook and (independently) Leonid Levin showed that a single problem — Boolean satisfiability, or SAT — is at least as hard as every other problem in NP. If you could solve SAT efficiently, you could solve them all. Problems with this property are called NP-complete.",
      },
      {
        type: "p",
        text: "Since then, thousands of practical problems have been shown to be NP-complete: scheduling, packing, graph colouring, the travelling salesman decision problem, and the general Sudoku puzzle.",
      },
      { type: "h3", text: "What if P = NP?" },
      {
        type: "p",
        text: "If someone proved P = NP with a practical algorithm, optimisation, logistics and automated theorem proving would be transformed — and much of modern public-key cryptography would collapse. Most researchers believe P ≠ NP, though a proof remains elusive.",
      },
    ],
  },
  {
    id: "riemann",
    tocTitle: "The Riemann hypothesis",
    tag: "Analytic number theory",
    readTime: "9 min read",
    title: "The Riemann Hypothesis: the hidden music of the primes",
    dek: "Prime numbers look random up close, yet their global distribution obeys a deep symmetry encoded in the zeros of a single function.",
    author: "Freestyle Forum Editorial",
    reviewer: "Reviewed by Dr. Elena Voss",
    updated: "Updated 20 October 2026",
    blocks: [
      {
        type: "p",
        text: "Primes thin out as numbers get larger, but they never stop. In 1859, Bernhard Riemann showed that the error between the true count of primes and the smooth logarithmic approximation is controlled by the complex zeros of the Riemann zeta function.",
      },
      {
        type: "formula",
        lines: ["ζ(s) = Σ (1 / nˢ)   for n = 1, 2, 3, ..."],
      },
      {
        type: "p",
        text: "The Riemann Hypothesis states that every non-trivial zero of ζ(s) has real part equal to 1/2 — lying squarely on the critical line. Over 10¹³ zeros have been computed and every single one sits on that line.",
      },
      {
        type: "callout",
        title: "Why competitive programmers care",
        text: "Many fast primality tests and number-theoretic bounds (such as Miller-Rabin's deterministic threshold) become significantly sharper under the Generalised Riemann Hypothesis.",
      },
    ],
  },
];
