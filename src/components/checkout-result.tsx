"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useCurrentUser } from "hooks/use-current-user";
import { email } from "~/lib/artist";

export default function CheckoutResult({ itemId }: { itemId?: number }) {
  const userId = useCurrentUser()?.id;
  const [status, setStatus] = useState<
    "loading" | "complete" | "open" | "error"
  >("loading");
  useEffect(() => {
    let active = true;
    async function check() {
      const sessionId = new URLSearchParams(window.location.search).get(
        "session_id",
      );
      if (!sessionId || (itemId && !userId)) {
        setStatus("error");
        return;
      }
      try {
        const response = await fetch(
          `/api/checkout_sessions?session_id=${encodeURIComponent(sessionId)}`,
        );
        if (!response.ok) throw new Error();
        const data = (await response.json()) as {
          status: string;
          itemId?: string;
        };
        if (!active) return;
        if (data.status === "open" || data.status === "expired") {
          setStatus("open");
          return;
        }
        if (data.status !== "complete") throw new Error();
        if (itemId) {
          if (data.itemId !== String(itemId)) throw new Error();
          const saved = await fetch("/api/item/bought", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ itemId, userId }),
          });
          if (!saved.ok) throw new Error();
        }
        if (active) setStatus("complete");
      } catch {
        if (active) setStatus("error");
      }
    }
    void check();
    return () => {
      active = false;
    };
  }, [itemId, userId]);
  return (
    <section
      className="shell my-auto max-w-xl space-y-6 py-16"
      aria-live="polite"
    >
      <h1 className="work-title">
        {
          {
            loading: "Checking your order…",
            complete: "Thank you for your order",
            open: "Checkout incomplete",
            error: "We couldn’t confirm your order",
          }[status]
        }
      </h1>
      {status === "error" && (
        <p>Please contact me before trying to pay again.</p>
      )}
      {status !== "loading" && (
        <>
          <p>
            Questions about your order?{" "}
            <a className="line break-words" href={`mailto:${email}`}>
              {email}
            </a>
          </p>
          <Link className="action" href="/store">
            Return to store
          </Link>
        </>
      )}
    </section>
  );
}
