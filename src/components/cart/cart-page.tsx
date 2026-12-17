"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { CartItemData, Item } from "~/lib/definitions";
import CartItem from "./cart-item";

export default function CartItems({ userId }: { userId: string }) {
  const router = useRouter();
  const [items, setItems] = useState<Item[] | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    async function post<T>(path: string, body: object) {
      const response = await fetch(path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: controller.signal,
      });
      if (!response.ok) throw new Error();
      return (await response.json()) as T;
    }
    async function load() {
      try {
        const cart = await post<CartItemData[] | null>("/api/cart/items", {
          userId,
        });
        const works = await Promise.all(
          (cart ?? []).map(({ itemId }) =>
            post<Item>("/api/cart/item", { itemId }),
          ),
        );
        setItems(works);
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      }
    }
    void load();
    return () => controller.abort();
  }, [userId]);
  async function remove(itemId: number) {
    try {
      const response = await fetch("/api/cart/delete", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId, userId }),
      });
      if (!response.ok) throw new Error();
      setItems((prev) => prev?.filter((item) => item.id !== itemId) ?? null);
    } catch {
      toast.error("Couldn’t remove the artwork. Try again.");
    }
  }
  if (failed)
    return (
      <p role="alert">
        Couldn’t load your cart.{" "}
        <button type="button" className="line" onClick={() => window.location.reload()}>
          Try again
        </button>
      </p>
    );
  if (!items) return <p role="status">Loading cart…</p>;
  if (!items.length)
    return (
      <>
        <p className="mb-6 text-xl">Your cart is empty.</p>
        <Link className="action" href="/store">
          Browse artworks
        </Link>
      </>
    );
  return (
    <>
      {items.map((item) => (
        <CartItem
          key={item.id}
          item={item}
          onRemove={remove}
          onBuy={() => router.push(`/purchase/${item.id}`)}
        />
      ))}
    </>
  );
}
