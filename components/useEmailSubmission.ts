import { useRef, useState } from "react";

export function useEmailSubmission() {
  const inFlight = useRef(false);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<{ message: string; error: boolean }>();

  async function submit(data: { email: string; kind?: string; consent?: boolean }, success: string) {
    if (inFlight.current) return false;
    inFlight.current = true;
    setIsSending(true);
    setStatus(undefined);

    const fallback = "We couldn't submit your form. Please try again.";
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, email: data.email.trim() }),
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) {
        setStatus({ message: result.error ?? fallback, error: true });
        return false;
      }
      setStatus({ message: success, error: false });
      return true;
    } catch {
      setStatus({ message: fallback, error: true });
      return false;
    } finally {
      inFlight.current = false;
      setIsSending(false);
    }
  }

  return { isSending, status, setStatus, submit };
}
