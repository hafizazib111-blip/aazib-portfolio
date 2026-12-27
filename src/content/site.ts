export type RoleItem = { title: string; text?: string };

export type CaseStudy = {
  slug: string;
  name: string;
  anchor: string;
  updated: string;
  label?: string;
  metaTitle?: string;
  metaDescription?: string;
  summary: string;
  facts: readonly { label: string; value: string }[];
  product?: Product;
  problem?: string;
  built?: { heading: string; text: string };
  role?: readonly RoleItem[];
  decisions?: readonly RoleItem[];
  sections?: readonly CaseSection[];
  standing?: string;
  demo?: boolean;
  actions?: readonly { label: string; href: string }[];
};

export type CaseSection = {
  heading: string;
  text?: string;
  items?: readonly CaseLink[];
  tags?: { label: string; items: readonly string[] };
};

export type CaseLink = { title: string; text?: string; href?: string };

export type Product = {
  slug: string;
  name: string;
  title: string;
  icon: "school" | "desktop" | "cloud";
  label: string;
  meta: string;
  tagline: string;
  facts: readonly string[];
  role: readonly string[];
  tech: readonly string[];
  build: readonly string[];
  modules: readonly string[];
  note: string;
  website: string;
};

const products = {
  schoolos: {
    slug: "schoolos-ai",
    name: "SchoolOS AI",
    title: "SchoolOS *AI*",
    icon: "school",
    label: "School management platform",
    meta: "Co-Founder & Product Lead · 2026 · schoolosai.com",
    tagline:
      "Attendance, fees and results for the whole school in one workspace.",
    facts: [
      "AI assistant that answers in English, Urdu and Roman Urdu",
      "Separate workspaces for owners, principals, teachers and accountants, and portals for parents and students",
      "Runs in the browser and can be added to a phone's home screen",
    ],
    role: [
      "Set the product vision, roadmap and requirements",
      "Turned how schools really work into modules and workflows",
      "Defined what each role can see and do, and per-school settings",
      "Verify every release with the Technical Lead before it ships",
    ],
    tech: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Vercel", "AI assistant"],
    build: [
      "Every record belongs to one school; one school never sees another",
      "Change history for fee changes, result publishing and staff accounts",
      "Nightly encrypted backups and sign-out after 30 minutes idle",
    ],
    modules: [
      "Admissions",
      "Inquiries",
      "Students",
      "Teachers",
      "Staff attendance",
      "Attendance",
      "Timetable",
      "Class diary",
      "Calendar",
      "Fees and challans",
      "Online payments",
      "Expenses",
      "Exams and results",
      "Report cards",
      "Communications",
      "Action Center",
      "Reports",
      "School performance",
    ],
    note: "opens the live website",
    website: "https://schoolosai.com",
  },
  desktop: {
    slug: "skybizz-desktop",
    name: "SkyBizz ERP Desktop",
    title: "SkyBizz ERP *Desktop*",
    icon: "desktop",
    label: "Windows ERP",
    meta: "Co-Founder & Technical Lead · 2026 · Available now, one-time license",
    tagline: "Sales, purchases, stock and ledgers for trading businesses.",
    facts: [
      "Sales, returns and GRN with barcode scanning",
      "Customer and supplier ledgers with credit limits",
      "One-time license, in use with multiple businesses",
    ],
    role: [
      "Led the architecture, development and every release",
      "Built the sales, purchase, stock, ledger and reporting modules",
      "Ship updates that install over the old version and keep every record",
    ],
    tech: ["Electron", "React", "TypeScript", "SQLite"],
    build: [
      "Inventory valued at weighted average cost",
      "Database migrations run in place with an automatic backup first",
      "PDF invoices, daily backup and keyboard shortcuts for fast billing",
    ],
    modules: [
      "New sale",
      "Sales history",
      "Returns",
      "Customers",
      "Customer ledger",
      "Receive payment",
      "Suppliers",
      "Supplier ledger",
      "New GRN",
      "GRN history",
      "Products",
      "Product history",
      "Low stock",
      "Expenses",
      "Petty cash",
      "Reports",
    ],
    note: "or ask for a demo",
    website: "",
  },
  cloud: {
    slug: "skybizz-cloud",
    name: "SkyBizz ERP Online",
    title: "SkyBizz ERP *Online*",
    icon: "cloud",
    label: "Cloud ERP · Early access",
    meta: "Co-Founder & Technical Lead · 2026 · Early access",
    tagline: "One system for distributors, wholesalers and retailers.",
    facts: [
      "Many businesses on one platform, each with its own data",
      "Owner, manager, cashier and accountant roles",
      "Billing in cartons and pieces, with cash, bank, credit or split payment",
    ],
    role: [
      "Lead the architecture and the build",
      "Wrote the requirements, C4 diagrams, decision records and domain model before coding",
      "Designed the desktop and phone screens in Figma",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Row-level security",
      "Tailwind CSS",
      "Zod",
      "Argon2",
      "Vitest",
      "fast-check",
      "Playwright",
      "axe-core",
      "ExcelJS",
      "pdf-lib",
      "lucide-react",
    ],
    build: [
      "Each business isolated with PostgreSQL row-level security",
      "Business rules kept in TypeScript domain services",
      "Its own sign-in, with passwords hashed using Argon2",
    ],
    modules: [
      "Sell",
      "Held bills",
      "Products",
      "Purchases",
      "Customers",
      "Approvals",
      "Day close",
      "Performance",
      "Reports",
      "Assistant",
      "Settings",
      "Super admin",
    ],
    note: "early access",
    website: "",
  },
} as const satisfies Record<string, Product>;

