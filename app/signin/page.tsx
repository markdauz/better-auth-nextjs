import Link from "next/link";
import Image from "next/image";
import { signInAction } from "@/actions/auth";
import { Button } from "@/components/button";
import { Input } from "@/components/input";
import { LogIn } from "lucide-react";

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-gray-100 to-slate-200 px-4">
      <div className="w-full max-w-md bg-white/80 backdrop-blur-xl border border-gray-200 rounded-2xl shadow-xl p-8">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="flex justify-center mb-3">
            <Image
              src="/logo.avif"
              alt="App Logo"
              width={120}
              height={120}
              className="rounded-lg"
            />
          </div>
          <h1 className="text-3xl font-semibold tracking-tight">
            Welcome back
          </h1>
          <p className="text-gray-500 text-sm mt-2">
            Sign in to continue to your account
          </p>
        </div>

        {/* Form */}
        <form action={signInAction} className="space-y-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Email</label>
            <Input
              type="email"
              name="email"
              placeholder="you@example.com"
              className="focus:ring-2 focus:ring-black/20"
              required
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="text-sm font-medium text-gray-700">
                Password
              </label>
              <span className="text-xs text-gray-400 cursor-pointer hover:text-black">
                Forgot?
              </span>
            </div>

            <Input
              type="password"
              name="password"
              placeholder="••••••••"
              className="focus:ring-2 focus:ring-black/20"
              required
            />
          </div>

          <Button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-black text-white hover:bg-black/90 shadow-md hover:shadow-lg transition-all"
          >
            <LogIn className="size-4" />
            Sign In
          </Button>
        </form>

        {/* Footer */}
        <p className="text-sm text-center text-gray-500 mt-6">
          Don’t have an account?{" "}
          <Link
            href="/signup"
            className="font-medium text-black hover:underline"
          >
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
