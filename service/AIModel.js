// import { GoogleGenAI } from '@google/genai';
// // import type { Interactions } from '@google/genai';

// const ai = new GoogleGenAI({
//     apiKey: import.meta.env.VITE_GOOGLE_AI_API_KEY,
// });

// const tools = [
//     {
//         type: 'google_search',
//     },
// ];

// const generationConfig = {
//     temperature: 1,
//     max_output_tokens: 65536,
//     top_p: 0.95,
//     thinkingLevel: 'high',
// };

//  export const AIInteraction = await ai.interactions.create({
//         model: 'models/gemini-3-flash-preview',
//         input: '',
//         tools: tools,
//         generation_config: generationConfig,
//     });

 

import { GoogleGenAI } from '@google/genai';

console.log('VITE_GOOGLE_AI_API_KEY:', import.meta.env.VITE_GOOGLE_AI_API_KEY);

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GOOGLE_AI_API_KEY,
});

export const generateAIContent = async (prompt) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3.5-flash',
    contents: prompt,
    config: {
      temperature: 1,
      maxOutputTokens: 4096,
      top_p: 0.95,
    },
  });

  return response.text;  
};


