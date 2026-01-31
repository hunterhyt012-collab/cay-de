import { GoogleGenAI, Type } from "@google/genai";
import { Question } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Helper to generate a quiz from a topic
export const generateQuizFromTopic = async (topic: string, numQuestions: number = 5): Promise<Question[]> => {
  if (!apiKey) {
    console.warn("No API Key found. Returning mock data.");
    return mockQuestions(numQuestions);
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Create a multiple-choice quiz about "${topic}" with ${numQuestions} questions. Return strictly JSON.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              text: { type: Type.STRING },
              options: { 
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              correctAnswerIndex: { type: Type.INTEGER },
              explanation: { type: Type.STRING }
            },
            required: ["id", "text", "options", "correctAnswerIndex"]
          }
        }
      }
    });

    if (response.text) {
        return JSON.parse(response.text) as Question[];
    }
    throw new Error("Empty response from AI");
  } catch (error) {
    console.error("Gemini generation failed:", error);
    return mockQuestions(numQuestions);
  }
};

// Helper to explain a specific error
export const explainAnswer = async (question: string, userAnswer: string, correctAnswer: string): Promise<string> => {
    if (!apiKey) return "API Key missing. Cannot generate AI explanation.";

    try {
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: `The user answered "${userAnswer}" but the correct answer is "${correctAnswer}" for the question: "${question}". Explain briefly why the user is wrong and the logic behind the correct answer in Vietnamese.`
        });
        return response.text || "Không thể tạo giải thích lúc này.";
    } catch (e) {
        return "Lỗi kết nối AI.";
    }
}

// Fallback mock data
const mockQuestions = (count: number): Question[] => {
  return Array.from({ length: count }).map((_, i) => ({
    id: `mock-${i}`,
    text: `Đây là câu hỏi giả lập số ${i + 1} (Do chưa có API Key)?`,
    options: ["Đáp án A", "Đáp án B", "Đáp án C", "Đáp án D"],
    correctAnswerIndex: 0,
    explanation: "Đây là giải thích mặc định."
  }));
};
