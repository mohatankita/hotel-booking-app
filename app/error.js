"use client";

import Link from "next/link";
import { Button } from "@/components/UI/Button";

export default function Error({ error, reset }) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-md text-center bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-extrabold mb-4">Something went wrong</h2>
        <p className="mb-6 text-sm text-muted-foreground">{error?.message ?? 'An unexpected error occurred.'}</p>
        <div className="flex justify-center gap-4">
          <Button onClick={() => reset?.()} variant="outline">Try again</Button>
          <Link href="/">
            <Button variant="default">Go home</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}