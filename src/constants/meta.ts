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

export const PAGE_META: Record<"home" | "terms" | "thankYou" | "privacy", Record<Language, PageMeta>> = {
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
        "Read the Shadowless crowdfunding terms covering non-refundable pledges, digital reward fulfilment, and contact details for creator Petr Vurm (IČ 21180164).",
    },
    cs: {
      title: "Všeobecné obchodní podmínky — Shadowless",
      description:
        "Přečtěte si obchodní podmínky kampaně Shadowless – nevratnost příspěvků, dodání digitálních odměn a kontaktní údaje na Petra Vurma (IČ 21180164).",
    },
    de: {
      title: "AGB — Shadowless",
      description:
        "Lies die Shadowless-Kampagnenbedingungen – nicht erstattbare Beiträge, digitale Belohnungserfüllung und Kontaktdaten von Petr Vurm (IČ 21180164).",
    },
  },
  thankYou: {
    en: {
      title: "Thank You — Shadowless",
      description:
        "Your Shadowless support has been recorded. Review your pledge details and return to the campaign whenever you are ready.",
    },
    cs: {
      title: "Poděkování — Shadowless",
      description:
        "Váš příspěvek pro Shadowless byl zaznamenán. Podívejte se na detaily odměny a kdykoli se vraťte zpět na web.",
    },
    de: {
      title: "Danke — Shadowless",
      description:
        "Deine Unterstützung für Shadowless wurde erfasst. Prüfe deine Belohnung und kehre jederzeit zur Kampagne zurück.",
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
