import { CheckIcon } from "@/components/icons";
import { ServiceIcon } from "@/components/ServiceIcon";
import { services } from "@/lib/site-data";

type ServiceItem = (typeof services)[number];

type ServicesGridProps = {
  items?: readonly ServiceItem[];
  showHeader?: boolean;
};

export function ServicesGrid({
  items = services,
  showHeader = true,
}: ServicesGridProps) {
  return (
    <section className="services" id="services">
      <div className="wrap">
        {showHeader ? (
          <div className="sec-head center reveal">
            <span className="eyebrow">Our Services</span>
            <h2>
              What we do — and what we&apos;re <span className="ac">known for.</span>
            </h2>
            <p>
              Painting is the specialty. Waterproofing, concrete spall repair,
              power washing, wallpapering, and epoxy coatings are the supporting
              cast — all done by the same crew, to the same standard.
            </p>
          </div>
        ) : null}
        <div className="svc-grid">
          {items.map((svc) => (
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
      </div>
    </section>
  );
}
