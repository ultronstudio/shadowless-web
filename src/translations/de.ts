import { TIER_LIMITS } from "@/constants/tiers";
import { SUPPORT_TIER_PRICES_CZK } from "@/constants/support";
import type { Content } from "@/types";

export const deContent: Content = {
  nav: {
    story: "Geschichte",
    game: "Spiel",
    campaign: "Unterstützen",
    gallery: "Galerie",
    steam: "Steam"
  },
  hero: {
    subtitle: "Storyorientierter Psychohorror aus der Ego-Perspektive",
    quote: "\"Manchen Dingen kann man nicht entkommen, indem man einfach eine Tür schließt.\"",
    pitch: "Der Neuanfang einer Familie wird langsam zum Albtraum. Erkunden Sie wandelbare Umgebungen, lösen Sie Rätsel und enthüllen Sie die Wahrheit hinter einem scheinbar gewöhnlichen Leben. In Entwicklung – geplante Veröffentlichung: 4. Quartal 2030.",
    wishlist: "Auf die Steam-Wunschliste",
    support: "Entwicklung unterstützen"
  },
  lore: {
    label: "Geschichte",
    title: "Die Geschichte der Familie Adams",
    p1: "Dalton Adams zieht mit seiner Frau Lucy und seinem Sohn Ethan in ein neues Zuhause.",
    p2: "Dalton Adams zieht gemeinsam mit seiner Frau Lucy und seinem Sohn Ethan in ein neues Zuhause. Es ist eine Gelegenheit, neu anzufangen und gemeinsame Erinnerungen zu schaffen.",
    p3: "Zunächst scheint alles normal zu sein. Doch nach und nach treten kleine Unstimmigkeiten auf. Gegenstände befinden sich nicht mehr an ihrem gewohnten Platz und vertraute Räume verändern sich.",
    quote: "\"Können Sie dem, was Sie sehen, wirklich vertrauen?\"",
    p4: "Je tiefer Sie in die Geschichte der Familie Adams eintauchen, desto schwieriger wird es, zwischen Wirklichkeit und Ihrer eigenen Wahrnehmung zu unterscheiden."
  },
  about: {
    title: "Eine vertraute Welt.",
    titleHighlight: "Unbekannte Regeln.",
    envDescription: "Erkunden Sie detailreich gestaltete Umgebungen, die sich im Laufe der Geschichte verändern. Orte, die einst sicher wirkten, werden allmählich zu einer Quelle des Unbehagens. Scheinbar alltägliche Details können wichtige Zusammenhänge verbergen.",
    gameplayTitle: "Gameplay",
    gameplayPoints: [
      "Erkundung und Interaktion mit der Umgebung. Beobachten, untersuchen und lösen Sie Rätsel.",
      "Kein Kampfsystem. Stellen Sie sich unbekannten Bedrohungen ohne Waffen zur Verteidigung.",
      "Entscheidungen mit erzählerischen Konsequenzen. Entdecken Sie optionale Ereignisse und verschiedene Enden."
    ],
    features: [
      {
        title: "Psychologischer Horror",
        description: "Langsam zunehmende Spannung, Unsicherheit und eine emotionale Verbindung zu den Charakteren.",
        icon: "brain"
      },
      {
        title: "Unzuverlässige Realität",
        description: "Veränderungen vertrauter Räume erschüttern das Vertrauen in die eigene Wahrnehmung.",
        icon: "eye"
      },
      {
        title: "Geschichte und Entscheidungen",
        description: "Ihre Handlungen können den Verlauf und das Ende der Geschichte beeinflussen.",
        icon: "monitor"
      },
      {
        title: "Sound und Atmosphäre",
        description: "Sounddesign, Licht und gezielte Stille erzeugen ein Gefühl des Unbehagens.",
        icon: "home"
      }
    ]
  },
  gallery: {
    title: "Galerie",
    subtitle: "Bildmaterial aus der Entwicklung. Die visuelle Gestaltung des Spiels kann sich ändern.",
    items: [
      { title: "Schlafzimmer", desc: "Ein Einblick in die Umgebung des Hauses." },
      { title: "Flur", desc: "Ein Einblick in die Atmosphäre des Innenraums." },
      { title: "Wohnzimmer", desc: "Ein Einblick in die Wohnräume." },
      { title: "Badezimmer", desc: "Ein Einblick in die Umgebungsgestaltung." }
    ]
  },
  crowdfunding: {
    bank: {
      "chooseTier": "Belohnungen für deine Unterstützung",
      "currencyNotice": "Prüfe bei Auslandsüberweisungen Wechselkurs und Bankgebühren. Der Betrag muss in CZK gutgeschrieben werden.",
      "tierLabel": "Unterstützungsstufe",
      "availabilityNotice": "Verfügbarkeit per E-Mail bestätigen",
      "beforeTransfer": "Lass die Verfügbarkeit der Belohnung vor der Überweisung bestätigen. Bitte noch nicht bezahlen.",
      "request": "Verfügbarkeit anfragen",
      "readTerms": "Bitte lies vor der Überweisung die",
      "terms": "AGB",
      "privacy": "Datenschutzerklärung",
      "bankTitle": "Daten für manuelle Überweisung",
      "paymentNote": "Scanne den Code in deiner Banking-App und prüfe Betrag und Empfänger.",
      "recipient": "Empfänger",
      "account": "Tschechische Kontonummer",
      "amount": "Betrag der gewählten Stufe",
      "copy": "Kopieren",
      "copied": "Kopiert.",
      "copyFailed": "Markiere und kopiere den Wert manuell.",
      "emailBody": "Hallo,\n\nich möchte Shadowless mit der Stufe {tier} für {amount} unterstützen. Bitte bestätige die Verfügbarkeit vor der Überweisung.\n\nVielen Dank.",
      "progressTitle": "Bestätigte Beiträge",
      "contributions": "Beiträge",
      "historyPending": "Frühere Beiträge werden derzeit abgeglichen. Der Gesamtbetrag wird nach der Prüfung veröffentlicht.",
      "recorded": "Neu erfasst:",
      "manualUpdates": "Der Stand wird nach Prüfung der Bankzahlungen aktualisiert. Namen werden nur mit Einwilligung veröffentlicht.",
      "qrTitle": "QR-Zahlung",
      "downloadQr": "QR-Code herunterladen",
      "reference": "Bestell-ID / variables Symbol",
      "afterTransfer": "Sende uns nach der Überweisung deine Bestell-ID per E-Mail, damit wir die Zahlung zuordnen und die Belohnung liefern können.",
      "notifyPayment": "Zahlung per E-Mail melden",
      "paidEmailBody": "Hallo,\n\nich habe Shadowless unterstützt: {tier}, {amount}, Bestell-ID / Zahlungsreferenz {reference}.\n\nName oder Alias für die Belohnung (optional): \n\nVielen Dank.",
      "and": "und",
      "stockNote": "Die Verfügbarkeit basiert auf erfassten Zahlungen und Reservierungen. Die Website reserviert keine Belohnungen in Echtzeit.",
      "startNote": "Erstelle Zahlungsdaten mit einer eigenen Bestell-ID. Der QR-Code bereitet die Überweisung nur in deiner Banking-App vor.",
      "startPayment": "QR-Zahlung erstellen",
      "newPayment": "Neue Zahlung"
    },
    title: "Das Projekt unterstützen",
    intro: "Mit deinem Beitrag unterstützt du die Entwicklung von Shadowless. Wähle eine Unterstützungsstufe und ihre digitalen Belohnungen.",
    funded: "Finanziert",
    statusLabel: {
      live: "AKTIV",
      success: "ERFOLG",
      failed: "GESCHLOSSEN"
    },
    backers: "Unterstützer",
    daysLeft: "Verbleibende Tage",
    developerTitle: "Der Entwickler",
    developerName: "Petr Vurm",
    developerRole: "Einzelentwickler",
    developerBio: "Ich bin Petr Vurm, der unabhängige Entwickler von Shadowless. Ich entwickle das Spiel allein in Unreal Engine 5 mit meinem eigenen modularen PVX-Framework. Mein Ziel ist ein psychologisches Horrorspiel, das von Geschichte, Atmosphäre und der Verbindung zu den Charakteren lebt.",
    developerQuote: "\"Ich möchte ein Horrorspiel schaffen, dessen Geschichte nach dem Abspann noch lange im Gedächtnis bleibt.\"",
    breakdownTitle: "Wie die Mittel verwendet werden",
    breakdown: {
      dev: "Grundlegende Entwicklung",
      devDesc: "3D-Assets, Texturen, Umgebungen, Engine-Lizenz",
      audio: "Audio & Vertonung",
      audioDesc: "Sprachaufnahmen, Casting, Sounddesign, Atmosphäre",
      tax: "Belohnungen für Unterstützer",
      fees: "Steuern, Gebühren & Reserve"
    },
    firstMilestone: {
      title: "Erster Meilenstein",
      amount: 60000,
      description: "Casting / Sprach-Test, englischer Voice-Over-Test, Audioleitung, Trailer-Vorbereitung und erste öffentliche Präsentation.",
      note: "Der erste Meilenstein finanziert nicht das gesamte Spiel — er finanziert den ersten Produktionsschritt."
    },
    whereMoneyGoesTitle: "Wofür das Geld verwendet wird",
    whereMoneyGoesItems: [
      { label: "Voice-Over / Casting / Vertonungstests" },
      { label: "Soundassets und Atmosphäre" },
      { label: "3D-Assets, Texturen und Umgebungen" },
      { label: "Trailer und Präsentationsmaterialien" },
      { label: "Steam / technische Kosten" },
      { label: "Gebühren, Steuern und Reserve" }
    ],
    whatExistsTitle: "Was bereits existiert",
    whatExistsItems: [
      "Story-Bibel",
      "Kern-Spielkonzept",
      "Kapitel- und Endingsplan",
      "Projektwebsite",
      "Visuelle Richtung",
      "In Arbeit befindliche Hausumgebung",
      "Mechanik-Prototyping",
      "Steam-Präsentationsvorbereitung",
      "Galerie und erste Präsentationsmaterialien"
    ],
    fairWarning: "Shadowless ist ein Spiel in Entwicklung. Deine Unterstützung hilft, seine weitere Entwicklung zu finanzieren. Digitale Belohnungen werden schrittweise je nach Entwicklungsfortschritt geliefert. Zeitpläne können sich je nach Umfang, Budget und technischen Anforderungen des Spiels ändern. Wenn sich Umfang oder Plan wesentlich ändert, werden Unterstützer über die Website und per E-Mail informiert.",
    stretchGoalsTitle: "Meilensteine",
    stretchGoals: [
      { amount: 60000, title: "Erste Stimme der Schatten", description: "Casting, englischer Voice-Over-Test, Audioleitung und erste öffentliche Präsentation." },
      { amount: 250000, title: "Spielbares Demo", description: "Erster spielbarer Vertical Slice, der die Kernatmosphäre und Mechaniken zeigt." },
      { amount: 600000, title: "Englische Vertonung für Demo", description: "Professionelle englische Sprecher für das spielbare Demo — erste Charaktere werden lebendig." },
      { amount: 1200000, title: "Steam + Öffentliches Demo", description: "Veröffentlichung des öffentlichen Demos auf Steam und eine breitere Präsentation von Shadowless." },
      { amount: 2400000, title: "Erweiterte englische Produktion", description: "Erweiterung der englischen Vertonung und Audioproduktion auf mehr Teile des Spiels." },
      { amount: 4800000, title: "Professionelle tschechische Vertonung", description: "Professionelle tschechische Synchronisation — das Spiel ist vollständig auf Tschechisch spielbar." },
      { amount: 9600000, title: "Tschechische Synchronisation mit bekannten Stimmen", description: "Höheres Budget ermöglicht es, bekannte tschechische Schauspieler und Sprecher anzusprechen. Keine spezifischen Namen werden garantiert, bis Verträge unterzeichnet sind." }
    ],
    cta: "Projekt unterstützen",
    supporters: {
      title: "Beiträge der Unterstützer",
      toggleOpen: "Unterstützer anzeigen",
      toggleClose: "Unterstützer verbergen",
      loading: "Unterstützer werden geladen...",
      error: "Unterstützer konnten gerade nicht geladen werden.",
      empty: "Noch keine Unterstützer verzeichnet. Sei die Erste.",
      tableHeaders: {
        name: "Name",
        amount: "Gesamtbeitrag"
      }
    },
    modal: {
      availability: {
        available: "Noch {remaining} von {total}",
        soldOut: "Ausverkauft"
      },
      tiers: [
        {
          id: "tier1",
          name: "Symbolische Unterstützung",
          price: SUPPORT_TIER_PRICES_CZK.tier1,
          currency: " CZK",
          rewards: ["Digitaler Dank", "Name auf der Unterstützer-Seite der Website"],
          limit: TIER_LIMITS["tier1"] ?? undefined,
          sold: 0
        },
        {
          id: "tier2",
          name: "Name in den Credits",
          price: SUPPORT_TIER_PRICES_CZK.tier2,
          currency: " CZK",
          rewards: ["Alle vorherigen Belohnungen", "Dein Name in den Spielcredits — Unterstützer-Sektion"],
          limit: TIER_LIMITS["tier2"] ?? undefined,
          sold: 0
        },
        {
          id: "tier3",
          name: "Digitale Spielkopie",
          price: SUPPORT_TIER_PRICES_CZK.tier3,
          currency: " CZK",
          rewards: ["Alle vorherigen Belohnungen", "Digitale Kopie von Shadowless nach der Veröffentlichung. Bevorzugte Plattform ist Steam — die genaue Liefermethode wird gemäß den Regeln der Distributionsplattform zum Zeitpunkt der Veröffentlichung bestätigt."],
          limit: TIER_LIMITS["tier3"] ?? undefined,
          sold: 0
        },
        {
          id: "tier4",
          name: "Founder Pack",
          price: SUPPORT_TIER_PRICES_CZK.tier4,
          currency: " CZK",
          rewards: ["Digitale Spielkopie", "Digitaler Soundtrack", "Wallpaper-Paket", "Name auf der Unterstützer-Seite"],
          limit: TIER_LIMITS["tier4"] ?? undefined,
          sold: 0
        },
        {
          id: "tier5",
          name: "Wahrheitssucher",
          price: SUPPORT_TIER_PRICES_CZK.tier5,
          currency: " CZK",
          rewards: ["Alle vorherigen Belohnungen", "Digitales Artbook", "Lore-PDF-Dokument", "Name in den Spielcredits"],
          recommended: true,
          limit: TIER_LIMITS["tier5"] ?? undefined,
          sold: 0
        },
        {
          id: "tier6",
          name: "Archivar",
          price: SUPPORT_TIER_PRICES_CZK.tier6,
          currency: " CZK",
          rewards: ["Alle vorherigen Belohnungen", "Zugang zu Entwicklungs-Updates und Behind-the-Scenes-Materialien", "Zugang zur geschlossenen Community (bei Launch)"],
          limit: TIER_LIMITS["tier6"] ?? undefined,
          sold: 0
        },
        {
          id: "tier7",
          name: "Entwicklungs-Patron",
          price: SUPPORT_TIER_PRICES_CZK.tier7,
          currency: " CZK",
          rewards: ["Alle vorherigen Belohnungen", "Zugang zu einem Test-Build, wenn verfügbar — Zeitplan abhängig vom Entwicklungsfortschritt", "Hervorgehobener Dank in den Credits und auf der Website"],
          limit: TIER_LIMITS["tier7"] ?? undefined,
          sold: 0
        },
        {
          id: "tier8",
          name: "Stimmen-Patron",
          price: SUPPORT_TIER_PRICES_CZK.tier8,
          currency: " CZK",
          rewards: ["Alle vorherigen Belohnungen", "Besonderer Dank in der Sektion 'Voice & Audio Supporters'"],
          limit: TIER_LIMITS["tier8"] ?? undefined,
          sold: 0
        },
        {
          id: "tier9",
          name: "Produktions-Patron",
          price: SUPPORT_TIER_PRICES_CZK.tier9,
          currency: " CZK",
          rewards: ["Besonderer Dank als bedeutender Produktionsunterstützer", "Prominenter Dank auf der Website und in den Spielcredits"],
          limit: TIER_LIMITS["tier9"] ?? undefined,
          sold: 0
        }
      ]
    }
  },
  terms: {
    title: "Allgemeine Geschäftsbedingungen",
    lastUpdatedLabel: "Zuletzt aktualisiert",
    lastUpdatedValue: "18. Dezember 2026",
    intro: "Diese Allgemeinen Geschäftsbedingungen regeln deine Teilnahme an der Shadowless-Crowdfunding-Kampagne von Petr Vurm (dem \"Schöpfer\"). Mit dem Abschicken eines Beitrags erkennst du die folgenden Bestimmungen an.",
    sections: [
      {
        id: "campaign",
        heading: "1. Überblick über die Kampagne",
        paragraphs: [
          "Shadowless ist ein unabhängiges Videospiel, das sich unter Leitung des Schöpfers in Entwicklung befindet. Beiträge über diese Website sind freiwillige Unterstützungen zur Finanzierung laufender Produktionsmeilensteine und der Kampagnenverwaltung.",
          "Ein Beitrag begründet keine Partnerschaft, keinen Gewinnanteil und garantiert keine Markteinführung. Mit deiner Unterstützung akzeptierst du die Unwägbarkeiten kreativer Softwareprojekte."
        ]
      },
      {
        id: "eligibility",
        heading: "2. Teilnahmeberechtigung und Registrierung",
        paragraphs: [
          "Du bestätigst, mindestens 18 Jahre alt zu sein oder die Zustimmung eines gesetzlichen Vertreters zu besitzen und nach dem für dich geltenden Recht geschäftsfähig zu sein.",
          "Du verpflichtest dich, korrekte Kontaktdaten bereitzustellen und zeitnah zu aktualisieren, damit der Schöpfer gesetzliche Mitteilungen versenden und Belohnungen zustellen kann."
        ]
      },
      {
        id: "pledges",
        heading: "3. Beiträge, Zahlungen und Steuern",
        paragraphs: [
          "Neue Beiträge werden per Banküberweisung in CZK bezahlt, entweder per QR-Code oder anhand der angezeigten Überweisungsdaten. Kontaktiere uns nach der Zahlung per E-Mail mit den Angaben, die zur Zuordnung der Überweisung und Lieferung der Belohnung nötig sind. Die Verfügbarkeit limitierter Stufen wird anhand erfasster Zahlungen und Reservierungen berechnet; wenn die Website eine Bestätigung verlangt, warte vor der Zahlung auf die E-Mail-Antwort. Die angezeigte Verfügbarkeit ist keine Reservierung. Ein Beitrag wird nach Zahlungseingang und Zuordnung erfasst.",
          "Der Schöpfer verwendet die erhaltenen Mittel für die Entwicklung und Verwaltung von Shadowless. Gesetzliche Verbraucherrechte bleiben unberührt."
],
        bullets: [
          "Deine Bank kann Gebühren berechnen oder Währungen umrechnen. Stelle vor der Überweisung sicher, dass der bestätigte Betrag in CZK gutgeschrieben wird.",
          "Die Website fragt keine Kartendaten ab. Zahlungsreferenzen und Bestätigungen werden privat verwaltet."
]
      },
      {
        id: "rewards",
        heading: "4. Belohnungen und Erfüllung",
        paragraphs: [
          "Jede Unterstützerstufe beschreibt vorgesehene digitale Belohnungen. Alle Belohnungen werden digital und elektronisch geliefert — es sind keine physischen Güter mit einer Stufe verbunden.",
          "Die angegebenen Lieferzeiten sind Schätzungen. Produktionszwänge können Anpassungen erforderlich machen; der Schöpfer informiert per E-Mail über Änderungen.",
          "Falls eine bestimmte Belohnung nicht umsetzbar ist, stimmt der Schöpfer das weitere Vorgehen mit dem Unterstützer ab; etwaige Alternativen berühren gesetzliche Verbraucherrechte nicht."
        ]
      },
      {
        id: "changes",
        heading: "5. Projektänderungen und Zeitpläne",
        paragraphs: [
          "Der Schöpfer darf Umfang, Funktionen oder Meilensteine anpassen, um auf technische, rechtliche oder finanzielle Rahmenbedingungen zu reagieren und die Qualität von Shadowless zu sichern.",
          "Bei wesentlichen Verzögerungen oder Umfangsänderungen informiert der Schöpfer die Unterstützer über die Website und per E-Mail und stellt einen aktualisierten Erfüllungsplan zur Verfügung. Dein Anspruch auf die Belohnungen deiner Stufe bleibt unabhängig vom Endbetrag bestehen."
        ]
      },
      {
        id: "data",
        heading: "6. Kommunikation und Datenschutz",
        paragraphs: [
          "Der Schöpfer verwendet deine personenbezogenen Daten ausschließlich zur Verwaltung der Beiträge, zur Erfüllung gesetzlicher Pflichten, zur Lieferung der Belohnungen und zur Kampagnenkommunikation. Eine Weitergabe an Dritte findet nicht statt.",
          "Du kannst dich jederzeit von nicht zwingenden Benachrichtigungen abmelden. Transaktions- und Erfüllungsnachrichten werden jedoch weiterhin versendet, solange dein Beitrag offen ist.",
          "Vollständige Informationen zur Datenverarbeitung findest du in unserer Datenschutzerklärung."
        ]
      },
      {
        id: "liability",
        heading: "7. Haftung und anwendbares Recht",
        paragraphs: [
          "Soweit gesetzlich zulässig, haftet der Schöpfer nur für Schäden, die vorsätzlich oder grob fahrlässig verursacht wurden; eine Haftung für indirekte oder Folgeschäden ist ausgeschlossen.",
          "Diese Bedingungen unterliegen dem Recht der Tschechischen Republik unter Ausschluss ihrer Kollisionsnormen. Streitigkeiten werden den zuständigen tschechischen Gerichten vorgelegt, sofern zwingende Bestimmungen deines Wohnsitzstaates nichts anderes vorsehen."
        ]
      }
    ],
    pledgeReminderHeading: "Wichtige Informationen zu Beiträgen",
    pledgeReminderBody: "Shadowless befindet sich in Entwicklung. Prüfe vor der Zahlung die gewählte Stufe und ihre Bedingungen; wenn die Website eine Bestätigung der Verfügbarkeit verlangt, kontaktiere uns zuerst. Gesetzliche Verbraucherrechte bleiben unberührt. Unterstützer werden über wesentliche Änderungen informiert.",
    contactHeading: "Kontakt",
    contactBusinessLabel: "Betreiber",
    contactBusinessValue: "Petr Vurm, Einzelunternehmer (Tschechische Republik)",
    contactBusinessIdLabel: "Unternehmens-ID (IČ)",
    contactBusinessIdValue: "21180164",
    contactEmailLabel: "Kontakt-E-Mail",
    contactEmail: "kontakt@petrvurm.cz",
    backLinkLabel: "Zurück zur Startseite"
  },
  privacy: {
    title: "Datenschutzerklärung",
    lastUpdatedLabel: "Zuletzt aktualisiert",
    lastUpdatedValue: "18. Dezember 2026",
    intro: "Diese Datenschutzerklärung erläutert, wie Petr Vurm (\"der Schöpfer\") personenbezogene Daten im Rahmen der Shadowless-Crowdfunding-Kampagne auf shadowlessthegame.eu erhebt, verwendet und schützt.",
    sections: [
      {
        id: "controller",
        heading: "1. Verantwortlicher",
        paragraphs: [
          "Verantwortlicher ist Petr Vurm, Einzelunternehmer, Tschechische Republik, IČ 21180164. Kontakt: kontakt@petrvurm.cz."
        ]
      },
      {
        id: "data-collected",
        heading: "2. Welche Daten wir erheben",
        paragraphs: [
          "Bei der manuellen Bestätigung eines Beitrags verarbeiten wir per E-Mail mitgeteilte Kontaktdaten, gewählte Belohnung, Betrag, Währung, Datum und Informationen, die zur Zuordnung der Banküberweisung und Lieferung der Belohnung erforderlich sind.",
          "Auf der Website gibt es kein Zahlungsformular; die Zahlung erfolgt über deine Bank. Die öffentliche Übersicht enthält bestätigte Beträge und gegebenenfalls den mit Einwilligung veröffentlichten Namen oder Alias. E-Mail-Adressen und Bankzahlungsreferenzen werden nicht veröffentlicht."
]
      },
      {
        id: "purpose",
        heading: "3. Zweck und Rechtsgrundlage",
        paragraphs: [
          "Wir verarbeiten deine personenbezogenen Daten für folgende Zwecke:",
        ],
        bullets: [
          "Verwaltung deines Beitrags und Lieferung digitaler Belohnungen — Rechtsgrundlage: Vertragserfüllung.",
          "Versand von Bestellbestätigungen und Kampagnen-Updates — Rechtsgrundlage: berechtigtes Interesse / Einwilligung.",
          "Erfüllung gesetzlicher und buchhalterischer Pflichten — Rechtsgrundlage: gesetzliche Verpflichtung.",
          "Veröffentlichung eines Namens oder Alias und Beitrags in der öffentlichen Unterstützerliste — nur mit widerruflicher Einwilligung."
        ]
      },
      {
        id: "retention",
        heading: "4. Aufbewahrungsdauer",
        paragraphs: [
          "Beitragsdaten werden für den nach tschechischem Buchhalterrecht erforderlichen Zeitraum aufbewahrt (in der Regel 10 Jahre). Kontaktdaten werden aufbewahrt, bis Belohnungen erfüllt und die Daten für rechtliche Zwecke nicht mehr benötigt werden.",
          "Du kannst jederzeit die Löschung deiner personenbezogenen Daten beantragen, vorbehaltlich gesetzlicher Aufbewahrungspflichten."
        ]
      },
      {
        id: "rights",
        heading: "5. Deine Rechte",
        paragraphs: [
          "Gemäß DSGVO und anwendbarem tschechischen Recht hast du das Recht auf: Auskunft über deine Daten, Berichtigung unrichtiger Daten, Löschung (Recht auf Vergessenwerden), Einschränkung der Verarbeitung und Widerspruch gegen die Verarbeitung.",
          "Um eines dieser Rechte auszuüben, kontaktiere uns bitte unter kontakt@petrvurm.cz. Wir antworten innerhalb von 30 Tagen."
        ]
      },
      {
        id: "third-parties",
        heading: "6. Dritte",
        paragraphs: [
          "Wir geben deine Daten ausschließlich an folgende Dienstleister weiter, um die Kampagne zu betreiben:",
        ],
        bullets: [
          "An der Überweisung beteiligte Banken — Zahlungsabwicklung.",
          "E-Mail-Dienstleister — Kommunikation und Bestätigung von Beiträgen.",
          "Website-Hosting — Veröffentlichung der öffentlichen Beitragsübersicht. Frühere Zahlungen und Datensätze können weiterhin den bisherigen Diensten Stripe und Supabase unterliegen."
]
      },
      {
        id: "security",
        heading: "7. Sicherheit",
        paragraphs: [
          "Private Aufzeichnungen und Bankzahlungsinformationen werden weder im Repository noch auf der Website veröffentlicht. Der Zugriff ist auf befugte Personen zur Verwaltung der Beiträge begrenzt.",
          "Im Falle eines Datenschutzvorfalls, der deine Rechte gefährdet, werden wir die zuständige Aufsichtsbehörde und betroffene Personen gemäß gesetzlichen Anforderungen informieren."
        ]
      }
    ],
    contactHeading: "Kontakt",
    contactEmail: "kontakt@petrvurm.cz",
    backLinkLabel: "Zurück zur Startseite"
  },
  footer: {
    rights: "Alle Rechte vorbehalten.",
    madeIn: "Geschmiedet im dunklen Herzen der Tschechischen Republik.",
    quote: "\"Licht ist nur eine vorübergehende Illusion.\"",
    termsLink: "AGB",
    privacyLink: "Datenschutz"
  }
};
