import type { Capability } from "./types";

/** Grouped by engineering discipline. Technologies support each line; they aren't the point. */
export const capabilities: Capability[] = [
  {
    discipline: "Backend engineering",
    summary:
      "APIs and services that stay correct under retries, load and change.",
    practice: [
      "API design",
      "authentication and authorization",
      "third-party integrations with banks, open banking, payments, accounting and messaging",
    ],
    tools: [
      "Node.js",
      "TypeScript",
      "NestJS",
      "Express",
      "AdonisJS",
      "Go",
      "Java",
      "Spring Boot",
      "PHP",
      "Laravel",
    ],
  },
  {
    discipline: "Distributed systems",
    summary:
      "Systems where the network fails, messages repeat and work happens later.",
    practice: [
      "Idempotency",
      "the transactional outbox",
      "event-driven design and message queues",
      "background processing",
      "microservices",
      "real-time updates over WebSockets",
    ],
    tools: ["Kafka", "RabbitMQ", "Redis", "WebSockets"],
  },
  {
    discipline: "Databases and data architecture",
    summary: "Data models that keep money and records consistent.",
    practice: [
      "Double-entry ledgers",
      "transactions and concurrency control",
      "reconciliation",
      "schema design and indexing",
      "large-scale data migration",
    ],
    tools: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  },
  {
    discipline: "Frontend engineering",
    summary: "Interfaces for the products I also build the backends for.",
    practice: [
      "Component architecture",
      "typed, maintainable frontends",
      "responsive interfaces",
    ],
    tools: ["React", "Next.js", "Vue", "Nuxt", "Angular", "TypeScript"],
  },
  {
    discipline: "Mobile engineering",
    summary: "Cross-platform apps, and the payment SDKs they depend on.",
    practice: [
      "Cross-platform apps",
      "open-source Fincra Checkout SDKs for both Flutter and React Native",
    ],
    tools: ["Flutter", "Dart", "React Native"],
  },
  {
    discipline: "Infrastructure and DevOps",
    summary: "Getting software into production and keeping it healthy there.",
    practice: [
      "Containerised deployment",
      "CI/CD",
      "caching for performance",
      "monitoring and production reliability",
    ],
    tools: [
      "AWS",
      "DigitalOcean",
      "Cloudflare",
      "Terraform",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "Prometheus",
      "Grafana",
      "AWS CloudWatch",
      "Sentry",
      "Linux",
    ],
    groups: [
      ["Cloud", ["AWS", "DigitalOcean", "Cloudflare"]],
      ["Infrastructure as code", ["Terraform"]],
      ["Containers and orchestration", ["Docker", "Kubernetes"]],
      ["CI/CD", ["GitHub Actions"]],
      ["Monitoring and observability", ["Prometheus", "Grafana", "AWS CloudWatch", "Sentry"]],
      ["Operating systems", ["Linux"]],
    ],
  },
];

export const alsoUse =
  "LLM integrations with OpenAI APIs, automation with n8n, and Claude Code in my day-to-day workflow.";
