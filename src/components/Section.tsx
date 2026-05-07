'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Props {
  title: string;
  description: string;
}

export default function Section({ title, description }: Props) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(textRef.current, {
        y: 120,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="h-screen flex items-center justify-center px-6"
    >
      <div ref={textRef} className="text-center max-w-3xl">
        <p className="uppercase tracking-[8px] text-zinc-500 mb-4">
          Experience
        </p>

        <h2 className="text-6xl md:text-8xl font-bold mb-8">
          {title}
        </h2>

        <p className="text-zinc-400 text-lg leading-8">
          {description}
        </p>
      </div>
    </section>
  );
}