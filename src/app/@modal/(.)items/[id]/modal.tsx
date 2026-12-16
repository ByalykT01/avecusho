"use client";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";

export function Modal({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  return (
    <dialog
      aria-label="Artwork details"
      className="viewer"
      ref={ref}
      onClose={() => router.back()}
      onClick={(event) => {
        if (event.target === ref.current) ref.current.close();
      }}
    >
      <div className="sticky top-0 z-10 flex justify-end bg-background px-2 py-1">
        <button aria-label="Close artwork" onClick={() => ref.current?.close()}>
          <X />
        </button>
      </div>
      {children}
    </dialog>
  );
}
