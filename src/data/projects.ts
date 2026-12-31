export type Diagram = { title: string; layers: { label: string; nodes: string[] }[] };

export type Project = {
  slug: string;
  title: string;
  category: string;
  tone: "cyan" | "violet" | "amber" | "green" | "rose";
  status?: string;
  summary: string;
  highlight: string;
  stack: string[];
  overview: string;
  problem: string;
  role: string[];
  diagram: Diagram;
  challenges: { challenge: string; solution: string }[];
  results: { value: string; label: string }[];
};

export const projects: Project[] = [
  {
    slug: "estimator-tool",
    title: "Estimator Tool",
    category: "Enterprise SaaS · Backend Engineering",
    tone: "cyan",
    summary: "A multi-tenant construction cost estimation platform covering costing workflows, packages, formulas and analytics.",
    highlight: "Project-wide re-evaluation cut from 8–9 minutes to under 15 seconds.",
    stack: ["C#", ".NET 6 Web API", "EF Core", "SQL Server / Azure SQL", "React", "TypeScript", "Azure App Service", "Blob Storage", "Key Vault", "Application Insights", "Hangfire", "SignalR", "JWT", "Entra ID", "MSAL"],
    overview: "An enterprise platform for managing complex construction costing: project data, standard packages, bid packages, user-defined formulas and analytics.",
    problem: "Estimators work with large sets of interdependent numbers. A change to shared data has to flow through every dependent value, correctly and quickly enough that people can keep working.",
    role: [
      "Developed backend functionality with a database-per-tenant architecture and a centralized master database.",
      "Worked across WBS, Costing, Scope, Markups, Bid Packages and Standard Packages.",
      "Built the NCalc-based formula evaluation engine.",
      "Implemented background processing, real-time events, and Azure and authentication integrations.",
    ],
    diagram: { title: "High-level architecture", layers: [
      { label: "Client", nodes: ["React + TypeScript"] },
      { label: "Identity", nodes: ["Entra ID / MSAL", "JWT"] },
      { label: "Services", nodes: [".NET Web API", "Formula engine", "SignalR EventHub", "Hangfire jobs"] },
      { label: "Data", nodes: ["Master database", "Tenant database A", "Tenant database B", "Tenant database C"] },
      { label: "Azure", nodes: ["Blob Storage", "Key Vault", "Application Insights"] },
    ] },
    challenges: [
      { challenge: "Re-evaluating data across a whole project took 8–9 minutes.", solution: "Removed unnecessary EF Core Include operations, eliminated N+1 query patterns, and cached formula and dependency resolution. It now completes in under 15 seconds." },
      { challenge: "Users needed to define their own formulas that refer to other cells, much like a spreadsheet.", solution: "Built an evaluation engine on NCalc supporting 50–60 user-defined formulas with Excel-style cross-cell references." },
      { challenge: "Long-running work should not hold up a user's request.", solution: "Moved package re-evaluation, analytics aggregation, seed-data synchronization and document cleanup into Hangfire background jobs." },
      { challenge: "People viewing a costing needed to know when it was locked or unlocked.", solution: "Integrated SignalR through a custom EventHub that publishes lock events and refreshes the React grid automatically." },
    ],
    results: [
      { value: "97%", label: "less re-evaluation time" },
      { value: "<15s", label: "down from 8–9 minutes" },
      { value: "3", label: "active tenants" },
      { value: "1,000+", label: "estimation operations monthly" },
      { value: "30+", label: "features delivered" },
      { value: "95%", label: "sprint completion rate" },
    ],
  },
  {
    slug: "pearl-ai-assistant",
    title: "Pearl — In-App AI Assistant",
    category: "Generative AI · RAG · Enterprise AI",
    tone: "violet",
    summary: "An assistant inside an enterprise application that answers questions from contextual documents using retrieval-augmented generation.",
    highlight: "Answers are grounded in retrieved documents and shown with source citations.",
    stack: ["Python", "FastAPI", "LangChain", "LangGraph", "RAG", "Azure OpenAI", "Azure AI Search", "Vector Embeddings", "Azure SQL", "React"],
    overview: "Pearl lets users ask questions from within the application and get answers drawn from product documents.",
    problem: "Useful information sits in documents, away from the screen where the question comes up. Answers also need to show where they came from so users can check them.",
    role: [
      "Built document ingestion for PDF and DOCX, with chunking and embedding generation.",
      "Built RAG workflows with LangChain and LangGraph, using Azure AI Search and Azure OpenAI.",
      "Developed the FastAPI endpoints and the React chat interface.",
    ],
    diagram: { title: "Retrieval-augmented generation flow", layers: [
      { label: "Ingestion", nodes: ["PDF / DOCX", "Chunking", "Embeddings", "Azure AI Search"] },
      { label: "Question", nodes: ["React chat", "FastAPI"] },
      { label: "Workflow", nodes: ["LangGraph", "Retrieval", "Azure OpenAI"] },
      { label: "State", nodes: ["Azure SQL checkpoints"] },
      { label: "Answer", nodes: ["Response + source citations"] },
    ] },
    challenges: [
      { challenge: "Documents arrive in different formats and are too long to use whole.", solution: "An ingestion workflow reads PDF and DOCX, splits them into chunks and generates embeddings for vector retrieval." },
      { challenge: "Conversation state has to survive between requests.", solution: "Implemented Azure SQL-backed checkpointing for the graph." },
      { challenge: "A generated answer can take a while to arrive.", solution: "The chat interface polls for response status and shows the answer when it is ready." },
      { challenge: "Users need to be able to verify an answer.", solution: "Responses include citations to the source documents." },
    ],
    results: [],
  },
  {
    slug: "resource-management-tool",
    title: "Project and Resource Management Tool",
    category: "Personal Engineering Project",
    tone: "amber",
    status: "Personal project · scope below is planned, not claimed as complete",
    summary: "A personal project exploring project allocation and resource planning, with a generative AI component.",
    highlight: "A space to design allocation and bench-based team building end to end.",
    stack: [".NET 10", "SQL Server", "React", "FastAPI", "Hangfire", "JWT", "Generative AI"],
    overview: "A project and resource management application focused on who is allocated where, and how to plan the next team.",
    problem: "Planning a team means knowing current allocations and who is available, then matching people to upcoming work.",
    role: ["Personal project: designing the scope and architecture. The stack and features listed here are the ones under discussion."],
    diagram: { title: "Planned architecture (concept)", layers: [
      { label: "Client", nodes: ["React"] },
      { label: "Services", nodes: [".NET API", "FastAPI AI service", "Hangfire jobs"] },
      { label: "Security", nodes: ["JWT"] },
      { label: "Data", nodes: ["SQL Server"] },
    ] },
    challenges: [
      { challenge: "Planned: project management and resource allocation.", solution: "A .NET API over SQL Server as the system of record." },
      { challenge: "Planned: building teams from people on the bench.", solution: "Allocation data drives who is shown as available." },
      { challenge: "Planned: AI-assisted workflows and background processing.", solution: "A separate FastAPI service for AI features and Hangfire for scheduled work." },
    ],
    results: [],
  },
  {
    slug: "opportunitpo",
    title: "OpportuniTPO",
    category: "Android Application",
    tone: "green",
    summary: "An Android app for a college Training and Placement Office to streamline placement activities.",
    highlight: "Brings student data, job postings and placement statistics into one place.",
    stack: ["Android"],
    overview: "An application for a college Training and Placement Office covering its day-to-day placement activities.",
    problem: "A placement office has to keep student records, publish openings and track outcomes. The app was built to streamline that work.",
    role: ["Worked on an Android application covering student data, job postings, placement statistics and placement workflows."],
    diagram: { title: "Feature map", layers: [
      { label: "App", nodes: ["OpportuniTPO"] },
      { label: "Features", nodes: ["Student data", "Job postings", "Placement statistics", "Placement workflows"] },
    ] },
    challenges: [],
    results: [],
  },
  {
    slug: "wedrivers",
    title: "WeDrivers",
    category: "Android Application",
    tone: "rose",
    summary: "An Android app to help drivers collaborate on navigation and find nearby vehicle workshops.",
    highlight: "Location-based discovery of nearby workshops and roadside help.",
    stack: ["Android", "Location services"],
    overview: "An application that connects drivers and points them to help nearby.",
    problem: "A driver on an unfamiliar road may need directions or a workshop quickly. The app aims to make both easier to reach.",
    role: ["Worked on an Android application with location-based functionality, driver collaboration and workshop discovery."],
    diagram: { title: "Feature map", layers: [
      { label: "App", nodes: ["WeDrivers"] },
      { label: "Features", nodes: ["Location", "Driver collaboration", "Nearby workshops", "Roadside assistance"] },
    ] },
    challenges: [],
    results: [],
  },
];
