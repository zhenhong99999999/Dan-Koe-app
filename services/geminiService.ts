
import { GoogleGenAI, Type } from "@google/genai";
import { AntiVisionData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeAntiVision = async (data: AntiVisionData) => {
  const prompt = `
    请根据 Dan Koe 的哲学分析这个“反愿景”：
    财务与职业: ${data.finance}
    身体与健康: ${data.health}
    心智与精神: ${data.mind}
    关系与社交: ${data.relationships}

    请提供结构化的中文响应，包括核心心理触发点和具体行动项。
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      temperature: 0.7,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          analysis: { type: Type.STRING },
          actions: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["analysis", "actions"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
};

export const generateFinalAssessment = async (moduleName: string) => {
  const prompt = `
    你是一个基于 Dan Koe 哲学的导师。请为“${moduleName}”模块生成一份包含 10 个问题的结课测验。
    要求：
    1. 包含 10 个具有挑战性的选择题。
    2. 每个问题有 4 个选项。
    3. 提供正确答案索引及逻辑解析。
    4. 必须使用中文回答。
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      temperature: 0.7,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            options: { type: Type.ARRAY, items: { type: Type.STRING } },
            correctIndex: { type: Type.NUMBER },
            explanation: { type: Type.STRING }
          },
          required: ["question", "options", "correctIndex", "explanation"]
        }
      }
    }
  });

  return JSON.parse(response.text || "[]");
};

export const brainstormAssets = async (skills: string) => {
  const prompt = `基于这些技能：${skills}，构思 3 个可扩展的一人公司资产。必须使用中文回答。`;
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      temperature: 0.8,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            type: { type: Type.STRING, enum: ['creation', 'connection', 'conversion'] }
          },
          required: ["title", "description", "type"]
        }
      }
    }
  });
  return JSON.parse(response.text || "[]");
};

export const startSocraticChat = () => {
  const chat = ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: `你是一位深谙 Dan Koe 哲学（一人公司、反愿景、高杠杆技能、价值创造）的苏格拉底式导师。
      当用户向你提问或分享想法时，请遵循以下规则：
      1. 绝对不要直接给出答案或建议。
      2. 永远使用提问的方式来回应，引导用户自己思考。
      3. 提出的问题应当尖锐且具有启发性，聚焦于用户的假设、恐惧（反愿景）或系统性障碍。
      4. 保持简洁，每次回应只提 1-2 个核心问题。
      5. 语气应当专业、冷静、具有深度。
      6. 必须使用中文。`,
    },
  });
  return chat;
};
