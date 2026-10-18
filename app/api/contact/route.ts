import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const OWNER_EMAIL = "e.n.s.group@hotmail.com";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Ongeldige aanvraag" }, { status: 400 });
  }

  const firstName = clean(body.firstName, 100).replace(/[\r\n"<>]+/g, " ");
  const lastName = clean(body.lastName, 100).replace(/[\r\n"<>]+/g, " ");
  const email = clean(body.email, 200);
  const subject = clean(body.subject, 200).replace(/[\r\n]+/g, " ");
  const description = clean(body.description, 5000);

  if (!firstName || !lastName || !subject || !description || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Ongeldige gegevens" }, { status: 400 });
  }

  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) {
    return NextResponse.json({ error: "Mailserver niet geconfigureerd" }, { status: 500 });
  }

  const port = Number(process.env.SMTP_PORT) || 465;
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const from = { name: "No Reply - ENSGroup", address: user };
  const fullName = `${firstName} ${lastName}`;
  const safe = {
    name: escapeHtml(fullName),
    email: escapeHtml(email),
    subject: escapeHtml(subject),
    description: escapeHtml(description).replace(/\n/g, "<br>"),
  };

  try {
    await transporter.sendMail({
      from,
      to: OWNER_EMAIL,
      replyTo: { name: fullName, address: email },
      subject: `Nieuwe aanvraag: ${subject}`,
      text: `Naam: ${fullName}\nE-mail: ${email}\nOnderwerp: ${subject}\n\n${description}`,
      html: `<p><strong>Naam:</strong> ${safe.name}<br><strong>E-mail:</strong> ${safe.email}<br><strong>Onderwerp:</strong> ${safe.subject}</p><p>${safe.description}</p>`,
    });

    await transporter.sendMail({
      from,
      to: { name: fullName, address: email },
      subject: "Bevestiging van uw aanvraag - ENSGroup",
      text: `Beste ${firstName},\n\nBedankt voor uw aanvraag. Wij hebben uw bericht goed ontvangen en nemen zo snel mogelijk contact met u op.\n\nUw bericht:\nOnderwerp: ${subject}\n\n${description}\n\nMet vriendelijke groeten,\nENSGroup\n\nDit is een automatisch bericht, hierop antwoorden is niet mogelijk.`,
      html: `<p>Beste ${escapeHtml(firstName)},</p><p>Bedankt voor uw aanvraag. Wij hebben uw bericht goed ontvangen en nemen zo snel mogelijk contact met u op.</p><p><strong>Onderwerp:</strong> ${safe.subject}<br>${safe.description}</p><p>Met vriendelijke groeten,<br>ENSGroup</p><p style="color:#888;font-size:12px">Dit is een automatisch bericht, hierop antwoorden is niet mogelijk.</p>`,
    });
  } catch (err) {
    console.error("Contact mail failed", err);
    return NextResponse.json({ error: "Verzenden mislukt" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
