import Image from "next/image";
import { properties } from "@/lib/site-data";

export function PropertiesSection() {
  return (
    <section
      className="properties"
      id="properties"
      style={{
        background: "var(--cream-warm)",
        borderTop: "1px solid var(--line)",
      }}
    >
      <div className="wrap">
        <div className="sec-head center reveal">
          <span className="eyebrow">Featured Properties</span>
          <h2>
            High-rises &amp; condos we&apos;ve{" "}
            <span className="ac">painted &amp; waterproofed.</span>
          </h2>
          <p>
            A sample of the Oahu buildings whose investments we&apos;ve helped
            protect.
          </p>
        </div>
        <div
          className="prop-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "1.2rem",
            marginTop: "2.4rem",
          }}
        >
          {properties.map((item) => (
            <figure
              className="prop reveal"
              key={item.src}
              style={{
                background: "#fff",
                border: "1px solid var(--line)",
                borderRadius: "10px",
                overflow: "hidden",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={300}
                height={220}
                style={{ width: "100%", height: "auto", display: "block" }}
              />
              <figcaption
                style={{
                  padding: ".85rem 1rem",
                  fontSize: ".9rem",
                  color: "var(--muted)",
                  fontStyle: "italic",
                }}
              >
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
