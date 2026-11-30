import { getAIReply } from "@/utils/ai";
import type { Message } from "@/types/chat";
import { ratelimit, globalRatelimit } from "@/lib/ratelimit";

function isMessage(value: unknown): value is Message {
  if (typeof value !== "object" || value === null) return false;
  const msg = value as Record<string, unknown>;
  return (
    typeof msg.id === "number" &&
    typeof msg.message === "string" &&
    msg.message.trim().length > 0 &&
    msg.message.length <= 4000 &&
    typeof msg.isUser === "boolean" &&
    (msg.isError === undefined || typeof msg.isError === "boolean")
  );
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for");

  const identifier = ip?.split(",")[0]?.trim() || "unknown";
  
  try {
    const { success } = await ratelimit.limit(identifier);

    if (!success) {
      return Response.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 },
      );
    }
  } catch (error) {
    console.error("Individual rate limiting failed:", error);

    return Response.json(
      { error: "Rate limiting service unavailable" },
      { status: 503 },
    );
  }

  const MAX_BODY_SIZE = 256 * 1024; // 256 KB, în bytes

  const contentLength = request.headers.get("content-length");

  if (contentLength !== null && Number(contentLength) > MAX_BODY_SIZE) {
    return Response.json({ error: "Request body too large" }, { status: 413 });
  }

  const reader = request.body?.getReader();
  if (!reader) {
    return Response.json({ error: "Request body is missing" }, { status: 400 });
  }

  let totalBytes = 0;
  const chunks: Uint8Array[] = [];

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      totalBytes += value.byteLength;

      if (totalBytes > MAX_BODY_SIZE) {
        await reader.cancel().catch(() => {});

        return Response.json(
          { error: "Request body too large" },
          { status: 413 },
        );
      }

      chunks.push(value);
    }
  } catch (error) {
    console.error("Error reading request body:", error);

    return Response.json(
      { error: "Failed to read request body" },
      { status: 400 },
    );
  } finally {
    reader.releaseLock();
  }

  const decoder = new TextDecoder();

  const bodyText =
    chunks.map((chunk) => decoder.decode(chunk, { stream: true })).join("") +
    decoder.decode();

  let body: unknown;
  try {
    body = JSON.parse(bodyText);
  } catch (error) {
    return Response.json({ error: "Invalid JSON format" }, { status: 400 });
  }

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return Response.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { messages } = body as { messages: unknown };

  if (
    !Array.isArray(messages) ||
    messages.length === 0 ||
    messages.length > 50
  ) {
    return Response.json({ error: "Invalid messages format" }, { status: 400 });
  }

  if (!messages.every(isMessage)) {
    return Response.json({ error: "Invalid message format" }, { status: 400 });
  }

  //await new Promise((resolve) => setTimeout(resolve, 5000));

  try {
    const { success } = await globalRatelimit.limit("global");

    if (!success) {
      return Response.json(
        { error: "Daily request limit reached. Please try again later." },
        { status: 429 },
      );
    }
  } catch (error) {
    console.error("Global rate limiting failed:", error);

    return Response.json(
      { error: "Rate limiting service unavailable" },
      { status: 503 },
    );
  }

  // Simulate a response from the chatbot
  try {
    const reply = await getAIReply(messages);

    return Response.json({ reply });
  } catch (error) {
    console.error(
      "Failed to generate AI response:",
      error instanceof Error ? error.message : "Unknown error",
    );

    return Response.json(
      { error: "Failed to generate AI response" },
      { status: 500 },
    );
  }
  //return Response.json({ error: "Simulated server error" }, { status: 500 });
}
