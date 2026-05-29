export type CandidateStatus = "Sourced" | "Screening" | "Interviewing" | "Offer" | "Follow-up";

export type Candidate = {
  id: string;
  name: string;
  role: string;
  company: string;
  status: CandidateStatus;
  nextStep: string;
  skills: string[];
};
