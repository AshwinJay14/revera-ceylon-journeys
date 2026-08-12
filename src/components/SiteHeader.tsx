"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  ["/", "Home"],
  ["/tours", "Tours"],
  ["/destinations", "Destinations"],
  ["/about", "About"],
  ["/contact", "Contact"],
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className={`navbar${pathname === "/" ? "" : " scrolled"}`} id="navbar">
      <Link className="logo" href="/" aria-label="Revera Ceylon Journeys home">
        Revera <span>Ceylon Journeys</span>
      </Link>
      <div className={`nav-links${open ? " open" : ""}`} id="navLinks">
        {links.map(([href, label]) => (
          <Link key={href} href={href} className={pathname === href || pathname === `${href}/` ? "active" : undefined} onClick={() => setOpen(false)}>
            {label}
          </Link>
        ))}
      </div>
      <div className="nav-right">
        <button id="langToggle" className="lang-toggle" type="button" aria-label="Change language">
          <span className="active">EN</span> / <span>JP</span> / <span>DE</span>
        </button>
        <Link href="/contact" className="book-now-btn">Book Now</Link>
      </div>
      <button className="mobile-menu-btn" type="button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        <span /><span /><span />
      </button>
    </nav>
  );
}
