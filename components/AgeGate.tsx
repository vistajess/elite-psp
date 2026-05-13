"use client";

import { useState, useEffect } from "react";

export function AgeGate({ name }: { name: string }) {
  // Start as verified to avoid a flash on hydration; useEffect corrects it.
  const [verified, setVerified] = useState(true);

  useEffect(() => {
    if (localStorage.getItem("ageVerified") !== "1") {
      setVerified(false);
    }
  }, []);

  if (verified) return null;

  const enter = () => {
    localStorage.setItem("ageVerified", "1");
    setVerified(true);
  };

  const leave = () => {
    window.location.href = "https://www.google.com";
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Age verification"
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-canvas"
    >
      <div className="max-w-sm w-full mx-6 text-center">
        <p className="font-display text-4xl text-fg mb-2 tracking-wide">{name}</p>
        <div
          className="w-8 mx-auto my-6"
          style={{ borderTop: "1px solid var(--color-accent)" }}
        />
        <p className="text-muted text-sm uppercase tracking-[0.2em] mb-2">
          Adults only
        </p>
        <p className="text-fg/70 text-sm leading-relaxed mb-10">
          This site contains content intended for adults aged 18 and over.
          By entering you confirm that you are at least 18 years old.
        </p>

        <div className="flex flex-col gap-3">
          <button
            onClick={enter}
            className="w-full py-3.5 text-sm uppercase tracking-[0.15em] font-sans font-medium transition-colors"
            style={{
              backgroundColor: "var(--color-accent)",
              color: "var(--color-canvas)",
            }}
          >
            I am 18 or older — Enter
          </button>
          <button
            onClick={leave}
            className="w-full py-3.5 text-sm uppercase tracking-[0.15em] font-sans text-muted border border-surface-2 hover:border-muted transition-colors"
          >
            Leave
          </button>
        </div>

        <p className="text-muted/50 text-xs mt-8">
          18+ · ID-verified · By appointment only
        </p>
      </div>
    </div>
  );
}
