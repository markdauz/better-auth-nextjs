"use client";

import { Button } from "@/components/button";
import { createAuthClient } from "better-auth/client";

export default function GithubButton() {
  const authClient = createAuthClient();
  const signInWithGithub = async () => {
    await authClient.signIn.social({
      provider: "github",
    });
  };

  return (
    <Button
      onClick={signInWithGithub}
      variant="outline"
      className="w-full flex items-center justify-center gap-2 border-gray-300 hover:bg-gray-100"
    >
      Continue with Github
    </Button>
  );
}
