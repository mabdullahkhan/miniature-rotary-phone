import type { Product, Project, Publication } from "@/lib/types";

export const brand = {
  name: "NextGen Research Lab",
  positioning: "A Research-Driven Technology Venture",
  tagline: "Research. Engineer. Innovate. Impact.",
  mission: "To transform emerging scientific research and engineering innovation into practical technologies, scalable products, and ventures that create measurable real-world impact.",
  vision: "To build a globally recognized research-to-market technology ecosystem originating from Bangladesh and contributing to the next generation of healthcare, robotics, intelligent systems, sustainability, and emerging technologies.",
};

export const ecosystem = [
  ["01", "Research", "Scientific discovery, applied research, publications, datasets and intellectual property."],
  ["02", "Discovery", "Identify problems, hypotheses and technology opportunities worth pursuing."],
  ["03", "R&D", "Engineer hardware, software, AI, IoT, robotics, sensing and emerging technologies."],
  ["04", "Proof of Concept", "Translate research into demonstrable technical evidence."],
  ["05", "Prototype", "Build integrated prototypes and technology demonstrators."],
  ["06", "Validation", "Test, measure, iterate and validate performance in relevant contexts."],
  ["07", "Productization", "Package validated technology into usable and scalable products."],
  ["08", "Funding", "Use grants, competitions, bootstrapping and investment to accelerate development."],
  ["09", "Commercialization", "Create pathways for deployment, adoption and market development."],
  ["10", "Scale", "Expand technologies, products and ventures across markets and applications."],
  ["11", "Impact", "Create measurable scientific, human, environmental, industrial and economic value."],
] as const;

export const researchAreas = [
  "Artificial Intelligence", "Internet of Things", "Robotics", "Healthcare Technology",
  "Industrial Automation", "Embedded Systems", "Smart Systems", "Sustainable Technology",
  "Energy Systems", "Space Technology", "Autonomous Systems", "Emerging Technologies",
].map((name) => ({ name, label: "Example Research Area" }));

export const products: Product[] = [
  { name: "VITANEX", eyebrow: "Connected Health Technology", description: "[EXAMPLE — Replace with the final VITANEX description]", status: "[ADD REAL STATUS]", image: "/placeholders/product.svg", slug: "vitanex", features: ["[ADD FEATURE]", "[ADD FEATURE]", "[ADD FEATURE]"] },
  { name: "MOM", eyebrow: "Maternal Observation Monitor", description: "[EXAMPLE — Add final MOM description, images, specifications, research references and status]", status: "[ADD REAL STATUS]", image: "/placeholders/product.svg", slug: "mom", features: ["[ADD FEATURE]", "[ADD FEATURE]", "[ADD FEATURE]"] },
  { name: "BreastGuard", eyebrow: "[ADD PRODUCT CATEGORY]", description: "[EXAMPLE — Add product description]", status: "[ADD REAL STATUS]", image: "/placeholders/product.svg", slug: "breastguard", features: ["[ADD FEATURE]", "[ADD FEATURE]", "[ADD FEATURE]"] },
  { name: "CycleSense", eyebrow: "[ADD PRODUCT CATEGORY]", description: "[EXAMPLE — Add product description]", status: "[ADD REAL STATUS]", image: "/placeholders/product.svg", slug: "cyclesense", features: ["[ADD FEATURE]", "[ADD FEATURE]", "[ADD FEATURE]"] },
  { name: "ColdChain Technology", eyebrow: "[ADD PRODUCT CATEGORY]", description: "[EXAMPLE — Add product description]", status: "[ADD REAL STATUS]", image: "/placeholders/product.svg", slug: "coldchain-technology", features: ["[ADD FEATURE]", "[ADD FEATURE]", "[ADD FEATURE]"] },
];

