
import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisResult } from '../types';
import { Verdict } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export async function analyzeUrl(url: string): Promise<AnalysisResult> {
  const prompt = `
    You are a cybersecurity expert specializing in URL analysis. Your task is to determine if the given URL is malicious.
    Analyze the following URL: ${url}

    Provide a clear verdict: 'SAFE', 'MALICIOUS', or 'SUSPICIOUS'.
    Also, provide a detailed but concise explanation for your verdict, including any specific threats you identify (e.g., phishing, malware, deceptive content, social engineering, suspicious redirects).
    If no threats are found, state that clearly.
    Format your response as a JSON object.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            verdict: {
              type: Type.STRING,
              enum: [Verdict.SAFE, Verdict.MALICIOUS, Verdict.SUSPICIOUS],
              description: 'The final safety verdict for the URL.',
            },
            explanation: {
              type: Type.STRING,
              description: 'A detailed explanation for the verdict.',
            },
            threats: {
              type: Type.ARRAY,
              items: {
                type: Type.STRING,
              },
              description: 'A list of specific threats identified. Can be empty.',
            },
          },
          required: ["verdict", "explanation", "threats"],
        },
      },
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText) as AnalysisResult;
    return result;

  } catch (error) {
    console.error("Error analyzing URL with Gemini:", error);
    throw new Error("Failed to get analysis from Gemini. The API may be unavailable or the response was invalid.");
  }
}
