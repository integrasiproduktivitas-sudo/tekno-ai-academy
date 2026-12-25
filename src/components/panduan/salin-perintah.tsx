"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function SalinPerintah({ teks, tugas }: { teks: string; tugas: string }) {
  const [status, setStatus] = useState<"" | "Tersalin" | "Gagal, salin manual">("");
  const salin = async () => {
    try {
      await navigator.clipboard.writeText(teks);
      setStatus("Tersalin");
    } catch {
      setStatus("Gagal, salin manual");
    }
    setTimeout(() => setStatus(""), 2500);
  };
  return (
    <Button type="button" variant="outline" onClick={salin} className="mt-4 min-h-11">
      {status === "Tersalin" ? <Check aria-hidden /> : <Copy aria-hidden />}
      <span aria-live="polite">{status || "Salin perintah"}</span>
      <span className="sr-only">: {tugas}</span>
    </Button>
  );
}
