export type PlanLimit = {
  maxFileSizeMB: number;
  dailyConversions: number;
  priority: boolean;
  allowedTools: string[]; // '*' for all
};

export const PLAN_LIMITS: Record<string, PlanLimit> = {
  "Guest": {
    maxFileSizeMB: 5,
    dailyConversions: 3,
    priority: false,
    allowedTools: ["jpg-to-png", "png-to-jpg", "pdf-to-text"]
  },
  "Free": {
    maxFileSizeMB: 10,
    dailyConversions: 10,
    priority: false,
    allowedTools: ["*"]
  },
  "Pro": {
    maxFileSizeMB: 100,
    dailyConversions: 1000,
    priority: true,
    allowedTools: ["*"]
  },
  "Enterprise": {
    maxFileSizeMB: 1024,
    dailyConversions: 10000,
    priority: true,
    allowedTools: ["*"]
  }
};

export const DEFAULT_PLAN = "Guest";
