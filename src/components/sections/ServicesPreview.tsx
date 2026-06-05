import Link from "next/link";
import { CheckIcon } from "@/components/icons";
import { ServiceIcon } from "@/components/ServiceIcon";
import { services } from "@/lib/site-data";

export function ServicesPreview() {
  const preview = services.slice(0, 3);

  return (
    <section className="services section-tight">
      <div className="wrap">
        <div className="sec-head center reveal">
          <span className="eyebrow">Our Services</span>
          <h2>
            Painting, waterproofing &amp; <span className="ac">more.</span>
          </h2>
        </div>
        <div className="svc-grid">
          {preview.map((svc) => (
            <div className="svc reveal" key={svc.title}>
              <div className="svc-ic">
                <ServiceIcon type={svc.icon} />
              </div>
              <h3>{svc.title}</h3>
              <p>{svc.description}</p>
              <ul>
                {svc.items.map((item) => (
                  <li key={item}>
                    <CheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="preview-cta reveal">
          <Link href="/services">See all services →</Link>
        </p>
      </div>
    </section>
  );
}
