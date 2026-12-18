/**
 * Game feature interface
 *
 * @property {string} title The title of the game feature.
 * @property {string} description A brief description of the game feature.
 * @property {string} icon The icon representing the game feature.
 */
export interface GameFeature {
  title: string;
  description: string;
  icon: string;
}

/**
 * Supported language codes
 *
 * Suported languages in the application:
 * - 'en' for English
 * - 'cs' for Czech
 * - 'de' for German
 */
export type Language = 'en' | 'cs' | 'de';

export interface DonationTier {
  id: string;
  name: string;
  price: number;
  currency: string;
  rewards: string[];
  recommended?: boolean;
  limit?: number;
  sold?: number;
}

export interface StretchGoal {
  amount: number;
  title: string;
  description: string;
}

export interface TermsSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface TermsContent {
  title: string;
  lastUpdatedLabel: string;
  lastUpdatedValue: string;
  intro: string;
  sections: TermsSection[];
  pledgeReminderHeading: string;
  pledgeReminderBody: string;
  contactHeading: string;
  contactBusinessLabel: string;
  contactBusinessValue: string;
  contactBusinessIdLabel: string;
  contactBusinessIdValue: string;
  contactEmailLabel: string;
  contactEmail: string;
  backLinkLabel: string;
}

export interface PrivacyContent {
  title: string;
  lastUpdatedLabel: string;
  lastUpdatedValue: string;
  intro: string;
  sections: TermsSection[];
  contactHeading: string;
  contactEmail: string;
  backLinkLabel: string;
}

export interface Content {
  nav: {
    story: string;
    game: string;
    campaign: string;
    gallery: string;
    steam: string;
  };
  hero: {
    subtitle: string;
    quote: string;
    pitch: string;
    wishlist: string;
    support: string;
  };
  lore: {
    label: string;
    title: string;
    p1: string;
    p2: string;
    p3: string;
    quote: string;
    p4: string;
  };
  about: {
    title: string;
    titleHighlight: string;
    envDescription: string;
    gameplayTitle: string;
    gameplayPoints: string[];
    features: GameFeature[];
  };
  gallery: {
    title: string;
    subtitle: string;
    items: { title: string; desc: string }[];
  };
  crowdfunding: {
    bank: {
      chooseTier: string;
      currencyNotice: string;
      tierLabel: string;
      availabilityNotice: string;
      beforeTransfer: string;
      request: string;
      readTerms: string;
      terms: string;
      privacy: string;
      bankTitle: string;
      paymentNote: string;
      qrTitle: string;
      startNote: string;
      startPayment: string;
      newPayment: string;
      downloadQr: string;
      reference: string;
      afterTransfer: string;
      notifyPayment: string;
      paidEmailBody: string;
      and: string;
      stockNote: string;
      recipient: string;
      account: string;
      amount: string;
      copy: string;
      copied: string;
      copyFailed: string;
      emailBody: string;
      progressTitle: string;
      contributions: string;
      historyPending: string;
      recorded: string;
      manualUpdates: string;
    };
    title: string;
    intro: string;
    funded: string;
    statusLabel: {
      live: string;
      success: string;
      failed: string;
    };
    backers: string;
    daysLeft: string;
    developerTitle: string;
    developerName: string;
    developerRole: string;
    developerBio: string;
    developerQuote: string;
    breakdownTitle: string;
    breakdown: {
      dev: string;
      devDesc: string;
      audio: string;
      audioDesc: string;
      tax: string;
      fees: string;
    };
    firstMilestone: {
      title: string;
      amount: number;
      description: string;
      note: string;
    };
    whereMoneyGoesTitle: string;
    whereMoneyGoesItems: { label: string; description?: string }[];
    whatExistsTitle: string;
    whatExistsItems: string[];
    fairWarning: string;
    stretchGoalsTitle: string;
    stretchGoals: StretchGoal[];
    cta: string;
    supporters: {
      title: string;
      toggleOpen: string;
      toggleClose: string;
      loading: string;
      error: string;
      empty: string;
      tableHeaders: {
        name: string;
        amount: string;
      };
    };
    modal: {
      availability: {
        available: string;
        soldOut: string;
      };
      tiers: DonationTier[];
    };
  };
  terms: TermsContent;
  privacy: PrivacyContent;
  footer: {
    rights: string;
    madeIn: string;
    quote: string;
    termsLink: string;
    privacyLink: string;
  };
}

