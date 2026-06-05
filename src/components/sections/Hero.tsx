import Image from "next/image";
import Link from "next/link";
import { ArrowIcon, HeroDivider, PhoneIcon, ShieldIcon, Stars } from "@/components/icons";
import { LICENSE, PHONE_HREF } from "@/lib/site-data";

export function Hero() {
  return (
    <header className="hero" id="top">
      <div className="wrap">
        <div>
          <span className="badge">
            <ShieldIcon /> Licensed {LICENSE} · Insured · Est. 2003
          </span>
          <h1>
            Hawaii&apos;s <span className="ac1">Painting</span> &amp;
            <br />
            <span className="ac2">Waterproofing</span> Specialists.
          </h1>
          <p className="lede">
            Dean Ford and a team of 20 — serving Oahu since 2003. Residential,
            commercial, high rise, town home and military housing.
          </p>
          <p className="sub">
            Painting · Waterproofing · Concrete Spall Repair · Power Washing ·
            Wallpapering · Epoxy Coatings.{" "}
            <b style={{ color: "#fff" }}>Free estimates.</b> Quoted price =
            charged price.
          </p>
          <div className="hero-act">
            <a className="btn btn-primary" href={PHONE_HREF}>
              <PhoneIcon /> Call or Text Dean
            </a>
            <Link className="btn btn-ghost" href="/services">
              Our Services <ArrowIcon />
            </Link>
          </div>
          <div className="hero-yelp">
            <Stars />
            <span>
              <b>4.5 stars</b> on Yelp · 38 reviews · &quot;fast and excellent
              paint job&quot;
            </span>
          </div>
        </div>
        <div className="hero-photo">
          <Image
            src="/images/hero-photo.jpg"
            alt="Recent two-story exterior repaint by Ford Painting Professionals — natural linen & mediterranean blue color scheme, Wahiawa"
            width={560}
            height={700}
            priority
            sizes="(max-width: 980px) 100vw, 45vw"
            style={{
              width: "100%",
              height: "auto",
              aspectRatio: "4/5",
              objectFit: "cover",
            }}
          />
          <div className="hero-badge">
            <span className="tx">
              FREE
              <br />
              ESTIMATES
              <small>NO obligation</small>
            </span>
          </div>
        </div>
      </div>
      <HeroDivider />
    </header>
  );
}
