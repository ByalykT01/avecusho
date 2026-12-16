"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { UserButton } from "../auth/user-button";

export default function TopNav() {
  const path = usePathname();
  return (
    <header className="shell mast">
      <Link className="brand" href="/">
        <span aria-hidden="true" className="stamp" />
        Avecusho
      </Link>
      <nav aria-label="Main">
        {[
          ["/", "Home"],
          ["/#about", "About"],
          ["/store", "Store"],
          ["/contact", "Contact"],
        ].map(([href, label]) => (
          <Link
            key={href}
            href={href!}
            aria-current={
              path === href || (href === "/store" && path.startsWith("/items/"))
                ? "page"
                : undefined
            }
          >
            {label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-5 md:gap-9">
        <UserButton />
        <Link
          href="/cart"
          className="flex items-center gap-2"
          aria-label="Cart"
        >
          <ShoppingBag size={19} strokeWidth={1.5} />
          <span className="hidden sm:inline">Cart</span>
        </Link>
      </div>
    </header>
  );
}
