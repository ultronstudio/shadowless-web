import type { Content } from "@/types";

export default function Lore({ content }: { content: Content["lore"] }) {
  return (
    <section id="lore" className="bg-zinc-950 border-y border-zinc-800 py-16 md:py-24">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="font-serif text-3xl md:text-4xl text-white mb-6">{content.title}</h2>
        <div className="text-zinc-300 text-lg leading-relaxed space-y-5">
          <p>{content.p2}</p>
          <p>{content.p3}</p>
          <p>{content.p4}</p>
        </div>
      </div>
    </section>
  );
}
