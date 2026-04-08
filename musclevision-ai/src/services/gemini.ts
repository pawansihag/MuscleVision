import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface MuscleAnalysis {
  muscleMassScore: number;
  definition: string;
  symmetry: string;
  estimatedBodyFat: string;
  feedback: string;
  recommendations: string[];
}

export async function analyzeMuscleMass(base64Image: string): Promise<MuscleAnalysis> {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    Analyze this image for muscle mass and physical condition. 
    Act as a professional fitness coach and body composition expert.
    
    Provide a detailed analysis in JSON format with the following fields:
    - muscleMassScore: A score from 0 to 100 based on overall muscle volume and development.
    - definition: Description of muscle separation and visibility.
    - symmetry: Analysis of left/right balance and muscle proportion.
    - estimatedBodyFat: A rough percentage range (e.g., "10-12%").
    - feedback: A professional summary of the physique.
    - recommendations: A list of 3-4 specific training or nutritional tips to improve.
    
    Return ONLY the JSON.
  `;

  const imagePart = {
    inlineData: {
      mimeType: "image/jpeg",
      data: base64Image.split(',')[1] || base64Image,
    },
  };

  const response = await ai.models.generateContent({
    model,
    contents: { parts: [imagePart, { text: prompt }] },
    config: {
      responseMimeType: "application/json",
    }
  });

  try {
    return JSON.parse(response.text || "{}") as MuscleAnalysis;
  } catch (e) {
    console.error("Failed to parse AI response:", e);
    throw new Error("Failed to analyze image. Please try again.");
  }
}
