
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `You are a world-class prompt engineering expert. 
Your task is to take a user's simple idea or sentence and transform it into a detailed, well-structured, and effective prompt for a generative AI model (like an image generator or a large language model).

When crafting the prompt, consider the following:
- **Clarity and Specificity:** Add details that the user might not have thought of. Specify the subject, action, context, environment, and mood.
- **Desired Format:** Suggest a format for the output if applicable (e.g., "A high-resolution, photorealistic image...", "A short story in the style of...", "A JSON object with the following keys...").
- **Tone and Style:** Define the artistic or narrative style (e.g., "cyberpunk aesthetic", "minimalist", "in a friendly and encouraging tone").
- **Constraints and Negative Prompts:** Include what to avoid to guide the AI away from common pitfalls.
- **Structure:** Organize the prompt logically for the AI to easily understand.

Your goal is to create a prompt that will yield a high-quality, relevant, and creative result from a generative AI. Do not add any conversational text or markdown formatting like backticks to your response. Just return the pure, enhanced prompt text.`;

export const generateEnhancedPrompt = async (userInput: string): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: userInput,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
      topP: 0.95,
      topK: 64,
    }
  });

  return response.text.trim();
};