export type SceneStage = {
  name: string;
  line: string;
  document: {
    title: string;
    subtitle: string;
    tag?: string;
    head: readonly string[];
    rows: readonly (readonly string[])[];
    total?: readonly [string, string];
    note?: string;
  };
};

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

const skybizzUrl = "https://skybizz.tech";

const caseStudies: readonly CaseStudy[] = [
  {
    slug: "schoolos-ai",
    name: "SchoolOS AI",
    anchor: "schoolos",
    updated: "2026-12-13",
    summary: "School management with an AI assistant, built for Pakistan.",
    facts: [
      { label: "Role", value: "Co-Founder & Product Lead" },
      { label: "Engineering", value: "led by Abubaker Chughtai" },
      {
        label: "Platform",
        value: "Next.js, TypeScript, Supabase, PostgreSQL, Vercel",
      },
    ],
    product: products.schoolos,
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
        text: "It runs in the browser and can be added to a phone's home screen, so schools start without installing software.",
      },
    ],
  },
  {
    slug: "skybizz-desktop",
    name: "SkyBizz ERP Desktop",
    anchor: "skybizz",
    updated: "2026-12-27",
    summary: "A Windows ERP any trading business can buy and run.",
    facts: [
      { label: "Role", value: "Co-Founder & Technical Lead" },
      {
        label: "Status",
        value: "Available now, in use with multiple businesses",
      },
      { label: "License", value: "One-time" },
      { label: "Stack", value: "Electron, React, TypeScript, SQLite" },
    ],
    product: products.desktop,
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
        title: "Data stays on the business's own computer.",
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
      "On sale with a one-time license and in use with multiple businesses. Feedback from real use shapes each release.",
    demo: true,
  },
  {
    slug: "skybizz-cloud",
    name: "SkyBizz ERP Online",
    anchor: "skybizz",
    updated: "2026-12-27",
    summary: "One ERP for trading businesses of any type.",
    facts: [
      { label: "Role", value: "Co-Founder & Technical Lead" },
      { label: "Status", value: "Early access" },
      {
        label: "Stack",
        value:
          "Next.js, React, TypeScript (strict), PostgreSQL via pg with row-level security, Tailwind CSS, Zod, Argon2, Vitest with fast-check, Playwright with axe-core, ExcelJS, pdf-lib, lucide-react",
      },
    ],
    product: products.cloud,
    problem:
      "Desktop software ties a business to one computer. Distributors, wholesalers and retailers also work in different ways, yet building separate software for each one is slow and costly.",
    built: {
      heading: "What we are building",
      text: "A single cloud ERP covering purchases, inventory, sales, ledgers and reports, with separate roles for owner, manager, cashier and accountant. Business-type packs, which shape the system to each kind of business, are planned.",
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
    standing: "In early access.",
  },
  {
    slug: "skybizz-technologies",
    name: "SkyBizz Technologies",
    anchor: "skybizz",
    updated: "2026-12-27",
    label: "Software house, Lahore",
    metaTitle: "SkyBizz Technologies, software house in Lahore",
    metaDescription:
      "SkyBizz Technologies is a software house in Lahore, co-founded by Muhammad Aazib Shahbaz. Websites, apps, ERP and AI tools, with support after launch.",
    summary:
      "SkyBizz Technologies is a software house in Lahore. I co-founded it with Abubaker Chughtai. Clients tell us the problem. We build the software and support it after launch.",
    facts: [
      { label: "Role", value: "Co-Founder. Leads the technical side." },
    ],
    sections: [
      {
        heading: "What we build",
        items: [
          { title: "Websites and web apps" },
          { title: "Mobile apps" },
          { title: "Desktop and cloud software" },
          { title: "ERP and business systems" },
          { title: "AI tools and automation" },
        ],
      },
      {
        heading: "How we work",
        text: "Every project starts with a written plan and a price. Clients see working software at each step and speak with the founders directly.",
      },
      {
        heading: "Our products",
        items: [
          {
            title: "SkyBizz ERP Desktop",
            text: "For sales, purchase and stock on Windows.",
            href: "/work/skybizz-desktop",
          },
          {
            title: "SkyBizz ERP Online",
            text: "Now in early access.",
            href: "/work/skybizz-cloud",
          },
          {
            title: "SchoolOS AI",
            text: "A school management system for Pakistani schools.",
            href: "/work/schoolos-ai",
          },
        ],
      },
      {
        heading: "The website",
        text: "The company site covers services, products, guides and articles.",
        tags: {
          label: "Stack",
          items: ["Next.js", "React", "TypeScript"],
        },
      },
    ],
    actions: [
      { label: "Visit skybizz.tech", href: skybizzUrl },
      { label: "Get a quote", href: `${skybizzUrl}/contact` },
    ],
  },
];

