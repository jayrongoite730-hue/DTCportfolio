export type ToolCategory = "Edit" | "AI Voice" | "AI Video" | "AI Image";

export type Tool = {
  name: string;
  category: ToolCategory;
};

// Text-based icons/colors, not licensed brand logos — no logo assets were
// supplied, and using third-party marks without rights is a trademark risk.
export const categoryStyles: Record<ToolCategory, { color: string; bg: string }> = {
  Edit: { color: "#8ba3ff", bg: "rgba(139,163,255,0.12)" },
  "AI Voice": { color: "#c98bff", bg: "rgba(201,139,255,0.12)" },
  "AI Video": { color: "#4fd6c4", bg: "rgba(79,214,196,0.12)" },
  "AI Image": { color: "#ffb24f", bg: "rgba(255,178,79,0.12)" },
};

export const tools: Tool[] = [
  { name: "Adobe Premiere Pro", category: "Edit" },
  { name: "After Effects", category: "Edit" },
  { name: "CapCut Pro", category: "Edit" },
  { name: "HeyGen", category: "AI Voice" },
  { name: "ElevenLabs", category: "AI Voice" },
  { name: "Higgsfield", category: "AI Video" },
  { name: "Seedance", category: "AI Video" },
  { name: "Kling", category: "AI Video" },
  { name: "Veo3", category: "AI Video" },
  { name: "Midjourney", category: "AI Image" },
  { name: "Flux / Pixart", category: "AI Image" },
  { name: "Nano Banana", category: "AI Image" },
  { name: "Gemini", category: "AI Image" },
  { name: "ChatGPT Image", category: "AI Image" },
];
