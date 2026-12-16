export const email = "hohliykaurora2008@gmail.com";
export const channels = [
  { label: "Email", value: email, href: `mailto:${email}` },
  {
    label: "Instagram",
    value: "@avecusho",
    href: "https://www.instagram.com/avecusho/",
  },
  { label: "Telegram", value: "@avecushoz", href: "https://t.me/avecushoz" },
];

export function inquiry(title: string) {
  return `mailto:${email}?subject=${encodeURIComponent("Artwork inquiry — " + title)}`;
}
