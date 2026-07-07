import { mainGame } from "@/data/mainGame";
import { siteConfig } from "@/data/siteConfig";

export type ContentSection = {
  heading: string;
  body?: string;
  items?: string[];
};

export type ContentPage = {
  title: string;
  description: string;
  seoTitle?: string;
  keywords?: string[];
  schemaType?: "AboutPage" | "Article" | "Blog" | "ContactPage" | "FAQPage" | "HowTo" | "PrivacyPolicy" | "TermsOfService" | "WebPage";
  eyebrow?: string;
  updated?: string;
  intro: string;
  sections: ContentSection[];
};

const gameName = siteConfig.name;
const contact = siteConfig.contactEmail;
const updated = "July 2, 2026";

export const pageContent = {
  about: {
    title: `About ${gameName}`,
    seoTitle: `About ${gameName} - Free Rolling Ball Game`,
    description: `Learn about ${gameName}, a browser site built around Playgama rolling-ball obstacle games and related arcade picks.`,
    keywords: ["about Going Balls", "rolling ball browser game", "Going Balls Online"],
    schemaType: "AboutPage",
    intro: `${gameName} helps players open a fast rolling-ball obstacle game with no download or account.`,
    sections: [
      {
        heading: "What this site offers",
        body: `${gameName} is a standalone fan-oriented browser site for rolling-ball arcade play. The main playable frame uses a Playgama export that matches the Going Balls style: steer a ball, stay on the course, and recover quickly after mistakes.`,
      },
      {
        heading: "Why the Playgama source matters",
        body: `The playable game is loaded from Playgama. The exact Playgama listing named Going Balls was country restricted during this build, so ${mainGame.playgamaTitle} is used as the closest unrestricted Playgama rolling-ball match.`,
      },
      {
        heading: "Related games",
        body: "The games library focuses on Playgama titles with similar ball control, physics timing, sky-track pressure, and quick arcade sessions.",
      },
    ],
  },
  accessibility: {
    title: "Accessibility",
    seoTitle: `${gameName} Accessibility Statement`,
    description: `Read the accessibility approach for ${gameName}, including browser compatibility, keyboard navigation, contrast, and feedback channels.`,
    keywords: ["Going Balls accessibility", "accessible browser games", "web game accessibility"],
    schemaType: "WebPage",
    updated,
    intro: `${gameName} is designed to be readable, navigable, and usable across modern devices.`,
    sections: [
      {
        heading: "Our commitment",
        body: "We aim to keep pages clear, text readable, controls understandable, and navigation available without unnecessary friction.",
      },
      {
        heading: "Game frame limits",
        body: "The playable game itself is provided by Playgama, so some controls, captions, or embedded-game behavior may be controlled by the game publisher rather than this site.",
      },
      {
        heading: "Feedback",
        body: `If you find an accessibility issue, contact us at ${contact} with the page URL, device, browser, and a short description of the problem.`,
      },
    ],
  },
  blog: {
    title: `${gameName} Blog`,
    seoTitle: `${gameName} Blog - Rolling Ball Guides and Related Games`,
    description: `Read Going Balls control tips, Playgama related-game notes, and family-friendly browser game guidance.`,
    keywords: ["Going Balls blog", "rolling ball game guide", "Playgama games"],
    schemaType: "Blog",
    intro: "Guides and notes for rolling-ball arcade players.",
    sections: [
      {
        heading: "What we publish",
        body: "The blog focuses on practical control advice, related Playgama picks, short strategy notes, and safe browser play guidance for families.",
      },
    ],
  },
  contact: {
    title: "Contact",
    seoTitle: `Contact ${gameName}`,
    description: `Contact the ${gameName} team for feedback, game suggestions, accessibility reports, and site questions.`,
    keywords: ["contact Going Balls", "Going Balls support", "browser game feedback"],
    schemaType: "ContactPage",
    intro: "Send feedback, corrections, or support notes.",
    sections: [
      {
        heading: "Email",
        body: `You can reach us at ${contact}. Include the page URL, your device, browser, and what you expected to happen.`,
      },
      {
        heading: "Game source questions",
        body: "If a Playgama game does not load in your country or browser, tell us the exact message you see. Some embedded games can have regional availability limits.",
      },
    ],
  },
  "cookie-policy": {
    title: "Cookie Policy",
    seoTitle: `${gameName} Cookie Policy`,
    description: `Learn how ${gameName} uses essential browser storage, third-party embeds, ads, and analytics-related technologies.`,
    keywords: ["Going Balls cookies", "browser game cookies", "cookie policy"],
    schemaType: "WebPage",
    updated,
    intro: "This policy explains cookies and similar technologies on this site.",
    sections: [
      {
        heading: "Essential technology",
        body: "The site may use basic browser storage required for page delivery, security, preferences, and embedded-game behavior.",
      },
      {
        heading: "Third-party embeds",
        body: "The game frame is loaded from Playgama. Playgama and its partners may use cookies or similar technologies under their own policies.",
      },
      {
        heading: "Advertising and measurement",
        body: "This site may include Google Tag Manager and advertising-related scripts when configured. You can manage cookies through your browser settings.",
      },
    ],
  },
  disclaimer: {
    title: "Disclaimer",
    seoTitle: `${gameName} Disclaimer`,
    description: `Read the disclaimer for ${gameName}, including third-party game embeds, availability, ads, and content accuracy.`,
    keywords: ["Going Balls disclaimer", "third party game embed", "Playgama disclaimer"],
    schemaType: "WebPage",
    updated,
    intro: `${gameName} is provided for general entertainment and informational use.`,
    sections: [
      {
        heading: "Third-party games",
        body: "Playable game content is provided through Playgama. We do not control every asset, update, availability rule, ad, or technical behavior inside the embedded game.",
      },
      {
        heading: "Availability",
        body: "Games can change, move, or become unavailable by region. If the embedded game stops working, we may update the iframe source to another suitable Playgama game.",
      },
      {
        heading: "No warranties",
        body: "The site is offered as is and may not work perfectly on every browser, device, network, or location.",
      },
    ],
  },
  faq: {
    title: "FAQ",
    seoTitle: `${gameName} FAQ - Free Online Rolling Ball Game`,
    description: `Answers to common questions about ${gameName}, Playgama embeds, mobile play, controls, safety, and related games.`,
    keywords: ["Going Balls FAQ", "Going Balls online questions", "Playgama rolling game"],
    schemaType: "FAQPage",
    intro: "Quick answers before you play.",
    sections: [
      {
        heading: "Is Going Balls Online free?",
        body: "Yes. The site is free to open in a modern browser with no account required.",
      },
      {
        heading: "What game source is used?",
        body: `${gameName} uses a Playgama export. During this build, the exact Playgama Going Balls export was country restricted, so ${mainGame.playgamaTitle} is used as the closest unrestricted rolling-ball match.`,
      },
      {
        heading: "Does it work on mobile?",
        body: "The site is responsive, and Playgama games usually support mobile browsers. Exact touch controls depend on the embedded game.",
      },
      {
        heading: "Are the related games real Playgama games?",
        body: "Yes. Every related game card links to a local detail page that loads a Playgama export URL.",
      },
    ],
  },
  "how-to-play": {
    title: "How to Play",
    seoTitle: `How to Play ${gameName} - Controls and Tips`,
    description: `Learn how to play ${gameName}, steer the ball, manage speed, avoid obstacles, and use safer lines on narrow tracks.`,
    keywords: ["how to play Going Balls", "Going Balls controls", "rolling ball tips"],
    schemaType: "HowTo",
    intro: "The goal is simple: keep the ball on the course and reach the next safe section.",
    sections: [
      {
        heading: "Start the game",
        body: "Open the Play page, let the Playgama frame load, and use fullscreen if you want a larger view.",
      },
      {
        heading: "Steer with small corrections",
        body: "Use short steering inputs instead of long holds. Small corrections are easier to recover from on narrow track sections.",
      },
      {
        heading: "Manage speed",
        body: "Accelerate on straight sections, then slow before corners, ramps, rails, and unknown gaps.",
      },
      {
        heading: "Read ahead",
        body: "Watch the next platform, not only the ball. Seeing the route early gives you time to choose a safe line.",
      },
    ],
  },
  parents: {
    title: "Parents Guide",
    seoTitle: `${gameName} Parents Guide - Safe Browser Play`,
    description: `A parent-focused overview of ${gameName}, including gameplay, ads, supervision, session length, and safe browser habits.`,
    keywords: ["Going Balls parents", "safe online games", "rolling ball game kids"],
    schemaType: "Article",
    intro: `${gameName} can be a simple, family-friendly arcade break when played with sensible browser rules.`,
    sections: [
      {
        heading: "What children do in the game",
        body: "Players steer a ball through obstacle courses, avoid falling, and retry after mistakes. The core action is timing and hand-eye coordination.",
      },
      {
        heading: "What parents should supervise",
        body: "Because the game is embedded from Playgama, parents should supervise third-party ads, links, and any prompts that appear around or inside the game frame.",
      },
      {
        heading: "Session length",
        body: "Short sessions work best. Ten to twenty minutes is usually enough for practice without turning repeated failures into frustration.",
      },
    ],
  },
  strategy: {
    title: "Strategy Guide",
    seoTitle: `${gameName} Strategy Guide - Better Lines and Cleaner Runs`,
    description: `Improve your ${gameName} runs with practical strategy for steering, camera reading, risky coins, ramps, and recovery.`,
    keywords: ["Going Balls strategy", "rolling ball game strategy", "ball obstacle course tips"],
    schemaType: "Article",
    intro: "Better runs come from calm positioning, not constant overcorrection.",
    sections: [
      {
        heading: "Choose the center line",
        body: "The middle of the track gives the most recovery room. Move toward bonuses only when the next obstacle is already under control.",
      },
      {
        heading: "Treat coins as optional",
        body: "Coins and rewards are useful, but finishing the section matters more. Skip risky pickups until you know the course.",
      },
      {
        heading: "Reset after a mistake",
        body: "If the ball starts drifting, stabilize first. Chasing speed immediately after a bad angle usually creates a second mistake.",
      },
    ],
  },
  "difficulty-guide": {
    title: "Difficulty Guide",
    seoTitle: `${gameName} Difficulty Guide - Tracks, Timing, and Obstacles`,
    description: `Understand what makes Going Balls style levels harder, from narrow tracks and ramps to speed, camera angle, and obstacle timing.`,
    keywords: ["Going Balls difficulty", "rolling ball levels", "ball obstacle game difficulty"],
    schemaType: "Article",
    intro: "Difficulty comes from the track shape, available recovery space, and how early the player can see the next hazard.",
    sections: [
      {
        heading: "Easy sections",
        body: "Wide roads and long straight paths let players practice steering without constant edge pressure.",
      },
      {
        heading: "Medium sections",
        body: "Curves, ramps, and small gaps require earlier braking and cleaner line selection.",
      },
      {
        heading: "Hard sections",
        body: "Thin bridges, moving barriers, and chained obstacles leave little time to recover after a mistake.",
      },
    ],
  },
  "game-mechanics": {
    title: "Game Mechanics",
    seoTitle: `${gameName} Mechanics - Rolling Physics and Track Control`,
    description: `Learn the core mechanics behind ${gameName} style browser play: momentum, steering, collision, ramps, rewards, and restarts.`,
    keywords: ["Going Balls mechanics", "rolling ball physics", "ball game controls"],
    schemaType: "Article",
    intro: "Rolling-ball games are built around momentum, track reading, and recovery.",
    sections: [
      {
        heading: "Momentum",
        body: "The ball continues carrying speed after each input, so the safest move is often an early gentle correction rather than a late sharp turn.",
      },
      {
        heading: "Track edges",
        body: "Edges create pressure because they reduce recovery space. Staying centered gives you more time to react.",
      },
      {
        heading: "Restarts",
        body: "Quick restarts make the game easy to practice. Each failed run should teach one obstacle timing or safer line.",
      },
    ],
  },
  "privacy-policy": {
    title: "Privacy Policy",
    seoTitle: `${gameName} Privacy Policy`,
    description: `Read how ${gameName} handles privacy, browser data, third-party game embeds, contact messages, and advertising technologies.`,
    keywords: ["Going Balls privacy", "browser game privacy policy", "Playgama embed privacy"],
    schemaType: "PrivacyPolicy",
    updated,
    intro: "We aim to collect as little direct personal information as possible.",
    sections: [
      {
        heading: "Information you provide",
        body: `If you contact us at ${contact}, we receive the information you choose to send, such as your email address, message, device, browser, and page URL.`,
      },
      {
        heading: "Third-party services",
        body: "The Playgama iframe, Google Tag Manager, ads, hosting providers, and browser tools may process technical data under their own policies.",
      },
      {
        heading: "Children",
        body: "The site is intended for general audiences. We do not knowingly request personal information from children.",
      },
      {
        heading: "Your choices",
        body: "You can control cookies through browser settings and contact us to ask about messages you have sent.",
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    seoTitle: `${gameName} Terms of Service`,
    description: `Read the terms for using ${gameName}, including acceptable use, third-party games, intellectual property, and limitations.`,
    keywords: ["Going Balls terms", "browser game terms", "online game usage"],
    schemaType: "TermsOfService",
    updated,
    intro: `By using ${gameName}, you agree to these terms.`,
    sections: [
      {
        heading: "Use of the site",
        body: "You may use the site for personal entertainment and informational purposes. Do not misuse, attack, scrape aggressively, or interfere with the site.",
      },
      {
        heading: "Third-party content",
        body: "Playable game content is provided by Playgama and may be subject to Playgama's own terms, availability rules, and content policies.",
      },
      {
        heading: "Intellectual property",
        body: "Site text, layout, and original assets belong to this site or its licensors. Game trademarks and third-party assets belong to their respective owners.",
      },
      {
        heading: "Limitation of liability",
        body: "The site is provided as is. We are not liable for indirect losses, interrupted access, third-party content, or device-specific compatibility issues.",
      },
    ],
  },
} satisfies Record<string, ContentPage>;

export type PageKey = keyof typeof pageContent;
