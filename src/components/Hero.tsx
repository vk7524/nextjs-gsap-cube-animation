'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.from(titleRef.current, {
      y: 100,
      opacity: 0,
      duration: 1,
      ease: 'power4.out',
    });

    tl.from(
      subtitleRef.current,
      {
        y: 50,
        opacity: 0,
        duration: 1,
      },
      '-=0.5'
    );
  }, []);

  return (
    <section className="h-screen flex flex-col items-center justify-center text-center px-6">
      <h1
        ref={titleRef}
        className="text-6xl md:text-8xl font-bold tracking-tight"
      >
        MODERN DESIGN
      </h1>

      <p
        ref={subtitleRef}
        className="mt-6 text-zinc-400 max-w-xl text-lg"
      >
        Cinematic website animations using Next.js and GSAP.
      </p>
    </section>
  );
}