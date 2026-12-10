export interface SocialLink {
  label: string;
  href: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Experience {
  company: string;
  role: string;
  duration: string;
  location: string;
  bullets: string[];
}

export interface Project {
  title: string;
  context: string;
  role?: string;
  technologies: string[];
  description: string;
  bullets: string[];
}

export interface Education {
  institution: string;
  degree: string;
  duration: string;
  result: string;
  details?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
}
