import { ServiceIcon } from "@/components/ServiceIcon";
import { sectors } from "@/lib/site-data";

export function SectorsSection() {
  return (
    <section className="sectors" id="sectors">
      <div className="wrap">
        {sectors.map((sector) => (
          <div className="sec-item reveal" key={sector.title}>
            <div className="si-ic">
              <ServiceIcon type={sector.icon} />
            </div>
            <div>
              <h4>{sector.title}</h4>
              <p>{sector.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
