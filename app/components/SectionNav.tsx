"use client";

import { useEffect, useState } from "react";

type Section = { id: string; label: string };

// Header (~72px) + this bar (~50px) + a little slack so a section counts as
// active once its heading has settled under the bars.
const ACTIVE_LINE = 160;

export default function SectionNav({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      let current: string | null = null;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= ACTIVE_LINE) current = s.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [sections]);

  return (
    <div className="sticky top-[72px] z-40 border-y border-[#e5eaeb] bg-[#f5f5f7]/95 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6">
        <ul className="flex gap-8 overflow-x-auto py-4 scrollbar-none">
          {sections.map((s) => {
            const isActive = s.id === active;
            return (
              <li key={s.id} className="shrink-0">
                <a
                  href={`#${s.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`text-xs uppercase tracking-widest transition-colors ${
                    isActive ? "text-[#1a1a1a]" : "text-[#6b7280] hover:text-[#1a1a1a]"
                  }`}
                >
                  {s.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
