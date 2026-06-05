"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon, PhoneIcon } from "@/components/icons";
import { NAV_LINKS, PHONE_HREF } from "@/lib/site-data";

function contactHref(pathname: string) {
  if (pathname === "/") return "/#contact";
  return `${pathname}#contact`;
}

export function Nav() {
  const pathname = usePathname();

  return (
    <nav className="main" id="nav">
      <div className="wrap">
        <Link className="brand" href="/" aria-label="Ford Painting Professionals home">
          <Image
            className="lc"
            src="/images/logo.jpg"
            alt="Ford Painting Professionals logo"
            width={62}
            height={62}
            priority
          />
          <span className="bw">
            Ford Painting Professionals
            <small>Wahiawa · All Oahu</small>
          </span>
        </Link>
        <div className="navlinks" id="navlinks">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={link.match(pathname) ? "active" : undefined}
            >
              {link.label}
            </Link>
          ))}
          <Link href={contactHref(pathname)}>Free Estimate</Link>
        </div>
        <div className="nav-cta">
          <a className="btn btn-primary" href={PHONE_HREF}>
            <PhoneIcon /> Free Estimate
          </a>
          <button className="menu-toggle" id="mt" type="button" aria-label="Menu">
            <MenuIcon />
          </button>
        </div>
      </div>
    </nav>
  );
}
