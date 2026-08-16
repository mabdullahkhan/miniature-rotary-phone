export type Project = {
  title: string;
  category: string;
  description: string;
  status: string;
  image: string;
  technologies: string[];
  impact: string;
  publication: string;
  link: string;
  slug: string;
};

export type Publication = {
  title: string;
  authors: string;
  year: string;
  venue: string;
  doi: string;
  abstract: string;
  keywords: string[];
  pdf: string;
  external: string;
  domain: string;
};

export type Product = {
  name: string;
  eyebrow: string;
  description: string;
  status: string;
  image: string;
  slug: string;
  features: string[];
};
