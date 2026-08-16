"use client";

import { useCallback, useState } from "react";

export type SubmitState = "idle" | "submitting" | "success" | "error";

export function useInquirySubmit() {
  const [state, setState] = useState<SubmitState>("idle");
  const [error, setError] = useState<string | null>(null);

  const submit = useCallback(async (data: Record<string, unknown>): Promise<boolean> => {
    setState("submitting");
    setError(null);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        throw new Error(json.error ?? "Submission failed. Please try again.");
      }
      setState("success");
      return true;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unexpected error. Please try again.");
      setState("error");
      return false;
    }
  }, []);

  return { state, error, submit };
}