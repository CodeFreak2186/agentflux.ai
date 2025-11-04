"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { counterItems } from "@/constant/index";

gsap.registerPlugin(ScrollTrigger);

const AnimatedCounter = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState(counterItems.map(() => 0));

  useEffect(() => {
    if (!containerRef.current) return;

    const counters = Array.from(containerRef.current.children) as HTMLDivElement[];

    counters.forEach((counterEl, index) => {
      const item = counterItems[index];

      // Animate a dummy object
      const obj = { value: 0 };

      gsap.to(obj, {
        value: item.value,
        duration: 2.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: counterEl,
          start: "top 80%",
          toggleActions: "play none none none",
        },
        onUpdate: () => {
          setCounts((prev) => {
            const newCounts = [...prev];
            newCounts[index] = Math.round(obj.value);
            return newCounts;
          });
        },
      });
    });
  }, []);

  return (
    <div id="counter" className="padding-x-lg xl:mt-0 mt-32">
      <div ref={containerRef} className="mx-auto grid-4-cols gap-6">
        {counterItems.map((item, index) => (
          <div
            key={index}
            className="counter-card  rounded-lg p-10 flex flex-col justify-center items-center"
          >
            <div className="counter-number text-white-50 text-5xl font-bold mb-2">
              {counts[index]}
              {item.suffix}
            </div>
            <div className="text-white-50 text-lg text-center">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnimatedCounter;