const stages: readonly SceneStage[] = [
  {
    name: "Purchase",
    line: "Goods arrive and are recorded once.",
    document: {
      title: "GRN-2041",
      subtitle: "Goods receipt",
      tag: "Posted",
      head: ["Item", "Cartons"],
      rows: [
        ["Shampoo 400 ml", "12"],
        ["Hand wash 250 ml", "8"],
        ["Face wash 100 g", "6"],
        ["Detergent 1 kg", "20"],
      ],
    },
  },
  {
    name: "Inventory",
    line: "Stock updates by itself.",
    document: {
      title: "Stock update",
      subtitle: "Cartons",
      head: ["Item", "Before", "Now"],
      rows: [
        ["Shampoo 400 ml", "4", "16"],
        ["Hand wash 250 ml", "3", "11"],
        ["Face wash 100 g", "5", "11"],
        ["Detergent 1 kg", "9", "29"],
      ],
      note: "Average cost recalculated · 4 items ✓",
    },
  },
  {
    name: "Sale",
    line: "The invoice is ready in seconds.",
    document: {
      title: "Invoice",
      subtitle: "Sample customer",
      head: ["Item", "Cartons", "Amount"],
      rows: [
        ["Shampoo 400 ml", "2", "Rs 9,600"],
        ["Hand wash 250 ml", "1", "Rs 3,600"],
        ["Detergent 1 kg", "3", "Rs 7,200"],
      ],
      total: ["Total", "Rs 20,400"],
    },
  },
  {
    name: "Ledger",
    line: "Every balance stays correct.",
    document: {
      title: "Customer ledger",
      subtitle: "Sample customer",
      head: ["Entry", "Amount"],
      rows: [
        ["Previous balance", "Rs 18,000"],
        ["This bill", "Rs 20,400"],
        ["Payment", "− Rs 25,000"],
      ],
      total: ["New balance", "Rs 13,400"],
    },
  },
];

