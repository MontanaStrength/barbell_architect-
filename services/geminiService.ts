import { GoogleGenAI } from '@google/genai';
import { GEMINI_API_KEY } from '../constants';

let genAI: GoogleGenAI | null = null;

const getClient = (): GoogleGenAI => {
  if (!genAI) {
    genAI = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
  }
  return genAI;
};

export const generateWithGemini = async (prompt: string): Promise<string> => {
  const client = getClient();
  const response = await client.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
  });
  return response.text || '';
};
