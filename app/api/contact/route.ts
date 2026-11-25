import { NextResponse, type NextRequest } from "next/server";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";

/*
  Contact form endpoint.
  Uses SendGrid when SENDGRID_API_KEY is set, otherwise SMTP (SMTP_HOST, SMTP_USER, SMTP_PASS).
  CONTACT_TO overrides the inbox, CONTACT_FROM sets the sender for SMTP.
*/

const LIMIT = 5;
const WINDOW_MS = 15 * 60 * 1000;
const hits = new Map<string, { count: number; first: number }>();

function clientIp(req: NextRequest): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now - entry.first > WINDOW_MS) {
    hits.set(ip, { count: 1, first: now });
    return false;
  }
  entry.count += 1;
  return entry.count > LIMIT;
}

const inbox = () => process.env.CONTACT_TO || "iwadhwani029@gmail.com";

function render(data: ContactInput, ip: string) {
  const subject = `[Portfolio] ${data.topic} from ${data.name}`;
  const text = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `About: ${data.topic}`,
    "",
    data.message,
    "",
    `IP: ${ip}`,
    `Time: ${new Date().toISOString()}`,
  ].join("\n");
  return { subject, text };
}

async function sendWithSendGrid(data: ContactInput, subject: string, text: string) {
  const key = process.env.SENDGRID_API_KEY;
  // SendGrid only sends from a verified sender, so never use the visitor's address here.
  const from = process.env.CONTACT_FROM || inbox();
  if (!key) throw new Error("SendGrid is not set up.");
  const res = await fetch("https://api.sendgrid.com/v3/mail/send", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      personalizations: [{ to: [{ email: inbox() }] }],
      from: { email: from, name: "Portfolio" },
      reply_to: { email: data.email, name: data.name },
      subject,
      content: [{ type: "text/plain", value: text }],
    }),
  });
  if (!res.ok) throw new Error(`SendGrid returned ${res.status}`);
}

async function sendWithSmtp(data: ContactInput, subject: string, text: string) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) throw new Error("SMTP is not set up.");
  const nodemailer = (await import("nodemailer")).default;
  const port = Number(SMTP_PORT || 587);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  await transporter.sendMail({
    from: CONTACT_FROM || SMTP_USER,
    to: inbox(),
    replyTo: `${data.name} <${data.email}>`,
    subject,
    text,
  });
}

export async function POST(req: NextRequest) {
  const ip = clientIp(req);
  if (rateLimited(ip)) {
    return NextResponse.json({ message: "Too many messages. Please try again in a few minutes." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "That request did not look right." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    // Honeypot hits land here too. Answer the same way so bots learn nothing.
    return NextResponse.json({ message: "Please check the form and try again." }, { status: 400 });
  }

  const { subject, text } = render(parsed.data, ip);

  try {
    if (process.env.SENDGRID_API_KEY) {
      await sendWithSendGrid(parsed.data, subject, text);
    } else if (process.env.SMTP_HOST) {
      await sendWithSmtp(parsed.data, subject, text);
    } else {
      return NextResponse.json({ message: "The form is not connected yet." }, { status: 503 });
    }
  } catch (error) {
    console.error("[contact]", error);
    return NextResponse.json({ message: "The message could not be sent." }, { status: 502 });
  }

  return NextResponse.json({ message: "Sent" }, { status: 200 });
}
