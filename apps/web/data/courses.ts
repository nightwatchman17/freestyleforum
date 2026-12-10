export type CourseModule = {
  name: string;
  title: string;
  topics: string;
};

export type Course = {
  id: string;
  title: string;
  badge: string;
  discount: string;
  level: string;
  description: string;
  modules: CourseModule[];
  meta: string;
  priceNow: string;
  priceWas: string;
  accentColor: "blue" | "green";
};

export const courses: Course[] = [
  {
    id: "code-camp",
    title: "Code Camp 1.0",
    badge: "Available course",
    discount: "50% OFF",
    level: "Beginner friendly · C++ · Data Structures",
    description:
      "A beginner-friendly course to learn C++, problem solving, and core data structures from the ground up.",
    modules: [
      {
        name: "Module 1",
        title: "C++ Foundations",
        topics: "Syntax, input/output, variables, conditionals, loops",
      },
      {
        name: "Module 2",
        title: "Programming Essentials",
        topics: "Functions, arrays, strings, complexity basics",
      },
      {
        name: "Module 3",
        title: "Problem-Solving Techniques",
        topics: "Brute force, recursion, sorting, binary search",
      },
      {
        name: "Module 4",
        title: "Data Structures & STL",
        topics: "Stacks, queues, linked lists, vectors, sets, maps",
      },
    ],
    meta: "Weekly live classes · Practice problems · Mentor feedback",
    priceNow: "৳1,499",
    priceWas: "৳3,000",
    accentColor: "blue",
  },
  {
    id: "math-olympiad",
    title: "Math Olympiad BaseCamp",
    badge: "Available course",
    discount: "60% OFF",
    level: "Beginner to intermediate · Olympiad preparation",
    description:
      "A structured course for math olympiad preparation, focused on core topics, problem-solving, and clear proof writing.",
    modules: [
      {
        name: "Module 1",
        title: "Number Theory",
        topics: "Divisibility, primes, modular arithmetic, Diophantine basics",
      },
      {
        name: "Module 2",
        title: "Algebra",
        topics: "Equations, inequalities, functional ideas, manipulation",
      },
      {
        name: "Module 3",
        title: "Combinatorics",
        topics:
          "Counting, permutations & combinations, pigeonhole, invariants",
      },
      {
        name: "Module 4",
        title: "Geometry & Proofs",
        topics: "Triangles, circles, angle chasing, proof writing",
      },
    ],
    meta: "Weekly topic classes · Olympiad problem sets · Solution review",
    priceNow: "৳999",
    priceWas: "৳2,500",
    accentColor: "green",
  },
];
