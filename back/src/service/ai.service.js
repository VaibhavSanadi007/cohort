import { GoogleGenAI } from "@google/genai";
import dotenv from 'dotenv';
dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});


async function generateCaption(base64imagefile) {
  const contents = [
  {
    inlineData: {
      mimeType: "image/jpeg",
      data: base64imagefile,
    },
  },
  { text: "Caption this image" },
];

const response = await ai.models.generateContent({
  model: "gemini-2.5-flash",
  contents: contents,
  config:{
    systemInstruction:`you are an expert who generates very good and impressive captions for image so every time generate only 2 captions and do not generate anything just provide captions
    use hindi language but generate text in english 
    `
  }
});
 return response.text;
}

export default generateCaption;