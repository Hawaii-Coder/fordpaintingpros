import Image from "next/image";
import Link from "next/link";

type AboutSectionProps = {
  teaser?: boolean;
  showHeader?: boolean;
};

export function AboutSection({
  teaser = false,
  showHeader = true,
}: AboutSectionProps) {
  if (teaser) {
    return (
      <section className="about section-tight">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">Our Story</span>
            <h2>
              Meet <span className="ac">Dean Ford</span> — Wahiawa&apos;s
              painting specialist
            </h2>
          </div>
          <div className="about-teaser reveal">
            <p>
              Since 2003, Dean Ford and a crew of 20 have helped Oahu protect
              their investments — painting, waterproofing, carpentry, and
              concrete spall repair, done fast, friendly, and to the standard
              you&apos;d expect from a licensed, insured team.
            </p>
            <p className="preview-cta">
              <Link href="/about">Read Dean&apos;s story →</Link>
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="about" id="about">
      <div className="wrap">
        <div className={`about-grid about-page`}>
          <div className="about-copy reveal">
            {showHeader ? (
              <div className="sec-head">
                <span className="eyebrow">Our Story</span>
                <h2>
                  Meet <span className="ac">Dean Ford</span> — Wahiawa&apos;s
                  painting specialist
                </h2>
              </div>
            ) : null}
            <p>
              Since 2003 we have been helping Hawaii protect their investments.
              Fast, friendly, and fully functional, our professional Painting,
              Waterproofing, Carpentry, and Concrete Spall Repair Services is
              well renowned throughout the Hawaiian Islands.
            </p>
            <p>
              Our team is up for every job, managing projects with the skill
              and experience our clients have come to expect. We always stand
              behind our work, with customer satisfaction being our #1 priority.
            </p>
            <p className="quote">
              &quot;Call us for a fast friendly Estimate and let us help you
              protect your investment.&quot;
            </p>
            <p
              style={{
                color: "var(--muted)",
                fontFamily: "var(--font-heading)",
                fontWeight: 600,
                letterSpacing: ".08em",
                textTransform: "uppercase",
                fontSize: ".88rem",
              }}
            >
              — President, Dean Ford
            </p>
            <div className="about-team">
              <div className="p">
                <b>Dean Ford</b>
                <small>Owner · President</small>
              </div>
              <div className="p">
                <b>20 Crew</b>
                <small>Full Team</small>
              </div>
              <div className="p">
                <b>Since 2003</b>
                <small>20+ Years</small>
              </div>
            </div>
          </div>
          <div className="about-card reveal">
            <Image
              src="/images/about-photo.jpg"
              alt="Dean Ford, President of Ford Painting Professionals — in his Wahiawa shop, under the company banner"
              width={480}
              height={600}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "30% center" }}
            />
            <span className="about-tag">Dean Ford · President</span>
          </div>
        </div>
      </div>
    </section>
  );
}
