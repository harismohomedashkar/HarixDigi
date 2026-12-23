// All editable text lives here. Items marked "sample" are placeholders: replace before launch.
export const site = {
  name: "HarixDigi",
  tagline: "From Bold Ideas to Breakthrough Solutions",
  description: "Custom software development done right.",
  email: "mashkarharis@gmail.com", // TODO: your real email
  socials: [], // e.g. { label: "LinkedIn", href: "https://linkedin.com/company/..." }
};

export const services = {
  eyebrow: "Services",
  title: "Let’s build something great.",
  tiles: [
    { title: "Web & Mobile", image: "/images/web-mobile.svg", text: "Custom web and mobile applications designed around how your users actually work.", tags: ["Business", "Enterprise"] },
    { title: "Product Development", image: "/images/product.svg", text: "Focused MVPs and low-cost prototypes, so you can test an idea before you invest heavily.", tags: ["Startups", "Enterprise"] },
    { title: "Data Engineering", image: "/images/data.svg", text: "Pipelines and dashboards that turn large, messy data sets into something you can act on.", tags: ["Enterprise"] },
  ]
};

export const howItWorks = {
  eyebrow: "How it works",
  title: "From concept to creation.",
  steps: [
    { title: "Send us a message", text: "Tell us what you want to build and who it's for. Two minutes." },
    { title: "Get your quote", text: "We suggest an approach, a timeline and a cost estimate. No obligation." },
    { title: "We build your product", text: "Design, development and testing, with regular demos along the way." },
    { title: "Launch and grow", text: "We deploy it, train your team and keep it running." },
  ],
};

export const clientTypes = [
  { title: "Government", text: "Accessible, well-documented systems for public services." },
  { title: "Corporate", text: "Internal tools and platforms that remove manual work." },
  { title: "Startups", text: "A product team from first sketch to first customers." },
];

export const caseStudies = [
  {
    slug: "lab-management", image: "/images/lab.svg", title: "Lab management system", client: "Sample: a diagnostics lab",
    summary: "Tracking samples from intake to report.",
    challenge: "Describe the problem your client faced.", solution: "Describe what you built.", result: "Describe the measured outcome."
  },
  {
    slug: "approval-workflow", image: "/images/approval.svg", title: "Digital approval workflow", client: "Sample: a construction firm",
    summary: "Replacing paper sign-offs with a clear online trail.",
    challenge: "Describe the problem your client faced.", solution: "Describe what you built.", result: "Describe the measured outcome."
  },
  {
    slug: "form-builder", image: "/images/forms.svg", title: "Drag-and-drop form builder", client: "Sample: an operations team",
    summary: "Letting non-developers publish forms themselves.",
    challenge: "Describe the problem your client faced.", solution: "Describe what you built.", result: "Describe the measured outcome."
  },
];

export const industries = [
  ["public-sector", "Public Sector", "Citizen-facing services and internal case management."],
  ["banking-finance", "Banking & Finance", "Secure workflows, reporting and integrations."],
  ["healthcare", "Medical & Healthcare", "Tools for clinics and labs that handle sensitive records."],
  ["transportation", "Transportation", "Scheduling, tracking and fleet visibility."],
  ["technology", "Technology", "Extra engineering capacity for product companies."],
  ["legal", "Legal", "Document handling, search and matter tracking."],
  ["others", "Others", "Don't see your field? Tell us about your problem."],
].map(([slug, title, text]) => ({ slug, title, text }));
