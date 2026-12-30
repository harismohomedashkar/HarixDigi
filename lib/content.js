// All editable text lives here. Items marked "sample" are placeholders: replace before launch.
export const site = {
  name: "HarixDigi",
  tagline: "From Bold Ideas to Breakthrough Solutions",
  description: "Custom software development done right.",
  email: "mashkarharis@gmail.com", // TODO: Update once we got domain
  whatsapp: "+94723556563",
  socials: [], // e.g. { label: "LinkedIn", href: "https://linkedin.com/company/..." }
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About Me", href: "/about-me" },
  {
    label: "Knowledge Hub",
    children: [
      { label: "Articles", href: "/knowledge-hub/articles" },
      { label: "Notes", href: "/knowledge-hub/notes" },
      { label: "Hands On", href: "/knowledge-hub/hands-on" },
    ],
  },
  { label: "Contact", href: "/contact" },

  // Switch these back on when you need them:
  // { label: "Work", href: "/work" },
  // { label: "Case Studies", href: "/case-studies" },
  // { label: "Industries", href: "/industries",
  //   children: industries.map((i) => ({ label: i.title, href: `/industries/${i.slug}` })) },
  // { label: "Careers", href: "/careers" },
];

export const services = {
  eyebrow: "Services",
  title: "Let’s build something great.",
  tiles: [
    { title: "Web & Mobile", image: "/images/home/web-mobile.svg", text: "Custom web and mobile applications designed around how your users actually work.", tags: ["Business", "Enterprise"] },
    { title: "Product Development", image: "/images/home/product.svg", text: "Focused MVPs and low-cost prototypes, so you can test an idea before you invest heavily.", tags: ["Startups", "Enterprise"] },
    { title: "Data Engineering", image: "/images/home/data.svg", text: "Pipelines and dashboards that turn large, messy data sets into something you can act on.", tags: ["Enterprise"] },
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

export const agile = {
  eyebrow: "How we work",
  title: "Agile, so you see progress early.",
  start: ["Initial discussion", "Gather requirements"],
  loop: ["Feasibility check", "Develop a feature", "Test the product", "Deploy on cloud", "Deliver to you", "Feedbacks given"],
  loopNote: ["New feature or requirement?", "Back to the feasibility check"],
  promises: [
    { title: "Built in small increments", text: "You don't wait until the end. Each feature is built, tested and delivered on its own, so you see real results early." },
    { title: "Everyone on the same page", text: "We tell you what we're about to build before we build it, and you review every delivery before the next one starts." },
    { title: "Your satisfaction comes first", text: "We want long-lasting relationships. Our goal is for you to come back again and again." },
  ],
};

export const clientTypes = [
  { title: "Government", text: "Accessible, well-documented systems for public services." },
  { title: "Corporate", text: "Internal tools and platforms that remove manual work." },
  { title: "Startups", text: "A product team from first sketch to first customers." },
];

export const caseStudies = [
  {
    slug: "lab-management", image: "/images/common/lab.svg", title: "Lab management system", client: "Sample: a diagnostics lab",
    summary: "Tracking samples from intake to report.",
    challenge: "Describe the problem your client faced.", solution: "Describe what you built.", result: "Describe the measured outcome."
  },
  {
    slug: "approval-workflow", image: "/images/common/approval.svg", title: "Digital approval workflow", client: "Sample: a construction firm",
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

export const notes = [
  {
    slug: "aws-saa-c03",
    title: "AWS Certified Solutions Architect – Associate (SAA-C03)",
    sections: [
      { slug: "notes", label: "Notes", pdf: "/pdfs/AWS_SAA_C03_Short_Notes_Full.pdf" },
      { slug: "memos", label: "Memos", gallery: "images/memo/aws-saa-c03" },
      { slug: "exam-questions", label: "Exam Questions" },
    ],
  },
];
