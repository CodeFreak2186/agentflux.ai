import { Spotlight } from "../ui/Spotlight";
import Image from "next/image";
import Button from "../ui/Button";
import HeroModel from "../canvas/Hero/HeroModel";
import HeroText from "./HeroText"; // Import the Client Component

function Hero() {
  return (
    <>
      <section id="hero" className="relative flex overflow-hidden ">
        <div className="absolute top-0 left-0 w-full h-full">
          <Image
            src="/images/bg.png"
            alt="Background"
            width={500}
            height={300}
          />
          <Spotlight
            className="h-[100vh] w-[90vw] top-11 left-full"
            fill="purple"
          />
        </div>

        <div className="hero-layout">
          <header className="flex flex-col justify-center md:w-full w-screen md:px20 px-10">
            <div className="flex flex-col gap-10 md:flex-row -mt-20">

              {/* Client-side animated text */}
              <HeroText />
            </div>

            <Button
              text="See Our Work"
              className="md:w-80 mt-10 md:h-16 w-60 h-12"
              id="counter"
            />
          </header>
        </div>

        <figure>
          <div className="hero-3d-layout">
            <HeroModel />
          </div>
        </figure>
        <div className="absolute top-[600px] left-[1500px] w-[423px] h-[376px] opacity-100 rotate-0">
          <Image
            src="/images/bg.png"
            alt="Background"
            width={500}
            height={300}
          />
        </div>
      </section>


    </>
  );
}

export default Hero;
