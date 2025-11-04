"use client";

import React from "react";
import { testimonials } from "../constant";
import { InfiniteMovingCards } from "@/components/ui/InfiniteCards";

const Clients = () => {
  // Transform testimonials data to match InfiniteMovingCards expected format
  const transformedTestimonials = testimonials.map((testimonial) => ({
    quote: testimonial.review,
    name: testimonial.name,
    title: testimonial.mentions,
    imgPath: testimonial.imgPath,
  }));

  return (
    <section id="testimonials" className="py-20 px-4">
      <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-10 md:mb-16">
        Kind words from
        <span className="text-purple"> satisfied clients</span>
      </h1>

      <div className="flex flex-col items-center max-lg:mt-10">
        <div className="h-[50vh] md:h-[30rem] rounded-md flex flex-col antialiased items-center justify-center relative overflow-hidden w-full">
          <InfiniteMovingCards
            items={transformedTestimonials}
            direction="right"
            speed="slow"
          />
        </div>
      </div>
    </section>
  );
};

export default Clients;