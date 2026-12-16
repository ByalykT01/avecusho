import Link from "next/link";
import Image from "next/image";
import type { Item } from "~/lib/definitions";
import { artworkAlt, artworkTitle, price } from "~/lib/catalogue";

export default function ItemCard({ item }: { item: Item }) {
  return (
    <Link className="listing group" href={`/items/${item.id}`} scroll={false}>
      <div className="art-mount">
        <Image
          fill
          className="object-contain"
          src={item.url}
          alt={artworkAlt(item)}
          sizes="(max-width:640px) 90vw, (max-width:1024px) 45vw, 30vw"
        />
      </div>
      <div className="caption">
        <h2 className="break-words group-hover:underline">
          {artworkTitle(item)}
        </h2>
        <span className="whitespace-nowrap">{price(item)}</span>
      </div>
    </Link>
  );
}
