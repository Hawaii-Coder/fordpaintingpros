import { ClockIcon, MapPinIcon, PhoneIcon } from "@/components/icons";
import { PHONE, PHONE_HREF } from "@/lib/site-data";

export function ContactSection() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow" style={{ color: "var(--gold)" }}>
            Get In Touch
          </span>
          <h2>
            Let&apos;s talk about your{" "}
            <span style={{ color: "var(--gold)" }}>project.</span>
          </h2>
          <p>
            Tell Dean what you need — paint job, waterproofing, spall repair, or
            all of the above. Free estimates. Honest quotes. No pressure.
          </p>
        </div>
        <div className="contact-grid">
          <div className="reveal">
            <div className="ci">
              <div className="cc">
                <PhoneIcon />
              </div>
              <div>
                <h4>Call or Text Dean</h4>
                <p>
                  <a href={PHONE_HREF}>{PHONE}</a>
                </p>
              </div>
            </div>
            <div className="ci">
              <div className="cc">
                <MapPinIcon />
              </div>
              <div>
                <h4>Office</h4>
                <p>
                  225 Kellog St
                  <br />
                  Wahiawa, HI 96786
                </p>
              </div>
            </div>
            <div className="ci">
              <div className="cc">
                <ClockIcon />
              </div>
              <div>
                <h4>Hours</h4>
                <p>
                  Monday – Friday
                  <br />
                  6:00 AM – 3:30 PM
                  <br />
                  <span style={{ color: "#8a99ab" }}>Sat &amp; Sun: Closed</span>
                </p>
              </div>
            </div>
            <div className="ci">
              <div className="cc">
                <MapPinIcon />
              </div>
              <div>
                <h4>Service Area</h4>
                <p>
                  All of Oahu
                  <br />
                  Residential · Commercial · High Rise
                </p>
              </div>
            </div>
          </div>
          <div className="cbox reveal">
            <h3>Free estimate — no obligation</h3>
            <p>
              Call or text Dean. Quoted price = charged price. Licensed,
              insured, and on Oahu since 2003.
            </p>
            <div className="big">{PHONE}</div>
            <p style={{ marginTop: ".4rem" }}>
              <a className="btn btn-primary" href={PHONE_HREF}>
                <PhoneIcon /> Call or Text Now
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
