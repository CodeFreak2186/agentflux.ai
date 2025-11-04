import Hero from "@/components/hero/Hero";
import Navbar from "@/components/Navbar";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import Clients from "@/components/Clients";
import Grid from "@/components/Grid";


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
        {/* once u activate grid component, uncomment below and see if u like it */}
        {/* <Grid /> */}


      </div>
      
    </main>

  );
}
