import Image from "next/image";
import Link from "next/link";
import { LICENSE, PHONE } from "@/lib/site-data";

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <Image
              src="/images/logo.jpg"
              alt="Ford Painting Professionals logo"
              width={70}
              height={70}
              style={{ height: 70, width: "auto" }}
            />
            <p>
              <b style={{ color: "#cfcfcf" }}>Ford Painting Professionals</b> —
              Oahu&apos;s painting, waterproofing, and concrete spall repair
              specialists since 2003. Licensed {LICENSE} · Insured · Free
              estimates.
            </p>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              <li>
                <Link href="/services">Painting</Link>
              </li>
              <li>
                <Link href="/services">Waterproofing</Link>
              </li>
              <li>
                <Link href="/services">Concrete Spall Repair</Link>
              </li>
              <li>
                <Link href="/services">Power Washing</Link>
              </li>
              <li>
                <Link href="/services">Wallpapering</Link>
              </li>
              <li>
                <Link href="/services">Epoxy Coatings</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>
                <a href="tel:+18082160272">{PHONE}</a>
              </li>
              <li>225 Kellog St, Wahiawa, HI</li>
              <li>Mon–Fri 6a–3:30p</li>
              <li>Free Estimates · Licensed · Insured</li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 Ford Painting Professionals · Wahiawa, HI · Lic {LICENSE}</span>
          <span>4.5★ Yelp · Since 2003</span>
        </div>
      </div>
    </footer>
  );
}
