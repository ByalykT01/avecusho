"use client";
import Link from "next/link";
import { inquiry } from "~/lib/artist";
import { useState } from "react";
import type { Item } from "~/lib/definitions";
import { artworkTitle, price } from "~/lib/catalogue";
import { useCurrentUser } from "hooks/use-current-user";

export default function FullItemText({ item }: { item: Item }) {
  const user = useCurrentUser();
  const [status, setStatus] = useState<"idle" | "pending" | "added" | "failed">(
    "idle",
  );
  async function add() {
    if (!user?.id) return;
    setStatus("pending");
    try {
      const response = await fetch("/api/cart/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId: item.id, userId: user.id }),
      });
      setStatus(response.ok ? "added" : "failed");
    } catch {
      setStatus("failed");
    }
  }
  return (
    <div className="min-w-0 break-words">
      <h1 className="work-title">{artworkTitle(item)}</h1>
      <p className="mt-3">Aurora Khokhliuk</p>
      {item.description &&
        item.description.toLowerCase() !== "no description" && (
          <p className="mt-6 whitespace-pre-line">{item.description}</p>
        )}
      <div className="my-8 grid gap-3 border-t pt-6">
        {item.userId ? (
          <p>Sold</p>
        ) : (
          <>
            <p className="mb-3 text-xl">{price(item)}</p>
            {process.env.CHECKOUT_ENABLED === "true" ? (
              <Link
                className="action"
                href={
                  user?.id
                    ? `/purchase/${item.id}`
                    : `/auth/login?artwork=${item.id}`
                }
              >
                {user?.id ? "Buy now" : "Log in to buy or add to cart"}
              </Link>
            ) : (
              <a className="action" href={inquiry(artworkTitle(item))}>
                Inquire by email
              </a>
            )}
            {!user?.id &&
            process.env.CHECKOUT_ENABLED === "true" ? null : !user?.id ? (
              <Link
                className="border py-3 text-center"
                href={`/auth/login?artwork=${item.id}`}
              >
                Log in to save to cart
              </Link>
            ) : status === "added" ? (
              <Link className="border py-3 text-center" href="/cart">
                View cart
              </Link>
            ) : (
              <button
                className="border py-3 hover:border-current"
                disabled={status === "pending"}
                onClick={add}
              >
                {status === "pending" ? "Adding…" : "Add to cart"}
              </button>
            )}
            {status === "failed" && (
              <p role="alert">Couldn’t add this work. Please try again.</p>
            )}
          </>
        )}
      </div>
      <Link className="line" href="/contact">
        More contact options
      </Link>
    </div>
  );
}
