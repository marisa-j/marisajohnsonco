import "server-only";
import { site } from "@/lib/site";

type Message = { name: string; email: string; message: string };

/**
 * Emails a contact form submission to site.email through Resend
 * (https://resend.com). Reply-To is the visitor, so hitting Reply answers them.
 *
 * Needs RESEND_API_KEY, and the sending domain (marisajohnson.co) verified in
 * Resend. CONTACT_FROM can override the sender address.
 *
 * Returns "skipped" when no key is set, so the site still works without it.
 */
export async function emailSubmission(m: Message): Promise<"sent" | "skipped" | "failed"> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return "skipped";

  const from = process.env.CONTACT_FROM || `marisajohnson.co <website@marisajohnson.co>`;
  const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").slice(0, 120);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [site.email],
        reply_to: m.email,
        subject: `New message from ${oneLine(m.name)} via marisajohnson.co`,
        text: `Name: ${m.name}\nEmail: ${m.email}\n\n${m.message}\n\n—\nSent from the Let’s talk form on marisajohnson.co. Reply to this email to answer ${oneLine(m.name)} directly.`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("Contact email failed:", res.status, (await res.text()).slice(0, 500));
      return "failed";
    }
    return "sent";
  } catch (e) {
    console.error("Contact email failed:", e instanceof Error ? e.message : e);
    return "failed";
  }
}
