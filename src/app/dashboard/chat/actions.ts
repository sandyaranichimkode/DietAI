"use server";

import { GoogleGenerativeAI } from '@google/generative-ai';

export async function askHealthQuestion(question: string, profileSummary: string): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey === 'paste_gemini_key_here') {
    // Smart offline fallback responses
    const q = question.toLowerCase();
    if (q.includes('weight') && q.includes('lose')) return "To lose weight effectively, maintain a caloric deficit of 300-500 kcal daily. Focus on high-protein meals, drink 8+ glasses of water, and combine with 30 min cardio 4x/week. Your DietAI plan is already optimized for this!";
    if (q.includes('protein')) return "Protein is crucial for muscle repair. Aim for 1.6-2.2g per kg of bodyweight daily. Great sources: eggs, chicken breast, paneer, lentils (dal), Greek yogurt, and whey protein.";
    if (q.includes('water')) return "Hydration is key! Aim for 8 glasses (2L) minimum daily. Increase by 500ml on workout days. Water boosts metabolism by up to 30% and helps with appetite control.";
    if (q.includes('sleep')) return "Sleep 7-9 hours nightly for optimal health. Poor sleep increases ghrelin (hunger hormone) by 28% and decreases leptin (satiety). This directly impacts weight management.";
    if (q.includes('exercise') || q.includes('workout')) return "For your goal, combine strength training (3x/week) with cardio (2x/week). Start with compound movements: squats, deadlifts, bench press. Even 20 min daily walks make a huge difference!";
    return "Great question! I recommend checking your personalized diet plan on your dashboard. Focus on maintaining your caloric target, staying hydrated, and getting quality sleep. Your AI-generated meal plan is tailored specifically for your health metrics!";
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    const prompt = `You are DietAI's Health Assistant chatbot. You are speaking to a real user.
Their profile: ${profileSummary}
Their question: "${question}"
Give a helpful, concise (3-4 sentences max), personalized health/diet answer. Be warm and motivational. Do not use markdown or asterisks. Include specific actionable advice.`;

    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (e: any) {
    console.log("Chatbot Gemini Error:", e.message);
    return "I'm having trouble connecting right now. Based on general health guidelines: stay hydrated, eat balanced meals within your calorie target, and get 7-9 hours of sleep. Check your dashboard for your personalized AI diet plan!";
  }
}
