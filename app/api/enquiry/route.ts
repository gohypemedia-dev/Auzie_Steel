import nodemailer from "nodemailer";
import { contactEmail } from "@/data/contactDetails";

const framingSystems = new Map([
  ["Steel Frames", "Prefabricated Wall Frames & Roof Trusses"],
  ["Alpha Floor", "Alpha Floor Joist System"],
  ["Full Package", "Complete Frame + Alpha Floor Package"],
  ["Custom BIM", "Custom CAD/BIM Detailing Only"],
]);

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") {
    return Response.json({ error: "Invalid enquiry submission." }, { status: 415 });
  }

  const data = await request.json().catch(() => null);
  const { kind = "enquiry", firstName, lastName, email, phone, message, projectType, consent } = data ?? {};
  const framingSystem = framingSystems.get(projectType);
  const invalidDetails = () => Response.json(
    { error: "Please check your form details and try again." },
    { status: 400 },
  );
  if (typeof email !== "string" || email.length > 254 || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) {
    return invalidDetails();
  }

  let subject: string;
  let body: string;
  if (kind === "newsletter") {
    if (consent !== true) return invalidDetails();
    subject = "Newsletter subscription request";
    body = `Email: ${email}\nConsent: I agree to receive marketing emails from Auzie Steel.`;
  } else {
    if (
      (kind !== "enquiry" && kind !== "estimate") ||
      (kind === "estimate" && !framingSystem) ||
      typeof firstName !== "string" || !firstName.trim() || firstName.length > 100 ||
      typeof lastName !== "string" || !lastName.trim() || lastName.length > 100 ||
      typeof phone !== "string" || !phone.trim() || phone.length > 50 ||
      typeof message !== "string" || message.length > 5000
    ) {
      return invalidDetails();
    }
    subject = kind === "estimate" ? "Framing estimate request" : "Project enquiry";
    body = [
      `Name: ${firstName.trim()} ${lastName.trim()}`,
      `Email: ${email}`,
      `Phone: ${phone.trim()}`,
      ...(framingSystem ? [`Framing system: ${framingSystem}`] : []),
      "",
      message.trim(),
    ].join("\n");
  }

  const password = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  const unavailable = "We couldn't submit your form. Please try again.";
  if (!password) {
    console.error("Gmail SMTP configuration is missing: set GMAIL_APP_PASSWORD.");
    return Response.json({ error: unavailable }, { status: 503 });
  }

  try {
    const transport = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: contactEmail, pass: password },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 10000,
    });

    await transport.sendMail({
      from: { name: "Auzie Steel Website", address: contactEmail },
      to: contactEmail,
      replyTo: email,
      subject,
      text: body,
    });
    return Response.json({ ok: true });
  } catch (error) {
    const smtpError = error as { code?: string; responseCode?: number };
    console.error("Gmail SMTP send failed", smtpError.code, smtpError.responseCode);
  }

  return Response.json({ error: unavailable }, { status: 502 });
}
