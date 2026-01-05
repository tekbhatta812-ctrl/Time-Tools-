
import { GoogleGenAI, Type } from "@google/genai";

// Always initialize the client using the API_KEY environment variable directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getRunPlan = async (fitnessLevel: string, goals: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate a 7-day running schedule for a ${fitnessLevel} runner aiming to ${goals}. Include specific workout types (Easy, Intervals, Long Run, Rest).`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            day: { type: Type.STRING },
            activity: { type: Type.STRING },
            duration: { type: Type.STRING },
            intensity: { type: Type.STRING }
          },
          required: ["day", "activity", "duration", "intensity"]
        }
      }
    }
  });
  return JSON.parse(response.text);
};

export const getSleepOptimization = async (currentSleep: string, feelings: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `The user currently sleeps ${currentSleep} and feels ${feelings}. Provide 3 bulleted tips for optimizing their sleep for better athletic recovery.`,
    config: {
      systemInstruction: "You are an expert sports physiologist and sleep coach."
    }
  });
  return response.text;
};

export const getDailySchedule = async (tasks: string[]) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Tasks: ${tasks.join(', ')}. Create an optimized daily schedule with time blocks.`,
  });
  return response.text;
};
