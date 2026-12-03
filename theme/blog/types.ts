export interface Category {
  id: number;
  name: string;
  picture: string;
  describe?: string;
  status?: boolean;
  slug?: string;
}

export interface Tag {
  id: number;
  name: string;
  slug?: string;
}

export interface ArticleSummary {
  id: number;
  title: string;
  description: string;
  date: string;
  datePublished: string;
  dateModified: string;
  views: number;
  chosen: boolean;
  category: Category;
  author: string;
  tags: Tag[];
  images: string[];
  url: string;
}

export interface Heading {
  level: number;
  text: string;
  id: string;
}

export interface ArticleDetail extends ArticleSummary {
  headings: Heading[];
  previous: { id: number; title: string; url: string } | null;
  next: { id: number; title: string; url: string } | null;
}

export interface SiteConfig {
  title: string;
  url: string;
  seo: { title?: string; description?: string; keywords?: string };
  beian: string;
  ad: { img?: string; h4?: string; p?: string } | null;
  categories: Category[];
  tags: Tag[];
  friends: { id: number; title: string; url: string }[];
  totalArticles: number;
  updatedAt: string;
}
