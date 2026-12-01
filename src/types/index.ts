export type SectionId =
  | "hero"
  | "about"
  | "skills"
  | "experience"
  | "projects"
  | "education"
  | "contact";

export type QualityLevel = "auto" | "high" | "medium" | "low" | "fallback";

export interface SkillItem {
  name: string;
  category: string;
  description: string;
}

export interface SkillOrbit {
  id: string;
  orbitNumber: string;
  title: string;
  radius: number;
  speed: number;
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  missionNumber: string;
  company: string;
  role: string;
  duration: string;
  location: string;
  status: "ACTIVE" | "COMPLETED";
  responsibilities: string[];
  technologies: string[];
}

export interface ProjectItem {
  slug: string;
  code: string;
  title: string;
  category: string;
  description: string;
  context: string;
  contributions: string[];
  features: string[];
  stack: string[];
  liveUrl?: string;
  accentColor: string;
}
