import { channels } from "~/lib/artist";
export default function Footer() {
  return (
    <footer className="shell flex flex-wrap items-center justify-between gap-5 border-t py-8 text-sm">
      <span>© {new Date().getFullYear()} Aurora Khokhliuk</span>
      <nav aria-label="Social and email" className="flex gap-6">
        {channels.map(({ label, href, value }) => (
          <a
            key={label}
            href={href}
            title={value}
            aria-label={label + " " + value}
          >
            {label}
          </a>
        ))}
      </nav>
    </footer>
  );
}
