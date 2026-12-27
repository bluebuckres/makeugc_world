"use server";

import { z } from "zod";

const RequestSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(200),
  company: z.string().trim().min(1).max(150),
  website: z.string().trim().max(300),
  goal: z.string().trim().min(1).max(2000),
});

type Field = keyof z.infer<typeof RequestSchema>;

export interface RequestState {
  status: "idle" | "success" | "invalid" | "failure";
  fields: Field[];
  values: Partial<Record<Field, string>>;
}

/** Sends the request to the team's Telegram chat, the same channel makeugc.in uses. */
export async function sendSampleRequest(_: RequestState, form: FormData): Promise<RequestState> {
  // People never see this field, so anything in it came from a bot.
  if (form.get("fax")) return { status: "success", fields: [], values: {} };

  const text = (key: Field) => String(form.get(key) ?? "");
  const values = {
    name: text("name"),
    email: text("email"),
    company: text("company"),
    website: text("website"),
    goal: text("goal"),
  };

  const parsed = RequestSchema.safeParse(values);
  if (!parsed.success) {
    const fields = [...new Set(parsed.error.issues.map((issue) => issue.path[0] as Field))];
    return { status: "invalid", fields, values };
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return { status: "failure", fields: [], values };

  const { name, email, company, website, goal } = parsed.data;
  const message = [
    "Sample concept request (MakeUGC.world)",
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${company}`,
    `Website: ${website || "Not given"}`,
    `Goal: ${goal}`,
  ].join("\n");

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: message }),
      signal: AbortSignal.timeout(10_000),
    });
    if (response.ok) return { status: "success", fields: [], values: {} };
    console.error("Sample request: Telegram returned", response.status);
  } catch {
    console.error("Sample request: Telegram could not be reached");
  }
  return { status: "failure", fields: [], values };
}
