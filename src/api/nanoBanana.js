import { GoogleGenAI } from '@google/genai';

// Nano Banana API Key - 通过环境变量配置
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';
const MODEL = 'gemini-2.5-flash-image';

let aiClient = null;

function getClient() {
    if (!aiClient) {
        aiClient = new GoogleGenAI({ apiKey: API_KEY });
    }
    return aiClient;
}

/**
 * 生成片场合照
 * @param {string} userPhotoBase64 - 用户照片的 base64 数据
 * @param {string} userPhotoMimeType - 图片 MIME 类型
 * @param {object} movieInfo - 电影信息 { title, year }
 * @param {object} actorInfo - 主演信息 { name, character }
 * @returns {Promise<{ imageBase64: string, mimeType: string, text?: string }>}
 */
export async function generateSetPhoto(userPhotoBase64, userPhotoMimeType, movieInfo, actorInfo) {
    const client = getClient();

    const prompt = buildPrompt(movieInfo, actorInfo);

    const response = await client.models.generateContent({
        model: MODEL,
        contents: [
            {
                role: 'user',
                parts: [
                    {
                        inlineData: {
                            mimeType: userPhotoMimeType,
                            data: userPhotoBase64,
                        },
                    },
                    {
                        text: prompt,
                    },
                ],
            },
        ],
        config: {
            responseModalities: ['TEXT', 'IMAGE'],
        },
    });

    // 解析响应
    let imageBase64 = null;
    let mimeType = null;
    let text = null;

    if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                imageBase64 = part.inlineData.data;
                mimeType = part.inlineData.mimeType;
            }
            if (part.text) {
                text = part.text;
            }
        }
    }

    if (!imageBase64) {
        throw new Error('图片生成失败，请重试');
    }

    return { imageBase64, mimeType, text };
}

function buildPrompt(movieInfo, actorInfo) {
    return `请根据上传的这张人物照片，生成一张真实感极强的"电影片场探班合照"。

场景要求：
- 这是电影《${movieInfo.title}》(${movieInfo.year || ''}) 的拍摄现场
- 照片中应该有两个人：上传照片中的这个人（保持其面部特征完全不变）和电影主角 ${actorInfo.name}（饰演 ${actorInfo.character}，穿着角色的戏服）
- 两人在片场休息区域，自然地站在一起或坐在一起
- 背景是真实的电影拍摄现场：可以看到摄影机、灯光架、导演椅、工作人员、场记板等设备

风格要求：
- 自然的抓拍风格，就像有人随手用手机拍的
- 不要摆拍感，要像真实的探班照片
- 光线自然，符合拍摄现场的环境光
- 照片质感要真实，可以有轻微的噪点或运动模糊
- 两人表情放松自然，像在聊天或休息

请生成这张合照图片。`;
}

/**
 * 更新 API Key
 */
export function setApiKey(key) {
    aiClient = new GoogleGenAI({ apiKey: key });
}

/**
 * 检查当前是否有有效的 API key
 */
export function hasValidKey() {
    return !!API_KEY;
}
