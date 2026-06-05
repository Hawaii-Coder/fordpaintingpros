import { AwardIcon, ClockIcon, ShieldIcon, StarIcon } from "@/components/icons";
import { whyCards } from "@/lib/site-data";

function WhyIcon({ icon }: { icon: (typeof whyCards)[number]["icon"] }) {
  switch (icon) {
    case "shield":
      return <ShieldIcon />;
    case "award":
      return <AwardIcon />;
    case "clock":
      return <ClockIcon />;
    case "star":
      return <StarIcon />;
    default:
      return null;
  }
}

export function WhySection() {
  return (
    <section className="section-tight">
      <div className="wrap">
        <div className="sec-head center reveal">
          <span className="eyebrow">The Ford Standard</span>
          <h2>Why Oahu trusts Dean Ford</h2>
        </div>
        <div className="trust" style={{ background: "transparent", border: "none" }}>
          <div className="wrap" style={{ padding: "1.4rem 0 0" }}>
            {whyCards.map((card) => (
              <div className="ti reveal" key={card.title}>
                <div className="ic">
                  <WhyIcon icon={card.icon} />
                </div>
                <span>
                  <strong>{card.title}</strong>
                  <small>{card.text}</small>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
