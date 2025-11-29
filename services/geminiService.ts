import { GoogleGenAI } from "@google/genai";
import { Product } from '../types';

// Initialize client directly as per guidelines
// Assuming process.env.API_KEY is available and valid
const client = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateStylingAdvice = async (
  query: string,
  products: Product[]
): Promise<string> => {
  // Create a simplified product catalog string for the AI context
  const catalogContext = products.slice(0, 10).map(p => 
    `- ${p.name} ($${p.price}): ${p.category}, ${p.description.substring(0, 50)}...`
  ).join('\n');

  const systemInstruction = `You are LuxeThread's elite AI Fashion Stylist. 
  Your goal is to help users find the perfect outfit from our catalog.
  Be helpful, trendy, and concise. 
  
  Here is a sample of our current available products:
  ${catalogContext}
  
  If the user asks about something not in the list, suggest general fashion advice but try to pivot back to what we might have (e.g., "We have some great denim options...").
  Do not use markdown formatting heavily, keep it conversational.`;

  try {
    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: query,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "I couldn't generate a response. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble thinking of a style right now. Try asking again in a moment.";
  }
};