"use client";
import { inquiry } from "~/lib/artist";
import Image from "next/image";
import type { Item } from "~/lib/definitions";
import { BuyButton } from "./buy-button";
import { RemoveButton } from "./remove-button";
import { artworkTitle, price } from "~/lib/catalogue";

interface CartItemProps {
  item: Item;
  onRemove: (itemId: number) => Promise<void>;
  onBuy: () => void;
}

const CartItem = ({ item, onRemove, onBuy }: CartItemProps) => {
  return (
    <article className="flex flex-wrap items-center gap-6 border-t py-6">
      <a href={`/items/${item.id}`}>
        <Image
          width={120}
          height={150}
          className="h-36 w-28 object-contain"
          src={item.url}
          alt={artworkTitle(item)}
        />
      </a>
      <div className="flex-1">
        <h2 className="text-xl">{artworkTitle(item)}</h2>
        <p>{price(item)}</p>
      </div>
      <div className="grid w-full grid-cols-2 gap-3 sm:w-auto sm:grid-cols-1">
        {item.userId ? (
          <p>Sold</p>
        ) : process.env.CHECKOUT_ENABLED === "true" ? (
          <BuyButton onClick={onBuy} />
        ) : (
          <a className="action" href={inquiry(artworkTitle(item))}>
            Inquire by email
          </a>
        )}
        <RemoveButton onClick={() => onRemove(item.id)} />
      </div>
    </article>
  );
};
export default CartItem;
