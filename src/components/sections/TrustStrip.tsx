import { AwardIcon, ClockIcon, ShieldIcon, StarIcon } from "@/components/icons";
import { whyCards } from "@/lib/site-data";

function TrustIcon({ icon }: { icon: (typeof whyCards)[number]["icon"] }) {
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

export function TrustStrip() {
  return (
    <div className="trust">
      <div className="wrap">
        {whyCards.map((card) => (
          <div className="ti" key={card.title}>
            <div className="ic">
              <TrustIcon icon={card.icon} />
            </div>
            <span>
              <strong>{card.title}</strong>
              <small>{card.text}</small>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
