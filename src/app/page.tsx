import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Portfolio from "~/components/portfolio";
import works from "~/lib/works.json";
import styles from "./page.module.css";

const featured = works.find((work) => work.id === 26)!;

export default function MainPage() {
  return (
    <div className="shell">
      <section className={styles.opening} aria-labelledby="artist-name">
        <div className={styles.heading}>
          <h1 id="artist-name">Aurora Khokhliuk</h1>
          <div>
            <p>Ukrainian artist based in Poland</p>
            <Link href="/store" className={styles.link}>
              Browse available works <ArrowRight size={19} />
            </Link>
          </div>
        </div>
        <Link
          className={styles.feature}
          href={`/items/${featured.id}`}
          scroll={false}
        >
          <figure>
            <div className={styles.detail}>
              <Image
                priority
                src={`/gallery/${featured.id}.jpg`}
                alt={featured.alt}
                fill
                sizes="(max-width:760px) 90vw, (max-width:1500px) 88vw, 1320px"
                quality={92}
              />
            </div>
            <figcaption>
              <span>
                <em>{featured.title}</em> (detail)
              </span>
              <span>
                View full work <ArrowUpRight size={17} />
              </span>
            </figcaption>
          </figure>
        </Link>
      </section>
      <Portfolio />
      <section className={styles.artist} id="about">
        <Image
          src="/gallery/artist.webp"
          alt="Aurora Khokhliuk"
          width={1200}
          height={1500}
          sizes="(max-width:760px) 90vw, 34vw"
        />
        <div>
          <h2>About the artist</h2>
          <p>
            I’m from Kyiv, Ukraine, and now live and work in Poland. I draw in
            charcoal, ink and graphite, paint in watercolor, and make
            sculptures.
          </p>
          <p>
            I’m drawn to the physical presence of art, to the way a surface
            feels and how a piece changes as you move around it. In sculpture, I
            try to give physical form to metaphysical ideas.
          </p>
          <p>I exhibit my drawings and sculptures throughout Poland.</p>
          <Link className={styles.link} href="/contact">
            Get in touch <ArrowRight size={19} />
          </Link>
        </div>
      </section>
    </div>
  );
}
