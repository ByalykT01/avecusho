"use client";
import ItemCard from "~/components/item-card";
import Portfolio from "~/components/portfolio";
import { useEffect, useState } from "react";
import type { Item } from "~/lib/definitions";

export default function StorePage() {
  const [items, setItems] = useState<Item[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [order, setOrder] = useState("featured");
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch("/api/items/allitems", {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error();
        const data = (await response.json()) as Item[];
        setItems(data.filter((item) => item.userId === null));
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      }
    }
    void load();
    return () => controller.abort();
  }, [attempt]);
  const featured = [26, 24, 30, 22, 18, 27, 25, 33, 20, 21, 23, 19];
  const rank = (id: number) =>
    featured.includes(id) ? featured.indexOf(id) : featured.length;
  const sorted = items
    ?.slice()
    .sort((a, b) =>
      order === "featured"
        ? rank(a.id) - rank(b.id)
        : order === "latest"
          ? b.id - a.id
          : (Number(a.price) - Number(b.price)) * (order === "low" ? 1 : -1),
    );
  return (
    <section className="shell py-10 md:py-16">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
        <h1 className="title">Store</h1>
        {!!sorted?.length && (
          <select
            aria-label="Sort artworks"
            className="border-b bg-transparent py-2 text-sm"
            value={order}
            onChange={(e) => setOrder(e.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="latest">Newest first</option>
            <option value="low">Price, low to high</option>
            <option value="high">Price, high to low</option>
          </select>
        )}
      </div>
      {failed ? (
        <>
          <p role="alert" className="mb-10">
            The store is temporarily unavailable.{" "}
            <button
              className="line"
              onClick={() => {
                setFailed(false);
                setAttempt((n) => n + 1);
              }}
            >
              Try again
            </button>
          </p>
          <Portfolio />
        </>
      ) : !sorted ? (
        <p role="status">Loading artworks…</p>
      ) : !sorted.length ? (
        <>
          <p className="mb-10">No works are currently for sale.</p>
          <Portfolio />
        </>
      ) : (
        <div className="store-grid">
          {sorted.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}
