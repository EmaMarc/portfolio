import type { LocalizedText } from "./types";

type AiCredential = {
  id: string;
  name: string;
  level: "Advanced" | "Intermediate" | "Introductory";
  issued: string;
  url?: string;
  image?: {
    src: string;
    alt: LocalizedText;
    width: number;
    height: number;
  };
};

export const aiEngineering = {
  heading: "AI Engineering",
  gear: {
    title: "Google GEAR",
    year: "2026",
    description: {
      es: "Formación de Google GEAR en Google Skills: aplicaciones basadas en LLM con Gemini, agentes con Google ADK, arquitecturas multiagente, evaluación y despliegue en Google Cloud.",
      en: "Google GEAR training on Google Skills: LLM-powered applications with Gemini, agents built with Google ADK, multi-agent architectures, evaluation, and deployment on Google Cloud.",
    },
    results: [
      { name: "GENAI129 Paint Agent Challenge Lab", score: "100/100" },
      { name: "Build Multi-Agent Systems with ADK", score: "100/100" },
      { name: "A2A Remote Agent Integration", score: "4/4" },
    ],
  },
  paintAgent: {
    title: "Paint Agent",
    summary: {
      es: "Recupera datos de productos desde documentos empresariales con Vertex AI Search, mantiene estado de sesión y delega búsqueda y planificación. Una herramienta determinista calcula cobertura, cantidades y costos.",
      en: "Retrieves product data from enterprise documents with Vertex AI Search, maintains session state, and delegates retrieval and planning. A deterministic tool calculates coverage, quantities, and costs.",
    },
    environment: {
      es: "Desplegado y evaluado en un entorno temporal de laboratorio de Google Cloud Agent Runtime.",
      en: "Deployed and assessed in a temporary Google Cloud Agent Runtime lab environment.",
    },
  },
  capabilities: [
    {
      id: "agents",
      title: {
        es: "Desarrollo de agentes y aplicaciones con LLM",
        en: "Agent & LLM Application Development",
      },
      detail: {
        es: "Python, Gemini y Google ADK para desarrollar aplicaciones con LLM y agentes especializados.",
        en: "Python, Gemini, and Google ADK for LLM applications and specialized agents.",
      },
    },
    {
      id: "multi-agent",
      title: {
        es: "Sistemas multiagente",
        en: "Multi-Agent Systems",
      },
      detail: {
        es: "Orquestación y flujos secuenciales, paralelos e iterativos; delegación y A2A practicados en laboratorios evaluados.",
        en: "Orchestration and sequential, parallel, and iterative workflows; delegation and A2A practiced in assessed labs.",
      },
    },
    {
      id: "knowledge",
      title: {
        es: "Conocimiento y contexto",
        en: "Knowledge & Context",
      },
      detail: {
        es: "RAG, grounding, Agent Search y Vertex AI Search; búsqueda documental y Session State aplicados. Memory Bank estudiado, sin implementación verificada.",
        en: "RAG, grounding, Agent Search, and Vertex AI Search; document retrieval and Session State applied. Memory Bank studied, without a verified implementation.",
      },
    },
    {
      id: "operations",
      title: {
        es: "Integración y operaciones cloud",
        en: "Integration & Cloud Operations",
      },
      detail: {
        es: "MCP practicado parcialmente; Chainlit, Cloud Run y Agent Runtime. Evaluación, observabilidad y fundamentos de IAM.",
        en: "MCP practiced partially; Chainlit, Cloud Run, and Agent Runtime. Evaluation, observability, and IAM fundamentals.",
      },
    },
  ],
  technologies: [
    "Python",
    "Gemini",
    "Google ADK",
    "Google Cloud",
    "Vertex AI",
    "Cloud Run",
    "Agent Runtime",
    "Chainlit",
    "MCP",
    "A2A",
  ],
  credentials: [
    {
      id: "deploy-multi-agent",
      name: "Deploy Multi-Agent Architectures",
      level: "Advanced",
      issued: "2026-11-02",
    },
    {
      id: "orchestrate-gemini-enterprise",
      name: "Orchestrate Multi-agent Workflows with Gemini Enterprise",
      level: "Advanced",
      issued: "2026-10-27",
    },
    {
      id: "engineer-adk-agents",
      name: "Engineer AI Agents with Agent Development Kit (ADK)",
      level: "Intermediate",
      issued: "2026-08-21",
    },
    {
      id: "first-gemini-enterprise-app",
      name: "Create Your First Gemini Enterprise Application",
      level: "Introductory",
      issued: "2026-08-20",
    },
  ] as readonly AiCredential[],
  credlyProfile: "https://www.credly.com/users/emanuel-marcello",
} as const;

export const aiEngineeringCopy = {
  es: {
    capabilitiesHeading: "Capacidades técnicas",
    credentialsHeading: "Credenciales verificadas",
    credentialsIssuer: "Google Cloud Skill Badge",
    credentialsLink: "Ver perfil público en Credly",
    externalSuffix: "abre en una nueva pestaña",
    gearResults: "Laboratorios y evaluaciones",
    levelAdvanced: "Avanzado",
    levelIntermediate: "Intermedio",
    levelIntroductory: "Introductorio",
  },
  en: {
    capabilitiesHeading: "Technical capabilities",
    credentialsHeading: "Verified credentials",
    credentialsIssuer: "Google Cloud Skill Badge",
    credentialsLink: "View public Credly profile",
    externalSuffix: "opens in a new tab",
    gearResults: "Labs and assessments",
    levelAdvanced: "Advanced",
    levelIntermediate: "Intermediate",
    levelIntroductory: "Introductory",
  },
} as const;
