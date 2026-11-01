import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const CONTACT_EMAIL =
  process.env.CONTACT_EMAIL || "e.n.s.group@hotmail.com";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const GOLD = "#b8923a";
const DARK = "#14110d";

const row = (label: string, value: string) =>
  `<tr><td style="padding:8px 0;color:#8a8478;font-size:13px;width:110px;vertical-align:top">${label}</td><td style="padding:8px 0;color:#222;font-size:14px;vertical-align:top">${value}</td></tr>`;

const layout = (title: string, content: string) => `<!DOCTYPE html>
<html lang="nl"><body style="margin:0;padding:0;background:#f3f1ec;font-family:Segoe UI,Arial,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f1ec;padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:8px;overflow:hidden">
<tr><td style="background:${DARK};padding:28px 32px;border-bottom:3px solid ${GOLD}">
<div style="color:${GOLD};font-size:24px;font-weight:700;letter-spacing:2px;font-family:Georgia,serif">ENSGROUP</div>
<div style="color:#cfc8b8;font-size:12px;letter-spacing:1px;margin-top:4px">Algemene Bouw &amp; Bezettingswerken</div>
</td></tr>
<tr><td style="padding:32px">
<h1 style="margin:0 0 20px;font-size:20px;color:${DARK};font-family:Georgia,serif">${title}</h1>
${content}
</td></tr>
<tr><td style="background:#faf8f4;padding:20px 32px;color:#8a8478;font-size:12px;line-height:1.6;text-align:center">
ENSGroup &bull; Antwerpen, Belgi&euml; &bull; BE1038727963<br>
<a href="mailto:${CONTACT_EMAIL}" style="color:${GOLD};text-decoration:none">${CONTACT_EMAIL}</a>
</td></tr>
</table></td></tr></table></body></html>`;

const messageBox = (html: string) =>
  `<div style="margin-top:20px;padding:16px 18px;background:#faf8f4;border-left:3px solid ${GOLD};border-radius:4px;color:#222;font-size:14px;line-height:1.6">${html}</div>`;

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

  const from = {
    name: "No Reply - ENSGroup",
    address: process.env.SMTP_FROM || user,
  };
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
      to: CONTACT_EMAIL,
      replyTo: { name: fullName, address: email },
      subject: `Nieuwe aanvraag: ${subject}`,
      text: `Naam: ${fullName}\nE-mail: ${email}\nOnderwerp: ${subject}\n\n${description}`,
      html: layout(
        "Nieuwe aanvraag via de website",
        `<table role="presentation" cellpadding="0" cellspacing="0" width="100%">${row("Naam", safe.name)}${row("E-mail", `<a href="mailto:${safe.email}" style="color:${GOLD}">${safe.email}</a>`)}${row("Onderwerp", safe.subject)}</table>${messageBox(safe.description)}<p style="margin:20px 0 0;color:#8a8478;font-size:12px">U kunt rechtstreeks op deze mail antwoorden om de klant te contacteren.</p>`,
      ),
    });

    await transporter.sendMail({
      from,
      to: { name: fullName, address: email },
      subject: "Bevestiging van uw aanvraag - ENSGroup",
      text: `Beste ${firstName},\n\nBedankt voor uw aanvraag. Wij hebben uw bericht goed ontvangen en nemen zo snel mogelijk contact met u op.\n\nUw bericht:\nOnderwerp: ${subject}\n\n${description}\n\nMet vriendelijke groeten,\nENSGroup\n\nDit is een automatisch bericht, hierop antwoorden is niet mogelijk.`,
      html: layout(
        "Bedankt voor uw aanvraag",
        `<p style="margin:0 0 12px;color:#222;font-size:14px;line-height:1.6">Beste ${escapeHtml(firstName)},</p><p style="margin:0;color:#222;font-size:14px;line-height:1.6">Wij hebben uw aanvraag goed ontvangen en nemen zo snel mogelijk contact met u op.</p><div style="margin-top:24px;color:#8a8478;font-size:12px;text-transform:uppercase;letter-spacing:1px">Uw bericht</div><table role="presentation" cellpadding="0" cellspacing="0" width="100%">${row("Onderwerp", safe.subject)}</table>${messageBox(safe.description)}<p style="margin:28px 0 0;color:#222;font-size:14px;line-height:1.6">Met vriendelijke groeten,<br><strong>Het ENSGroup-team</strong></p><p style="margin:20px 0 0;color:#8a8478;font-size:12px">Dit is een automatisch bericht, hierop antwoorden is niet mogelijk.</p>`,
      ),
    });
  } catch (err) {
    console.error("Contact mail failed", err);
    return NextResponse.json({ error: "Verzenden mislukt" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
