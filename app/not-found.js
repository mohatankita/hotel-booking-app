import Link from "next/link";
import { Button } from "@/components/UI/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-md text-center bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-extrabold mb-4">Page not found</h2>
        <p className="mb-6 text-sm text-muted-foreground">We couldn't find the page you're looking for.</p>
        <Link href="/">
          <Button>Return home</Button>
        </Link>
      </div>
    </div>
  );
}