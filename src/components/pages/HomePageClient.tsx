"use client";

import Hero from "@/sections/Hero";
import Lore from "@/sections/Lore";
import About from "@/sections/About";
import Crowdfunding from "@/sections/Crowdfunding";
import Gallery from "@/sections/Gallery";
import { useLanguageContext } from "@/context/LanguageContext";

export default function HomePageClient() {
  const { content, isSwitching } = useLanguageContext();
  return (
    <div className="min-h-screen">
      <main className={`transition-opacity duration-300 ${isSwitching ? "opacity-80" : "opacity-100"}`}>
        <Hero content={content.hero} />
        <Lore content={content.lore} />
        <About content={content.about} />
        <Gallery content={content.gallery} />
        <Crowdfunding content={content.crowdfunding} />
      </main>
    </div>
  );
}
