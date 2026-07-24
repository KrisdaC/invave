"use client";

import Image from "next/image";
import { useState } from "react";

export default function Showreel({
  poster,
  vimeoId,
}: {
  poster: string;
  vimeoId: string;
}) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="w-full bg-black py-16 lg:py-24">
      <div className="mx-auto max-w-[1700px] px-8 lg:px-20">
        <div className="relative aspect-video w-full overflow-hidden bg-black">
          {isPlaying ? (
            <iframe
              src={`https://player.vimeo.com/video/${vimeoId}?autoplay=1&title=0&byline=0&portrait=0`}
              className="absolute inset-0 h-full w-full"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              title="Showreel"
            />
          ) : (
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              className="group absolute inset-0 h-full w-full"
              aria-label="Play showreel"
            >
              <Image
                src={poster}
                alt="Showreel"
                fill
                className="object-cover transition-opacity group-hover:opacity-90"
              />
              <svg
                viewBox="0 0 100 100"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[22%] w-[22%] -translate-x-1/2 -translate-y-1/2"
              >
                <polygon
                  points="30,18 82,50 30,82"
                  fill="none"
                  stroke="white"
                  strokeWidth="6"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
