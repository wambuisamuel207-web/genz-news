
import { GoogleGenAI, GenerateContentResponse, Type, Modality } from "@google/genai";

const getGenAI = () => {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set");
    }
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
}

export const generateNews = async (topic: string): Promise<GenerateContentResponse> => {
    const ai = getGenAI();
    return await ai.models.generateContent({
        model: "gemini-2.5-flash",
        // FIX: Update prompt to request JSON structure in the text response, because responseSchema cannot be used with googleSearch.
        contents: `Generate 5 recent top news headlines for the '${topic}' category. For each headline, provide a short summary. Format the response as a valid JSON object with a single key "articles" which is an array of objects, each with "title" and "summary" string properties.`,
        config: {
            // FIX: Removed responseMimeType and responseSchema as they are not allowed with the googleSearch tool.
            tools: [{ googleSearch: {} }],
        }
    });
};

export const analyzeImage = async (base64Image: string, mimeType: string, prompt: string): Promise<GenerateContentResponse> => {
    const ai = getGenAI();
    return await ai.models.generateContent({
        model: "gemini-3-pro-preview",
        contents: {
            parts: [
                { inlineData: { data: base64Image, mimeType } },
                { text: prompt }
            ]
        },
    });
};

export const generateVideo = async (prompt: string, aspectRatio: '16:9' | '9:16') => {
    const ai = getGenAI();
    return await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt,
        config: {
            numberOfVideos: 1,
            resolution: '720p',
            aspectRatio: aspectRatio
        }
    });
};

export const checkVideoOperation = async (operation: any) => {
    const ai = getGenAI();
    return await ai.operations.getVideosOperation({ operation });
}

export const transcribeAudio = async (audioData: string, mimeType: string): Promise<GenerateContentResponse> => {
    const ai = getGenAI();
    const model = 'gemini-2.5-flash';
    return await ai.models.generateContent({
        model,
        contents: {
            parts: [{
                inlineData: {
                    data: audioData,
                    mimeType: mimeType,
                },
            }, {
                text: "Transcribe this audio.",
            }],
        },
    });
};

export const generateSpeech = async (text: string): Promise<GenerateContentResponse> => {
    const ai = getGenAI();
    return await ai.models.generateContent({
        model: 'gemini-2.5-flash-preview-tts',
        contents: [{ parts: [{ text }] }],
        config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: {
                voiceConfig: {
                    prebuiltVoiceConfig: { voiceName: 'Kore' },
                },
            },
        },
    });
};

export const getDeepAnalysis = async (topic: string): Promise<GenerateContentResponse> => {
    const ai = getGenAI();
    return await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `Provide a deep and comprehensive analysis of the following topic: ${topic}. Consider multiple perspectives, historical context, and future implications.`,
        config: {
            thinkingConfig: { thinkingBudget: 32768 }
        }
    });
};
