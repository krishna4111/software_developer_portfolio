import { STATS } from './stats';

export interface DiagramStep {
  readonly from: string;
  readonly arrowLabel?: string;
  readonly to: readonly string[];
  readonly note?: string;
}

export interface ProjectLink {
  readonly label: string;
  readonly href: string;
}

export interface ProjectCaseStudy {
  readonly id: string;
  readonly title: string;
  readonly tagline: string;
  readonly kind: 'Employer Work' | 'Personal Project';
  readonly confidentialityNote?: string;
  readonly summaryMetric: string;
  readonly problem: string;
  readonly approach: string;
  readonly stack: readonly string[];
  readonly result: string;
  readonly diagramSummary: string;
  readonly diagramFlows: readonly DiagramStep[];
  readonly links?: readonly ProjectLink[];
}

export const PROJECTS: readonly ProjectCaseStudy[] = [
  {
    id: 'reallist',
    title: 'Reallist',
    tagline: 'Digital checklist & quality-management platform for hospital accreditation',
    kind: 'Employer Work',
    confidentialityNote:
      'Employer work — described at a high architectural level with no client names, hospital names, screenshots, or internal details.',
    summaryMetric: `${STATS.dashboardApiBefore} → ${STATS.dashboardApiAfter} API · ${STATS.platformUsers} users`,
    problem:
      'Legacy Laravel + Svelte product suffered from slow dashboard queries, weak tenant isolation, and error-prone manual deployments.',
    approach: `Migrated to React + Node.js with a hybrid multi-tenant design (shared DB with org isolation plus dedicated DBs for larger tenants), JWT auth, RBAC, Redis caching, BullMQ, Firebase notifications, webhooks, S3-compatible storage, AI-generated and translated checklists, and a notification microservice with ${STATS.failoverCronWorkers} failover cron workers.`,
    stack: [
      'Node.js',
      'Express',
      'React',
      'MySQL',
      'Prisma',
      'Redis',
      'BullMQ',
      'JWT & RBAC',
      'Firebase',
      'S3 Storage',
    ],
    result: `Cut the critical dashboard API from ${STATS.dashboardApiBefore} to ${STATS.dashboardApiAfter}, serving about ${STATS.platformUsers} users in production.`,
    diagramSummary:
      'Client sends requests to the Express API, which resolves the tenant to either a shared or dedicated database, reads/writes Redis cache, and dispatches notification jobs through BullMQ to 2 failover cron workers and Firebase.',
    diagramFlows: [
      {
        from: 'Client (React)',
        arrowLabel: 'HTTPS + JWT',
        to: ['API (Express)'],
      },
      {
        from: 'API (Express)',
        arrowLabel: 'Tenant Resolver',
        to: ['Shared DB (Org Isolation)', 'Dedicated DB (Large Tenants)'],
      },
      {
        from: 'API (Express)',
        arrowLabel: 'Read / Invalidate',
        to: ['Redis Cache'],
      },
      {
        from: 'API (Express)',
        arrowLabel: 'Enqueue Jobs',
        to: ['BullMQ'],
        note: `Dispatches to Notification Service (${STATS.failoverCronWorkers} failover cron workers) → Firebase Cloud Messaging`,
      },
    ],
  },
  {
    id: 'sirpesu',
    title: 'Sirpesu',
    tagline: 'WhatsApp CRM with prepaid usage billing and campaign pipelines',
    kind: 'Employer Work',
    confidentialityNote:
      'Live employer product — described at a high architectural level with no customer data or screenshots.',
    summaryMetric: 'Idempotent Razorpay wallet + campaign queues',
    problem:
      'The CRM product needed accurate usage-based billing per workspace and reliable, non-blocking WhatsApp campaign delivery.',
    approach:
      'Built a prepaid wallet with a per-workspace payment calculation module, Razorpay top-ups with idempotency keys and signature-verified webhooks, Meta webhooks for incoming messages and template approvals, BullMQ queues for campaigns, WebSockets for real-time inbox updates, and automated MongoDB backups.',
    stack: [
      'Next.js',
      'TypeScript',
      'Redux Toolkit',
      'Express',
      'MongoDB',
      'Redis',
      'BullMQ',
      'WebSockets',
      'Meta WhatsApp Cloud API',
      'Razorpay',
    ],
    result:
      'Workspaces must hold a verified balance before sending campaigns, and duplicate or retried payment webhook events never double-credit a wallet.',
    diagramSummary:
      'Three core pipelines: Razorpay webhooks pass signature and idempotency checks before updating the wallet ledger; Meta API webhooks flow through queues to the live WebSocket inbox; campaign sends flow via BullMQ to Meta API with wallet balance deduction.',
    diagramFlows: [
      {
        from: 'Razorpay',
        arrowLabel: 'Webhook (Signature + Idempotency Key)',
        to: ['Wallet Ledger (Credit Once)'],
      },
      {
        from: 'Meta WhatsApp API',
        arrowLabel: 'Incoming Webhook → Queue',
        to: ['Live Inbox via WebSocket'],
      },
      {
        from: 'Campaign Trigger',
        arrowLabel: 'BullMQ Worker',
        to: ['Meta API + Atomic Wallet Deduction'],
      },
    ],
  },
  {
    id: 'social-microservices',
    title: 'Social Media Application',
    tagline: 'Event-driven microservices backend with API Gateway & message broker',
    kind: 'Personal Project',
    summaryMetric: 'API Gateway + RabbitMQ + BullMQ',
    problem:
      'Monolithic social backends tightly couple authentication, user profiles, and post feeds, making independent scaling and async workloads harder.',
    approach:
      'Built a dedicated Auth Service (JWT), an API Gateway that routes and secures requests to the User and Post services, RabbitMQ for asynchronous service-to-service communication, Redis with BullMQ for caching and background jobs, and centralized logging across services.',
    stack: ['Node.js', 'Express', 'MongoDB', 'Redis', 'BullMQ', 'RabbitMQ', 'JWT', 'Microservices'],
    result:
      'Cleanly decoupled service boundaries with async event propagation, centralized request routing, and observable cross-service logs.',
    diagramSummary:
      'Client hits the API Gateway, which routes authenticated traffic to Auth, User, and Post services communicating asynchronously over RabbitMQ with Redis and BullMQ workers.',
    diagramFlows: [
      {
        from: 'Client',
        arrowLabel: 'REST + JWT',
        to: ['API Gateway'],
      },
      {
        from: 'API Gateway',
        arrowLabel: 'Route & Verify',
        to: ['Auth Service', 'User Service', 'Post Service'],
      },
      {
        from: 'Services ↔ RabbitMQ',
        arrowLabel: 'Async Events & Cache',
        to: ['Redis + BullMQ Workers'],
      },
    ],
    links: [
      {
        label: 'GitHub Repository',
        href: 'https://github.com/krishna4111/Backend-microservice-social-media-application',
      },
    ],
  },
  {
    id: 'ai-streaming-chat',
    title: 'AI Streaming Chat Application',
    tagline: 'Token-by-token LLM response streaming over Server-Sent Events',
    kind: 'Personal Project',
    summaryMetric: 'Real-time SSE token streaming',
    problem:
      'Standard request/response endpoints force users to wait for the entire LLM completion before seeing output, hurting perceived responsiveness.',
    approach:
      'Built an Express proxy around the OpenAI API that streams completion chunks over Server-Sent Events (SSE) directly to a responsive React chat client.',
    stack: ['React', 'Node.js', 'Express', 'OpenAI API', 'Server-Sent Events'],
    result:
      'Delivers immediate first-token feedback and smooth incremental rendering without exposing API keys to the browser.',
    diagramSummary:
      'OpenAI API streams tokens to the Express proxy, which forwards an SSE stream directly into the React chat UI.',
    diagramFlows: [
      {
        from: 'OpenAI API',
        arrowLabel: 'Token Stream',
        to: ['Express Proxy'],
      },
      {
        from: 'Express Proxy',
        arrowLabel: 'SSE (text/event-stream)',
        to: ['React Chat UI'],
      },
    ],
    links: [
      {
        label: 'GitHub Repository',
        href: 'https://github.com/krishna4111/beginner-open-ai-chat-app',
      },
    ],
  },
  {
    id: 'rag-document-reader',
    title: 'RAG Document Reader',
    tagline: 'Semantic document Q&A powered by Supabase Postgres and pgvector',
    kind: 'Personal Project',
    summaryMetric: 'Supabase Postgres + pgvector RAG',
    problem:
      'Searching long documents manually or via exact keyword matching misses semantic context and makes extracting accurate answers tedious.',
    approach:
      'Built a Retrieval-Augmented Generation (RAG) document reader that splits documents into chunks, generates embeddings, stores and indexes vectors in Supabase Postgres with pgvector, and runs similarity search to retrieve relevant context before generating grounded answers.',
    stack: [
      'Supabase',
      'PostgreSQL',
      'pgvector',
      'RAG Pipeline',
      'Vector Embeddings',
      'Node.js',
      'TypeScript',
      'React',
    ],
    result:
      'Enables natural-language querying over uploaded documents with fast semantic retrieval directly from Postgres via pgvector.',
    diagramSummary:
      'Documents are chunked, embedded, and stored in Supabase Postgres (pgvector); incoming user queries are embedded and matched via vector similarity search to supply top-k context for grounded responses.',
    diagramFlows: [
      {
        from: 'Document Upload',
        arrowLabel: 'Chunk + Generate Embeddings',
        to: ['Supabase Postgres (pgvector)'],
      },
      {
        from: 'User Query',
        arrowLabel: 'Embed & Cosine Similarity',
        to: ['pgvector Index (Top-K Chunks)'],
      },
      {
        from: 'Top-K Context + Query',
        arrowLabel: 'Grounded Prompt',
        to: ['LLM Answer with Document Context'],
      },
    ],
  },
] as const;
