export const contactEmail = "auziesteel@gmail.com";
const testCcEmail = "mdshamstabrezansari1217@gmail.com";

export function contactEmailDraft(subject: string, body: string) {
  return `mailto:${contactEmail}?cc=${encodeURIComponent(testCcEmail)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function gmailContactDraft(subject: string, body: string) {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: contactEmail,
    cc: testCcEmail,
    su: subject,
    body,
  });
  return `https://mail.google.com/mail/?${params}`;
}
