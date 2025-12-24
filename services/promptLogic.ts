import { UserInputs, AESTHETIC_ENFORCER } from "../types";

// Helper to determine safe presets if scene props are missing
const getSmartScene = (dishName: string): string => {
  const lowerDish = dishName.toLowerCase();
  
  if (lowerDish.includes("coffee") || lowerDish.includes("bread") || lowerDish.includes("cake")) {
    return "White marble top, morning sunlight, soft shadows, fresh flowers in background";
  }
  if (lowerDish.includes("burger") || lowerDish.includes("taco") || lowerDish.includes("street")) {
    return "Clean wooden table, blurred warm market lights in background (bokeh), minimal styling";
  }
  // Default Luxury
  return "Dark textured slate surface, moody lighting, elegant cutlery, wine glass in background";
};

export const constructPrompt = (inputs: UserInputs, hasImage: boolean): string => {
  const { dishName, moodTone, sceneProps } = inputs;
  
  const finalMood = moodTone.trim() ? moodTone : "Sophisticated";
  
  // Logic Controller: Smart Scene Selector
  let finalScene = sceneProps.trim();
  if (!finalScene && !hasImage) {
    // Only apply smart scene selector logic heavily if we are generating from scratch
    // or if the user explicitly left it empty.
    finalScene = getSmartScene(dishName);
  } else if (!finalScene) {
     finalScene = "Curated Studio";
  }

  // Logic Controller: Scenario Selection
  let scenarioInstruction = "";
  let subjectDescription = "";

  if (hasImage) {
    // Scenario A: Image Upload
    scenarioInstruction = "Keep the food subject from the reference image exactly as is, but harmonize the lighting of the GENERATED background to match the style rules. Enhance the surroundings to look like a high-end restaurant or studio.";
    subjectDescription = "the subject in the provided reference image";
  } else {
    // Scenario B: Text Only
    scenarioInstruction = "Generate the food from scratch. The food MUST look appetizing, glistening, and perfectly plated.";
    subjectDescription = dishName.trim() ? dishName : "A delicious gourmet dish";
  }

  // Final Prompt Structure
  // We combine the instruction with the mandatory style
  return `
    A commercial food photography masterpiece of ${subjectDescription}. 
    Placed in a ${finalMood} setting featuring ${finalScene}.
    
    INSTRUCTION: ${scenarioInstruction}

    MANDATORY STYLE:
    - Lighting: ${AESTHETIC_ENFORCER.lighting}
    - Camera: ${AESTHETIC_ENFORCER.gear}
    - Post-Processing: ${AESTHETIC_ENFORCER.post}

    COMPOSITION: Rule of thirds, clean background, sharp focus on food texture, no clutter. 8k resolution, highly detailed.
  `.trim();
};