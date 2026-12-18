"use client";

import Link from "next/link";
import { useLanguageContext } from "@/context/LanguageContext";

export default function PrivacyPageClient() {
  const { content } = useLanguageContext();
  const privacy = content.privacy;

  return (
    <main
      className="min-h-screen bg-void text-zinc-100 py-12 md:py-16"
    >
      <div className="max-w-4xl mx-auto px-6 space-y-16">
        <header className="space-y-4 text-center">
          <p className="text-xs text-zinc-500">
            {privacy.lastUpdatedLabel}: {privacy.lastUpdatedValue}
          </p>
          <h1 className="text-3xl md:text-5xl font-serif">
            {privacy.title}
          </h1>
          <p className="text-sm md:text-base text-zinc-300 leading-relaxed max-w-2xl mx-auto">
            {privacy.intro}
          </p>
        </header>

        <div className="space-y-12">
          {privacy.sections.map((section) => (
            <article key={section.id} className="space-y-4">
              <h2 className="font-serif text-xl text-white">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph, index) => (
                <p
                  key={`${section.id}-paragraph-${index}`}
                  className="text-sm md:text-base text-zinc-300 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="list-disc list-inside text-sm md:text-base text-zinc-300 space-y-1">
                  {section.bullets.map((item, bulletIndex) => (
                    <li key={`${section.id}-bullet-${bulletIndex}`}>{item}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>

        <section className="border border-zinc-800 p-6">
          <h2 className="font-serif text-white text-xl mb-4">
            {privacy.contactHeading}
          </h2>
          <a
            href={`mailto:${privacy.contactEmail}`}
            className="text-zinc-200 underline hover:text-white text-sm"
          >
            {privacy.contactEmail}
          </a>
        </section>

        <div className="flex flex-col items-center gap-3">
          <Link
            href="/"
            className="text-xs text-zinc-500 hover:text-white"
          >
            &larr; {privacy.backLinkLabel}
          </Link>
        </div>
      </div>
    </main>
  );
}
