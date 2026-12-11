export type RoleItem = { title: string; text: string };

export type CaseStudy = {
  slug: string;
  name: string;
  summary: string;
  screenshots: string;
  facts: readonly { label: string; value: string }[];
  problem: string;
  built?: { heading: string; text: string };
  role: readonly RoleItem[];
  decisions: readonly RoleItem[];
  standing?: string;
  website?: string;
  demo?: boolean;
};

const desktopRole: readonly RoleItem[] = [
  {
    title: "Architecture and releases.",
    text: "I lead the design, development and every release.",
  },
  {
    title: "Core modules.",
    text: "Goods receiving, sales and invoicing, inventory with weighted average costing, sales and purchase returns, customer and supplier ledgers, expenses, reports, PDF documents and daily backup.",
  },
  {
    title: "Safe upgrades.",
    text: "Database migrations run in place with an automatic backup first, and are tested on copies of a live database so no record is lost.",
  },
];

const cloudRole: readonly RoleItem[] = [
  {
    title: "Documentation first.",
    text: "I wrote the requirements, C4 architecture diagrams, decision records and domain model before coding.",
  },
  {
    title: "Multi-tenant design.",
    text: "Each business's data is isolated with PostgreSQL row-level security, with owner, manager, cashier and accountant roles.",
  },
  {
    title: "Business rules.",
    text: "Carton and piece units, foreign-currency purchases, Excel import and a data converter for onboarding, with rules kept in TypeScript domain services.",
  },
];

const schoolRole: readonly RoleItem[] = [
  {
    title: "Vision and strategy.",
    text: "Where the product is going and why.",
  },
  {
    title: "Roadmap and requirements.",
    text: "Which modules come next, written so they can be built.",
  },
  {
    title: "School research.",
    text: "How schools really run, turned into admissions, students, teachers, fees, attendance, timetable, class diary, calendar and inquiry management.",
  },
  {
    title: "Roles and workflows.",
    text: "What owners, principals, accountants and teachers can see and do.",
  },
  {
    title: "Per-school settings.",
    text: "Fee due dates, timetables and customization for each school.",
  },
  {
    title: "The AI assistant.",
    text: "Answers in English, Urdu and Roman Urdu, shows its source and respects each role's access.",
  },
  {
    title: "Release verification.",
    text: "Every release is checked against the requirements before it ships.",
  },
];

const caseStudies: readonly CaseStudy[] = [
  {
    slug: "skybizz-desktop",
    name: "SkyBizz Desktop",
    summary: "A Windows ERP any trading business can buy and run.",
    screenshots: "desktop",
    facts: [
      { label: "Role", value: "Co-Founder & Technical Lead" },
      { label: "Status", value: "Available now, in use with a client" },
      { label: "License", value: "One-time" },
      { label: "Stack", value: "Electron, React, TypeScript, SQLite" },
    ],
    problem:
      "Distributors, wholesalers and shops buy stock, sell on cash and credit, and need to know at any moment what is in stock, who owes money and what was sold. Many still keep this across registers and spreadsheets.",
    built: {
      heading: "What we built",
      text: "Goods receiving, sales and invoicing, inventory, returns, customer and supplier ledgers, expenses and reports, in one desktop app with a local database.",
    },
    role: desktopRole,
    decisions: [
      {
        title: "Built for any trader.",
        text: "Business details live in settings, not in code, so a new business can start without custom work.",
      },
      {
        title: "Local first.",
        text: "The data sits on the business's own computer, so work continues when the internet drops.",
      },
      {
        title: "Safe updates.",
        text: "A new version installs over the old one and keeps every record.",
      },
      {
        title: "Simple to use.",
        text: "Staff see only the screens they need.",
      },
    ],
    standing:
      "On sale with a one-time license. Its first client runs daily trade on it, and feedback from real use shapes each release.",
    demo: true,
  },
  {
    slug: "skybizz-cloud",
    name: "SkyBizz Cloud",
    summary: "One ERP for trading businesses of any type.",
    screenshots: "cloud",
    facts: [
      { label: "Role", value: "Co-Founder & Technical Lead" },
      { label: "Status", value: "In development" },
      {
        label: "Stack",
        value: "Next.js, TypeScript, Supabase, PostgreSQL (RLS), Vercel",
      },
    ],
    problem:
      "Desktop software ties a business to one computer. Distributors, wholesalers and retailers also work in different ways, yet building separate software for each one is slow and costly.",
    built: {
      heading: "What we are building",
      text: "A single cloud ERP covering purchases, inventory, sales, ledgers and reports, with business-type packs and separate roles for owner, manager, cashier and accountant.",
    },
    role: cloudRole,
    decisions: [
      {
        title: "Documents before code.",
        text: "Requirements, architecture diagrams and design decisions were written before the first screen.",
      },
      {
        title: "The owner comes first.",
        text: "An owner with no staff should be able to run the whole business alone.",
      },
      {
        title: "Online first.",
        text: "The first release works online, so we deliver a dependable core before adding offline use.",
      },
    ],
    standing: "In active development.",
  },
  {
    slug: "schoolos-ai",
    name: "SchoolOS AI",
    summary: "School management with an AI assistant, built for Pakistan.",
    screenshots: "schoolos",
    facts: [
      { label: "Role", value: "Co-Founder & Product Lead" },
      { label: "Engineering", value: "led by Abubaker Chughtai" },
      {
        label: "Platform",
        value: "Next.js, TypeScript, Supabase, PostgreSQL, Vercel",
      },
    ],
    problem:
      "Private schools manage admissions, attendance and fees across registers, spreadsheets and messages. Owners struggle to see the full picture.",
    role: schoolRole,
    decisions: [
      {
        title: "Every school is different.",
        text: "Fee due dates and timetables are set by the school, not fixed by us.",
      },
      {
        title: "An assistant staff trust.",
        text: "It answers in English, Urdu and Roman Urdu, shows its source, and respects each person's role.",
      },
      {
        title: "No app store needed.",
        text: "Schools install it straight from the browser on a phone or computer.",
      },
    ],
    website: "https://schoolosai.com",
  },
];

