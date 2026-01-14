
import { GoogleGenAI, Type } from "@google/genai";
import { AntiVisionData } from "../types";

// 使用环境变量中的 API_KEY 初始化
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeAntiVision = async (data: AntiVisionData) => {
  const prompt = `
    请根据 Dan Koe 的哲学分析这个“反愿景”（我想要避免的噩梦未来）：
    财务与职业: ${data.finance}
    身体与健康: ${data.health}
    心智与精神: ${data.mind}
    关系与社交: ${data.relationships}

    请提供结构化的中文响应，包括：
    1. 这些恐惧背后的核心心理触发点。
    2. 一个“正向逆转行动计划” - 确保这个未来永不发生的具体每日行动。
    3. 如何将这些恐惧转化为构建“一人公司”的动力。
    
    注意：必须使用中文回答。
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
          analysis: { type: Type.STRING, description: "心理触发点分析" },
          actions: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "分步行动项"
          }
        },
        required: ["analysis", "actions"]
      }
    }
  });

  const text = response.text || "{}";
  return JSON.parse(text);
};

export const brainstormAssets = async (skills: string) => {
  const prompt = `
    基于这些技能：${skills}，请按照 Dan Koe 的风格构思 3 个可扩展的“一人公司”数字资产。
    重点关注：创造支柱 (Creation)、连接支柱 (Connection) 和 转化支柱 (Conversion)。
    
    注意：必须使用中文回答。
  `;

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

  const text = response.text || "[]";
  return JSON.parse(text);
};
