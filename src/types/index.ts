export interface Mentor {
  id: string;
  name: string;
  photoUrl: string;
  bio: string;
  skills: string[];
  interests: string[];
  availability: string;
  title: string;
  company?: string;
  mentoringAreas: string[];
  email?: string;
}

export type ResourceCategory =
  | 'career growth'
  | 'leadership'
  | 'networking'
  | 'scholarships'
  | 'community support';

export interface Resource {
  id: string;
  title: string;
  description: string;
  category: ResourceCategory;
  url: string;
  tag?: string;
}

export type InternshipType = 'Remote' | 'Hybrid' | 'On-site';

export interface Internship {
  id: string;
  title: string;
  company: string;
  location: string;
  type: InternshipType;
  description: string;
  applyUrl: string;
  tags: string[];
}

export interface TrainingOpportunity {
  id: string;
  programName: string;
  city: string;
  venue?: string;
  date: string;
  description: string;
  signupUrl: string;
}
