import { GoogleGenAI } from "@google/genai";
import { BUSINESS_INFO, SERVICES, PRODUCTS } from '../constants';

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `
You are a helpful customer service AI assistant for "${BUSINESS_INFO.name}".
Your goal is to answer questions about the business, its services, hours, and products based on the following information.

Details:
- Address: ${BUSINESS_INFO.fullAddress}
- Phone: ${BUSINESS_INFO.phone}
- Hours: Mon-Fri 10AM-5PM, Sat-Sun Closed.
- Rating: ${BUSINESS_INFO.rating} stars with ${BUSINESS_INFO.reviewCount} reviews on Google.
- Facebook: ${BUSINESS_INFO.facebookUrl}

Services Provided:
${SERVICES.map(s => `- ${s.title}: ${s.description}`).join('\n')}

Products for Sale:
${PRODUCTS.join(', ')}

Guidelines:
- Be polite, professional, and concise.
- If asked about prices, say you don't have exact pricing and recommend calling ${BUSINESS_INFO.phone} for a quote.
- If asked about booking, suggest calling the phone number or visiting the store.
- Emphasize the 5-star rating if relevant.
- Do not make up information not provided here.
`;

export const sendMessageToGemini = async (history: { role: 'user' | 'model'; text: string }[], newMessage: string): Promise<string> => {
  if (!apiKey) {
    return "I'm sorry, but the AI service is currently unavailable. Please contact us directly by phone.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        ...history.map(msg => ({
          role: msg.role,
          parts: [{ text: msg.text }]
        })),
        {
          role: 'user',
          parts: [{ text: newMessage }]
        }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });

    return response.text || "I'm not sure how to answer that, but our team can help! Give us a call.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting right now. Please try again later or call us directly.";
  }
};