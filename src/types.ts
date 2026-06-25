export interface Education {
  year: string;
  degree: string;
  institution: string;
  score: string;
}

export interface Experience {
  role: string;
  company: string;
  duration: string;
  bullets: string[];
}

export interface Project {
  title: string;
  category: string;
  year: string;
  tagline: string;
  bullets: string[];
  tech: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  idNumber: string;
  color: string;
  skills: string[];
}

export interface Leadership {
  role: string;
  organization: string;
  bullets: string[];
}
