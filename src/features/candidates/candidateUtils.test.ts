import { describe, expect, it } from "vitest";
import { filterCandidates, getPipelineSummary } from "./candidateUtils";
import type { Candidate } from "./types";

const candidates: Candidate[] = [
  {
    id: "1",
    name: "Maya Chen",
    role: "Frontend Engineer",
    company: "Northstar",
    status: "Screening",
    nextStep: "Schedule call",
    skills: ["React", "TypeScript"]
  },
  {
    id: "2",
    name: "Andre Lewis",
    role: "Engineering Manager",
    company: "Cloud Harbor",
    status: "Interviewing",
    nextStep: "Panel feedback",
    skills: ["Kubernetes", "Leadership"]
  }
];

describe("candidate utilities", () => {
  it("filters candidates by skill, company, or role", () => {
    expect(filterCandidates(candidates, "react")).toHaveLength(1);
    expect(filterCandidates(candidates, "cloud")).toHaveLength(1);
    expect(filterCandidates(candidates, "manager")[0]?.name).toBe("Andre Lewis");
  });

  it("returns every candidate for a blank query", () => {
    expect(filterCandidates(candidates, "   ")).toEqual(candidates);
  });

  it("summarizes the pipeline in a stable status order", () => {
    expect(getPipelineSummary(candidates)).toEqual([
      { status: "Sourced", count: 0 },
      { status: "Screening", count: 1 },
      { status: "Interviewing", count: 1 },
      { status: "Offer", count: 0 },
      { status: "Follow-up", count: 0 }
    ]);
  });
});
