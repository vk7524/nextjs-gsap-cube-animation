'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function RotatingCube() {
  const cubeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cubeRef.current) return;

    gsap.to(cubeRef.current, {
      rotateX: 360,
      rotateY: 360,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.5,
      },
    });
  }, []);

  return (
    <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-50">
      <div className="cube" ref={cubeRef}>
        <div className="face front">1</div>
        <div className="face back">2</div>
        <div className="face right">3</div>
        <div className="face left">4</div>
        <div className="face top">5</div>
        <div className="face bottom">6</div>
      </div>
    </div>
  );
}