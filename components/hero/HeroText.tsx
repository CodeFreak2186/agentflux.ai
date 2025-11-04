"use client"; // Client Component for GSAP

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Image from "next/image";
import { words } from "@/constant/index";


const HeroText = () => {
  const heroTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (heroTextRef.current) {
      const headings = heroTextRef.current.querySelectorAll("h1");

      gsap.fromTo(
        headings,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.2, duration: 1, ease: "power2.inOut" }
      );
    }
  }, []);

  return (
    <div className="hero-text" ref={heroTextRef}>
      <h1>
        We at <span className="text-[#915EFF]">AgentFlux.ai</span>
      </h1>
      <h1>
        Transforming 
        <span className="slide">
          <span className="wrapper">
            {words.map((word, index) => (
              <span
                key={index}
                className="flex items-center md:gap-3 gap-1 pb-2"
              >
                <Image
                  src={word.imgPath}
                  alt="person"
                  width={40}
                  height={40}
                  className="rounded-full bg-white-50"
                />
                <span>{word.text}</span>
              </span>
            ))}
          </span>
        </span>
      </h1>
      <h1>into Intelligent Experiences</h1>
      <p className="text-white-50 md:text-xl relative z-10 pointer-events-none">
        At AgentFlux.ai, innovation meets precision — where AI,
        <br /> automation, and user-centric design converge to create
      </p>
    </div>
  );
};

export default HeroText;
