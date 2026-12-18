import Image from "next/image";
import type { Content } from "@/types";

export default function About({ content }: { content: Content["about"] }) {
  return (
    <section id="about" className="bg-void py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        <div>
          <h2 className="font-serif text-3xl md:text-4xl text-white mb-6">{content.title}</h2>
          <p className="text-zinc-300 text-lg leading-relaxed">{content.envDescription}</p>
          <h3 className="text-xl text-white font-semibold mt-8 mb-4">{content.gameplayTitle}</h3>
          <ul className="list-disc pl-5 space-y-4 text-zinc-300 leading-relaxed">
            {content.gameplayPoints.map((point) => <li key={point}>{point}</li>)}
            <li>{content.features[3].description}</li>
          </ul>
        </div>
        <Image src="/assets/img/cover.png" alt="Shadowless" width={1024} height={1024} sizes="(max-width: 1023px) 100vw, 50vw" className="w-full h-auto border border-zinc-800" />
      </div>
    </section>
  );
}
