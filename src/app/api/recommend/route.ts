
import { NextResponse } from "next/server";
import {
  generateRecommendation,
  supportedServices
} from "@/lib/recommendation";
import { getSupabase } from "@/lib/supabase";
import type { Requirements } from "@/components/ProjectRequirements";

const MAX_BODY_SIZE = 16 * 1024;
const RATE_LIMIT = 15;
const RATE_WINDOW = 60 * 1000;
const MAX_CLIENTS = 10000;

const requestTracker = new Map<
  string,
  { count: number; expiresAt: number }
>();

function checkRateLimit(request: Request) {
  const now = Date.now();

  for (const [key, value] of requestTracker) {
    if (value.expiresAt <= now) {
      requestTracker.delete(key);
    }
  }

  const ip =
    request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";

  const existing = requestTracker.get(ip);

  if (existing) {
    if (existing.count >= RATE_LIMIT) {
      return false;
    }

    existing.count += 1;
    return true;
  }

  if (requestTracker.size >= MAX_CLIENTS) {
    return false;
  }

  requestTracker.set(ip, {
    count: 1,
    expiresAt: now + RATE_WINDOW
  });

  return true;
}

function errorResponse(message: string, status: number) {
  return NextResponse.json(
    { success: false, message },
    { status }
  );
}

async function readRequestBody(request: Request) {
  if (!request.body) {
    return { status: 400, body: null };
  }

  const reader = request.body.getReader();
  const decoder = new TextDecoder();

  let size = 0;
  let content = "";

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      size += value.byteLength;

      if (size > MAX_BODY_SIZE) {
        await reader.cancel();
        return { status: 413, body: null };
      }

      content += decoder.decode(value, { stream: true });
    }

    content += decoder.decode();

    return {
      status: 200,
      body: JSON.parse(content)
    };
  } catch {
    return { status: 400, body: null };
  } finally {
    reader.releaseLock();
  }
}

const allowedValues = {
  businessSize: [
    "Individual / Freelancer",
    "Startup",
    "Small Business",
    "Medium Business",
    "Enterprise"
  ],
  budget: [
    "Below ₹50,000",
    "₹50,000 - ₹1,00,000",
    "₹1,00,000 - ₹5,00,000",
    "₹5,00,000 - ₹10,00,000",
    "Above ₹10,00,000",
    "Not decided yet"
  ],
  timeline: [
    "Within 1 month",
    "1 - 3 months",
    "3 - 6 months",
    "More than 6 months",
    "Flexible"
  ],
  complexity: [
    "Basic - Essential features",
    "Intermediate - Multiple features",
    "Advanced - Complex integrations",
    "Not sure"
  ]
};

export async function GET() {
  return NextResponse.json({
    success: true,
    message: "Cynbit Smart Project Advisor API",
    version: "1.0.0",
    supportedServices
  });
}

export async function POST(request: Request) {
  try {
    if (!checkRateLimit(request)) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many requests. Please try again in a minute."
        },
        {
          status: 429,
          headers: {
            "Retry-After": "60"
          }
        }
      );
    }

    const contentType =
      request.headers.get("content-type") || "";

    if (
      contentType.split(";")[0].trim().toLowerCase() !==
      "application/json"
    ) {
      return errorResponse(
        "Content-Type must be application/json",
        415
      );
    }

    const contentLength = Number(
      request.headers.get("content-length") || "0"
    );

    if (contentLength > MAX_BODY_SIZE) {
      return errorResponse("Request body is too large", 413);
    }

    const parsed = await readRequestBody(request);

    if (parsed.status === 413) {
      return errorResponse("Request body is too large", 413);
    }

    const body = parsed.body;

    if (
      !body ||
      typeof body !== "object" ||
      Array.isArray(body)
    ) {
      return errorResponse("Invalid request body", 400);
    }

    const { service, requirements } = body;

    if (
      typeof service !== "string" ||
      !supportedServices.some((item) => item === service)
    ) {
      return errorResponse("Invalid service selected", 400);
    }

    if (
      !requirements ||
      typeof requirements !== "object" ||
      Array.isArray(requirements)
    ) {
      return errorResponse(
        "Project requirements are required",
        400
      );
    }

    const { projectName, description, saveConsent } =
      requirements;

    if (
      typeof projectName !== "string" ||
      projectName.trim().length < 1 ||
      projectName.trim().length > 100 ||
      typeof description !== "string" ||
      description.trim().length < 10 ||
      description.trim().length > 1000
    ) {
      return errorResponse(
        "Invalid project name or description",
        400
      );
    }

    if (
      saveConsent !== undefined &&
      typeof saveConsent !== "boolean"
    ) {
      return errorResponse("Invalid consent value", 400);
    }

    for (const [field, options] of Object.entries(allowedValues)) {
      if (
        typeof requirements[field] !== "string" ||
        !options.includes(requirements[field])
      ) {
        return errorResponse(
          `Invalid value for ${field}`,
          400
        );
      }
    }

    const validatedRequirements: Requirements = {
      projectName: projectName.trim(),
      description: description.trim(),
      businessSize: requirements.businessSize,
      budget: requirements.budget,
      timeline: requirements.timeline,
      complexity: requirements.complexity,
      saveConsent: saveConsent === true
    };

    const recommendation = generateRecommendation(
      service,
      validatedRequirements
    );

    let saved = false;
    let storageStatus = "not_requested";

    if (validatedRequirements.saveConsent) {
      try {
        const supabase = getSupabase();

        const { error } = await supabase
          .from("project_roadmaps")
          .insert({
            service,
            project_name: validatedRequirements.projectName,
            description: validatedRequirements.description,
            business_size: validatedRequirements.businessSize,
            budget: validatedRequirements.budget,
            timeline: validatedRequirements.timeline,
            complexity: validatedRequirements.complexity,
            recommendation
          });

        if (error) {
          console.error("Database insert failed:", error.code);
          storageStatus = "failed";
        } else {
          saved = true;
          storageStatus = "saved";
        }
      } catch {
        console.error("Database connection failed");
        storageStatus = "failed";
      }
    }

    return NextResponse.json({
      success: true,
      message: "Project roadmap generated successfully",
      saved,
      storageStatus,
      data: recommendation
    });
  } catch {
    return errorResponse(
      "Unable to generate project roadmap",
      500
    );
  }
}
