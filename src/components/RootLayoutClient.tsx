/* eslint-disable react/jsx-no-undef */
/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { TRANSLATIONS } from "@/translations";
import { Language, type Content } from "@/types";
import LanguageContext from "@/context/LanguageContext";
import { STEAM_URL } from "@/constants";
import Footer from "@/sections/Footer";
import { DEFAULT_LANGUAGE, SUPPORTED_LANGUAGES } from "@/lib/language";
import { BASE_META, PAGE_META } from "@/constants/meta";

type PageKey = keyof typeof PAGE_META;

const FALLBACK_PAGE: PageKey = "home";

function resolvePageKey(pathname: string): PageKey {
    if (pathname === "/" || pathname === "") {
        return "home";
    }

    if (pathname.startsWith("/terms")) {
        return "terms";
    }

    if (pathname.startsWith("/privacy")) {
        return "privacy";
    }

    return FALLBACK_PAGE;
}

function upsertNameMeta(name: string, content: string) {
    let element = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
    if (!element) {
        element = document.createElement("meta");
        element.setAttribute("name", name);
        document.head.appendChild(element);
    }
    element.setAttribute("content", content);
}

function upsertPropertyMeta(property: string, content: string) {
    let element = document.head.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
    if (!element) {
        element = document.createElement("meta");
        element.setAttribute("property", property);
        document.head.appendChild(element);
    }
    element.setAttribute("content", content);
}

interface RootLayoutClientProps {
    children: ReactNode;
    initialLang?: Language;
}

interface NavigationProps {
    content: Content;
    lang: Language;
    onLangChange: (lang: Language) => void;
}

function Navigation({ content, lang, onLangChange }: NavigationProps) {
    const isHome = usePathname() === "/";
    const links = [
        ["lore", content.nav.story], ["about", content.nav.game],
        ["gallery", content.nav.gallery], ["crowdfunding", content.nav.campaign],
    ];
    return (
        <nav className="sticky top-0 z-50 bg-black border-b border-zinc-800">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
                <Link href="/" className="shrink-0">
                    <Image src="/assets/img/logo.png" alt="Shadowless" width={135} height={36} priority />
                </Link>
                <div className="order-3 md:order-2 w-full md:w-auto flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-zinc-300">
                    {links.map(([id, label]) => (
                        <Link key={id} href={isHome ? "#" + id : "/#" + id} className="hover:text-white">{label}</Link>
                    ))}
                    <a href={STEAM_URL} target="_blank" rel="noopener noreferrer" className="text-white underline underline-offset-4">Steam</a>
                </div>
                <div className="order-2 md:order-3 flex shrink-0 gap-1">
                    {SUPPORTED_LANGUAGES.map((l) => (
                        <button key={l} type="button" onClick={() => onLangChange(l)} aria-pressed={lang === l}
                            className={`px-2 py-1 text-xs uppercase border ${lang === l ? "border-zinc-400 text-white" : "border-transparent text-zinc-400 hover:text-white"}`}>
                            {l}
                        </button>
                    ))}
                </div>
            </div>
        </nav>
    );
}

export default function RootLayoutClient({ children, initialLang }: RootLayoutClientProps) {
    const pathname = usePathname();
    const [lang, setLang] = useState<Language>(initialLang ?? DEFAULT_LANGUAGE);

    const currentPage = useMemo<PageKey>(() => resolvePageKey(pathname || "/"), [pathname]);

    const content = TRANSLATIONS[lang];

    useEffect(() => {
        if (typeof window === "undefined") return;

        const storedLang = window.localStorage?.getItem("shadowless-lang") as Language | null;
        if (storedLang && SUPPORTED_LANGUAGES.includes(storedLang)) {
            setLang(storedLang);
            return;
        }

        const browserLang = window.navigator?.languages?.[0] || window.navigator?.language || "";
        const normalized = browserLang.split("-")[0]?.toLowerCase();
        if (normalized && SUPPORTED_LANGUAGES.includes(normalized as Language)) {
            setLang(normalized as Language);
        }
    }, []);

    useEffect(() => {
        if (typeof window === "undefined") return;
        window.localStorage?.setItem("shadowless-lang", lang);
        document.documentElement.lang = lang;
    }, [lang]);

    useEffect(() => {
        if (typeof document === "undefined") return;

        const baseMeta = BASE_META[lang];
        const pageMeta = PAGE_META[currentPage][lang];

        if (!baseMeta || !pageMeta) {
            return;
        }

        const pageTitle = currentPage === "home" ? pageMeta.title : `${pageMeta.title} | ${baseMeta.siteTitle}`;
        document.title = pageTitle;

        upsertNameMeta("description", pageMeta.description);
        upsertNameMeta("keywords", baseMeta.keywords.join(", "));
        upsertPropertyMeta("og:title", pageMeta.title);
        upsertPropertyMeta("og:description", pageMeta.description);
        upsertPropertyMeta("og:site_name", baseMeta.siteTitle);
        upsertPropertyMeta("og:locale", baseMeta.locale);
        upsertNameMeta("twitter:title", pageMeta.title);
        upsertNameMeta("twitter:description", pageMeta.description);
    }, [lang, currentPage]);

    const handleLangChange = useCallback((newLang: Language) => {
        if (newLang === lang) return;
        setLang(newLang);
    }, [lang]);

    const providerValue = useMemo(
        () => ({
            lang,
            content,
            setLanguage: handleLangChange,
        }),
        [lang, content, handleLangChange],
    );

    return (
        <LanguageContext.Provider value={providerValue}>
            <Navigation
                content={content}
                lang={lang}
                onLangChange={handleLangChange}
            />
            {children}
            <Footer content={content.footer} />
        </LanguageContext.Provider>
    );
}
