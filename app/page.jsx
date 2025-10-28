import About from "@/Compos/About";
import Contact from "@/Compos/ContactSection";
import Hero from "@/Compos/Hero";
import CoreValues from "@/Compos/Principles";
import Testimonials from "@/Compos/Testimonials";
import Ventures from "@/Compos/Ventures";
import Image from "next/image";

export default function Home() {
  return (
    <div className="">
      <Hero />
      <About/>
      <Ventures />
      <Testimonials/>
      <Contact/>
      <CoreValues />
    </div>
  );
}
