import Image from "next/image";
import { gallery } from "@/lib/site-data";

type GalleryProps = {
  items?: typeof gallery;
  showHeader?: boolean;
};

export function Gallery({ items = gallery, showHeader = true }: GalleryProps) {
  return (
    <section className="gallery" id="work">
      <div className="wrap">
        {showHeader ? (
          <div className="sec-head center reveal">
            <span className="eyebrow">Our Work</span>
            <h2>
              Recent projects <span className="ac">across Oahu.</span>
            </h2>
            <p>
              From Wahiawa repaints to spall-repair work to high-rise prep —
              real jobs, real homes, real concrete.
            </p>
          </div>
        ) : null}
        <div className="gal-grid">
          {items.map((item) => (
            <figure className="g reveal" key={item.src}>
              <div className="gi">
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={400}
                  height={400}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: item.objectPosition,
                  }}
                />
              </div>
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
