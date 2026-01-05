
import { GoogleGenAI } from "@google/genai";
import { Alert, User } from "../types";

// Always use process.env.API_KEY directly for client initialization as per guidelines
// The key's availability is handled externally and is a hard requirement.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateCaseReport = async (
  alert: Alert,
  officerNotes: string,
  user: User
): Promise<string> => {
  try {
    const prompt = `
      You are a strict, formal government compliance officer assisting in drafting a surveillance incident report.
      
      Incident Details:
      - ID: ${alert.id}
      - Type: ${alert.type}
      - Location/Camera: ${alert.cameraId}
      - Timestamp: ${alert.timestamp}
      - Detected Objects: ${alert.detectedObjects.join(', ')}
      
      Officer Notes:
      "${officerNotes}"
      
      Reporting Officer: ${user.name} (${user.badgeNumber})

      Task:
      Draft a formal, concise incident report suitable for a legal case file. 
      Use professional, objective language. 
      Do NOT hallucinate details not present in the notes or metadata.
      Focus on the observed behavior and the officer's assessment.
      Format strictly as:
      
      **INCIDENT SUMMARY**
      [Summary here]

      **OFFICER ASSESSMENT**
      [Assessment based on notes]

      **RECOMMENDED ACTION**
      [Inferred based on severity: ${alert.severity}]
    `;

    // Use ai.models.generateContent to query GenAI with both the model name and prompt.
    const response = await ai.models.generateContent({
      // Using gemini-3-flash-preview as recommended for text-based analysis tasks
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        // Temperature set for objective factual reporting; maxOutputTokens omitted to prevent blocking
        temperature: 0.2,
      }
    });

    // Access the .text property directly on the GenerateContentResponse object
    return response.text || "No report generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Failed to generate report due to service error.";
  }
};
