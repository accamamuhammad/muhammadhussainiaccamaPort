"use client";

import { useEffect, useState } from "react";

import { nav, site } from "@/lib/data";

export function Nav() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    function handleScroll() {
      if (window.scrollY > 40) setOn(true);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={on ? "on" : undefined}>
      <div className="nav-inner">
        <div className="logo">
          <span className="mark">A</span> {site.logo}
        </div>
        <ul className="nav-links">
          {nav.links.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <a className="nav-cta" href={`mailto:${site.email}`}>
          {nav.cta}
        </a>
      </div>
    </nav>
  );
}
