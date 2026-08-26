"use client";

import { useEffect, useRef, useState } from "react";

type AnimatedCounterProps = {
  target: number;
  duration?: number;
};

export function AnimatedCounter({ target, duration = 2000 }: AnimatedCounterProps) {
  const [value, setValue] = useState(0);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = counterRef.current;
    if (!element) return;

    const showFinalValue = () => setValue(target);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      showFinalValue();
      return;
    }

    let frameId = 0;
    let started = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || started) return;

      started = true;
      observer.unobserve(element);
      const startTime = performance.now();

      const animate = (currentTime: number) => {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        setValue(Math.floor(progress * target));

        if (progress < 1) {
          frameId = requestAnimationFrame(animate);
        }
      };

      frameId = requestAnimationFrame(animate);
    });

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, [duration, target]);

  return <span ref={counterRef}>{value.toLocaleString()}+</span>;
}