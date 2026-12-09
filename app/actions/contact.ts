"use server";

import { randomUUID } from "node:crypto";
import { contactSchema, toContactFieldErrors, type ContactFieldErrors } from "@/lib/contact-validation";
import { sendContactEmails } from "@/lib/email/contact-emails";
import { sendFailedMessage } from "@/lib/email/layout";
import { isSpam } from "@/lib/spam";

export type ContactState =
  | { status: "idle" }
  // leadId (and service) only exist for a genuine submission that was delivered:
  // the client counts a lead only when leadId is present (lib/analytics.ts).
  | { status: "success"; firstName: string; leadId?: string }
  | { status: "error"; message: string; fieldErrors?: ContactFieldErrors };

export async function submitContact(_previous: ContactState, formData: FormData): Promise<ContactState> {
  // Bots get a fake success so they don't learn what gave them away. It has
  // no leadId, so it is never counted as a lead.
  if (isSpam(formData)) return { status: "success", firstName: "" };

  const result = contactSchema.safeParse(Object.fromEntries(formData));
  if (!result.success) {
    return {
      status: "error",
      message: "Some details need another look. Please check the highlighted fields.",
      fieldErrors: toContactFieldErrors(result.error),
    };
  }

  try {
    await sendContactEmails(result.data);
  } catch (error) {
    console.error("[contact] Email to the business failed:", error);
    return { status: "error", message: sendFailedMessage() };
  }

  return {
    status: "success",
    firstName: result.data.name.split(" ")[0],
    leadId: randomUUID(),
  };
}
