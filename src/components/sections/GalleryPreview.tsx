import Image from "next/image";
import Link from "next/link";
import { gallery } from "@/lib/site-data";

export function GalleryPreview() {
  const preview = gallery.slice(0, 3);

  return (
    <section className="gallery section-tight" id="work">
      <div className="wrap">
        <div className="sec-head center reveal">
          <span className="eyebrow">Our Work</span>
          <h2>
            Recent projects <span className="ac">across Oahu.</span>
          </h2>
        </div>
        <div className="gal-grid">
          {preview.map((item) => (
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
        <p className="preview-cta reveal">
          <Link href="/services#work">View full gallery →</Link>
        </p>
      </div>
    </section>
  );
}
