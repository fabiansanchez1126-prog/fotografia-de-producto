
import { GoogleGenAI, Type } from "@google/genai";
import { AiAdvice } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    // Fix: Use process.env.API_KEY directly for initialization as per guidelines.
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
  }

  async analyzeProductPhoto(imageDataBase64: string): Promise<AiAdvice> {
    // Fix: Use ai.models.generateContent to query GenAI with the recommended gemini-3-flash-preview model.
    const response = await this.ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          parts: [
            { text: "Eres un experto en fotografía de producto. Analiza esta imagen capturada con una Nikon D3200 y sugiere mejoras de iluminación, composición y ajustes de cámara (ISO, Apertura, Velocidad) para maximizar la calidad del producto. Responde en JSON." },
            { inlineData: { mimeType: "image/jpeg", data: imageDataBase64 } }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            lighting: { type: Type.STRING, description: "Consejos sobre la luz" },
            composition: { type: Type.STRING, description: "Consejos sobre encuadre y posición" },
            settings: { type: Type.STRING, description: "Ajustes de cámara recomendados" }
          },
          required: ["lighting", "composition", "settings"]
        }
      }
    });

    try {
      // Fix: Access generated text directly from the .text property of GenerateContentResponse.
      const text = response.text || '{}';
      return JSON.parse(text) as AiAdvice;
    } catch (e) {
      return {
        lighting: "No se pudo analizar la iluminación.",
        composition: "No se pudo analizar la composición.",
        settings: "No se pudieron sugerir ajustes."
      };
    }
  }
}

export const geminiService = new GeminiService();
