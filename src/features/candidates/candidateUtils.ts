import type { Candidate, CandidateStatus } from "./types";

const statusOrder: CandidateStatus[] = [
  "Sourced",
  "Screening",
  "Interviewing",
  "Offer",
  "Follow-up"
];

export function filterCandidates(candidates: Candidate[], query: string): Candidate[] {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return candidates;
  }

  return candidates.filter((candidate) => {
    const searchableText = [
      candidate.name,
      candidate.role,
      candidate.company,
      candidate.status,
      candidate.nextStep,
      ...candidate.skills
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

export function getPipelineSummary(candidates: Candidate[]) {
  return statusOrder.map((status) => ({
    status,
    count: candidates.filter((candidate) => candidate.status === status).length
  }));
}
