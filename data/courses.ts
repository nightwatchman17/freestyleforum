export type CourseDifficulty = "Beginner" | "Intermediate" | "Advanced";

export type Course = {
  id: string;
  title: string;
  description: string;
  instructor: string;
  difficulty: CourseDifficulty;
  duration: string;
  lessons: number;
};

/** Curated course catalog for freestyleforum */
export const courses: Course[] = [
  {
    id: "1",
    title: "Algorithms Masterclass",
    description:
      "Comprehensive coverage of essential algorithms from sorting to graph theory with practical implementations.",
    instructor: "Prof. Michael Chen",
    difficulty: "Advanced",
    duration: "8 weeks",
    lessons: 45,
  },
  {
    id: "2",
    title: "Data Structures Deep Dive",
    description:
      "Master arrays, linked lists, trees, graphs and hash tables with visualizations and real-world applications.",
    instructor: "Sarah Thompson",
    difficulty: "Intermediate",
    duration: "6 weeks",
    lessons: 38,
  },
  {
    id: "3",
    title: "Competitive Programming Bootcamp",
    description:
      "Intensive training for contests with weekly problems, strategy sessions, and mock competitions.",
    instructor: "John Baptiste",
    difficulty: "Advanced",
    duration: "12 weeks",
    lessons: 60,
  },
  {
    id: "4",
    title: "JavaScript Fundamentals",
    description:
      "From basics to advanced concepts - master JavaScript for web development and beyond.",
    instructor: "Emily Rodriguez",
    difficulty: "Beginner",
    duration: "4 weeks",
    lessons: 28,
  },
];
