export type SubjectIconId =
  | "test-prep"
  | "math"
  | "science"
  | "social"
  | "speaking"
  | "homework";

export const highlights = [
  "Customized study strategies",
  "One-on-one guidance",
  "Progress reports for parents",
  "Step-by-step problem solving",
];

export const subjectsList = [
  {
    category: "Test Prep",
    items: ["SAT", "ACT", "AP exams"],
  },
  {
    category: "Math",
    items: [
      "Pre-Calculus",
      "Calculus 1, 2 & 3",
      "Linear Algebra",
      "Algebra 1 & 2",
      "Geometry",
    ],
  },
  {
    category: "Science",
    items: ["Physics", "Chemistry", "Biology"],
  },
  {
    category: "Social Sciences",
    items: ["Economics", "Political Science", "Government"],
  },
  {
    category: "More",
    items: [
      "Public Speaking & Speech Prep",
      "Homework Help & Study Skills",
      "Computer Science fundamentals",
    ],
  },
];

export const subjectIcons: {
  id: SubjectIconId;
  label: string;
  sub: string;
  color: string;
}[] = [
  {
    id: "test-prep",
    label: "Test Prep",
    sub: "SAT · ACT · AP",
    color: "bg-brand-orange",
  },
  {
    id: "math",
    label: "Math",
    sub: "Calc · Algebra · Linear",
    color: "bg-brand-burgundy",
  },
  {
    id: "science",
    label: "Science",
    sub: "Physics · Chem · Bio",
    color: "bg-brand-orange",
  },
  {
    id: "social",
    label: "Social Sciences",
    sub: "Econ · Gov · Poli Sci",
    color: "bg-brand-burgundy",
  },
  {
    id: "speaking",
    label: "Public Speaking",
    sub: "Speech & presentation",
    color: "bg-brand-orange",
  },
  {
    id: "homework",
    label: "Study Skills",
    sub: "Homework & habits",
    color: "bg-brand-burgundy",
  },
];
