"use client";

import Spinner from "@/components/UI/Spinner";

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)]">
      <div className="text-center text-white">
        <Spinner className="w-12 h-12 mx-auto mb-4 text-white" />
        <div className="font-bold text-lg">Loading…</div>
      </div>
    </div>
  );
}