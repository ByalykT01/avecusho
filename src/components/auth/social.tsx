"use client";

import { signIn } from "next-auth/react";
import { FcGoogle } from "react-icons/fc";
import { Button } from "../ui/button";
import { DEFAULT_LOGIN_REDIRECT } from "routes";

export function Social() {
  async function onClick() {
    const artwork = new URLSearchParams(window.location.search).get("artwork");
    await signIn("google", {
      callbackUrl:
        artwork && /^\d+$/.test(artwork)
          ? `/items/${artwork}`
          : DEFAULT_LOGIN_REDIRECT,
    });
    return null;
  }
  return (
    <div className="flex w-full items-center gap-x-2">
      <Button
        size="lg"
        variant="outline"
        className="w-full"
        onClick={() => onClick()}
      >
        <FcGoogle className="h-5 w-5" /> Continue with Google
      </Button>
    </div>
  );
}
