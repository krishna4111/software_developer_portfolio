export interface SkillGroup {
  readonly id: string;
  readonly category: string;
  readonly description: string;
  readonly items: readonly string[];
  readonly isLearning?: boolean;
}

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: 'backend',
    category: 'Backend',
    description: 'Core APIs, real-time messaging, auth, and microservice architecture.',
    items: [
      'Node.js',
      'Express.js',
      'NestJS',
      'Koa.js',
      'REST APIs',
      'Webhooks',
      'WebSockets',
      'Microservices',
      'JWT',
      'RBAC',
      'Zod',
      'Multer',
      'Firebase Cloud Messaging',
    ],
  },
  {
    id: 'databases-queues',
    category: 'Databases & Queues',
    description: 'Relational & document stores, caching, indexing, and background job queues.',
    items: [
      'MySQL',
      'MongoDB',
      'PostgreSQL',
      'Supabase',
      'pgvector',
      'Prisma ORM',
      'Redis',
      'BullMQ',
      'RabbitMQ',
      'Indexing & query optimization',
      'Multi-tenant database design',
    ],
  },
  {
    id: 'frontend',
    category: 'Frontend',
    description: 'Type-safe client applications and predictable server-state management.',
    items: [
      'React.js',
      'Next.js',
      'TypeScript',
      'Redux',
      'Redux Toolkit',
      'RTK Query',
      'TanStack Query',
      'Tailwind CSS',
      'HTML5 & CSS3',
    ],
  },
  {
    id: 'devops-tools',
    category: 'DevOps & Tools',
    description: 'Linux server operations, process management, storage, and code quality.',
    items: [
      'Linux VPS',
      'PM2 (cluster mode)',
      'Shell deployment scripts',
      'Git & GitHub',
      'Husky',
      'Postman',
      'AWS (S3, EC2)',
      'OVH S3',
      'Structured logging',
    ],
  },
  {
    id: 'integrations',
    category: 'Integrations',
    description: 'Production payment gateways, messaging APIs, LLMs, and CRM sync.',
    items: ['Razorpay', 'Meta WhatsApp Cloud API', 'OpenAI API', 'HubSpot', 'Zoho CRM'],
  },
  {
    id: 'learning',
    category: 'Currently Learning',
    description: 'Expanding infrastructure automation, backend languages, and AI workflows.',
    items: ['Docker', 'CI/CD', 'Python', 'AI/RAG', 'System design'],
    isLearning: true,
  },
] as const;
