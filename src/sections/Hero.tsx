import { STEAM_URL } from "@/constants";
import type { Content } from "@/types";
import Image from "next/image";

export default function Hero({ content }: { content: Content["hero"] }) {
  return (
    <section id="hero" className="relative min-h-[76svh] flex items-center justify-center bg-void px-6 py-20">
      <Image src="/assets/img/hero.png" alt="" fill priority sizes="100vw" className="object-cover opacity-35" />
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative max-w-3xl mx-auto text-center">
        <h1 className="sr-only">Shadowless</h1>
        <Image src="/assets/img/logo-big.png" alt="" width={800} height={400} priority className="max-w-full w-[40rem] h-auto mx-auto" />
        <p className="text-xl md:text-2xl text-white mt-4">{content.subtitle}</p>
        <p className="text-base md:text-lg text-zinc-300 leading-relaxed max-w-xl mx-auto mt-5">{content.pitch}</p>
        <div className="flex flex-col sm:flex-row justify-center items-stretch gap-3 mt-8">
          <a href={STEAM_URL} target="_blank" rel="noopener noreferrer" className="bg-blood hover:bg-red-800 text-white px-6 py-3 font-semibold">{content.wishlist}</a>
          <a href="#crowdfunding" className="border border-zinc-500 hover:bg-zinc-900 text-white px-6 py-3">{content.support}</a>
        </div>
      </div>
    </section>
  );
}
