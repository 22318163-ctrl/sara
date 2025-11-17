
import { GoogleGenAI } from "@google/genai";

export const getMotivationalQuote = async (): Promise<string> => {
    // This check is for the browser environment where process might not be defined.
    if (typeof process === 'undefined' || !process.env.API_KEY) {
        console.warn("API_KEY is not available. Returning a default quote.");
        return "ابدأ كل يوم بعقلية إيجابية وقلب ممتن.";
    }

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: "أعطني اقتباسًا تحفيزيًا قصيرًا وملهمًا باللغة العربية ليوم جديد.",
            config: {
                temperature: 0.7,
                maxOutputTokens: 50,
            }
        });
        
        const text = response.text.trim();
        // Remove markdown and potential quotation marks
        return text.replace(/["*]/g, '');

    } catch (error) {
        console.error("Error fetching motivational quote:", error);
        return "آمن بنفسك، وكل ما أنت عليه. اعلم أن هناك شيئًا بداخلك أعظم من أي عقبة.";
    }
};
