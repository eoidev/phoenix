"use client";

import { useEffect, useRef, useState } from "react";

// Silent loop of the Tootoot app flow. Plays while it is on screen, and stays
// paused once the visitor pauses it. `base` is the media path without extension.
export default function TootootFlow({ base = "/tootoot/tootoot-flow" }: { base?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const pausedByUser = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    // Visitors who ask for less motion see the poster until they press Play.
    pausedByUser.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        else if (!pausedByUser.current) video.play().catch(() => {});
      },
      { threshold: 0.35 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    pausedByUser.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <figure className="mx-auto w-full max-w-[402px]">
      {/* The radius is 48px at full size and scales with the phone. */}
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        poster={`${base}.jpg`}
        width={804}
        height={1748}
        aria-label="Tootoot app flow: choosing Foo Fighters, adding a tootoot for London, and buying a ticket once the show is on sale."
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="block w-full h-auto bg-[#070908] rounded-[11.94%/5.49%]"
      >
        <source src={`${base}.webm`} type="video/webm" />
        <source src={`${base}.mp4`} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        className="block mx-auto mt-4 min-h-11 px-5 text-sm text-[#6b7280] hover:text-[#1a1a1a] transition-colors cursor-pointer"
      >
        {playing ? "Pause" : "Play"}
      </button>
    </figure>
  );
}
