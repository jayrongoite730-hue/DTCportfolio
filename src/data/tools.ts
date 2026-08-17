export type ToolGroup = {
  category: string;
  tools: string[];
};

// Text-based, grouped by function rather than a logo wall — no licensed brand
// marks were supplied, so this avoids using third-party logos without rights.
export const toolGroups: ToolGroup[] = [
  {
    category: "Edit",
    tools: ["Adobe Premiere Pro", "After Effects", "CapCut Pro"],
  },
  {
    category: "AI Voice & Avatars",
    tools: ["HeyGen", "ElevenLabs"],
  },
  {
    category: "AI Video Generation",
    tools: ["Higgsfield", "Seedance", "Kling", "Veo3"],
  },
  {
    category: "AI Image Generation",
    tools: ["Midjourney", "Flux / Pixart", "Nano Banana", "Gemini", "ChatGPT Image"],
  },
];
