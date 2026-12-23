// Everything on the About page comes from this file (taken from the CV). Edit here only.

export const profile = {
    name: "Mohomed Ashkar Haris",
    initials: "MH",
    title: "Software Development Engineer",
    location: "Galle, Sri Lanka",
    phone: "+94 76 748 9525",
    email: "mashkarharis@gmail.com",
    site: "haris-space-site.pages.dev",
    linkedin: "linkedin.com/in/mashkarharis",
    summary:
        "Software Engineer with approximately 4 years of experience building scalable, high-availability systems using Java, Spring Boot, and microservices. Strong background in full-stack engineering, REST APIs, distributed and event-driven systems, AWS, and data-intensive applications. Proven track record of delivering end-to-end features and improving system performance, security, reliability, and automation. First Class Honours graduate in Computer Science and Engineering from the University of Moratuwa.",
};

export const stats = [
    ["~4 years", "of software engineering experience"],
    ["First Class", "Honours, University of Moratuwa"],
    ["200+", "security and code-quality issues fixed"],
    ["< 10 s", "for a core report API, down from over 1 minute"],
];

export const experience = [
    {
        company: "Sysco LABS", place: "Sri Lanka (Contracted through EV Technologies)",
        period: "Feb 2026 – Present", role: "Software Engineer", tags: ["Full-Time", "Hybrid"],
        projects: [{
            name: "SIM360 Pulse – Field Merchandising & Produce Modules",
            points: [
                "Architected end-to-end Apache Airflow ETL pipelines for the Net Cost Change engine.",
                "Delivered pipelines across DAG deployments, CRQ-governed releases, and production data migrations.",
                "Designed and delivered REST APIs for real-time net cost change monitoring.",
                "Built APIs enabling vendor/source impact tracking and advisor-level operational dashboards.",
                "Built and shipped the Special Order On Hold feature end-to-end, covering UI, backend, and E2E testing.",
                "Engineered supply-chain REST APIs for the Produce module.",
                "Improved visibility into unpriced Purchase Orders and unassigned Carrier Dispatch Sheets.",
                "Translated field advisor feedback into production-ready improvements.",
            ],
        }],
    },
    {
        company: "Type-B Digital", place: "Canada",
        period: "Feb 2026 – Sep 2026", role: "Software Engineer", tags: ["Part-Time, Project-Based Contract", "Remote"],
        projects: [
            {
                name: "Investera Portal Web Application",
                points: [
                    "Built wealth-management backend services (Java, Spring Boot) including AUM, allocation, trend, and PE/Capital Market endpoints.",
                    "Integrated GenAI/OpenAI into a Market Intelligence feature with prompt engineering and scheduled caching.",
                    "Optimized dashboard performance via parallel processing and database thread-pool tuning.",
                    "Built bulk ZIP/entity sync APIs; maintained OpenAPI/Swagger contracts with automated CI generation.",
                ],
            },
            {
                name: "Investera Pro Web Application",
                points: [
                    "Built a reusable Document Export Service for PDF, CSV, and Excel across 20+ report types.",
                    "Rebuilt a core reporting API, cutting processing time from over 1 minute to under 10 seconds.",
                    "Optimized backend performance via caching and query tuning, fixing report-generation timeouts.",
                    "Added pagination, sorting, and search across endpoints; resolved bulk CSV import issues.",
                ],
            },
        ],
    },
    {
        company: "The Software Practice Pte Ltd", place: "Singapore",
        period: "Jul 2023 – Feb 2026", role: "Software Engineer", tags: ["Full-Time", "Remote"],
        projects: [{
            name: "Network Trade Platform – Singapore Customs",
            points: [
                "Designed scalable microservices using Java and Spring Boot for production services.",
                "Strengthened platform security by implementing encrypted API payloads and improving SFTP Transfer Family policy.",
                "Fixed 200+ security and code-quality issues identified by SAST, Semgrep, Git Leaks, and SonarQube.",
                "Reduced API response times using Redis caching, optimistic locking, and asynchronous processing.",
                "Improved auditing features by introducing transaction-level traceability in user activity reports.",
                "Built secure messaging workflows handling thousands of daily messages using AWS SQS, SES, SMTP, S3, and SFTP.",
                "Implemented internal and external API connectivity, added schedulers, and developed service modules and endpoints.",
                "Enhanced document and case management with multi-zip exports, Excel reports, and improved email templates.",
                "Executed major system upgrades and created configurable dynamic maintenance banners.",
                "Added Playwright E2E tests to CI/CD pipelines, reducing manual regression testing from hours to under 20 minutes.",
            ],
        }],
    },
    {
        company: "WSO2 LLC", place: "Sri Lanka",
        period: "Dec 2021 – Aug 2022", role: "Trainee Software Engineer", tags: ["Full-Time", "Hybrid"],
        projects: [{
            name: "Deployment Verification System for WSO2 IS",
            points: [
                "Contributed to the enhancement of IAM tools and services within the WSO2 ecosystem.",
                "Automated the deployment validation of WSO2 Identity Server to detect potential issues proactively.",
                "Enforced cloud-native authentication using WSO2 Asgardeo to secure access management.",
                "Designed and built an Automated Deployment Certification System comprising a CLI tool, cloud service, and web application to verify WSO2 IS deployments against best-practice recommendations.",
                "Developed a CLI tool to package deployment configurations for automated analysis and certification.",
                "Built a Rule Management System enabling configurable, extensible best-practice rules for deployment validation.",
                "Developed the front-end (Angular, TypeScript) and back-end (Java, Spring Boot) of a web application for visualizing deployment certification results.",
                "Implemented secure authentication flows for the web application using WSO2 IAM technologies.",
                "Containerized and deployed services using Docker and Kubernetes; managed source control via Git/GitHub.",
                "Authored technical documentation covering system architecture, setup, and usage for the deployment certification tool suite.",
                "Collaborated closely with the IAM Customer Success team.",
            ],
        }],
    },
];

