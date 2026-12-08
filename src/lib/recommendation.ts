
import type { Requirements } from "@/components/ProjectRequirements";

const configurations = {
  "AI & Automation": {
    stack: ["Python", "FastAPI", "React", "PostgreSQL", "OpenAI API"],
    features: [
      "Intelligent workflow automation",
      "AI-powered data processing",
      "Analytics dashboard",
      "Third-party API integration",
      "Monitoring and reporting"
    ],
    baseCost: 80000,
    baseWeeks: 6
  },
  "Web Development": {
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Vercel"],
    features: [
      "Responsive user interface",
      "User authentication",
      "REST API integration",
      "Admin dashboard",
      "Database management"
    ],
    baseCost: 50000,
    baseWeeks: 4
  },
  "Mobile Development": {
    stack: ["React Native", "Expo", "Node.js", "PostgreSQL", "Firebase"],
    features: [
      "Cross-platform mobile application",
      "User authentication",
      "Push notifications",
      "Backend API integration",
      "Application analytics"
    ],
    baseCost: 70000,
    baseWeeks: 6
  },
  "Cloud Solutions": {
    stack: ["AWS", "Docker", "Terraform", "GitHub Actions", "CloudWatch"],
    features: [
      "Cloud infrastructure setup",
      "Automated deployment pipeline",
      "Security and access management",
      "Infrastructure monitoring",
      "Backup and recovery"
    ],
    baseCost: 60000,
    baseWeeks: 4
  }
};

export const supportedServices = Object.keys(configurations);

export interface Recommendation {
  projectName: string;
  service: string;
  stack: string[];
  features: string[];
  minCost: number;
  maxCost: number;
  minWeeks: number;
  maxWeeks: number;
  budgetStatus: string;
  timelineStatus: string;
  roadmap: {
    phase: string;
    description: string;
  }[];
}

export function generateRecommendation(
  service: string,
  requirements: Requirements
): Recommendation {
  const config =
    configurations[service as keyof typeof configurations];

  if (!config) {
    throw new Error("Unsupported service");
  }

  const complexityMultiplier =
    requirements.complexity.startsWith("Advanced")
      ? 2.5
      : requirements.complexity.startsWith("Intermediate")
      ? 1.6
      : requirements.complexity === "Not sure"
      ? 1.5
      : 1;

  const sizeMultiplier =
    requirements.businessSize === "Enterprise"
      ? 1.8
      : requirements.businessSize === "Medium Business"
      ? 1.4
      : requirements.businessSize === "Small Business"
      ? 1.2
      : 1;

  const minCost =
    Math.round(
      (config.baseCost *
        complexityMultiplier *
        sizeMultiplier) / 1000
    ) * 1000;

  const maxCost = Math.round((minCost * 1.5) / 1000) * 1000;

  const minWeeks = Math.ceil(
    config.baseWeeks * complexityMultiplier * sizeMultiplier
  );

  const maxWeeks = Math.ceil(minWeeks * 1.3);

  const budgetLimits: Record<string, number> = {
    "Below ₹50,000": 50000,
    "₹50,000 - ₹1,00,000": 100000,
    "₹1,00,000 - ₹5,00,000": 500000,
    "₹5,00,000 - ₹10,00,000": 1000000
  };

  const budgetLimit = budgetLimits[requirements.budget];

  let budgetStatus = "Budget requires further discussion.";

  if (budgetLimit !== undefined) {
    budgetStatus =
      maxCost <= budgetLimit
        ? "Estimated cost fits within your selected budget ceiling."
        : minCost <= budgetLimit
        ? "Part of the estimated cost range fits your budget. Consider an MVP."
        : "Estimated cost exceeds your budget. Consider reducing the initial scope.";
  } else if (requirements.budget === "Above ₹10,00,000") {
    budgetStatus =
      "Confirm your maximum budget during consultation.";
  }

  const timelineLimits: Record<string, number> = {
    "Within 1 month": 4,
    "1 - 3 months": 13,
    "3 - 6 months": 26
  };

  const timelineLimit = timelineLimits[requirements.timeline];

  let timelineStatus =
    "Timeline can be finalized during project consultation.";

  if (timelineLimit !== undefined) {
    timelineStatus =
      maxWeeks <= timelineLimit
        ? "The estimated timeline fits your target."
        : minWeeks <= timelineLimit
        ? "Your target timeline may be achievable with careful planning."
        : "Your timeline may require a reduced initial scope.";
  }

  const features = [...config.features];

  if (requirements.complexity.startsWith("Advanced")) {
    features.push(
      "Advanced security and access controls",
      "Scalability and performance optimization"
    );
  }

  if (requirements.businessSize === "Enterprise") {
    features.push(
      "Role-based access management",
      "Audit logging and compliance review"
    );
  }

  return {
    projectName: requirements.projectName,
    service,
    stack: config.stack,
    features,
    minCost,
    maxCost,
    minWeeks,
    maxWeeks,
    budgetStatus,
    timelineStatus,
    roadmap: [
      {
        phase: "Discovery & Planning",
        description:
          "Understand business objectives, validate requirements and finalize project scope."
      },
      {
        phase: "Design & Architecture",
        description:
          "Create user experience designs and define the technical architecture."
      },
      {
        phase: "Development",
        description:
          "Implement core features, backend services and required integrations."
      },
      {
        phase: "Testing & Optimization",
        description:
          "Perform functional, security, performance and usability testing."
      },
      {
        phase: "Deployment & Support",
        description:
          "Deploy the solution and establish monitoring and maintenance processes."
      }
    ]
  };
}
