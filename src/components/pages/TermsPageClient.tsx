"use client";

import Link from "next/link";
import { useLanguageContext } from "@/context/LanguageContext";

export default function TermsPageClient() {
  const { content } = useLanguageContext();
  const terms = content.terms;

  return (
    <main
      className="min-h-screen bg-void text-zinc-100 py-12 md:py-16"
    >
      <div className="max-w-4xl mx-auto px-6 space-y-16">
        <header className="space-y-4 text-center">
          <p className="text-xs text-zinc-500">
            {terms.lastUpdatedLabel}: {terms.lastUpdatedValue}
          </p>
          <h1 className="text-3xl md:text-5xl font-serif">
            {terms.title}
          </h1>
          <p className="text-sm md:text-base text-zinc-300 leading-relaxed max-w-2xl mx-auto">
            {terms.intro}
          </p>
        </header>

        <section className="border border-zinc-700 bg-zinc-900 p-6 text-sm text-zinc-100">
          <h2 className="font-serif text-white mb-2 text-lg">
            {terms.pledgeReminderHeading}
          </h2>
          <p className="text-zinc-200">{terms.pledgeReminderBody}</p>
        </section>

        <div className="space-y-12">
          {terms.sections.map((section) => (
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
            {terms.contactHeading}
          </h2>
          <dl className="space-y-3 text-sm md:text-base text-zinc-300 leading-relaxed">
            <div>
              <dt className="text-xs text-zinc-500">
                {terms.contactBusinessLabel}
              </dt>
              <dd>{terms.contactBusinessValue}</dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-500">
                {terms.contactBusinessIdLabel}
              </dt>
              <dd>{terms.contactBusinessIdValue}</dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-500">
                {terms.contactEmailLabel}
              </dt>
              <dd>
                <a
                  href={`mailto:${terms.contactEmail}`}
                  className="text-zinc-200 underline hover:text-white"
                >
                  {terms.contactEmail}
                </a>
              </dd>
            </div>
          </dl>
        </section>

        <div className="flex flex-col items-center gap-3">
          <Link
            href="/"
            className="text-xs text-zinc-500 hover:text-white"
          >
            &larr; {terms.backLinkLabel}
          </Link>
        </div>
      </div>
    </main>
  );
}
