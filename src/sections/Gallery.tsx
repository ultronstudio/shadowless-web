import Image from "next/image";
import type { Content } from "@/types";

const GALLERY_IMAGES = [1, 2, 3, 4].map((n) => `/assets/img/showcase/screenshot${n}.jpg`);

export default function Gallery({ content }: { content: Content["gallery"] }) {
  return (
    <section id="gallery" className="border-t border-zinc-800 py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-serif text-3xl md:text-4xl text-white mb-3">{content.title}</h2>
        <p className="text-zinc-400 mb-8">{content.subtitle}</p>
        <div className="grid md:grid-cols-2 gap-6">
          {content.items.map((item, index) => (
            <figure key={item.title}>
              <div className="relative aspect-video overflow-hidden bg-zinc-950 border border-zinc-800">
                <Image src={GALLERY_IMAGES[index]} alt={item.title} fill sizes="(max-width: 767px) 100vw, 50vw" className="object-cover" />
              </div>
              <figcaption className="text-zinc-300 mt-2 text-sm">{item.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
