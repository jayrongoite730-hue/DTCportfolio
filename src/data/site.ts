// Central place for site-wide copy and contact info.
// Swap anything here without touching component code.

export const site = {
  name: "Jay",
  title: "Video Editor for D2C Performance Ads",
  description:
    "Jay edits high-converting video ads for DTC brands — direct-response cuts, AI UGC, and AI-generated ads built to sell, not just look good.",
  url: "https://jaydtcportfolio.online",

  hero: {
    eyebrow: "Video editor — D2C, AI UGC, AI ads",
    headline: "Pretty edits don't sell. Conversions do.",
    subhead:
      "Direct-response editing for DTC brands — hooks, AI UGC, and AI-generated creative built to convert, not impress.",
    primaryCta: {
      label: "Book a discovery call",
      href: "https://calendly.com/jayrongoite730/discovery-call",
    },
    secondaryCta: { label: "See the work", href: "#work" },
  },

  about: {
    // Polished from the user's rough draft. Flagged for sign-off in the decision log.
    bio: [
      "I'm Jay — a video editor who builds ads to sell, not to look good in a reel.",
      "Every cut starts with the hook, moves through the problem your buyer already feels, leans on the psychology that gets them to act, and lands on a CTA that's impossible to miss.",
      "If the ad doesn't make you money, it didn't do its job — and neither did I. That's the whole model: your growth is my growth.",
    ],
    positioning:
      "Two years in, one focus: direct-response video editing for D2C brands — performance ads, AI UGC, and AI-generated creative.",
  },

  // Optional. Leave the array empty to omit the strip entirely.
  socialProof: {
    stats: [] as { value: string; label: string }[],
    clients: [] as string[],
  },

  howIWork: {
    enabled: true,
    steps: [
      {
        number: "01",
        title: "Brief",
        description:
          "You send the raw footage, product, or offer — plus who it's for and what it needs to do. I ask what's missing before I touch a timeline.",
      },
      {
        number: "02",
        title: "Cut",
        description:
          "I build for the hook first, then the problem, the psychology, and the CTA. You get a draft built to be judged on performance, not vibes.",
      },
      {
        number: "03",
        title: "Iterate",
        description:
          "Revisions are fast and specific. If the ad's live and the data says something's off, we cut a version that fixes it — not a full restart.",
      },
    ],
  },

  availability: "" as string, // e.g. "Booking 2 new clients for September" — leave blank to hide

  contact: {
    email: "Jayrongoite730@gmail.com",
    calendly: "https://calendly.com/jayrongoite730/discovery-call",
    whatsapp: "+63 922 523 7474",
    socials: [] as { label: string; href: string }[],
  },
} as const;
