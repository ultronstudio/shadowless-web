import { TIER_LIMITS } from "@/constants/tiers";
import { SUPPORT_TIER_PRICES_CZK } from "@/constants/support";
import type { Content } from "@/types";

export const enContent: Content = {
  nav: {
    story: "The Story",
    game: "Game",
    campaign: "Support",
    gallery: "Gallery",
    steam: "Steam"
  },
  hero: {
    subtitle: "Story-driven first-person psychological horror",
    quote: "\"Some things cannot be escaped simply by closing a door.\"",
    pitch: "A family's fresh start slowly turns into a nightmare. Explore ever-changing environments, solve puzzles, and uncover the truth hidden beneath a seemingly ordinary life. In development — planned release: Q4 2030.",
    wishlist: "Add to Wishlist on Steam",
    support: "Support Development"
  },
  lore: {
    label: "The Story",
    title: "The Story of the Adams Family",
    p1: "Dalton Adams arrives at a new home with his wife, Lucy, and their son, Ethan.",
    p2: "Dalton Adams arrives at his new home with his wife, Lucy, and their son, Ethan. It is an opportunity to start over and create new memories together.",
    p3: "At first, everything seems normal. Gradually, subtle inconsistencies begin to emerge. Objects are not where they should be, and familiar spaces change.",
    quote: "\"Can you really trust what you see?\"",
    p4: "The deeper you delve into the story of the Adams family, the harder it becomes to distinguish reality from your own perceptions."
  },
  about: {
    title: "A Familiar World.",
    titleHighlight: "Unfamiliar Rules.",
    envDescription: "Explore richly detailed environments that evolve with the story. Places that once felt safe gradually become sources of unease. Seemingly ordinary details may conceal important connections.",
    gameplayTitle: "Gameplay",
    gameplayPoints: [
      "Explore and interact with the environment. Observe, investigate, and solve puzzles.",
      "No combat system. Face unknown threats without weapons to defend yourself.",
      "Decisions with narrative consequences. Discover optional events and multiple story endings."
    ],
    features: [
      {
        title: "Psychological Horror",
        description: "Slow-building tension, uncertainty, and an emotional connection to the characters.",
        icon: "brain"
      },
      {
        title: "Unreliable Reality",
        description: "Changes to familiar spaces undermine your trust in your own perception.",
        icon: "eye"
      },
      {
        title: "Story and Choices",
        description: "Your actions may influence the course of the story and its ending.",
        icon: "monitor"
      },
      {
        title: "Sound and Atmosphere",
        description: "Sound design, lighting, and deliberate silence help build unease.",
        icon: "home"
      }
    ]
  },
  gallery: {
    title: "Gallery",
    subtitle: "Visual materials from development. The game's visual presentation may change.",
    items: [
      { title: "Bedroom", desc: "A look at the house's environment." },
      { title: "Hallway", desc: "A look at the atmosphere of the interior." },
      { title: "Living Room", desc: "A look at the living spaces." },
      { title: "Bathroom", desc: "A look at the environment design." }
    ]
  },
  crowdfunding: {
    bank: {
      "chooseTier": "Support rewards",
      "currencyNotice": "For international transfers, check your bank’s exchange rate and fees. The credited amount must be in CZK.",
      "tierLabel": "Support tier",
      "availabilityNotice": "Availability confirmed by email",
      "beforeTransfer": "Please have the reward’s availability confirmed before transferring. Do not pay yet.",
      "request": "Check availability",
      "readTerms": "Before transferring, please read the",
      "terms": "terms and conditions",
      "privacy": "privacy policy",
      "bankTitle": "Manual transfer details",
      "paymentNote": "Scan in your banking app and check the amount and recipient.",
      "recipient": "Recipient",
      "account": "Domestic Czech account",
      "amount": "Selected tier amount",
      "copy": "Copy",
      "copied": "Copied.",
      "copyFailed": "Select and copy the value manually.",
      "emailBody": "Hello,\n\nI would like to support Shadowless at the {tier} tier for {amount}. Please confirm availability before I transfer.\n\nThank you.",
      "progressTitle": "Confirmed contributions",
      "contributions": "contributions",
      "historyPending": "Historical contributions are being reconciled. The overall total will be published after verification.",
      "recorded": "Newly recorded:",
      "manualUpdates": "Totals are updated after bank payments are checked. Names are published only with permission.",
      "qrTitle": "QR payment",
      "downloadQr": "Download QR code",
      "reference": "Order ID / variable symbol",
      "afterTransfer": "After transferring, email us your order ID so we can match the payment and deliver your reward.",
      "notifyPayment": "Report payment by email",
      "paidEmailBody": "Hello,\n\nI have sent a contribution to Shadowless: {tier}, {amount}, order ID / payment reference {reference}.\n\nName or alias for the reward (optional): \n\nThank you.",
      "and": "and",
      "stockNote": "Availability reflects recorded payments and reservations. The website does not reserve rewards in real time.",
      "startNote": "Generate payment details with your own order ID. The QR code only prepares the transfer in your bank app.",
      "startPayment": "Generate QR payment",
      "newPayment": "New payment"
    },
    title: "Support the Project",
    intro: "Contributions help fund Shadowless. Choose a support tier and its digital rewards.",
    funded: "Funded",
    statusLabel: {
      live: "ACTIVE",
      success: "SUCCESS",
      failed: "CLOSED"
    },
    backers: "Supporters",
    daysLeft: "Days Remaining",
    developerTitle: "The Developer",
    developerName: "Petr Vurm",
    developerRole: "Solo Developer",
    developerBio: "I'm Petr Vurm, the independent developer behind Shadowless. I'm developing the game solo in Unreal Engine 5 with my own modular PVX framework. My goal is to create psychological horror driven by story, atmosphere, and the player's connection to the characters.",
    developerQuote: "\"I want to create a horror game whose story stays with the player long after the credits.\"",
    breakdownTitle: "How Funds Are Used",
    breakdown: {
      dev: "Core Development",
      devDesc: "3D assets, textures, environments, engine licensing",
      audio: "Audio & Voice-Over",
      audioDesc: "Voice acting, casting, sound design, atmosphere",
      tax: "Backer Rewards",
      fees: "Taxes, Fees & Reserve"
    },
    firstMilestone: {
      title: "First Milestone",
      amount: 60000,
      description: "Casting / voice test, English voice-over test, audio direction, trailer preparation, first public presentation.",
      note: "The first milestone does not pay for the whole game — it funds the first production step."
    },
    whereMoneyGoesTitle: "Where the Money Goes",
    whereMoneyGoesItems: [
      { label: "Voice-over / casting / dubbing tests" },
      { label: "Sound assets and atmosphere" },
      { label: "3D assets, textures and environments" },
      { label: "Trailer and presentation materials" },
      { label: "Steam / technical costs" },
      { label: "Fees, taxes and reserve" }
    ],
    whatExistsTitle: "What Already Exists",
    whatExistsItems: [
      "Story bible",
      "Core game concept",
      "Chapter and ending plan",
      "Project website",
      "Visual direction",
      "Work-in-progress house environment",
      "Mechanics prototyping",
      "Steam presentation preparation",
      "Gallery and first presentation materials"
    ],
    fairWarning: "Shadowless is a game in development. Your support helps fund its continued creation. Digital rewards will be delivered gradually based on development progress. Timelines may change depending on the scope, budget, and technical requirements of the game. If the scope or plan changes significantly, supporters will be informed via the website and email.",
    stretchGoalsTitle: "Milestones",
    stretchGoals: [
      { amount: 60000, title: "First Voice of Shadows", description: "Casting, English voice-over test, audio direction and first public presentation." },
      { amount: 250000, title: "Playable Demo", description: "First playable vertical slice demonstrating the core atmosphere and mechanics." },
      { amount: 600000, title: "English Voice-Over for Demo", description: "Professional English voice acting for the playable demo — first characters brought to life." },
      { amount: 1200000, title: "Steam + Public Demo", description: "Public demo release on Steam and a wider presentation of Shadowless." },
      { amount: 2400000, title: "Broader English Production", description: "Expanded English voice-over and audio production across more of the game." },
      { amount: 4800000, title: "Professional Czech Voice-Over", description: "Professional Czech dubbing — the game can be fully experienced in Czech as well." },
      { amount: 9600000, title: "Czech Dubbing with Known Voices", description: "Higher budget makes it possible to approach well-known Czech actors and voice artists. No specific names are guaranteed until contracts are signed." }
    ],
    cta: "Support the Project",
    supporters: {
      title: "Supporter Contributions",
      toggleOpen: "Show supporters",
      toggleClose: "Hide supporters",
      loading: "Loading supporters...",
      error: "Unable to load supporters right now.",
      empty: "No recorded supporters yet. Be the first to contribute.",
      tableHeaders: {
        name: "Name",
        amount: "Total contributed"
      }
    },
    modal: {
      availability: {
        available: "{remaining} of {total} remaining",
        soldOut: "Sold Out"
      },
      tiers: [
        {
          id: "tier1",
          name: "Symbolic Support",
          price: SUPPORT_TIER_PRICES_CZK.tier1,
          currency: " CZK",
          rewards: ["Digital thank-you", "Name on the supporters wall on our website"],
          limit: TIER_LIMITS["tier1"] ?? undefined,
          sold: 0
        },
        {
          id: "tier2",
          name: "Name in Credits",
          price: SUPPORT_TIER_PRICES_CZK.tier2,
          currency: " CZK",
          rewards: ["All previous rewards", "Your name in the game credits — Supporters section"],
          limit: TIER_LIMITS["tier2"] ?? undefined,
          sold: 0
        },
        {
          id: "tier3",
          name: "Digital Copy",
          price: SUPPORT_TIER_PRICES_CZK.tier3,
          currency: " CZK",
          rewards: ["All previous rewards", "Digital copy of Shadowless after release. Preferred platform is Steam — exact delivery method will be confirmed based on distribution platform rules at the time of release."],
          limit: TIER_LIMITS["tier3"] ?? undefined,
          sold: 0
        },
        {
          id: "tier4",
          name: "Founder Pack",
          price: SUPPORT_TIER_PRICES_CZK.tier4,
          currency: " CZK",
          rewards: ["Digital copy of Shadowless", "Digital soundtrack", "Wallpaper pack", "Name on the supporters wall"],
          limit: TIER_LIMITS["tier4"] ?? undefined,
          sold: 0
        },
        {
          id: "tier5",
          name: "Truth Seeker",
          price: SUPPORT_TIER_PRICES_CZK.tier5,
          currency: " CZK",
          rewards: ["All previous rewards", "Digital artbook", "Lore PDF document", "Name in game credits"],
          recommended: true,
          limit: TIER_LIMITS["tier5"] ?? undefined,
          sold: 0
        },
        {
          id: "tier6",
          name: "Archivist",
          price: SUPPORT_TIER_PRICES_CZK.tier6,
          currency: " CZK",
          rewards: ["All previous rewards", "Access to development updates and behind-the-scenes materials", "Closed community access (when launched)"],
          limit: TIER_LIMITS["tier6"] ?? undefined,
          sold: 0
        },
        {
          id: "tier7",
          name: "Dev Patron",
          price: SUPPORT_TIER_PRICES_CZK.tier7,
          currency: " CZK",
          rewards: ["All previous rewards", "Access to a test build when available — timeline depends on development progress", "Featured thanks in credits and on the website"],
          limit: TIER_LIMITS["tier7"] ?? undefined,
          sold: 0
        },
        {
          id: "tier8",
          name: "Voice Patron",
          price: SUPPORT_TIER_PRICES_CZK.tier8,
          currency: " CZK",
          rewards: ["All previous rewards", "Special thanks in the 'Voice & Audio Supporters' section"],
          limit: TIER_LIMITS["tier8"] ?? undefined,
          sold: 0
        },
        {
          id: "tier9",
          name: "Production Patron",
          price: SUPPORT_TIER_PRICES_CZK.tier9,
          currency: " CZK",
          rewards: ["Special thanks as a significant production supporter", "Prominent thanks on the website and in game credits"],
          limit: TIER_LIMITS["tier9"] ?? undefined,
          sold: 0
        }
      ]
    }
  },
  terms: {
    title: "Terms & Conditions",
    lastUpdatedLabel: "Last updated",
    lastUpdatedValue: "18 December 2026",
    intro: "These Terms & Conditions govern your participation in the Shadowless crowdfunding campaign operated by Petr Vurm (the \"Creator\"). By making a pledge you acknowledge and accept the provisions below.",
    sections: [
      {
        id: "campaign",
        heading: "1. Campaign Overview",
        paragraphs: [
          "Shadowless is an independent video game currently under development by the Creator. Pledges collected through this website are voluntary contributions that finance ongoing production milestones and campaign administration.",
          "A pledge does not create any partnership, equity stake, or guarantee of commercial release. By supporting the campaign you recognise the inherent uncertainties associated with creative software projects."
        ]
      },
      {
        id: "eligibility",
        heading: "2. Eligibility and Registration",
        paragraphs: [
          "You confirm that you are at least 18 years old, or have obtained the consent of a legal guardian, and that you have the legal capacity to enter into these Terms under the laws applicable to you.",
          "You agree to provide accurate contact details and to update them promptly so the Creator can issue legally required notices and deliver any rewards linked to your pledge tier."
        ]
      },
      {
        id: "pledges",
        heading: "3. Pledges, Payments and Taxes",
        paragraphs: [
          "New contributions are paid by bank transfer in CZK, using the QR code or the displayed transfer details. After paying, contact us by email with details needed to match the transfer and deliver the reward. Limited-tier availability is calculated from recorded payments and reservations; if the website requests confirmation, wait for an email response before paying. Displayed availability is not a reservation. Contributions are recorded once received and matched.",
          "The Creator uses received funds for development and administration of Shadowless. Statutory consumer rights remain unaffected."
],
        bullets: [
          "Your bank may charge fees or convert currencies. Check that the confirmed amount in CZK will be credited before paying.",
          "The website does not request card data. Transfer identifiers and confirmations are kept in private records."
]
      },
      {
        id: "rewards",
        heading: "4. Rewards and Fulfilment",
        paragraphs: [
          "Each pledge tier describes intended digital rewards. All rewards are delivered digitally and electronically — there are no physical goods associated with any tier.",
          "Delivery timelines are estimates. Production constraints may require adjustments, and the Creator will communicate updates via the email associated with your pledge.",
          "If a specific reward becomes impracticable, the Creator will discuss the next steps with the supporter; any substitute does not affect statutory consumer rights."
        ]
      },
      {
        id: "changes",
        heading: "5. Project Changes and Timelines",
        paragraphs: [
          "The Creator may refine scope, features, or stretch goals to respond to technical, legal, or financial constraints while safeguarding the overall quality of Shadowless.",
          "In the event of material delays or scope changes, the Creator will inform backers via the website and email and supply an updated fulfilment plan. Your entitlement to the rewards of your selected tier remains valid regardless of the total amount ultimately raised."
        ]
      },
      {
        id: "data",
        heading: "6. Communication and Data Protection",
        paragraphs: [
          "The Creator uses your personal data solely to administer pledges, comply with legal obligations, deliver rewards, and communicate campaign information. Your data will never be sold to third parties.",
          "You may opt out of non-essential updates at any time. Transactional or fulfilment-related communications will continue while your pledge remains outstanding to ensure you receive the rewards owed to you.",
          "For full details on data processing, please see our Privacy Policy."
        ]
      },
      {
        id: "liability",
        heading: "7. Liability and Governing Law",
        paragraphs: [
          "To the maximum extent permitted by law, the Creator is liable only for damages caused by intent or gross negligence and excludes liability for indirect or consequential losses.",
          "These Terms are governed by the laws of the Czech Republic, excluding its conflict-of-law rules. Any dispute will be submitted to the competent Czech courts unless mandatory law in your country of residence grants you a different forum."
        ]
      }
    ],
    pledgeReminderHeading: "Important information about contributions",
    pledgeReminderBody: "Shadowless is in development. Before paying, check the selected tier and its terms; if the site requests confirmation of availability, contact us first. Statutory consumer rights remain unaffected. Supporters will be informed of significant changes.",
    contactHeading: "Contact",
    contactBusinessLabel: "Registered owner",
    contactBusinessValue: "Petr Vurm, sole proprietor (Czech Republic)",
    contactBusinessIdLabel: "Business ID (IČ)",
    contactBusinessIdValue: "21180164",
    contactEmailLabel: "Contact email",
    contactEmail: "kontakt@petrvurm.cz",
    backLinkLabel: "Back to home"
  },
  privacy: {
    title: "Privacy Policy",
    lastUpdatedLabel: "Last updated",
    lastUpdatedValue: "18 December 2026",
    intro: "This Privacy Policy explains how Petr Vurm (\"the Creator\") collects, uses, and protects personal data in connection with the Shadowless crowdfunding campaign operated via shadowlessthegame.eu.",
    sections: [
      {
        id: "controller",
        heading: "1. Data Controller",
        paragraphs: [
          "The data controller is Petr Vurm, sole proprietor, Czech Republic, IČ 21180164. Contact: kontakt@petrvurm.cz."
        ]
      },
      {
        id: "data-collected",
        heading: "2. Data We Collect",
        paragraphs: [
          "When manually confirming a contribution, we process contact details sent by email, the selected reward, amount, currency, date and information necessary to identify the bank transfer and deliver the reward.",
          "There is no payment form on the website; payments are made through your bank. The public summary contains confirmed amounts and, with permission, a supporter’s chosen name or alias. Email addresses and bank payment identifiers are not published."
]
      },
      {
        id: "purpose",
        heading: "3. Purpose and Legal Basis",
        paragraphs: [
          "We process your personal data for the following purposes:",
        ],
        bullets: [
          "Administering your pledge and delivering digital rewards — legal basis: performance of a contract.",
          "Sending order confirmations and campaign updates — legal basis: legitimate interest / consent.",
          "Complying with legal and accounting obligations — legal basis: legal obligation.",
          "Publishing a name or alias and contribution in the public supporters list — only with consent, which can be withdrawn."
        ]
      },
      {
        id: "retention",
        heading: "4. Data Retention",
        paragraphs: [
          "Contribution records are retained for the duration required by Czech accounting law (typically 10 years). Contact data is retained until rewards have been fulfilled and no longer needed for legal purposes.",
          "You may request deletion of your personal data at any time, subject to legal retention obligations."
        ]
      },
      {
        id: "rights",
        heading: "5. Your Rights",
        paragraphs: [
          "Under the GDPR and applicable Czech law, you have the right to: access your personal data, correct inaccurate data, request erasure (right to be forgotten), restrict processing, and object to processing.",
          "To exercise any of these rights, please contact us at kontakt@petrvurm.cz. We will respond within 30 days."
        ]
      },
      {
        id: "third-parties",
        heading: "6. Third Parties",
        paragraphs: [
          "We share your data with the following service providers solely to operate the campaign:",
        ],
        bullets: [
          "Banks involved in the transfer — payment processing.",
          "Email service provider — communications and contribution confirmations.",
          "Website hosting provider — publishing the public contribution summary. Earlier payments and records may remain subject to the former Stripe and Supabase services."
]
      },
      {
        id: "security",
        heading: "7. Security",
        paragraphs: [
          "Private records and bank payment information are not published in the repository or on the website. Access is restricted to authorised persons managing contributions.",
          "In the event of a data breach that poses a risk to your rights, we will notify the relevant supervisory authority and affected individuals as required by law."
        ]
      }
    ],
    contactHeading: "Contact",
    contactEmail: "kontakt@petrvurm.cz",
    backLinkLabel: "Back to home"
  },
  footer: {
    rights: "All rights reserved.",
    madeIn: "Crafted in the dark heart of the Czech Republic.",
    quote: "\"Light is just a temporary illusion.\"",
    termsLink: "Terms & Conditions",
    privacyLink: "Privacy Policy"
  }
};