export const site = {
  name: "Muhammad Aazib Shahbaz",
  roles: "Founder. Technical Lead. Product Lead.",
  navigation: [
    { label: "About", href: "#about" },
    { label: "SkyBizz", href: "#skybizz" },
    { label: "SchoolOS AI", href: "#schoolos" },
  ],
  labels: {
    startProject: "Start a project",
    seeWork: "See my work",
    readCaseStudy: "Read case study",
    askDemo: "Ask for a demo",
    myRole: "My role",
    platform: "Platform",
    screenshots: "Screenshots",
    screenshot: "screenshot",
    visitSchool: "Visit SchoolOS AI",
    downloadCv: "Download CV",
    skipToContent: "Skip to content",
    notFound: "Page not found",
    backHome: "Back to home",
    backToWork: "Back to work",
    workLabel: "Work",
    formName: "Name",
    formEmail: "Email",
    formMessage: "Message",
    sendMessage: "Send message",
    sending: "Sending",
    sent: "Your message has been sent.",
    sendFailed: "Your message could not be sent. Please try again.",
    required: "This field is required.",
    invalidEmail: "Enter a valid email address.",
    contactEmail: "Email",
    problem: "The problem",
    built: "What we built",
    decisions: "Key decisions",
    standing: "Where it stands",
    nextStudy: "Next case study",
    engineering: "Engineering",
    caseStudy: "Case study",
    role: "Role",
    status: "Status",
    stack: "Stack",
    skybizzErp: "SkyBizz ERP",
    workflow: "ERP workflow",
    portraitAlt: "Portrait of Muhammad Aazib Shahbaz",
    mainNavigation: "Main navigation",
    aboutLabel: "About",
    skybizzLabel: "SkyBizz Technologies",
    schoolLabel: "SchoolOS AI",
    processLabel: "How I work",
    servicesLabel: "Services",
    skillsLabel: "Skills",
    backgroundLabel: "Background",
    contactLabel: "Contact",
    linkedIn: "LinkedIn",
    github: "GitHub",
    backToTop: "Back to top",
    projectStart: "Start a project",
    tradeHeading: "One entry. The whole business updates.",
    inventoryWorkflow: "ERP workflow",
    schoolSubjects: ["Admissions", "Students", "Teachers", "Fees", "Attendance"],
    linkedInPrompt: "Let’s talk about your project.",
    stageDescriptions: [
      "Goods arrive and are recorded once.",
      "Stock updates by itself.",
      "The invoice is ready in seconds.",
      "Every balance stays correct.",
    ],
    productHeader: "Purchase document",
    receiptHeading: "Goods received",
    invoiceHeading: "Sales invoice",
    ledgerHeading: "Customer ledger",
    aboutHeadingLines: ["I work on both sides", "of software."],
    skybizzHeadingLines: ["SkyBizz Technologies"],
    schoolHeadingLines: ["SchoolOS AI"],
    processHeadingLines: ["How I work"],
    servicesHeadingLines: ["Services"],
    skillsHeadingLines: ["Skills"],
    backgroundHeadingLines: ["Background"],
    contactHeadingLines: ["Tell me what your", "business needs."],
    workEyebrow: "Work",
  },
  description:
    "Muhammad Aazib Shahbaz, co-founder of SkyBizz Technologies and SchoolOS AI. Technical lead of ERP software and client projects, and product lead of an AI school platform, in Lahore, Pakistan.",
  title: "I build the software businesses run on.",
  introduction:
    "I co-founded two software companies. At SkyBizz Technologies, our software house, I lead the engineering of ERP products and client projects. At SchoolOS AI, our product company, I lead a product built for schools in Pakistan.",
  facts: ["Co-founder of 2 companies", "ERP in use with a client"],
  nameLines: ["Muhammad", "Aazib Shahbaz"],
  about: {
    heading: "I work on both sides of software.",
    introduction:
      "At one company I lead the engineering. At the other I lead the product.",
    paragraphs: [
      "At SkyBizz, I own the technical side. Our Desktop ERP is a commercial product for trading businesses, already running a client's purchases, stock, sales and customer ledgers. I am now leading its cloud version, built for distributors, wholesalers and retailers.",
      "At SchoolOS AI, I own the product. I decide what we build, define how each feature works for owners, principals and teachers, and check the work before it ships.",
    ],
  },
  skybizz: {
    id: "skybizz",
    name: "SkyBizz Technologies",
    role: "Co-Founder & Technical Lead",
    introduction:
      "I co-founded SkyBizz Technologies, an AI-native software house, with Abubaker Chughtai. We build our own ERP products and take paid software projects for clients in Pakistan and abroad. I lead the technical side of our products and of client projects, from requirements and scoping to delivery and support.",
    products: [
      {
        slug: "skybizz-desktop",
        name: "SkyBizz Desktop",
        status: "Available now",
        description:
          "A Windows ERP any trading business can buy and run: sales, purchases, inventory, customer ledgers, invoicing and reports. Sold with a one-time license and already in use with a client.",
        stack: ["Electron", "React", "TypeScript", "SQLite"],
        role: desktopRole,
        screenshots: "desktop",
        demo: true,
      },
      {
        slug: "skybizz-cloud",
        name: "SkyBizz Cloud",
        status: "In development",
        description:
          "A multi-tenant web ERP for distributors, wholesalers and retailers, with one core system and business-type packs.",
        stack: [
          "Next.js",
          "TypeScript",
          "Supabase",
          "PostgreSQL",
          "Row-level security",
          "Vercel",
        ],
        role: cloudRole,
        screenshots: "cloud",
        demo: false,
      },
    ],
    stages: ["Purchase", "Inventory", "Sale", "Ledger"],
  },
  schoolos: {
    id: "schoolos",
    name: "SchoolOS AI",
    role: "Co-Founder & Product Lead",
    introduction:
      "I co-founded SchoolOS AI, an AI-powered school management platform for schools in Pakistan. I lead the product and work with the Technical Lead, Abubaker Chughtai, across the full product lifecycle.",
    responsibilities: schoolRole,
    platform: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Vercel",
      "AI assistant",
    ],
    screenshots: "schoolos",
    website: "https://schoolosai.com",
  },
  process: {
    heading: "How I work",
    steps: [
      {
        title: "Understand first.",
        text: "I study how your business buys, sells and keeps records before any code is written.",
      },
      {
        title: "Design it properly.",
        text: "Requirements, system design and screens come first.",
      },
      {
        title: "Test before release.",
        text: "My background in software quality means I look for faults before your staff find them.",
      },
      {
        title: "Stay after launch.",
        text: "Updates and support continue once you are live.",
      },
    ],
  },
  services: {
    heading: "Services",
    introduction:
      "Through SkyBizz Technologies, we take on client projects from first conversation to launch and support.",
    items: [
      "Business software and ERP",
      "Web and mobile apps",
      "AI tools and automation",
      "Deployment and ongoing support",
    ],
  },
  skills: {
    heading: "Skills",
    groups: [
      {
        name: "Build",
        items: "TypeScript, JavaScript, React, Next.js, Electron, Tailwind CSS",
      },
      {
        name: "Cloud",
        items: "Supabase, PostgreSQL, row-level security, Vercel",
      },
      {
        name: "Data",
        items: "SQL, PostgreSQL, SQLite, database design and migrations",
      },
      {
        name: "Quality",
        items: "Test case design, functional and security testing, API inspection, Selenium",
      },
      {
        name: "Architecture",
        items: "System design, C4 model, decision records, domain modeling, multi-tenant design",
      },
      {
        name: "Product",
        items: "Product vision and strategy, roadmap planning, requirements analysis (SRS), user stories, feature prioritization, user research, workflow and UX design, release planning and acceptance testing, stakeholder alignment",
      },
      {
        name: "Founder",
        items: "Business analysis, client discovery, project scoping and estimation, solution proposals, client communication, market research, product positioning, team coordination",
      },
    ],
  },
  background: {
    heading: "Background",
    items: [
      "BS Software Engineering, University of Management and Technology, Lahore. 2024 to 2028.",
      "Software quality training at Big Brains, testing a live web platform and an Android app.",
      "DevOps & DevSecOps Workshop, ISDI Limited, 2026.",
      "CS302: Software Engineering, Saylor University, 2026.",
    ],
    location: "Based in Lahore. Working with clients in Pakistan and abroad.",
  },
  contact: {
    heading: "Tell me what your business needs.",
    introduction: "I will tell you how I would build it.",
    email: "hafizazib111@gmail.com",
    linkedin: "https://www.linkedin.com/in/muhammad-aazib-shahbaz-98697b340",
    github: "https://github.com/hafizazib111-blip",
  },
  caseStudies,
} as const;
