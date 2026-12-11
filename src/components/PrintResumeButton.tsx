"use client";

import { Printer } from "lucide-react";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="ps-btn-primary text-[16px]"
    >
      <Printer className="h-4 w-4" aria-hidden="true" />
      <span>Print / Save as PDF</span>
    </button>
  );
}
