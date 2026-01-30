
import { GoogleGenAI, Type } from "@google/genai";
import { MENU_ITEMS } from "../constants";

export const getGeminiRecommendation = async (userMood: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const menuContext = MENU_ITEMS.map(item => ({
    id: item.id,
    name: item.name,
    description: item.description
  }));

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `بناءً على مزاج المستخدم التالي: "${userMood}"، اختر الطبق الأنسب من القائمة التالية.
    القائمة: ${JSON.stringify(menuContext)}
    يجب أن تعيد النتيجة بصيغة JSON تحتوي على:
    - dishId: معرف الطبق المختار.
    - reasoning: سبب اختيار هذا الطبق (باللغة العربية، بأسلوب مشوق وجذاب).`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          dishId: { type: Type.NUMBER },
          reasoning: { type: Type.STRING }
        },
        required: ["dishId", "reasoning"]
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Failed to parse AI response", e);
    return null;
  }
};
