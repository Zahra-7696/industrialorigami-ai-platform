const defaultKnowledgeHubUrl =
  process.env.NODE_ENV === "production"
    ? "https://hub.industrialorigami.ai/login"
    : "http://127.0.0.1:3001/login";

export const knowledgeHubUrl =
  process.env.NEXT_PUBLIC_KNOWLEDGEHUB_URL?.trim() ||
  defaultKnowledgeHubUrl;
