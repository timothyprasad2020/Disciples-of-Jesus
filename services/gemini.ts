
import { GoogleGenAI, Type } from "@google/genai";
import { Devotional } from "../types.ts";

const getApiKey = () => {
  return (process.env && process.env.API_KEY) || "";
};

export const getDailyDevotional = async (mood: string = "peaceful"): Promise<Devotional> => {
  const apiKey = getApiKey();
  if (!apiKey) throw new Error("API_KEY is not configured.");
  
  const ai = new GoogleGenAI({ apiKey });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate a spiritual teaching specifically based on the "Words of Jesus" (Red Letters) from the books of Matthew, Mark, Luke, John, or Revelation, catering to someone feeling ${mood}. 
    
    Requirements:
    1. Select a direct quote spoken by Jesus Christ.
    2. Provide the quote as "verse".
    3. Provide the book, chapter, and verse as "reference".
    4. Provide a "summary" (concise reflection on the depth of His words).
    5. Provide a "commitment" (a practical, transformative action step for a disciple today).
    6. Provide a "prayer" (a prayer of submission and focus).`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          verse: { type: Type.STRING },
          reference: { type: Type.STRING },
          summary: { type: Type.STRING },
          prayer: { type: Type.STRING },
          commitment: { type: Type.STRING },
        },
        required: ["verse", "reference", "summary", "prayer", "commitment"],
      }
    }
  });

  return JSON.parse(response.text);
};

export const searchScripture = async (query: string) => {
  const apiKey = getApiKey();
  if (!apiKey) return { text: "API Key missing.", sources: [] };
  
  const ai = new GoogleGenAI({ apiKey });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Find biblical passages and provide context/exegesis for: "${query}". Format the answer in Markdown.`,
    config: {
      tools: [{ googleSearch: {} }]
    }
  });
  
  return {
    text: response.text,
    sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
  };
};

export const searchGospelMessages = async (query: string) => {
  const apiKey = getApiKey();
  if (!apiKey) return { text: "API Key missing.", sources: [] };
  
  const ai = new GoogleGenAI({ apiKey });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Search the website https://www.disciplesofjesuschrist.in specifically for "Gospel Short Messages and Sermons" related to "${query}". 
    Provide a concise summary of the sermon or message found, including key scripture references used. 
    Format as a structured study guide with:
    - Title of Message
    - Key Scripture
    - Main Points
    - Practical Application
    Return in Markdown format.`,
    config: {
      tools: [{ googleSearch: {} }]
    }
  });
  
  return {
    text: response.text,
    sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
  };
};

export const getMinistryContent = async () => {
  const apiKey = getApiKey();
  if (!apiKey) return { text: "API Key missing.", sources: [] };
  
  const ai = new GoogleGenAI({ apiKey });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Search for the website https://www.disciplesofjesuschrist.in. 
    1. Summarize their mission and vision.
    2. List current activities, programs, or latest news mentioned on their site.
    3. Extract 3 key spiritual resources or prayers they feature.
    Format the response in a structured way for a mobile app.`,
    config: {
      tools: [{ googleSearch: {} }]
    }
  });

  return {
    text: response.text,
    sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
  };
};

export const getHomeBranding = async () => {
  const apiKey = getApiKey();
  if (!apiKey) return { heroText: "Proclaiming the Gospel.", focusAreas: ["Mission", "Prayer"] };
  
  const ai = new GoogleGenAI({ apiKey });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Look at https://www.disciplesofjesuschrist.in and provide a 2-sentence mission statement that can be used as a "Hero" text for the home page of their app, plus 3 short bullet points of their primary focus areas (e.g. Outreach, Prayer, Discipleship). Return as JSON.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          heroText: { type: Type.STRING },
          focusAreas: { 
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["heroText", "focusAreas"]
      },
      tools: [{ googleSearch: {} }]
    }
  });
  return JSON.parse(response.text);
};

export const startSpiritualChat = (systemInstruction: string) => {
  const apiKey = getApiKey();
  const ai = new GoogleGenAI({ apiKey });
  return ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: systemInstruction,
      temperature: 0.7,
    }
  });
};