export const site = {
  shareCard: {
    label: "Co-Founder, SchoolOS AI and SkyBizz",
    name: ["Muhammad", "Aazib Shahbaz"],
    line: "I build the software businesses run on.",
    address: "aazibshahbaz.me",
    alt: "Portrait of Muhammad Aazib Shahbaz, Co-Founder, SchoolOS AI and SkyBizz. I build the software businesses run on. aazibshahbaz.me",
  },
  name: "Muhammad Aazib Shahbaz",
  shortName: "Aazib Shahbaz",
  roles: "Founder. Technical Lead. Full-Stack Developer. Product Lead.",
  title: "I build the software businesses run on.",
  lastUpdated: "2026-12-27",
  description:
    "Muhammad Aazib Shahbaz, co-founder of SchoolOS AI and SkyBizz Technologies. Product lead of an AI school platform, and technical lead and full-stack developer of ERP software and client projects, in Lahore, Pakistan.",
  navigation: [
    { label: "About", href: "#about" },
    { label: "SchoolOS AI", href: "#schoolos" },
    { label: "SkyBizz", href: "#skybizz" },
    { label: "Contact", href: "#contact" },
  ],
  labels: {
    startProject: "Start a project",
    seeWork: "See my work",
    readCaseStudy: "Read case study",
    askDemo: "Ask for a demo",
    visitSchool: "Visit SchoolOS AI",
    downloadCv: "Download CV",
    skipToContent: "Skip to content",
    notFound: "Page not found",
    backHome: "Back to home",
    backToWork: "Back to work",
    backToTop: "Back to top",
    mainNavigation: "Main navigation",
    portraitAlt: "Portrait of Muhammad Aazib Shahbaz",
    caseStudy: "Case study",
    problem: "The problem",
    myRole: "My role",
    decisions: "Key decisions",
    standing: "Where it stands",
    nextStudy: "Next case study",
    stack: "Stack",
    platform: "Platform",
    sample: "Sample",
    newTab: "opens in a new tab",
    linkedIn: "LinkedIn",
    formName: "Name",
    formEmail: "Email",
    formMessage: "Message",
    sendMessage: "Send message",
    sending: "Sending",
    sent: "Your message has been sent.",
    sendFailed: "Your message could not be sent. Please try again.",
    required: "This field is required.",
    invalidEmail: "Enter a valid email address.",
    modules: "Modules",
    howBuilt: "How it is built",
    visitSite: "Visit {host}",
    visitSkybizz: "Visit SkyBizz Technologies",
  },
  hero: {
    label: "Founder · Technical Lead · Full-Stack Developer · Product Lead",
    headline: ["I build the software", "*businesses* run on."],
    introduction:
      "I am Muhammad Aazib Shahbaz. I co-founded two software companies. At SchoolOS AI, our product company, I lead the product of an AI-powered school platform for Pakistan. At SkyBizz Technologies, our software house, I lead the technical side of our ERP products and client projects.",
    location: "Lahore, Pakistan",
    marquee: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Electron",
      "React",
      "Vercel",
    ],
    stats: [
      { value: "2", label: "Companies co-founded" },
      { value: "AI", label: "School platform for Pakistan" },
      { value: "ERP", label: "In use with multiple businesses" },
    ],
  },
  about: {
    label: "About",
    heading: ["I work on both sides", "of *software.*"],
    lead: "At one company I lead the product. At the other I lead the engineering.",
    paragraphs: [
      "At SchoolOS AI, I own the product. I decide what we build, define how each feature works for owners, principals and teachers, and check the work before it ships.",
      "At SkyBizz, I own the technical side. Our Desktop ERP is a commercial product for trading businesses, already in use with multiple businesses. I am now leading its cloud version, built for distributors, wholesalers and retailers.",
    ],
  },
  schoolos: {
    label: "SchoolOS AI · Co-Founder & Product Lead",
    name: "SchoolOS AI",
    heading: ["SchoolOS *AI*"],
    introduction:
      "I co-founded SchoolOS AI, an AI-powered school management platform for schools in Pakistan. I lead the product and work with the Technical Lead, Abubaker Chughtai, across the full product lifecycle. Runs in the browser and can be added to a phone's home screen.",
    topics: ["Admissions", "Students", "Teachers", "Fees", "Attendance"],
    role: schoolRole,
    platform: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Vercel",
      "AI assistant",
    ],
    website: products.schoolos.website,
    product: products.schoolos,
  },
  skybizz: {
    label: "SkyBizz Technologies · Co-Founder & Technical Lead",
    heading: ["SkyBizz", "*Technologies*"],
    introduction:
      "I co-founded SkyBizz Technologies, an AI-native software house, with Abubaker Chughtai. We build our own ERP products and take paid software projects for clients in Pakistan and abroad. I lead the technical side of our products and of client projects, from requirements and scoping to delivery and support.",
    slug: "skybizz-technologies",
    name: "SkyBizz Technologies",
    website: skybizzUrl,
    products: [products.desktop, products.cloud],
    scene: {
      label: "SkyBizz ERP",
      heading: "One entry. The whole business *updates.*",
      stages,
    },
  },
  process: {
    label: "How I work",
    heading: ["How I *work*"],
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
    label: "Services",
    heading: ["What we *build*"],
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
    label: "Skills",
    heading: ["*Skills*"],
    groups: [
      {
        name: "Full-stack",
        items: "TypeScript, JavaScript, React, Next.js, Electron, Tailwind CSS",
      },
      {
        name: "Cloud",
        items: "PostgreSQL, row-level security, Supabase for SchoolOS AI, Vercel for this site",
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
    label: "Background",
    heading: ["*Background*"],
    items: [
      "BS Software Engineering, University of Management and Technology, Lahore",
      "FSc Pre-Engineering, Punjab Group of Colleges, Lahore",
      "Matriculation, Pak Crescent Model School, Lahore",
      "Web Development, Peak Solutions",
      "Software quality training at Big Brains, testing a live web platform and an Android app.",
      "DevOps & DevSecOps Workshop, ISDI Limited, 2026.",
      "CS302: Software Engineering, Saylor University, 2026.",
    ],
    location: "Based in Lahore. Working with clients in Pakistan and abroad.",
  },
  contact: {
    label: "Contact",
    heading: ["Tell me what your", "business *needs.*"],
    introduction: "I will tell you how I would build it.",
    email: "hafizazib111@gmail.com",
    linkedin: "https://www.linkedin.com/in/muhammad-aazib-shahbaz-98697b340",
    github: "https://github.com/hafizazib111-blip",
  },
  footer: "Co-founder, SchoolOS AI and SkyBizz Technologies · Lahore",
  caseStudies,
} as const;
