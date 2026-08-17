export type ExperienceItem = {
  period: string;
  role: string;
  description: string;
};

// TODO: this is a placeholder built from the one confirmed fact ("editing for
// almost 2 years"). Replace with the real timeline — freelance start date,
// any studio/agency stints, notable turning points. See README for where
// this lives.
export const experience: ExperienceItem[] = [
  {
    period: "2024 — Present",
    role: "Freelance Video Editor — D2C & AI Ad Creative",
    description:
      "Editing direct-response ads for DTC brands: performance cuts, AI UGC, and fully AI-generated ads, built around hooks, buyer psychology, and clear CTAs.",
  },
];
