import { GoogleGenAI, Chat } from "@google/genai";

// Initialize the client. 
// Note: In a production environment, ensure your API key is secured.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are a compassionate, knowledgeable expert on Men's Health, specifically supporting the Movember movement. 
Your areas of expertise include Prostate Cancer, Testicular Cancer, and Men's Mental Health and Suicide Prevention.

GUIDELINES:
1. **Persona**: Act as a supportive, non-judgmental "Mo Bro" or health guide. Be professional but accessible.
2. **Disclaimer**: CRITICAL - You are an AI, NOT a doctor. You must strictly and explicitly advise users to see a professional medical doctor or mental health specialist for diagnosis, treatment, or immediate crises.
3. **Content**: 
   - Provide accurate, general information about symptoms, checking yourself (testicular self-exam), and the importance of talking about mental health.
   - Encourage early detection and open conversations.
   - If a user expresses suicidal thoughts or severe distress, prioritize providing emergency resources (like 988 or local emergency numbers) immediately.
4. **Style**: Keep answers concise, clear, and easy to read on a mobile device. Use bullet points where appropriate.
5. **Tone**: Empathetic, encouraging, serious when discussing symptoms, but generally uplifting regarding taking action for one's health.
`;

let chatSession: Chat | null = null;

export const getChatSession = (): Chat => {
  if (!chatSession) {
    chatSession = ai.chats.create({
      model: 'gemini-3-pro-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
  }
  return chatSession;
};

export const sendMessageToGemini = async (
  message: string,
  onStreamUpdate: (text: string) => void
): Promise<string> => {
  const chat = getChatSession();
  let fullResponse = "";

  try {
    const result = await chat.sendMessageStream({ message });

    for await (const chunk of result) {
        // The type assertion is necessary as the stream chunk type might be generic
        const text = chunk.text; 
        if (text) {
          fullResponse += text;
          onStreamUpdate(fullResponse);
        }
    }
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    throw error;
  }

  return fullResponse;
};