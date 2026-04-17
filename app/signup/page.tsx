import Link from "next/link";
import Image from "next/image";
import { signUpAction } from "@/actions/auth";
import { Button } from "@/components/button";
import { Input } from "@/components/input";
import { UserPlus } from "lucide-react";

export default function SignUpPage() {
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
            Create your account
          </h1>
          <p className="text-gray-500 text-sm mt-2">
            Start your journey in seconds
          </p>
        </div>

        {/* Form */}
        <form action={signUpAction} className="space-y-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Name</label>
            <Input
              type="text"
              name="name"
              placeholder="John Doe"
              className="focus:ring-2 focus:ring-black/20"
              required
            />
          </div>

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
            <label className="text-sm font-medium text-gray-700">
              Password
            </label>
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
            <UserPlus className="size-4" />
            Create Account
          </Button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="h-px flex-1 bg-gray-200" />
          <span className="text-xs text-gray-400">OR</span>
          <div className="h-px flex-1 bg-gray-200" />
        </div>

        {/* Secondary CTA */}
        <p className="text-sm text-center text-gray-500">
          Already have an account?{" "}
          <Link
            href="/signin"
            className="font-medium text-black hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