export const education = [
    {
        school: "University of Moratuwa, Sri Lanka", period: "Sep 2018 – Jul 2023",
        title: "BSc. Engineering (Honours) in Computer Science and Engineering",
        points: [
            "First Class Honours",
            "Dean's List, 7 of 8 semesters",
            "Strong skills in software development, mathematics, data systems, system design, and communication",
        ],
    },
    {
        school: "St. Aloysius' College, Galle, Sri Lanka", period: "Jan 2003 – Aug 2017",
        title: "GCE Advanced Level, Physical Science Stream",
        points: [
            "Combined Mathematics - A, Physics - A, Chemistry - A",
            "Island Rank 5 (Nationwide), Galle District Rank 2",
            "GCE Ordinary Level: A grades in all 9 subjects",
        ],
    },
];

export const awards = [
    ["AWS Certified Cloud Practitioner", "Amazon Web Services", "January 2025"],
    ["WSO2 Certified Identity Server Practitioner V5", "WSO2", "December 2021"],
    ["WSO2 Certified Identity Server Developer V5", "WSO2", "December 2021"],
    ["Island Rank 5 (Nationwide)", "GCE Advanced Level Examination, Physical Science Stream", "August 2017"],
];

export const skills = [
    ["Core", ["Java", "Spring Boot", "React", "AWS", "Python", "Airflow", "Microservice Architecture", "REST APIs", "Distributed Systems", "Event-Driven Architecture"]],
    ["Databases", ["MySQL", "PostgreSQL", "MongoDB", "JPA/Hibernate"]],
    ["AI Integrations", ["OpenAI", "GenAI"]],
    ["Cloud & DevOps", ["Docker", "CI/CD", "Nginx", "Jenkins", "JFrog", "AWS Lambda", "SQS", "SES", "Secrets Manager", "Systems Manager Parameter Store", "CodeDeploy", "Transfer Family", "EC2", "S3", "API Gateway", "CloudWatch"]],
    ["Tools", ["Git", "LocalStack", "Playwright", "Redis", "OpenLens", "Firebase (Firestore, FCM)"]],
    ["Other", ["WSO2 IAM/Asgardeo", "Elasticsearch", "SFTP", "Agile & Scrum", "Automated E2E/Regression Testing", "Data Migration", "Performance Optimization (Java, SQL)"]],
];