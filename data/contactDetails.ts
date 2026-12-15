export const contactEmail = "auziesteel@gmail.com";

export function contactEmailDraft(subject: string, body: string) {
  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
