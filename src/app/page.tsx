import { Navbar } from "@/components/Navbar";
import { Divider } from "@/components/Divider";
import { Hero } from "@/components/sections/Hero";
import { Thesis } from "@/components/sections/Thesis";
import { Engine } from "@/components/sections/Engine";
import { Differentiation } from "@/components/sections/Differentiation";
import { Domains } from "@/components/sections/Domains";
import { Intelligence } from "@/components/sections/Intelligence";
import { Manifesto } from "@/components/sections/Manifesto";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      {/* Grain overlay */}
      <div className="grain" />

      <Navbar />
      <Hero />
      <Thesis />
      <Divider />
      <Engine />
      <Differentiation />
      <Divider />
      <Domains />
      <Intelligence />
      <Manifesto />
      <FinalCTA />
      <Footer />
    </>
  );
}
