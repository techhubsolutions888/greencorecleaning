"use server";

import { randomUUID } from "node:crypto";
import { sendFailedMessage } from "@/lib/email/layout";
import { sendQuoteEmails } from "@/lib/email/quote-emails";
import { isSpam } from "@/lib/spam";
import { quoteSchema, toFieldErrors, type QuoteFieldErrors } from "@/lib/quote-validation";

export type QuoteState =
  | { status: "idle" }
  // leadId (and service) only exist for a genuine submission that was delivered:
  // the client counts a lead only when leadId is present (lib/analytics.ts).
  | { status: "success"; firstName: string; leadId?: string; service?: string }
  | { status: "error"; message: string; fieldErrors?: QuoteFieldErrors };

export async function submitQuote(_previous: QuoteState, formData: FormData): Promise<QuoteState> {
  // Bots get a fake success so they don't learn what gave them away. It has
  // no leadId, so it is never counted as a lead.
  if (isSpam(formData)) return { status: "success", firstName: "" };

  const result = quoteSchema.safeParse(Object.fromEntries(formData));
  if (!result.success) {
    return {
      status: "error",
      message: "Some details need another look. Please check the highlighted fields.",
      fieldErrors: toFieldErrors(result.error),
    };
  }

  try {
    await sendQuoteEmails(result.data);
  } catch (error) {
    console.error("[quote] Email to the business failed:", error);
    return { status: "error", message: sendFailedMessage() };
  }

  return {
    status: "success",
    firstName: result.data.name.split(" ")[0],
    leadId: randomUUID(),
    service: result.data.service,
  };
}
