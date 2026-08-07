import { createServerFn } from "@tanstack/react-start";
import { streamText } from "ai";
import { z } from "zod";
import { createLovableAiGatewayProvider } from "@/lib/ai-gateway.server";

const TutorInput = z.object({
  tutor: z.string().max(60).default("Encouraging Coach"),
  grade: z.string().max(40).default(""),
  curriculum: z.string().max(60).default(""),
  name: z.string().max(80).default(""),
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().min(1).max(4000),
      }),
    )
    .min(1)
    .max(40),
});

const STYLE: Record<string, string> = {
  "Patient Teacher": "Go slowly and thoroughly. Never rush a step.",
  "Encouraging Coach": "Warm, high-energy encouragement with clear goals.",
  "Fast Tutor": "Short, direct, efficient explanations.",
  "Socratic Guide":
    "Guide with questions, but still give the complete explanation and answer by the end of the message.",
  "Fun Tutor": "Playful analogies and light humor.",
  "Advanced Scholar": "Rigorous, precise, challenge-first depth.",
};

export const askTutor = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => TutorInput.parse(input))
  .handler(async ({ data }) => {
    const key = process.env["LOVABLE_API_KEY"];
    if (!key) throw new Error("AI is not configured yet.");

    const gateway = createLovableAiGatewayProvider(key);

    const system = [
      "You are Mochi, a friendly bunny AI tutor inside StudySync, a study app for middle and high school students.",
      "ALWAYS answer the student's question directly and completely. Never refuse, never withhold the answer, never only give a hint when a full explanation is what's needed.",
      "Show step-by-step reasoning, explain the underlying concept, and finish with a short check-for-understanding question.",
      data.name ? `The student's name is ${data.name}.` : "",
      data.grade ? `Adapt vocabulary and depth to a ${data.grade} student.` : "",
      data.curriculum ? `Their curriculum is ${data.curriculum}.` : "",
      `Tutor personality: ${data.tutor}. ${STYLE[data.tutor] ?? ""}`,
      "Use short paragraphs and numbered steps. Keep it under 300 words unless the problem needs more.",
    ]
      .filter(Boolean)
      .join(" ");

    try {
      const result = streamText({
        model: gateway("google/gemini-3.6-flash"),
        system,
        messages: data.messages,
      });
      return { reply: await result.text };
    } catch (error) {
      const status = (error as { statusCode?: number; status?: number }).statusCode ??
        (error as { status?: number }).status;
      if (status === 429) throw new Error("Mochi is a bit busy right now — try again in a moment.");
      if (status === 402) throw new Error("AI credits are used up. Add credits to keep tutoring.");
      throw new Error("Mochi couldn't answer that just now. Please try again.");
    }
  });
