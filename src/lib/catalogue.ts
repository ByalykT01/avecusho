import type { Item } from "./definitions";
import works from "./works.json";

function original(item: Item) {
  return works.find(
    (work) =>
      work.source === item.url || item.url === `/gallery/${work.id}.jpg`,
  );
}

export function artworkTitle(item: Item) {
  const name = item.name.trim();
  if (name && !/^(no title|untitled)$/i.test(name)) return name;
  return original(item)?.title ?? `Untitled № ${item.id}`;
}

export function artworkAlt(item: Item) {
  return original(item)?.alt ?? artworkTitle(item);
}

export function price(item: Item) {
  return (
    Number(item.price).toLocaleString("en-GB", { maximumFractionDigits: 2 }) +
    " zł"
  );
}
