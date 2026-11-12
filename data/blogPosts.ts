export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  authorTitle?: string;
  authorLinkedin?: string;
  image: string;
  category: string;
  tags: string[];
  faqs?: Array<{ question: string; answer: string }>;
  seoTitle?: string;
  metaDescription?: string;
  relatedLinks?: Array<{ label: string; href: string }>;
}

