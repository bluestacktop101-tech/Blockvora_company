export type FeatureItem = {
  title: string;
  description: string;
};

export type MetricItem = {
  value: string;
  label: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type GalleryItem = {
  title: string;
  caption: string;
  accent?: "primary" | "cyan" | "violet";
};

export type Solution = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  overview: string;
  problem: string;
  challenges: string[];
  solution: string;
  capabilities: FeatureItem[];
  technologies: string[];
  process: string[];
  benefits: string[];
  outcomes: MetricItem[];
  faqs: FaqItem[];
  relatedCaseStudies: string[];
  relatedSolutions: string[];
};

export type Industry = {
  slug: string;
  title: string;
  summary: string;
  overview: string;
  problem: string;
  challenges: string[];
  solution: string;
  capabilities: FeatureItem[];
  useCases: string[];
  technologies: string[];
  process: string[];
  benefits: string[];
  compliance: string[];
  faqs: FaqItem[];
  relatedSolutions: string[];
};

export type Service = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  offerings: FeatureItem[];
  process: string[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  industry: string;
  client: string;
  summary: string;
  overview: string;
  challenge: string;
  approach: string[];
  architecture: FeatureItem[];
  stack: string[];
  keyFeatures: FeatureItem[];
  results: MetricItem[];
  gallery: GalleryItem[];
  faqs: FaqItem[];
  relatedSolutions: string[];
  relatedCaseStudies: string[];
};

export type BlogLink = {
  label: string;
  to: string;
};

export type BlogTable = {
  caption: string;
  headers: string[];
  rows: string[][];
  align?: Array<"left" | "right">;
};

export type BlogSection = {
  heading: string;
  body: string;
  paragraphs?: string[];
  table?: BlogTable;
  /** Paragraphs that follow a table. */
  after?: string[];
  links?: BlogLink[];
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  image?: { src: string; alt: string };
  sections: BlogSection[];
  relatedPosts: string[];
  links?: BlogLink[];
};

/** Coarse hiring-board filters (like All / Engineering / Product …). */
export type JobDepartment = "Engineering" | "Product" | "Design" | "Data" | "Operations" | "Trust";

export type JobPosting = {
  slug: string;
  title: string;
  /** Shown in filters and on cards (e.g. Engineering). */
  department: JobDepartment;
  /** Internal team / squad name on the detail page. */
  team: string;
  location: string;
  type: string;
  /** Optional badge under location (e.g. "Senior hire"). */
  stage?: string;
  summary: string;
  about: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
  benefits: string[];
  /** Optional tools / stack called out on the JD. */
  techStack?: string[];
  /** Optional "What success looks like" bullets. */
  successLooksLike?: string[];
  /** Optional hiring process steps. */
  hiringProcess?: string[];
  /** Optional apply checklist shown on the JD. */
  howToApply?: string[];
  /** Optional source Notion JD URL. */
  sourceUrl?: string;
  /** When false, hidden from /careers and detail routes. Default true. */
  open?: boolean;
  /** Sort order on listing (lower first). Default 100. */
  order?: number;
};

export type TechCategory = {
  title: string;
  description: string;
  items: string[];
};
