import Hero from "@/components/hero/Hero";
import Navbar from "@/components/Navbar";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import Clients from "@/components/Clients";


export default function Home() {
  return (
    <main>
      <div className="relative z-0 bg-primary">
        <div
          className=" bg-cover bg-no-repeat bg-center "
        >
          <Navbar />
          <Hero />
          <AnimatedCounter />
        </div>
        <Clients />


      </div>
      
    </main>

  );
}
