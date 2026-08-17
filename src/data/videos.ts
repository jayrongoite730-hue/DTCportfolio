export type AdTag = "D2C" | "AI UGC" | "AI Ad";

export type VideoSample = {
  id: string;
  youtubeId: string;
  orientation: "vertical" | "horizontal";
  client: string;
  tag: AdTag | "TBD";
  description: string;
  metric?: string;
};

// ASSUMPTION TO VERIFY: these 5 entries were originally sent as plain
// YouTube links (no context). Later, 5 Drive files with real context arrived
// in this same order: 3.mp4 (sample-1) -> INT1.mp4 (sample-2) ->
// UGC ADS TASK.mp4 (sample-3) -> Video 2.mp4 (sample-4) -> Video 3.mp4
// (sample-5). The YouTube IDs below were never confirmed to be the same
// footage as those Drive files — if the order or the videos themselves
// don't match, fix the `youtubeId` / order here, or send YouTube links for
// the actual Drive files. See DECISIONS.md.
//
// `client` holds an invented working title, not a real brand name — none
// was given (these read as concept/spec pieces). `tag` is a best guess
// where the source description didn't say "AI" or "UGC" outright.
export const videos: VideoSample[] = [
  {
    id: "sample-1",
    youtubeId: "pCwRUumByYU",
    orientation: "horizontal",
    client: "Saffron Focus Gummies",
    tag: "D2C",
    description:
      "This one's for parents of kids with ADHD, and it leads with the outcome they actually want: fewer meltdowns, more focus. The gummy uses saffron to support dopamine, so the ad skips the science lecture and goes straight for the relief a tired parent is scrolling for.",
  },
  {
    id: "sample-2",
    youtubeId: "r5VUm85K6B8",
    orientation: "vertical",
    client: "The Glow Authority",
    tag: "D2C",
    description:
      "Aimed at beauty enthusiasts who've heard every claim before, this ad isn't trying to close a sale in one shot — it's building trust first. The cut leads with expertise, showing the brand actually knows the category, so the audience is warmed up before any pitch shows up.",
  },
  {
    id: "sample-3",
    youtubeId: "kFjbix5gzsg",
    orientation: "vertical",
    client: "Balance Probiotic Gummies",
    tag: "AI UGC",
    description:
      "Most brands dance around this topic — this ad just says it. It's a probiotic gummy for women dealing with odor and vaginal-health concerns, and the cut names the problem plainly instead of hiding behind euphemisms, because that directness is what actually gets someone to stop and pay attention.",
  },
  {
    id: "sample-4",
    youtubeId: "2tOJh1oSNzU",
    orientation: "vertical",
    client: "FlexEase Cartilage Support",
    tag: "AI Ad",
    description:
      "Built for people in their 40s and 50s dealing with knee pain, this ad uses AI-generated video to show the problem and the relief without a real shoot. It stays locked on one promise — support your cartilage, move without the ache — instead of burying it in supplement-label jargon.",
  },
  {
    id: "sample-5",
    youtubeId: "6QqXdjzyaiI",
    orientation: "vertical",
    client: "SootheBalm Foot Relief",
    tag: "D2C",
    description:
      "This one's for anyone whose feet are swollen and aching by the end of the day. The ad shows the exact discomfort people already recognize in themselves, then positions the balm as the simple, natural fix — no routine to learn, just relief.",
  },
];

export const adTags: AdTag[] = ["D2C", "AI UGC", "AI Ad"];
