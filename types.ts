export interface UserInputs {
  dishName: string;
  moodTone: string;
  sceneProps: string;
}

export interface GenerationResult {
  imageUrl: string | null;
  loading: boolean;
  error: string | null;
  generatedPrompt: string | null;
}

export const DEFAULT_INPUTS: UserInputs = {
  dishName: "",
  moodTone: "",
  sceneProps: ""
};

export const PRESETS = [
  { label: "Gourmet Default", value: "Gourmet" },
  { label: "Morning Light", value: "Morning" },
  { label: "Dark & Moody", value: "Dark Luxury" },
  { label: "Street Vibrant", value: "Urban Street" }
];

// Logic Constants from user prompt
export const AESTHETIC_ENFORCER = {
  lighting: "Professional studio lighting, soft directional light from left, subtle rim light to separate subject from background, warm reflector fill.",
  gear: "Shot on Phase One XF IQ4 150MP, 80mm Schneider Kreuznach lens, f/2.8 aperture for creamy bokeh.",
  post: "Color graded, high contrast, sharp details, vibrant but natural colors, uncompressed RAW quality."
};