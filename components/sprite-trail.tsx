"use client";

import { useEffect, useRef, useState } from "react";

export function SpriteTrail() {
  const [on, setOn] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const spriteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function positionSprite() {
      const track = trackRef.current;
      const sprite = spriteRef.current;
      if (!track || !sprite) return;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? scrollTop / docHeight : 0;
      const trackHeight = track.clientHeight - 20;
      sprite.style.top = `${pct * trackHeight}px`;
      if (scrollTop > 40) setOn(true);
    }
    window.addEventListener("scroll", positionSprite, { passive: true });
    window.addEventListener("resize", positionSprite);
    positionSprite();
    return () => {
      window.removeEventListener("scroll", positionSprite);
      window.removeEventListener("resize", positionSprite);
    };
  }, []);

  return (
    <div
      className={`sprite-track${on ? " on" : ""}`}
      ref={trackRef}
      aria-hidden="true"
    >
      <div id="sprite" ref={spriteRef}>
        <svg viewBox="0 0 16 16">
          <rect x="5" y="1" width="6" height="4" fill="#22d3c2" />
          <rect x="4" y="5" width="8" height="6" fill="#f1f3ee" />
          <rect x="4" y="11" width="3" height="4" fill="#10141a" />
          <rect x="9" y="11" width="3" height="4" fill="#10141a" />
        </svg>
      </div>
    </div>
  );
}
