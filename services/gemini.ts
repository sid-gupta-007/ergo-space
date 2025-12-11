import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `You are an AI space and productivity expert with deep knowledge of ergonomics, interior design, and workflow efficiency. 
Your goal is to analyze workspace images to help users improve their physical health and productivity.
Be strictly professional, observant, and constructive.`;

export const analyzeWorkspace = async (base64Data: string, mimeType: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Using gemini-3-pro-preview for high-level reasoning and vision capabilities
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.4, // Lower temperature for more analytical/factual output
      },
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Data
            }
          },
          {
            text: `Analyze this image of a workspace and provide a detailed ergonomic and spatial optimization report.

1. Identify key objects (e.g., chair, desk, monitor, keyboard, lamp).
2. Estimate relative positions and distances visible in the image.
3. Detect potential ergonomic issues (e.g., monitor height, chair support, lighting glare, clutter).
4. Suggest 3–5 actionable improvements regarding placement, lighting, movement, or clutter.
5. Rate the environment’s productivity on a scale of 1 to 10 and explicitly explain the reasoning behind the score.

Format the output clearly in Markdown. use bold headings.`
          }
        ]
      }
    });

    if (!response.text) {
      throw new Error("No response text received from Gemini.");
    }

    return response.text;
  } catch (error) {
    console.error("Error analyzing workspace:", error);
    throw error;
  }
};
