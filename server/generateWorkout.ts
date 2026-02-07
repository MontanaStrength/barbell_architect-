import { GoogleGenAI } from '@google/genai';

const GEMINI_API_KEY = typeof process !== 'undefined' && process.env
  ? process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY || ''
  : '';

export const generateWorkoutFromServer = async (prompt: string): Promise<string> => {
  // Try Vercel serverless first, fall back to direct API
  try {
    const resp = await fetch('/api/generate-workout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt }),
    });
    if (resp.ok) {
      const data = await resp.json();
      return data.text || '';
    }
  } catch {
    // API route not available — use direct Gemini call
  }

  if (!GEMINI_API_KEY) throw new Error('No Gemini API key');
  const genAI = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
  const response = await genAI.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
  });
  return response.text || '';
};
