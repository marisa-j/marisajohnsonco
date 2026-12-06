"use server";

import { headers } from "next/headers";
import { getSupabase } from "@/lib/supabase";
import { site } from "@/lib/site";

type Fields = { name: string; email: string; message: string };

export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      message?: string;
      fieldErrors?: Partial<Record<keyof Fields, string>>;
      values?: Fields;
    };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot filled → silently pretend success.
  if (String(formData.get("company") ?? "").trim()) return { status: "success" };

  const values: Fields = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
  };

  const fieldErrors: Partial<Record<keyof Fields, string>> = {};
  if (!values.name) fieldErrors.name = "Please add your name.";
  else if (values.name.length > 200) fieldErrors.name = "That name is a little long.";
  if (!EMAIL_RE.test(values.email) || values.email.length > 320)
    fieldErrors.email = "Please add a valid email address.";
  if (!values.message) fieldErrors.message = "Tell me a little about what you’re building.";
  else if (values.message.length > 5000) fieldErrors.message = "Please keep it under 5,000 characters.";

  if (Object.keys(fieldErrors).length) return { status: "error", fieldErrors, values };

  const supabase = getSupabase();
  if (!supabase) {
    console.error("Contact form: SUPABASE_URL / SUPABASE_PUBLISHABLE_KEY are not set.");
    return {
      status: "error",
      values,
      message: `The form isn’t connected yet. Please email ${site.email} directly.`,
    };
  }

  const ua = (await headers()).get("user-agent")?.slice(0, 500) ?? null;
  const { error } = await supabase.from("contact_submissions").insert({ ...values, user_agent: ua });

  if (error) {
    console.error("Contact form insert failed:", error.message);
    return {
      status: "error",
      values,
      message: `Something went wrong sending that. Please try again, or email ${site.email}.`,
    };
  }

  return { status: "success" };
}
