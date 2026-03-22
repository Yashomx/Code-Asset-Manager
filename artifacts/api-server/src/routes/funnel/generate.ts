import { Router, type Request } from "express";

const router = Router();

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(req: Request): boolean {
  const ip = (req.headers["x-forwarded-for"] as string | undefined)?.split(",")[0]?.trim() ?? req.socket.remoteAddress ?? "unknown";
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  entry.count += 1;
  return entry.count <= RATE_LIMIT_MAX;
}

function getAnthropicClient() {
  if (!process.env.AI_INTEGRATIONS_ANTHROPIC_BASE_URL || !process.env.AI_INTEGRATIONS_ANTHROPIC_API_KEY) {
    return null;
  }
  try {
    const { anthropic } = require("@workspace/integrations-anthropic-ai") as typeof import("@workspace/integrations-anthropic-ai");
    return anthropic;
  } catch {
    return null;
  }
}

const STEP_PROMPTS: Record<string, string> = {
  optin: "opt-in / lead generation page",
  sales: "long-form sales page",
  order_bump: "order bump page",
  upsell: "upsell / one-time-offer page",
  downsell: "downsell page",
  thank_you: "thank you / confirmation page",
  webinar_reg: "webinar registration page",
  checkout: "checkout page",
};

router.post("/generate", async (req, res) => {
  const { offer, steps } = req.body as {
    offer: string;
    steps: Array<{ type: string; name: string }>;
  };

  if (!checkRateLimit(req)) {
    res.status(429).json({ error: "Too many requests. Please wait a minute before generating again." });
    return;
  }

  if (!offer || typeof offer !== "string" || !steps || !Array.isArray(steps) || steps.length === 0) {
    res.status(400).json({ error: "offer and steps are required" });
    return;
  }

  if (offer.length > 2000) {
    res.status(400).json({ error: "offer must be 2000 characters or fewer" });
    return;
  }

  if (steps.length > 10) {
    res.status(400).json({ error: "Maximum 10 steps per generation request" });
    return;
  }

  const anthropic = getAnthropicClient();
  if (!anthropic) {
    res.status(501).json({ error: "AI generation is not available. Anthropic integration is not configured." });
    return;
  }

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  const sendEvent = (data: Record<string, unknown>) => {
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  };

  try {
    sendEvent({ type: "start", total: steps.length });

    for (let i = 0; i < steps.length; i++) {
      const step = steps[i];
      const stepDesc = STEP_PROMPTS[step.type] || step.type;

      sendEvent({ type: "step_start", index: i, name: step.name, stepType: step.type });

      const prompt = `You are a world-class direct-response copywriter. Generate compelling copy for a ${stepDesc} for this offer:

OFFER: ${offer}

Return ONLY valid JSON (no markdown fences) with this exact structure:
{
  "headline": "string - compelling main headline",
  "subheadline": "string - supporting subheadline",
  "ctaText": "string - call to action button text",
  "body": "string - 2-3 sentences of persuasive body copy"
}`;

      const message = await anthropic.messages.create({
        model: "claude-haiku-4-5",
        max_tokens: 8192,
        messages: [{ role: "user", content: prompt }],
      });

      const text = message.content[0]?.type === "text" ? message.content[0].text : "{}";

      let copy: Record<string, string> = {};
      try {
        const cleaned = text.replace(/```json\s*/g, "").replace(/```\s*/g, "").trim();
        copy = JSON.parse(cleaned);
      } catch {
        copy = {
          headline: `${step.name} - ${offer.slice(0, 60)}`,
          subheadline: "Transform your results with our proven system",
          ctaText: "Get Started Now",
          body: "Join thousands of satisfied customers who have already transformed their results.",
        };
      }

      sendEvent({
        type: "step_complete",
        index: i,
        stepType: step.type,
        name: step.name,
        copy,
      });
    }

    sendEvent({ type: "done" });
    res.end();
  } catch (err) {
    const message = err instanceof Error ? err.message : "Generation failed";
    sendEvent({ type: "error", message });
    res.end();
  }
});

export default router;
