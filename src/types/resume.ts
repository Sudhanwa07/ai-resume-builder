export interface ResumeSection {
  title: string;
  content: string;
}

export interface ContactInfo {
  phone?: string;
  email?: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
  city?: string;
  state?: string;
  location?: string;
  website?: string;
}

export interface SkillCategories {
  technical: string[];
  soft: string[];
}

export interface OptimizedResume {
  name: string;
  contactInfo: ContactInfo;
  summary: string;
  experience: string;
  education: string;
  skills: string;
  skillCategories: SkillCategories;
  projects?: string;
  certifications?: string;
  achievements?: string;
  languages?: string;
  awards?: string;
  extractedKeywords: string[];
}
