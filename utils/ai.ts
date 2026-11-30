import "server-only";
import OpenAI from "openai";
import type { Message } from "@/types/chat";

const openai = new OpenAI();

export async function getAIReply(messages: Message[]): Promise<string> {
  const input = messages
    .filter((msg) => !msg.isError)
    .map((msg) => ({
      role: msg.isUser ? ("user" as const) : ("assistant" as const),
      content: msg.message,
    }));

  const response = await openai.responses.create({
    model: "gpt-5-nano",
    input: input,
    max_output_tokens: 2000
  });

  return response.output_text;
}