export const projects: Project[] = [
  { title: "[EXAMPLE PROJECT]", category: "Healthcare", description: "[EXAMPLE — REPLACE WITH PROJECT INFORMATION]", status: "Research", image: "/placeholders/project.svg", technologies: ["[TECH]", "[TECH]"], impact: "[ADD IMPACT]", publication: "[ADD RELATED PUBLICATION]", link: "#", slug: "example-project-1" },
  { title: "[EXAMPLE PROJECT]", category: "IoT", description: "[EXAMPLE — REPLACE WITH PROJECT INFORMATION]", status: "Prototype", image: "/placeholders/project.svg", technologies: ["[TECH]", "[TECH]"], impact: "[ADD IMPACT]", publication: "[ADD RELATED PUBLICATION]", link: "#", slug: "example-project-2" },
  { title: "[EXAMPLE PROJECT]", category: "Robotics", description: "[EXAMPLE — REPLACE WITH PROJECT INFORMATION]", status: "Field Test", image: "/placeholders/project.svg", technologies: ["[TECH]", "[TECH]"], impact: "[ADD IMPACT]", publication: "[ADD RELATED PUBLICATION]", link: "#", slug: "example-project-3" },
  { title: "[EXAMPLE PROJECT]", category: "AI", description: "[EXAMPLE — REPLACE WITH PROJECT INFORMATION]", status: "PoC", image: "/placeholders/project.svg", technologies: ["[TECH]", "[TECH]"], impact: "[ADD IMPACT]", publication: "[ADD RELATED PUBLICATION]", link: "#", slug: "example-project-4" },
  { title: "[EXAMPLE PROJECT]", category: "Sustainability", description: "[EXAMPLE — REPLACE WITH PROJECT INFORMATION]", status: "MVP", image: "/placeholders/project.svg", technologies: ["[TECH]", "[TECH]"], impact: "[ADD IMPACT]", publication: "[ADD RELATED PUBLICATION]", link: "#", slug: "example-project-5" },
  { title: "[EXAMPLE PROJECT]", category: "Space", description: "[EXAMPLE — REPLACE WITH PROJECT INFORMATION]", status: "Research", image: "/placeholders/project.svg", technologies: ["[TECH]", "[TECH]"], impact: "[ADD IMPACT]", publication: "[ADD RELATED PUBLICATION]", link: "#", slug: "example-project-6" },
];

export const publications: Publication[] = [
  { title: "[EXAMPLE — ADD PUBLICATION TITLE]", authors: "[EXAMPLE — ADD AUTHORS]", year: "[YEAR]", venue: "[JOURNAL / CONFERENCE]", doi: "[EXAMPLE — ADD DOI]", abstract: "[ADD ABSTRACT]", keywords: ["[KEYWORD]", "[KEYWORD]"], pdf: "#", external: "#", domain: "[RESEARCH DOMAIN]" },
  { title: "[EXAMPLE — ADD PUBLICATION TITLE]", authors: "[EXAMPLE — ADD AUTHORS]", year: "[YEAR]", venue: "[JOURNAL / CONFERENCE]", doi: "[EXAMPLE — ADD DOI]", abstract: "[ADD ABSTRACT]", keywords: ["[KEYWORD]", "[KEYWORD]"], pdf: "#", external: "#", domain: "[RESEARCH DOMAIN]" },
  { title: "[EXAMPLE — ADD PUBLICATION TITLE]", authors: "[EXAMPLE — ADD AUTHORS]", year: "[YEAR]", venue: "[JOURNAL / CONFERENCE]", doi: "[EXAMPLE — ADD DOI]", abstract: "[ADD ABSTRACT]", keywords: ["[KEYWORD]", "[KEYWORD]"], pdf: "#", external: "#", domain: "[RESEARCH DOMAIN]" },
];

export const stats = [
  ["XX+", "Research Projects"], ["XX+", "Publications"], ["XX+", "Prototypes"],
  ["XX+", "Competitions / Awards"], ["XX+", "Collaborations"], ["XX+", "People Impacted"],
];

export const teamSections = [
  ["Founding Team", "[ADD TEAM MEMBER]"], ["Research Team", "[ADD TEAM MEMBER]"],
  ["Engineering Team", "[ADD TEAM MEMBER]"], ["Advisors", "[ADD TEAM MEMBER]"], ["Collaborators", "[ADD TEAM MEMBER]"],
];

export const collaborationTypes = ["Universities", "Research institutions", "Industry", "Startups", "Government organizations", "Investors", "NGOs", "International organizations"];
