import Link from "next/link";
import { LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";

export default function LoginPage() {
  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <div className="flex items-center gap-2 mb-2">
          <LogIn className="h-5 w-5 text-blue-600" />
          <CardTitle>Welcome back</CardTitle>
        </div>
        <CardDescription>Enter your credentials to access your account.</CardDescription>
        <form className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="name@example.com"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
          </div>
          <Button type="button" className="w-full">
            Sign In
          </Button>
        </form>
        <div className="mt-4 text-center text-xs text-slate-500">
          <Link href="/" className="hover:underline">
            Back to Home
          </Link>
        </div>
      </Card>
    </div>
  );
}

