"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

// ─── Types ───────────────────────────────────────────────────────────────────

export type DeepDiveFlow = {
  title: string;
  body: string;
  image: string;
  imageHeight: number;
  /** How far the screenshot is scrolled up inside the phone frame, in % of its height. */
  scrolled?: number;
};

export type DeepDive = {
  goals: string[];
  heroImage: string;
  stat: { value: string; label: string };
  statImage: string;
  highlights: string[];
  flow: DeepDiveFlow[];
  quote: { text: string; author: string; role: string };
};

export type ApproachItem = {
  _key: string;
  title: string;
  body: string;
  detail?: string;
  imageUrl?: string;
  images?: string[];
  deepDive?: DeepDive;
};

// ─── Icons ───────────────────────────────────────────────────────────────────

function BulletIcon() {
  return (
    <svg className="shrink-0" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" stroke="#1a1a1a" />
      <circle cx="8" cy="8" r="0.89" stroke="#1a1a1a" />
    </svg>
  );
}

// Line icons for the highlight row (from Figma)
const ROUTE_PATH =
  "M19.905 8.84435V4.61839M19.905 4.61839V1H24.5V4.61839H19.905ZM8.20939 22.985H19.9614C22.4672 22.985 24.4986 20.9537 24.4986 18.4479C24.4986 15.942 22.4672 13.9107 19.9614 13.9107H13.1974C11.5921 13.9107 10.2908 12.6094 10.2908 11.0041C10.2908 9.39883 11.5921 8.09748 13.1974 8.09748H17.4154M4.35498 17.7868V16.2931M8.21113 17.0399C8.21113 14.9106 6.48493 13.1844 4.35559 13.1844C2.23168 13.1844 0.511508 14.8948 0.500057 17.0187C0.493783 18.1887 1.00869 19.2385 1.82616 19.9496C2.73106 20.7368 3.5778 21.5884 4.33468 22.5188L4.35554 22.5445L4.37665 22.5186C5.12551 21.598 5.95354 20.7443 6.85639 19.9742C7.68541 19.2671 8.21113 18.215 8.21113 17.0399Z";

const HIGHLIGHT_ICONS = [
  // mapped journeys — route with pin and flag
  <svg key="0" width="25" height="24" viewBox="0 0 25 24" fill="none" aria-hidden="true">
    <path d={ROUTE_PATH} stroke="#1a1a1a" strokeMiterlimit="10" />
  </svg>,
  // stress-tested — hand holding a rising chart
  <svg key="1" width="27" height="28" viewBox="0 0 27 28" fill="none" aria-hidden="true">
    <path
      d="M18.1136 20.6488L22.3713 16.3911C23.2147 15.5477 24.5822 15.5477 25.4256 16.3911L26.1891 17.1547L16.8198 26.524H7.78252L4.902 25.1291H0.5V19.3105H5.46481L9.83782 16.962L18.7462 18.0418M18.7462 18.0418V19.1216C18.7462 20.3144 17.7793 21.2813 16.5865 21.2813H12.4065M18.7462 18.0418V6.82065H15.2568V17.6188V9.11088H11.7673V17.1959L11.7673 11.4012H8.27784V17.7998M11.6937 0.5H15.2568V4.06308M15.2568 0.5L9.33073 6.42603"
      stroke="#1a1a1a"
      strokeMiterlimit="10"
    />
  </svg>,
  // steps cut — three steps merging into one flow
  <svg key="2" width="25" height="24" viewBox="0 0 25 24" fill="none" aria-hidden="true">
    <g stroke="#1a1a1a" strokeMiterlimit="10">
      <path d="M2.20852 6.86675C3.15211 6.86675 3.91705 6.10182 3.91705 5.15823C3.91705 4.21464 3.15211 3.44971 2.20852 3.44971C1.26493 3.44971 0.5 4.21464 0.5 5.15823C0.5 6.10182 1.26493 6.86675 2.20852 6.86675Z" />
      <path d="M2.20852 13.7007C3.15211 13.7007 3.91705 12.9358 3.91705 11.9922C3.91705 11.0486 3.15211 10.2837 2.20852 10.2837C1.26493 10.2837 0.5 11.0486 0.5 11.9922C0.5 12.9358 1.26493 13.7007 2.20852 13.7007Z" />
      <path d="M2.20852 20.5347C3.15211 20.5347 3.91705 19.7698 3.91705 18.8262C3.91705 17.8826 3.15211 17.1177 2.20852 17.1177C1.26493 17.1177 0.5 17.8826 0.5 18.8262C0.5 19.7698 1.26493 20.5347 2.20852 20.5347Z" />
      <path d="M5.54688 5.16455C12.381 5.16455 10.7508 11.9928 17.3001 11.9928" />
      <path d="M5.52344 11.9927H17.2995" />
      <path d="M5.52344 18.8268C12.3575 18.8268 10.7501 11.9927 17.2994 11.9927" />
      <path d="M21.0433 14.5557C22.4586 14.5557 23.606 13.4083 23.606 11.993C23.606 10.5776 22.4586 9.43018 21.0433 9.43018C19.6279 9.43018 18.4805 10.5776 18.4805 11.993C18.4805 13.4083 19.6279 14.5557 21.0433 14.5557Z" />
    </g>
  </svg>,
];

