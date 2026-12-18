import type { Language } from "@/types";
// get site_url from actual host
const host = process.env.NEXT_PUBLIC_SITE_URL;
export const SITE_URL = host ? host.replace(/\/+$/, "") : "https://shadowlessthegame.eu";
export const OG_IMAGE = "/assets/img/cover.png";

interface BaseMeta {
  siteTitle: string;
  description: string;
  keywords: string[];
  locale: string;
  openGraphAlt: string;
}

interface PageMeta {
  title: string;
  description: string;
}

export const BASE_META: Record<Language, BaseMeta> = {
  en: {
    siteTitle: "Shadowless",
    description:
      "Shadowless is a Czech story-driven, first-person psychological horror game. Explore changing environments, solve puzzles, and add the game to your Steam wishlist.",
    keywords: [
      "Shadowless", "psychological horror", "indie game", "first-person",
      "story-driven", "Steam", "puzzles", "Petr Vurm", "Czech horror"
    ],
    locale: "en_US",
    openGraphAlt: "Shadowless — Czech psychological horror in development",
  },
  cs: {
    siteTitle: "Shadowless",
    description:
      "Shadowless je český příběhový psychologický horor z pohledu první osoby. Prozkoumávejte proměnlivé prostředí, řešte hádanky a přidejte si hru do seznamu přání na Steamu.",
    keywords: [
      "Shadowless", "psychologický horor", "indie hra", "příběhová hra",
      "průzkum", "hádanky", "Steam", "Petr Vurm"
    ],
    locale: "cs_CZ",
    openGraphAlt: "Shadowless — český psychologický horor ve vývoji",
  },
  de: {
    siteTitle: "Shadowless",
    description:
      "Shadowless ist ein tschechisches storyorientiertes Psychohorrorspiel aus der Ego-Perspektive. Erkunden Sie wandelbare Räume, lösen Sie Rätsel und setzen Sie das Spiel auf Ihre Steam-Wunschliste.",
    keywords: [
      "Shadowless", "psychologischer Horror", "Indie-Spiel", "Ego-Perspektive",
      "Story", "Steam", "Rätsel", "Petr Vurm", "tschechischer Horror"
    ],
    locale: "de_DE",
    openGraphAlt: "Shadowless — tschechischer Psycho-Horror in Entwicklung",
  },
};

export const PAGE_META: Record<"home" | "terms" | "privacy", Record<Language, PageMeta>> = {
  home: {
    en: {
      title: "Shadowless — Story-Driven Psychological Horror",
      description:
        "Shadowless is a Czech story-driven, first-person psychological horror game. Explore changing environments, solve puzzles, and add the game to your Steam wishlist.",
    },
    cs: {
      title: "Shadowless — Příběhový psychologický horor",
      description:
        "Shadowless je český příběhový psychologický horor z pohledu první osoby. Prozkoumávejte proměnlivé prostředí, řešte hádanky a přidejte si hru do seznamu přání na Steamu.",
    },
    de: {
      title: "Shadowless — Storyorientierter psychologischer Horror",
      description:
        "Shadowless ist ein tschechisches storyorientiertes Psychohorrorspiel aus der Ego-Perspektive. Erkunden Sie wandelbare Räume, lösen Sie Rätsel und setzen Sie das Spiel auf Ihre Steam-Wunschliste.",
    },
  },
  terms: {
    en: {
      title: "Terms & Conditions — Shadowless",
      description:
        "Read the Shadowless crowdfunding terms covering bank transfers, digital rewards and contact details for the creator.",
    },
    cs: {
      title: "Všeobecné obchodní podmínky — Shadowless",
      description:
        "Přečtěte si podmínky podpory Shadowless – bankovní převody, digitální odměny a kontakt na vývojáře.",
    },
    de: {
      title: "AGB — Shadowless",
      description:
        "Lies die Shadowless-Kampagnenbedingungen zu Banküberweisungen, digitalen Belohnungen und Kontaktdaten des Entwicklers.",
    },
  },
  privacy: {
    en: {
      title: "Privacy Policy — Shadowless",
      description:
        "Read the Shadowless privacy policy covering personal data processing, your rights, and contact details for creator Petr Vurm.",
    },
    cs: {
      title: "Zásady zpracování osobních údajů — Shadowless",
      description:
        "Přečtěte si zásady zpracování osobních údajů kampaně Shadowless – účel zpracování, vaše práva a kontakt na Petra Vurma.",
    },
    de: {
      title: "Datenschutzerklärung — Shadowless",
      description:
        "Lies die Datenschutzerklärung der Shadowless-Kampagne – Verarbeitungszwecke, deine Rechte und Kontaktdaten von Petr Vurm.",
    },
  },
};
