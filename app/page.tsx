import { headers } from "next/headers";
import Link from "next/link";
import Image from "next/image";
import { LogOut, LayoutDashboard, Mail } from "lucide-react";

import { Button } from "@/components/button";
import { auth } from "@/lib/auth";
import { signOutAction } from "@/actions/auth";
import GoogleButton from "@/components/google";
import GithubButton from "@/components/github";

export default async function Home() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-gray-100 to-slate-200 px-4">
        <div className="w-full max-w-md bg-white/80 backdrop-blur-xl border border-gray-200 rounded-2xl shadow-xl p-8 text-center">
          <div className="mb-6 flex flex-col items-center">
            <div className="mb-3">
              <Image
                src="/logo.avif"
                alt="App Logo"
                width={120}
                height={120}
                className="rounded-lg"
              />
            </div>

            <p className="text-gray-500 mt-2 text-sm">
              Sign in or create an account to continue
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <Button
              asChild
              className="w-full bg-black text-white hover:bg-black/90 shadow-md hover:shadow-lg transition-all"
            >
              <Link href="/signin">Sign In</Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="w-full border-gray-300 hover:bg-gray-100"
            >
              <Link href="/signup">Create Account</Link>
            </Button>
            <div className="flex items-center gap-3 my-4">
              <div className="h-px flex-1 bg-gray-200" />
              <span className="text-xs text-gray-400">OR</span>
              <div className="h-px flex-1 bg-gray-200" />
            </div>
            <GoogleButton />
            <GithubButton />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-gray-100 to-slate-200 px-4">
      <div className="w-full max-w-md bg-white/80 backdrop-blur-xl border border-gray-200 rounded-2xl shadow-xl p-8">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="flex justify-center mb-3">
            <Image src="/logo.avif" alt="App Logo" width={90} height={90} />
          </div>

          <h1 className="text-3xl font-semibold tracking-tight flex items-center justify-center gap-2">
            <LayoutDashboard className="size-5" />
            Dashboard
          </h1>

          <p className="text-gray-500 text-sm mt-2">Welcome back</p>
        </div>

        {/* User Info */}
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 flex items-center gap-3">
          <div className="p-2 bg-white rounded-lg border">
            <Mail className="size-4 text-gray-600" />
          </div>

          <div className="text-sm text-gray-700 break-all">
            {session.user.email}
          </div>
        </div>

        {/* Logout */}
        <form action={signOutAction} className="mt-6">
          <Button
            type="submit"
            className="w-full flex items-center justify-center gap-2 
            bg-red-500 text-white 
            hover:bg-red-600 
            shadow-md hover:shadow-lg 
            transition-all"
          >
            <LogOut className="size-4" />
            Logout
          </Button>
        </form>
      </div>
    </div>
  );
}