const pad = (n: number) => String(n).padStart(2, "0");
const itemId = (i: number) => `approach-${pad(i + 1)}`;

// Header (~72px) + section anchor bar (~50px) + breathing room.
const STICKY_OFFSET = 152;

// ─── Deep-dive content (item 01) ─────────────────────────────────────────────

function DeepDiveContent({ item }: { item: ApproachItem }) {
  const dd = item.deepDive!;

  return (
    <>
      {/* Goals */}
      <div className="bg-white p-7 flex flex-col gap-3">
        <p className="text-xs font-normal uppercase tracking-[1.2px] leading-4 text-[#6b7280]">Goals</p>
        <ul className="flex flex-col gap-2">
          {dd.goals.map((g) => (
            <li key={g} className="flex gap-2 items-center">
              <BulletIcon />
              <span className="text-base font-medium leading-[26px] text-[#50617a]">{g}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Bento: core flow phone + stat + gathering card */}
      <div className="grid grid-cols-1 md:grid-cols-2 md:grid-rows-[290px_290px] gap-4">
        <div className="bg-[#fafaf9] md:row-span-2 flex items-center justify-center py-8 md:py-0">
          {/* The screenshot is taller than the phone; the frame crops it below the tab bar. */}
          <div className="w-[252px] h-[535px] overflow-hidden rounded-[28px] border border-[#d9d9d9] bg-[#fafaf9]">
            <Image
              src={dd.heroImage}
              alt={`${item.title} — core flow`}
              width={804}
              height={2864}
              sizes="250px"
              className="block w-full h-auto"
            />
          </div>
        </div>
        <div className="bg-[#fafaf9] rounded-md flex flex-col items-center justify-center gap-3 py-10 px-6 text-center">
          <span className="px-2 text-[64px] md:text-[96px] font-extralight tracking-[-2.4px] leading-[1.05] text-[#1a1a1a]">
            {dd.stat.value}
          </span>
          <span className="text-base font-normal leading-[26px] text-[#1a2c44]">{dd.stat.label}</span>
        </div>
        <div className="bg-[#fafaf9] rounded-md flex items-center justify-center p-6">
          <Image
            src={dd.statImage}
            alt={`${item.title} — gathering progress`}
            width={712}
            height={184}
            className="block w-full max-w-[356px] h-auto"
          />
        </div>
      </div>

      {/* Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-6">
        {dd.highlights.map((h, i) => (
          <div key={h} className="flex flex-col gap-4">
            <div className="flex items-center justify-center size-10">
              {HIGHLIGHT_ICONS[i % HIGHLIGHT_ICONS.length]}
            </div>
            <p className="pr-4 text-base font-medium leading-[26px] text-[#6b7280]">{h}</p>
          </div>
        ))}
      </div>

      {/* Flow */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-4 gap-y-10 py-6">
        {dd.flow.map((f) => (
          <div key={f.title} className="flex flex-col gap-4">
            <div className="w-full max-w-[320px] sm:max-w-none mx-auto aspect-[252/535] overflow-hidden rounded-[28px] border border-[#d9d9d9] bg-[#fafaf9]">
              <Image
                src={f.image}
                alt={`${f.title} screen`}
                width={804}
                height={f.imageHeight}
                sizes="320px"
                className="block w-full h-auto"
                style={f.scrolled ? { transform: `translateY(-${f.scrolled}%)` } : undefined}
              />
            </div>
            <div className="flex flex-col gap-3 pl-2.5 pr-4">
              <p className="text-lg font-medium leading-7 text-[#1a1a1a]">{f.title}</p>
              <p className="text-sm font-medium leading-[22.75px] text-[#6b7280]">{f.body}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quote */}
      <figure className="flex flex-col items-center gap-8 py-12 text-center">
        <blockquote className="max-w-[844px] px-4 text-2xl sm:text-3xl md:text-[36px] md:leading-[49.5px] font-light leading-snug text-[#64748d]">
          {dd.quote.text}
        </blockquote>
        <figcaption className="px-4 text-lg font-medium leading-7 text-[#061b31]">
          {dd.quote.author}
          <span className="text-[#50617a]">, {dd.quote.role}</span>
        </figcaption>
      </figure>
    </>
  );
}

// ─── Approach: sticky sidebar (desktop) + inline sections ────────────────────

export default function ApproachDeepDive({ items }: { items: ApproachItem[] }) {
  const [active, setActive] = useState(0);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  // Scroll-spy: the active item is the last one whose top has passed the
  // sticky offset (plus a little slack so it flips as a section settles in).
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = STICKY_OFFSET + 80;
      let current = 0;
      sectionRefs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= line) current = i;
      });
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
  }, [items.length]);

  const progress = items.length ? ((active + 1) / items.length) * 100 : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[276px_minmax(0,1fr)] lg:gap-x-[17px] items-start">
      {/* Sidebar — desktop only; on mobile the sections simply stack */}
      <nav
        aria-label="Approach"
        className="hidden lg:flex flex-col gap-4 sticky"
        style={{ top: STICKY_OFFSET }}
      >
        <div className="relative h-0.5 w-full bg-[#e5eaeb] overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 bg-[#1a1a1a] transition-[width] duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-xs font-medium uppercase tracking-[1.2px] leading-4 text-[#6b7280]">In this section</p>
        <ul className="flex flex-col gap-0.5">
          {items.map((item, i) => {
            const isActive = i === active;
            return (
              <li key={item._key}>
                <a
                  href={`#${itemId(i)}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`flex gap-4 items-start px-3 py-2.5 rounded-lg transition-colors ${
                    isActive ? "text-[#1a1a1a]" : "text-[#6b7280] hover:text-[#1a1a1a]"
                  }`}
                >
                  {/* Same 24px slot for every number, so the title never shifts when the active item changes;
                      -my-0.5 keeps the slot from adding row height. */}
                  <span
                    className={`shrink-0 flex items-center justify-center size-6 -my-0.5 rounded-full font-mono text-xs leading-4 tracking-[1.2px] transition-colors ${
                      isActive ? "bg-[#fafaf9]" : "bg-transparent"
                    }`}
                  >
                    {pad(i + 1)}
                  </span>
                  <span className="text-sm font-medium leading-5">{item.title}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Sections */}
      <div className="flex flex-col min-w-0">
        {items.map((item, i) => (
          <article
            key={item._key}
            id={itemId(i)}
            ref={(el) => {
              sectionRefs.current[i] = el;
            }}
            className={`flex flex-col gap-5 ${
              i === 0 ? "pb-16" : "border-t border-[#e5eaeb] py-16"
            } scroll-mt-[152px]`}
          >
            <p className="font-mono text-xs leading-4 tracking-[1.2px] text-[#6b7280]">
              {pad(i + 1)} / {pad(items.length)}
            </p>
            <h3 className="text-3xl font-light leading-9 text-[#1a1a1a]">{item.title}</h3>
            <p className="text-lg font-medium leading-[29.25px] text-[#1a1a1a]">{item.body}</p>
            {item.detail && (
              <p className="text-base font-medium leading-[26px] text-[#6b7280]">{item.detail}</p>
            )}
            {item.deepDive && <DeepDiveContent item={item} />}
          </article>
        ))}
      </div>
    </div>
  );
}
