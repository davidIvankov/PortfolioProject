"use client";
import { Check, Copy } from "lucide-react";
import { useState } from "react";

export default function CopyEmailButton({ email }: { email: string }) {
  const [isCopied, setIsCopied] = useState(false);
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setIsCopied(true);
      setTimeout(() => {
        setIsCopied(false);
      }, 2000);
    } catch {
      console.error("couldn't copy the email");
    }
  };

  return (
    <button
      type="button"
      className={`inline-flex min-h-11 items-center justify-center gap-2
        rounded-xl border border-slate-500/60 px-5 py-3
        text-sm font-semibold text-white
        transition-colors hover:bg-white/10
        sm:text-base ${
          isCopied
            ? "border-emerald-400/60 bg-emerald-500/10 text-emerald-400"
            : "border-slate-500/60 text-white hover:bg-white/10"
        }`}
      aria-label={`Copy email address ${email}`}
      onClick={handleCopy}
    >
      {isCopied ? (
        <>
          <Check className="size-4 shrink-0" aria-hidden="true" />
          Copied!
        </>
      ) : (
        <>
          <Copy className="size-4 shrink-0" aria-hidden="true" />
          Copy email
        </>
      )}
    </button>
  );
}
