export interface MenuItem {
  title: string;
  description: string;
  icon: string;
  href: string;
}

export interface MenuSection {
  title: string;
  items: MenuItem[];
}


export const peopleData: MenuSection[] = [
  {
    title: "ORGANIZATION",
    items: [
      {
        title: "Employee Directory",
        description: "Search and connect with colleagues across all offices",
        icon: "👥",
        href: "/directory",
      },
      {
        title: "Org Chart",
        description: "Visualize reporting lines and team hierarchies",
        icon: "🌳",
        href: "/org-chart",
      },
    ],
  },
];


export const operationsData: MenuSection[] = [
  {
    title: "SELF SERVICE",
    items: [
      {
        title: "Time & Attendance",
        description: "Log hours, request PTO, and view holiday calendars",
        icon: "⏱️",
        href: "/operations/attendance",
      },
      {
        title: "Payroll & Tax",
        description: "Access payslips, tax forms, and banking details",
        icon: "💰",
        href: "/operations/payroll",
      },
    ],
  },
  {
    title: "PERFORMANCE",
    items: [
      {
        title: "Reviews",
        description: "Submit 360 feedback and annual appraisals",
        icon: "📈",
        href: "/performance/reviews",
      },
      {
        title: "Goals (OKRs)",
        description: "Track individual and team quarterly objectives",
        icon: "🎯",
        href: "/performance/goals",
      },
    ],
  },
];


export const internalResourcesData: MenuSection[] = [
  {
    title: "POLICIES",
    items: [
      {
        title: "Employee Handbook",
        description: "Company guidelines, code of conduct, and ethics",
        icon: "📕",
        href: "/resources/handbook",
      },
      {
        title: "Benefits Center",
        description: "Health insurance, 401k, and wellness programs",
        icon: "🏥",
        href: "/resources/benefits",
      },
    ],
  },
  {
    title: "DEVELOPMENT",
    items: [
      {
        title: "LMS / Training",
        description: "Mandatory compliance and skill-up courses",
        icon: "🎓",
        href: "/resources/learning",
      },
      {
        title: "Internal Careers",
        description: "Explore open roles within the company",
        icon: "🚀",
        href: "/resources/internal-jobs",
      },
    ],
  },
];

export const adminData: MenuSection[] = [
  {
    title: "MANAGEMENT",
    items: [
      {
        title: "Onboarding",
        description: "Track progress for new hire setup and equipment",
        icon: "✨",
        href: "/admin/onboarding",
      },
      {
        title: "Compliance",
        description: "Verify work authorization and legal documents",
        icon: "⚖️",
        href: "/admin/compliance",
      },
    ],
  },
  {
    title: "IT & SUPPORT",
    items: [
      {
        title: "Help Desk",
        description: "Submit tickets for technical or hardware issues",
        icon: "⌨️",
        href: "/support/it",
      },
      {
        title: "Asset Manager",
        description: "Manage assigned laptops and office equipment",
        icon: "📦",
        href: "/support/assets",
      },
    ],
  },
];
