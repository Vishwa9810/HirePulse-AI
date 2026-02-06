import { NextResponse } from "next/server";
import { openai } from "@/lib/ai/client";
import { interviewFeedbackPrompt } from "@/lib/ai/prompts";

export async function POST(request: Request) {
  const body = await request.json();

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: interviewFeedbackPrompt },
      { role: "user", content: JSON.stringify(body) }
    ]
  });

  return NextResponse.json(JSON.parse(completion.choices[0].message.content ?? "{}"));
}
