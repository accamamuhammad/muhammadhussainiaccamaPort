"use client";

import { hero, site } from "@/lib/data";

export function BootScreen() {
  function handlePressStart() {
    const boot = document.getElementById("boot");
    if (!boot) return;
    window.scrollTo({ top: boot.offsetHeight - 40, behavior: "smooth" });
  }

  return (
    <section className="boot" id="boot">
      <div className="boot-mark">{hero.eyebrow}</div>
<h1>
  {hero.headingLine1}
  <br />
  <em>{hero.headingLine2}</em>
</h1>
<p className="sub">
  Hi, I'm Accama Muhammad, a <strong>Full-Stack Developer</strong> based in Abuja, Nigeria...
</p>
      <svg id="boot-sprite" viewBox="0 0 16 16">
        <rect x="5" y="1" width="6" height="4" fill="#22d3c2" />
        <rect x="4" y="5" width="8" height="6" fill="#f1f3ee" />
        <rect x="3" y="6" width="1" height="3" fill="#f1f3ee" />
        <rect x="12" y="6" width="1" height="3" fill="#f1f3ee" />
        <rect x="4" y="11" width="3" height="4" fill="#10141a" />
        <rect x="9" y="11" width="3" height="4" fill="#10141a" />
      </svg>
      <button className="press-start" id="pressStart" onClick={handlePressStart}>
        ▸ PRESS START
      </button>
      <div className="boot-foot">
        <span>{site.location}</span>
        <span>Scroll or click to begin</span>
      </div>
    </section>
  );
}
