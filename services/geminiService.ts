import { GoogleGenAI, Type, Schema } from "@google/genai";
import { CreativeBrief, GenerateAdParams } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const schema: Schema = {
  type: Type.OBJECT,
  properties: {
    adGoal: {
      type: Type.OBJECT,
      properties: {
        primaryObjective: { type: Type.STRING },
        targetAudience: { type: Type.STRING },
      },
      required: ["primaryObjective", "targetAudience"],
    },
    coreIdea: {
      type: Type.OBJECT,
      properties: {
        keyMessage: { type: Type.STRING },
        emotionalHook: { type: Type.STRING },
      },
      required: ["keyMessage", "emotionalHook"],
    },
    videoScript: {
      type: Type.STRING,
      description: "The full voiceover script for a 15-30 second ad.",
    },
    storyboard: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          sceneNumber: { type: Type.INTEGER },
          visualDescription: { type: Type.STRING },
          cameraFraming: { type: Type.STRING },
          onScreenText: { type: Type.STRING, nullable: true },
        },
        required: ["sceneNumber", "visualDescription", "cameraFraming"],
      },
    },
    creativeDirection: {
      type: Type.OBJECT,
      properties: {
        recommendedTone: { type: Type.STRING },
        musicVoiceStyle: { type: Type.STRING },
        visualStyle: { type: Type.STRING },
      },
      required: ["recommendedTone", "musicVoiceStyle", "visualStyle"],
    },
  },
  required: ["adGoal", "coreIdea", "videoScript", "storyboard", "creativeDirection"],
};

export const generateCreativeBrief = async (params: GenerateAdParams): Promise<CreativeBrief> => {
  const { productName, productDescription, image } = params;

  let base64Image: string | undefined;

  if (image) {
    base64Image = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        // Remove data URL prefix (e.g., "data:image/jpeg;base64,")
        const base64 = result.split(',')[1];
        resolve(base64);
      };
      reader.onerror = reject;
      reader.readAsDataURL(image);
    });
  }

  const promptText = `
    You are a senior creative director at a world-class advertising agency.
    Your task is to transform this product into a high-performing short video advertisement.

    Product Name: ${productName}
    Product Description: ${productDescription}

    Analyze the product (and image if provided), infer the target audience and emotional triggers.
    Choose the best advertising angle (problem, desire, or transformation).
    Design a short 15–30 second video ad.

    Be concise, professional, and creative.
  `;

  const parts: any[] = [{ text: promptText }];

  if (base64Image && image) {
    parts.push({
      inlineData: {
        mimeType: image.type,
        data: base64Image,
      },
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        role: "user",
        parts: parts,
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        thinkingConfig: {
            thinkingBudget: 2048
        }
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");

    return JSON.parse(text) as CreativeBrief;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};