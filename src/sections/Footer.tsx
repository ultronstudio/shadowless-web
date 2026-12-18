import Link from "next/link";
import { STEAM_URL, INSTAGRAM_URL } from "@/constants";
import type { Content } from "@/types";

export default function Footer({ content }: { content: Content["footer"] }) {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 py-8 text-zinc-400 text-sm">
      <div className="max-w-6xl mx-auto px-6 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p>© {new Date().getFullYear()} <a href="https://petrvurm.cz?utm_source=shadowless_web&utm_medium=referral" className="hover:text-white underline">Petr Vurm</a>. {content.rights}</p>
          <p className="mt-1">Unreal Engine 5</p>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <a href={STEAM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white">Steam</a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white">Instagram</a>
          <Link href="/terms" className="hover:text-white">{content.termsLink}</Link>
          <Link href="/privacy" className="hover:text-white">{content.privacyLink}</Link>
        </div>
      </div>
    </footer>
  );
}
