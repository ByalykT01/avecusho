"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import catalogue from "~/lib/works.json";

const works = [22, 27, 24, 18, 25, 20, 30, 26].map(
  (id) => catalogue.find((work) => work.id === id)!,
);

function ArtworkControls({ change }: { change: (step: number) => void }) {
  return (
    <div className="flex gap-2">
      <button aria-label="Previous artwork" onClick={() => change(-1)}>
        <ArrowLeft />
      </button>
      <button aria-label="Next artwork" onClick={() => change(1)}>
        <ArrowRight />
      </button>
    </div>
  );
}

export default function Portfolio() {
  const dialog = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const current = works[index]!;
  const move = (step: number) =>
    setIndex((i) => (i + step + works.length) % works.length);

  function slide(direction: number) {
    const row = strip.current;
    if (!row) return;
    const last = row.scrollWidth - row.clientWidth;
    const step =
      row.children[1]!.getBoundingClientRect().left -
      row.children[0]!.getBoundingClientRect().left;
    const wrap =
      direction > 0 ? row.scrollLeft >= last - 1 : row.scrollLeft <= 1;
    row.scrollTo({
      left: wrap
        ? direction > 0
          ? 0
          : last
        : row.scrollLeft + step * direction,
    });
  }
  return (
    <section id="works" className="portfolio" aria-label="Selected works">
      <div className="flex items-center justify-between">
        <h2>Selected works</h2>
        <ArtworkControls change={slide} />
      </div>
      <div className="works" ref={strip}>
        {works.map((work, position) => (
          <button
            key={work.id}
            onClick={() => {
              setIndex(position);
              dialog.current?.showModal();
            }}
          >
            <Image
              src={`/gallery/${work.id}.jpg`}
              width={440}
              height={550}
              sizes="(max-width:760px) 57vw, 23vw"
              alt={work.alt}
            />
            <span>{work.title}</span>
          </button>
        ))}
      </div>
      <dialog
        aria-label="Selected works"
        ref={dialog}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="flex items-center justify-between pb-3">
          <ArtworkControls change={move} />
          <button aria-label="Close" onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </div>
        <Image
          key={current.id}
          src={`/gallery/${current.id}.jpg`}
          width={900}
          height={1100}
          alt={current.alt}
          className="h-[66dvh] w-full object-contain"
        />
        <div className="caption">
          <span aria-live="polite">{current.title}</span>
          <Link
            href={`/items/${current.id}`}
            onClick={() => dialog.current?.close()}
            className="line text-sm"
          >
            View details
          </Link>
        </div>
      </dialog>
    </section>
  );
}
