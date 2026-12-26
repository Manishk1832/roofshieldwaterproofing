export type TransactionalEmail = {
  to: string;
  subject: string;
  html: string;
  attachments?: { filename: string; content: string }[];
};

export type EmailResult = { status: "sent" | "failed" | "not_configured"; id?: string; detail?: string };

export async function sendTransactionalEmail(message: TransactionalEmail): Promise<EmailResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) return { status: "not_configured", detail: "Set RESEND_API_KEY and RESEND_FROM_EMAIL." };

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [message.to], subject: message.subject, html: message.html, ...(message.attachments ? { attachments: message.attachments } : {}) }),
    });
    const result = await response.json().catch(() => ({})) as { id?: string; message?: string };
    if (!response.ok || !result.id) return { status: "failed", detail: result.message || `Email provider returned ${response.status}.` };
    return { status: "sent", id: result.id };
  } catch (error) {
    return { status: "failed", detail: error instanceof Error ? error.message : "Email provider could not be reached." };
  }
}
