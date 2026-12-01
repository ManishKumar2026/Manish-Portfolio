export interface ArchitectureStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
}

export interface MetricItem {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: "AI / ML" | "Data Science" | "Python";
  badge?: string;
  thumbnail: string;
  shortDescription: string;
  fullDescription: string;
  problemStatement: string;
  solution: string;
  mainFeatures: string[];
  keyFindings?: string[];
  myContribution: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  hasLiveDemo: boolean;
  hasSourceCode: boolean;
  liveButtonLabel?: string;
  architecture?: ArchitectureStep[];
  metrics?: MetricItem[];
}

export const projectsData: Project[] = [
  {
    id: "kavach-ai",
    slug: "kavach-ai",
    name: "Kavach AI",
    subtitle: "Zero-Trust Runtime Security Platform for Autonomous AI Agents",
    category: "AI / ML",
    badge: "OpenAI Hackathon Top 30%",
    thumbnail: "/images/projects/kavach-preview.svg",
    shortDescription:
      "A production-grade zero-trust security platform that intercepts AI agent tool calls in real time to detect prompt injection, jailbreaks, dynamic risk scoring, and enforce safety policies.",
    fullDescription:
      "During the OpenAI × NamasteDev Codex Hackathon, Manish Kumar and teammate Shivam built Kavach AI—a security platform designed to protect autonomous AI agents from prompt injection, jailbreak attacks, data exfiltration, and tool-misuse vulnerabilities. Kavach AI acts as a zero-trust proxy layer between AI agents and their tools (MCP servers/APIs), inspecting every action in flight, computing dynamic risk scores, and enforcing human-in-the-loop approvals for critical operations.",
    problemStatement:
      "As AI agents gain autonomous capabilities to invoke terminal commands, write to databases, and make arbitrary API calls via standards like Model Context Protocol (MCP), they become prime targets for prompt injection, context poisoning, and unintended destructive operations. Traditional perimeter defenses fail once an attacker manipulates the agent's internal reasoning loop.",
    solution:
      "Kavach AI implements a zero-trust runtime interception gateway. Every single tool call requested by an agent is captured before execution, evaluated through intent analysis and prompt injection heuristic engines, scored against a dynamic risk model with temporal decay, and checked against configurable security policies. Critical actions are routed to a human approval queue, and every event is recorded in a tamper-evident audit log.",
    mainFeatures: [
      "MCP Runtime Interceptor: Intercepts and inspects all tool calls before execution",
      "Intent Analysis Engine: AI-driven intent understanding and risk classification",
      "Prompt Injection Detection: Multi-layer heuristic and semantic attack scanning",
      "Dynamic Risk Scoring: Multi-factor risk calculation with temporal decay",
      "Behavior Learning & Trust Engine: Profiles agent behavioral baselines and flags anomalous drift",
      "Rule-Based Policy Engine: Enforces customizable organizational security constraints",
      "Human Approval Workflow: Pauses critical actions in a real-time review queue",
      "Live WebSocket Dashboard & Audit Logs: Complete real-time telemetry and compliance logs",
    ],
    myContribution:
      "Co-developed Kavach AI alongside teammate Shivam during the OpenAI × NamasteDev Codex Hackathon. Contributed to designing the zero-trust workflow, risk evaluation pipeline, and full-stack real-time dashboard. The project finished in the Top 30% of 2,989 participants across India.",
    technologies: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "Python",
      "PostgreSQL (pgvector)",
      "Redis",
      "WebSockets",
      "sentence-transformers",
      "ONNX Runtime",
      "OpenAI",
    ],
    githubUrl: "https://lnkd.in/gQxzGJHP",
    liveUrl: "https://lnkd.in/gCRicyEK",
    hasLiveDemo: true,
    hasSourceCode: true,
    liveButtonLabel: "Live Demo",
    metrics: [
      { label: "Hackathon Standing", value: "Top 30% (2,989 Devs)" },
      { label: "Evaluation Latency", value: "< 85ms" },
      { label: "Protection Protocol", value: "MCP / API Proxy" },
      { label: "Architecture", value: "Zero-Trust Runtime" },
    ],
    architecture: [
      {
        step: "01",
        title: "Agent Tool Invocations",
        subtitle: "Autonomous LLM / MCP Client",
        description: "Agent issues a tool call (database mutation, file modification, API post).",
        icon: "Bot",
      },
      {
        step: "02",
        title: "Runtime Interception",
        subtitle: "Kavach Gateway Proxy",
        description: "Tool execution is suspended in flight; payload and context are captured.",
        icon: "ShieldAlert",
      },
      {
        step: "03",
        title: "Intent & Injection Scanning",
        subtitle: "NLP Classification + Heuristics",
        description: "Analyzes semantic meaning and scans for prompt injection and jailbreak payloads.",
        icon: "Cpu",
      },
      {
        step: "04",
        title: "Policy & Human Review",
        subtitle: "Zero-Trust Enforcement",
        description: "Passes safe actions, rejects malicious ones, and routes high-risk tasks to human review.",
        icon: "CheckCircle2",
      },
    ],
  },
  {
    id: "netflix-analysis",
    slug: "netflix-analysis",
    name: "Netflix Content & Trend Analysis",
    subtitle: "Exploratory Data Analysis & Strategic Insights across 8,800+ Titles",
    category: "Data Science",
    badge: "8,807 Records Analyzed",
    thumbnail: "/images/projects/netflix-preview.svg",
    shortDescription:
      "Comprehensive exploratory data analysis examining content patterns, genre popularity, movie vs. TV show distributions, and global production trends across 8,800+ Netflix titles.",
    fullDescription:
      "This project performs an in-depth exploratory data analysis (EDA) on the global Netflix Movies and TV Shows dataset comprising 8,807 titles from 1925 to 2021. By leveraging Pandas, NumPy, Matplotlib, and Seaborn, the analysis uncovers structural content patterns, rating concentrations, regional production leaders, and the evolutionary trajectory of Netflix's content catalog over time.",
    problemStatement:
      "Streaming platforms face intense competition and changing subscriber preferences. Understanding how catalog composition evolved—including movie-to-series ratios, duration sweet spots, international production hubs, and content ratings—is critical for data-informed entertainment strategies.",
    solution:
      "Constructed a clean, reproducible Python analytics pipeline that handles missing values, standardizes date formats, parses multi-genre strings, and produces high-impact visual stories. The findings provide quantifiable answers regarding catalogue composition, international growth, and genre dominance.",
    mainFeatures: [
      "Data Cleaning & Imputation: Robust processing of missing director, cast, and country fields",
      "Content Ratio Analysis: Quantified 70% Movies vs 30% TV Shows distribution",
      "Temporal Growth Modeling: Mapped content releases from 1925 to 2021, pinpointing the 2019 peak",
      "Global Content Production Mapping: Analyzed national contributions, highlighting USA (#1) and India (#2)",
      "Rating & Audience Segmentation: Discovered that TV-MA dominates the platform, targeting mature audiences",
      "Duration & Seasonality Profiling: Found 99 minutes as average movie length and 68% of TV series limited to 1 season",
      "Lexical Description Word Cloud: Text analysis highlighting recurring narrative themes across descriptions",
    ],
    keyFindings: [
      "Movies dominate: ~70% of all Netflix titles are movies (6,131 titles vs 2,676 TV shows)",
      "TV-MA is the most common rating: Netflix heavily targets mature adult audiences",
      "Average movie length is ~99 minutes, fitting the global theatrical standard",
      "~68% of all TV shows have only 1 season, reflecting aggressive content experimentation",
      "Content additions peaked in 2019 with over 2,000+ new titles added in that year alone",
      "July sees the highest monthly additions historically",
      "India is the #2 content producer globally with 972 titles, leading in Bollywood & drama releases",
    ],
    myContribution:
      "Engineered the complete exploratory data analysis workflow: raw data ingestion, feature normalization, statistical querying, visualization design, and documentation in a clean, reproducible Jupyter Notebook on GitHub.",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "WordCloud",
      "Jupyter Notebook",
    ],
    githubUrl: "https://github.com/ManishKumar2026/Netflix-Analysis",
    liveUrl: undefined,
    hasLiveDemo: false,
    hasSourceCode: true,
    liveButtonLabel: "EDA Notebook Only",
    metrics: [
      { label: "Titles Analyzed", value: "8,807 Records" },
      { label: "Time Span", value: "1925 – 2021" },
      { label: "India Titles", value: "972 (#2 Globally)" },
      { label: "Primary Tools", value: "Pandas & Seaborn" },
    ],
  },
];
