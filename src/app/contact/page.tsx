import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { channels } from "~/lib/artist";
export default function ContactPage() {
  return (
    <section className="shell intro contact">
      <div className="copy">
        <h1>Contact</h1>
        <p>Write to me about a piece, an order or an exhibition.</p>
        <div className="channels max-w-md">
          {channels.map(({ label, value, href }) => (
            <a key={label} href={href}>
              <span>{label}</span>
              <span>{value}</span>
              <ArrowUpRight size={20} />
            </a>
          ))}
        </div>
      </div>
      <div className="portrait">
        <Image
          priority
          src="/gallery/contact.webp"
          width={1200}
          height={1500}
          sizes="(max-width:760px) 80vw, 35vw"
          alt="Aurora Khokhliuk by lamplight"
        />
      </div>
    </section>
  );
}
