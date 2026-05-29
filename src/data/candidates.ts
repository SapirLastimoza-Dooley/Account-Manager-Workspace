import type { Candidate } from "../features/candidates/types";

export const candidates: Candidate[] = [
  {
    id: "cand-001",
    name: "Maya Chen",
    role: "Senior Frontend Engineer",
    company: "Northstar Analytics",
    status: "Screening",
    nextStep: "Send prep notes before Thursday call",
    skills: ["React", "TypeScript", "Design systems"]
  },
  {
    id: "cand-002",
    name: "Andre Lewis",
    role: "Platform Engineering Manager",
    company: "Cloud Harbor",
    status: "Interviewing",
    nextStep: "Collect panel feedback",
    skills: ["Kubernetes", "Team leadership", "Reliability"]
  },
  {
    id: "cand-003",
    name: "Priya Raman",
    role: "Staff Data Engineer",
    company: "Finch Labs",
    status: "Follow-up",
    nextStep: "Nudge hiring manager on comp range",
    skills: ["Spark", "Python", "Data platforms"]
  }
];
