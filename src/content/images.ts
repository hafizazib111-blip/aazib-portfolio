export type WorkImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

const path = "/images/work";

export const images = {
  desktopDashboard: {
    src: `${path}/desktop-1.png`,
    width: 1904,
    height: 1104,
    alt: "SkyBizz Desktop dashboard with sales, expenses, stock and cash totals above shortcuts to every module",
    caption: "The SkyBizz Desktop dashboard.",
  },
  desktopLogin: {
    src: `${path}/desktop-2.png`,
    width: 1920,
    height: 1017,
    alt: "SkyBizz Desktop sign-in window with username and password fields",
    caption: "The SkyBizz Desktop sign-in screen.",
  },
  cloudBill: {
    src: `${path}/cloud-1.png`,
    width: 1920,
    height: 1080,
    alt: "SkyBizz Cloud new bill screen with product lines, customer balance and payment",
    caption: "A new bill in SkyBizz Cloud, with demo data.",
  },
  cloudPerformance: {
    src: `${path}/cloud-2.png`,
    width: 1920,
    height: 1410,
    alt: "SkyBizz Cloud performance screen with sales, profit, top products and money owed",
    caption: "Sales, profit, money and stock on the performance screen, with demo data.",
  },
  cloudDashboard: {
    src: `${path}/cloud-3.png`,
    width: 1920,
    height: 1080,
    alt: "SkyBizz Cloud dashboard with quick actions and a card for each module",
    caption: "The dashboard, with quick actions and every module.",
  },
  cloudMobileDashboard: {
    src: `${path}/cloud-mobile.png`,
    width: 390,
    height: 844,
    alt: "SkyBizz Cloud dashboard on a phone with quick actions and module tiles",
    caption: "Dashboard",
  },
  cloudMobileBill: {
    src: `${path}/cloud-mobile-2.png`,
    width: 390,
    height: 844,
    alt: "SkyBizz Cloud new bill on a phone with two products and the total",
    caption: "New bill",
  },
  cloudMobileCustomers: {
    src: `${path}/cloud-mobile-3.png`,
    width: 390,
    height: 844,
    alt: "SkyBizz Cloud customer list on a phone with balances and due status",
    caption: "Customers",
  },
  schoolPerformance: {
    src: `${path}/schoolos-performance.png`,
    width: 1225,
    height: 597,
    alt: "SchoolOS AI school performance screen with attendance, fee collection and student totals",
    caption: "School performance: attendance, fees and students, with demo data.",
  },
  schoolAssistant: {
    src: `${path}/schoolos-assistant.png`,
    width: 1225,
    height: 597,
    alt: "SchoolOS AI assistant answering what needs attention today and naming its source",
    caption: "The AI assistant answers from school records and shows its source.",
  },
  schoolAssistantPanel: {
    src: `${path}/schoolos-assistant-panel.png`,
    width: 267,
    height: 597,
    alt: "SchoolOS AI assistant panel answering what needs attention today, with attendance and fee figures and their source",
    caption: "The AI assistant answers from school records and shows its source.",
  },
  schoolDashboard: {
    src: `${path}/schoolos-dashboard.png`,
    width: 1225,
    height: 541,
    alt: "SchoolOS AI dashboard with quick actions and cards for students, attendance, fees and results",
    caption: "The dashboard, with quick actions and modules.",
  },
  schoolFees: {
    src: `${path}/schoolos-fees.png`,
    width: 1225,
    height: 541,
    alt: "SchoolOS AI fees screen with monthly totals and pending fees by class",
    caption: "Fees received, pending fees and unpaid amounts by class, with demo data.",
  },
  schoolWebsite: {
    src: `${path}/schoolos-1.png`,
    width: 2160,
    height: 1760,
    alt: "SchoolOS AI website home page with the headline Run your whole school day from one clear workspace",
    caption: "The public website.",
  },
  schoolWebsiteAssistant: {
    src: `${path}/schoolos-2.png`,
    width: 2160,
    height: 1260,
    alt: "SchoolOS AI website section showing sample questions for the assistant by role",
    caption: "The assistant explained on the public website.",
  },
  schoolMobile: {
    src: `${path}/schoolos-mobile.png`,
    width: 780,
    height: 1688,
    alt: "SchoolOS AI website on a phone",
    caption: "The public website on a phone",
  },
} satisfies Record<string, WorkImage>;
