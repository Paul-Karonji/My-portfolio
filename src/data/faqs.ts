export interface FAQItem {
  question: string;
  answer: string;
}

export const faqs: FAQItem[] = [
  {
    question: "Where are you working now?",
    answer: "I am a Full-Stack Developer at Cres Dynamics, a Nairobi software engineering company building AI systems, business operating systems, and custom platforms for growing companies. Before that I was Lead Engineer at WIK Technologies, where I built the WIK POS family and WIK HMS. I am not taking on freelance or consulting work."
  },
  {
    question: "How fast have you shipped production systems?",
    answer: "Focused integrations such as a KRA eTIMS worker, an M-Pesa Daraja payment pipeline, or an MCP server have typically gone from design to production in 1 to 3 weeks. Larger platforms such as multi-tenant SaaS, offline-first suites, and hospital systems have taken 4 to 8 weeks to a first production release."
  },
  {
    question: "How do you handle offline-first data synchronization?",
    answer: "I utilize local-first architectures with embedded SQLite (via Expo SQLite or better-sqlite3) paired with an idempotent, sequence-stamped change log. Local mutations occur instantly with zero latency. When connectivity resumes, a deterministic synchronization worker uploads changes and resolves concurrency using monotonic timestamps or server-side CRDTs."
  },
  {
    question: "Have you worked extensively with African payment rails and regulatory compliance?",
    answer: "Yes. I have architected and deployed production systems integrating M-Pesa Daraja (automated STK Push and C2B Paybill webhook queues with reversal handling), Paystack recurring subscriptions, and Kenya Revenue Authority (KRA) eTIMS OSCU/VSCU automated fiscalization using AES-256 encrypted credential stores."
  },
  {
    question: "What technologies and architectures do you specialize in?",
    answer: "On the backend: Go (high-concurrency goroutines, channels, WebSockets), NestJS 11, Node.js, Laravel 12, PostgreSQL, and MySQL. On the frontend and mobile: Next.js 15/16, React 19, React Native (Expo 57), and Electron. In security & AI: Model Context Protocol (MCP) servers, zero-knowledge Web Crypto (PBKDF2/AES-GCM-256), and Dockerized microservices."
  },
  {
    question: "How can I reach you?",
    answer: "Email me at karonjipaul.w@gmail.com or connect on LinkedIn. I am happy to talk engineering, Kenya's payment rails, or AI agent tooling, and I usually reply within 24 hours."
  }
];
