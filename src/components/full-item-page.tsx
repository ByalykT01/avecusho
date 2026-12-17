"use client";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { Item } from "~/lib/definitions";
import { artworkAlt } from "~/lib/catalogue";
import FullItemText from "./item-page-text";

export default function FullItemImageView({ id }: { id: number }) {
  return <ArtworkDetails key={id} id={id} />;
}

function ArtworkDetails({ id }: { id: number }) {
  const [item, setItem] = useState<Item | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const response = await fetch("/api/items/oneitem", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ itemId: id }),
        });
        if (!response.ok) throw new Error();
        const work = (await response.json()) as Item;
        if (active) setItem(work);
      } catch {
        if (active) setFailed(true);
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, [id]);
  if (failed)
    return (
      <p role="alert" className="p-12">
        This artwork couldn’t be loaded.{" "}
        <a className="line" href={`/items/${id}`}>
          Try again
        </a>
      </p>
    );
  if (item?.id !== id)
    return (
      <p role="status" className="p-12">
        Loading artwork…
      </p>
    );
  return (
    <article className="mx-auto grid max-w-6xl items-center gap-8 px-6 pb-10 md:grid-cols-2 md:gap-14 md:px-12">
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-center text-sm"
      >
        <Image
          priority
          width={900}
          height={1100}
          sizes="(max-width:768px) 90vw, 48vw"
          src={item.url}
          alt={artworkAlt(item)}
          className="mb-4 h-auto max-h-[58dvh] w-full object-contain md:max-h-[68dvh]"
        />
        <span className="line">
          View full size <ArrowUpRight size={16} className="inline" />
        </span>
      </a>
      <FullItemText key={id} item={item} />
    </article>
  );
}
