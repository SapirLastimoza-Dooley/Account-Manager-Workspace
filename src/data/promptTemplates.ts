import type { PromptTemplate } from "../features/prompts/types";

export const promptTemplates: PromptTemplate[] = [
  {
    id: "prompt-outreach",
    title: "Personalized outreach",
    description: "Draft a warm first message using a candidate profile and role notes.",
    prompt:
      "Write a concise recruiting outreach message for [candidate name]. Mention their experience with [skills] and connect it to [role]. Keep it human and under 120 words."
  },
  {
    id: "prompt-screen",
    title: "Screen prep",
    description: "Turn a resume into questions for a recruiter screen.",
    prompt:
      "Create 6 recruiter screen questions for this candidate based on the resume notes below. Include motivation, role fit, compensation, logistics, and one technical depth check."
  },
  {
    id: "prompt-follow-up",
    title: "Follow-up note",
    description: "Make a polite candidate or hiring manager follow-up.",
    prompt:
      "Draft a friendly follow-up email about [topic]. The tone should be clear, respectful, and action-oriented. Include one specific next step."
  }
];
