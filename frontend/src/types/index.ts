export interface TitledItem {
  title: string;
  description: string;
}
export interface Faq {
  question: string;
  answer: string;
}

export interface ServiceCard {
  slug: string;
  title: string;
  icon: string;
  tagline: string;
  summary: string;
  image: string | null;
  order: number;
}

export interface ServiceDetail extends ServiceCard {
  overview: string;
  features: TitledItem[];
  benefits: TitledItem[];
  technologies: string[];
  process: TitledItem[];
  faqs: Faq[];
  projects: ProjectCard[];
}

export interface ProjectCard {
  slug: string;
  title: string;
  client: string | null;
  industry: string;
  category: string;
  summary: string;
  technologies: string[];
  coverImage: string;
  year: number | null;
  isFeatured: boolean;
}

export interface ProjectDetail extends ProjectCard {
  description: string;
  challenge: string | null;
  solution: string | null;
  outcome: string | null;
  services: string[];
  gallery: string[];
  liveUrl: string | null;
  related: ProjectCard[];
}

export interface BlogCard {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string | null;
  category: string;
  tags: string[];
  authorName: string;
  readMinutes: number;
  publishedAt: string;
}

export interface BlogDetail extends BlogCard {
  content: string;
  updatedAt: string;
  related: BlogCard[];
}

export type EmploymentType = 'FULL_TIME' | 'PART_TIME' | 'CONTRACT' | 'INTERNSHIP';
export type WorkMode = 'ONSITE' | 'HYBRID' | 'REMOTE';

export interface JobCard {
  slug: string;
  title: string;
  department: string;
  location: string;
  workMode: WorkMode;
  employmentType: EmploymentType;
  experience: string;
  summary: string;
  deadline: string | null;
  createdAt: string;
}

export interface JobDetail extends JobCard {
  description: string;
  responsibilities: string[];
  skills: string[];
  qualifications: string[];
  salaryRange: string | null;
}

export interface Testimonial {
  id: string;
  clientName: string;
  designation: string;
  company: string;
  feedback: string;
  avatar: string | null;
  rating: number | null;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string | null;
  photo: string | null;
  linkedinUrl: string | null;
}

export interface CompanySettings {
  legalName: string;
  tagline: string | null;
  email: string | null;
  careersEmail: string | null;
  phone: string | null;
  whatsapp: string | null;
  address: string | null;
  businessHours: string | null;
  mapQuery: string | null;
  mapUrl: string | null;
  foundedYear: number | null;
}

export type SocialKey = 'linkedin' | 'instagram' | 'facebook' | 'x' | 'github' | 'youtube';

export interface Highlight {
  value: number;
  suffix: string;
  label: string;
}

export interface SiteSettings {
  company: CompanySettings;
  socials: Record<SocialKey, string | null>;
  highlights: Highlight[];
  about: { intro: string | null; story: string | null; mission: string | null; vision: string | null };
}

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export type Role = 'SUPER_ADMIN' | 'ADMIN' | 'EDITOR' | 'HR';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: Role;
}
