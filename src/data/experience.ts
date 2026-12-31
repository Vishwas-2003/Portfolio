export type Role = {
  id: string;
  title: string;
  org: string;
  period: string;
  short: string;
  stage: string;
  points: string[];
};

/** Oldest first: the timeline reads as a progression. */
export const roles: Role[] = [
  {
    id: "celebal",
    title: "Cloud Computing Intern",
    org: "Celebal Technologies",
    period: "April 2024 – July 2024",
    short: "Apr 2024",
    stage: "Explore",
    points: [
      "Gained hands-on experience with Microsoft Azure.",
      "Explored virtual machines, networking and load balancing.",
      "Developed foundational cloud computing knowledge.",
    ],
  },
  {
    id: "trainee",
    title: "Trainee",
    org: "In Time Tec",
    period: "January 2025 – June 2025",
    short: "Jan 2025",
    stage: "Learn",
    points: [
      "Started my professional software engineering journey.",
      "Worked with C#, .NET and SQL Server.",
      "Assisted with backend development and debugging.",
      "Learned enterprise development practices and Agile workflows.",
    ],
  },
  {
    id: "junior",
    title: "Junior Software Engineer",
    org: "In Time Tec",
    period: "July 2025 – September 2026",
    short: "Jul 2025",
    stage: "Build",
    points: [
      "Engineered backend modules for a multi-tenant construction cost estimation platform with a database-per-tenant architecture and a centralized master database.",
      "Supported 3 active tenants and 1,000+ cost estimation operations monthly.",
      "Built an NCalc-based formula engine supporting 50–60 user-defined formulas with Excel-style cross-cell references.",
      "Delivered 30+ features across Data Re-evaluation, Work Breakdown Structure, Data Analytics, Data Import, Standard Package and Costing Details.",
      "Maintained a 95% sprint completion rate.",
      "Implemented Hangfire jobs for package re-evaluation, analytics aggregation, seed-data synchronization and document cleanup.",
      "Integrated SignalR through a custom EventHub for real-time costing lock/unlock events and automatic React grid refresh.",
      "Integrated Azure Blob Storage, Application Insights and Key Vault, and secured APIs with JWT and Microsoft Entra ID (MSAL).",
      "Developed Pearl, an in-app AI assistant using FastAPI, LangGraph, RAG, Azure OpenAI and Azure AI Search.",
    ],
  },
  {
    id: "engineer",
    title: "Software Engineer",
    org: "In Time Tec",
    period: "October 2026 – Present",
    short: "Oct 2026",
    stage: "Own",
    points: [
      "Mentoring 3+ junior developers through technical guidance, code reviews, debugging support and knowledge sharing.",
      "Conducted 10+ technical interviews for .NET developer candidates, covering C#, .NET, SQL, REST APIs, Entity Framework Core, problem solving and engineering fundamentals.",
      "Contributing to technical design decisions and backend problem solving.",
      "Improving code quality and supporting engineering deliverables.",
      "Taking greater ownership of development activities.",
    ],
  },
];
