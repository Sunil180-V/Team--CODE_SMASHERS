
import { GoogleGenAI, Type, Modality } from "@google/genai";

// Always create a new GoogleGenAI instance right before making an API call
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateCampusText = async (prompt: string, systemInstruction: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      systemInstruction,
      temperature: 0.7,
    }
  });
  return response.text;
};

export const generateCampusImage = async (prompt: string, aspectRatio: "1:1" | "16:9" | "9:16" = "1:1") => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: { parts: [{ text: prompt }] },
    config: {
      imageConfig: { aspectRatio }
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  throw new Error("No image generated");
};

export const generateCampusVideo = async (prompt: string, onProgress?: (msg: string) => void) => {
  const ai = getAI();
  onProgress?.("Initiating Veo engine...");
  
  let operation = await ai.models.generateVideos({
    model: 'veo-3.1-fast-generate-preview',
    prompt: prompt,
    config: {
      numberOfVideos: 1,
      resolution: '720p',
      aspectRatio: '16:9'
    }
  });

  const progressSteps = [
    "Analyzing prompt semantics...",
    "Generating initial keyframes...",
    "Interpolating motion vectors...",
    "Synthesizing textures...",
    "Finalizing render pass..."
  ];
  let step = 0;

  while (!operation.done) {
    onProgress?.(progressSteps[step % progressSteps.length]);
    step++;
    await new Promise(resolve => setTimeout(resolve, 10000));
    operation = await ai.operations.getVideosOperation({ operation: operation });
  }

  onProgress?.("Encoding video stream...");
  const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
  const res = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
  const blob = await res.blob();
  return URL.createObjectURL(blob);
};

export const generateCampusSpeech = async (text: string, voiceName: string = 'Kore') => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: [{ parts: [{ text }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName },
        },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!base64Audio) throw new Error("Audio generation failed");
  
  // The audio bytes returned by the API is raw PCM data. 
  // For this web app, we convert it to a playable Blob for simplicity.
  return base64Audio;
};

export const generateAppSkeleton = async (description: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview', // Using Pro for better code generation
    contents: `Create a functional mini-utility app for university students that does: ${description}. 
    Provide:
    1. appName: A catchy name.
    2. fields: An array of input fields needed (label, type, placeholder).
    3. logicDescription: Instructions for an AI to process these specific inputs.
    4. codeSnippet: A complete, standalone React (TypeScript) component using Tailwind CSS. 
       The component should be beautiful, interactive, and include its own state management. 
       Do not include imports like 'react' or 'lucide-react' as they are handled by the environment, 
       but assume they are available in the scope if needed (standard hooks like useState).`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          appName: { type: Type.STRING },
          fields: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                label: { type: Type.STRING },
                type: { type: Type.STRING, description: 'One of: text, number, date' },
                placeholder: { type: Type.STRING }
              }
            }
          },
          logicDescription: { type: Type.STRING },
          codeSnippet: { type: Type.STRING }
        },
        required: ["appName", "fields", "logicDescription", "codeSnippet"]
      }
    }
  });
  return JSON.parse(response.text || '{}');
};

export const processAppLogic = async (appName: string, logic: string, inputs: Record<string, string>) => {
  const ai = getAI();
  const prompt = `App: ${appName}\nLogic: ${logic}\nInputs: ${JSON.stringify(inputs)}\n\nProcess and return a clear result.`;
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      temperature: 0.2,
      systemInstruction: "You are a campus utility execution engine."
    }
  });
  return response.text;
};
