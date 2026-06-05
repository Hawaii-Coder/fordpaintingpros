import { ClockIcon, MapPinIcon, Stars } from "@/components/icons";
import { PHONE, PHONE_HREF } from "@/lib/site-data";

export function TopBar() {
  return (
    <div className="topbar">
      <div className="wrap">
        <div className="tl">
          <span className="ti">
            <Stars />
            <b>4.5 on Yelp</b>{" "}
            <span style={{ color: "#8a8a8a" }}>· 38 reviews</span>
          </span>
          <span className="ti">
            <MapPinIcon /> 225 Kellog St, Wahiawa
          </span>
          <span className="ti">
            <ClockIcon /> Mon–Fri 6a–3:30p
          </span>
        </div>
        <span className="ti">
          <b>Free Estimates:</b> <a href={PHONE_HREF}>{PHONE}</a>
        </span>
      </div>
    </div>
  );
}
