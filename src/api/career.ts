export interface ScreeningQuestion {
  id: string;
  question: string;
  type: "text" | "select" | "radio" | "number";
  options?: string[];
  placeholder?: string;
  required?: boolean;
  idealAnswer?: string;
}

export interface JobOpening {
  id: string;
  slug: string;
  title: string;
  company: string;
  department: string;
  category: string[];
  location: string;
  type: string;
  experience: string;
  salary: string;
  openings: string;
  deadline?: string;
  aboutRole: string;
  whatYouWillDo: string[];
  whatWeAreLookingFor: string[];
  goodToHave: string[];
  whatWeOffer: string[];
  howToApply: string;
  screeningQuestions: ScreeningQuestion[];
}

export const jobs: JobOpening[] = [];

export function getJobBySlug(slug: string): JobOpening | undefined {
  return jobs.find((j) => j.slug === slug);
}

export function getAllJobSlugs(): string[] {
  return jobs.map((j) => j.slug);
}
