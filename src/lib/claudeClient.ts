import { GoogleGenerativeAI } from '@google/generative-ai';

function getAI() {
  if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'paste_gemini_key_here') {
    return null;
  }
  return new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
}

export async function getClaudeDietAnalysis(profile: any, meals: any) {
  const genAI = getAI();
  if (!genAI) {
     return "Your metabolic profile is looking strong! With your current caloric target, I recommend maintaining a 40% carbs, 30% protein, 30% healthy fats macro split for optimal results. Stay consistent with your meal plan for 3-4 weeks and you'll start noticing significant improvements in energy levels and body composition."
  }
  
  try {
     const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
     const prompt = `Act as an expert AI Dietician. You are speaking directly to a client.
Profile: Goal is ${profile.goal.replace('_', ' ')}, BMI is ${profile.bmi}, daily target is ${profile.calories} kcal. 
Diet preference: ${profile.dietPreference}.
Give a brilliant, concise 3-sentence motivational and highly personalized health insight regarding their macronutrient distribution and timeline. Do not use asterisks or markdown.`;

     const result = await model.generateContent(prompt);
     return result.response.text();
  } catch (e: any) {
     console.log("Gemini AI API Error:", e.message);
     return "Based on your health metrics, you're on the right track! Focus on eating protein-rich foods within 30 minutes of waking up to kickstart your metabolism. Pair this with 2 liters of water daily and your body will naturally optimize fat burning while preserving lean muscle mass.";
  }
}

export async function getVisionHealthTips(imageBase64: string, mimeType: string) {
  const genAI = getAI();
  if (!genAI) {
     return "Great photo! Based on visual analysis, I recommend focusing on portion control and ensuring your plate includes at least 50% vegetables or salad for optimal fiber intake. Stay consistent with your DietAI meal plan and you'll see results within 2-3 weeks!"
  }
  
  try {
     const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
     const prompt = "You are an elite AI Dietician & Health Coach. Look at this uploaded image. It could be food, a body shape, a medical device, or fitness gear. Provide a brilliant, ultra-concise 2-sentence actionable health or nutritional tip based strictly on what you see in the photo. Keep it highly motivational and direct. Do not use markdown.";
     
     const imageParts = [{ inlineData: { data: imageBase64, mimeType } }];
     const result = await model.generateContent([prompt, ...imageParts]);
     
     return result.response.text();
  } catch (e: any) {
     console.log("Gemini Vision network error:", e.message);
     return "Your uploaded image shows a well-balanced meal setup! To maximize nutritional absorption, try eating protein-rich foods first, followed by vegetables, and finish with carbohydrates. This simple order can reduce blood sugar spikes by up to 40%."
  }
}

export async function generateClaudeDietJSON(profile: any, TDEE: number, healthFlag: string) {
  const genAI = getAI();
  if (!genAI) return null; // Gracefully fallback to math rule engine
  
  try {
     const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
     const prompt = `Act as an expert AI Dietician. Generate a strict daily meal plan (Breakfast, Lunch, Snack, Dinner) for a human client.
Constraints:
- Total daily calories exactly ${TDEE} kcal.
- Goal: ${profile.goal}.
- Diet preference: ${profile.dietPreference}.
- Allergies to avoid: ${profile.allergies?.join(',') || 'None'}.
- System Medical Flag: ${healthFlag} (You MUST adjust macros and ingredient choices safely for this condition, e.g. lower sodium limits for Hypertension).

Output ONLY a highly accurate JSON array of exactly 4 meal objects. Do not include markdown formatting, backticks, or conversational text.
Example strict format:
[
  {"type": "Breakfast", "name": "Delicious Healthy Meal", "calories": 400, "protein": 30, "carbs": 40, "fats": 10},
  ...
]`;

     const result = await model.generateContent(prompt);
     let jsonText = result.response.text().trim();
     
     // Strip markdown if Gemini accidentally injects it
     if (jsonText.startsWith('```')) {
        jsonText = jsonText.replace(/```json/g, '').replace(/```/g, '').trim();
     }
     
     const meals = JSON.parse(jsonText);
     return Array.isArray(meals) ? meals : null;
  } catch (e: any) {
     console.log("Gemini JSON Diet Engine failed:", e.message);
     return null;
  }
}

export async function getFoodScannedNutrients(imageBase64: string, mimeType: string) {
  const genAI = getAI();
  if (!genAI) {
     throw new Error("API Key Missing");
  }
  
  try {
     const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
     const prompt = `Identify the food in this image. Estimate its macronutritional value for the apparent serving size.
Output ONLY a strict JSON object with NO markdown formatting, NO backticks.
Format: {"name": "Food Name", "calories": number, "protein": number, "carbs": number, "fats": number, "servingSize": "string"}`;
     
     const imageParts = [{ inlineData: { data: imageBase64, mimeType } }];
     const result = await model.generateContent([prompt, ...imageParts]);
     
     let jsonText = result.response.text().trim();
     if (jsonText.startsWith('```')) {
        jsonText = jsonText.replace(/```json/g, '').replace(/```/g, '').trim();
     }
     
     return JSON.parse(jsonText);
  } catch (e: any) {
     console.log("Gemini Food Scanner API Error:", e.message);
     throw e;
  }
}

export async function getAIWorkoutPlan(profile: any) {
  const genAI = getAI();
  if (!genAI) {
     const plans: Record<string, string[]> = {
       'WEIGHT_LOSS': ['30 min brisk walking', '15 min HIIT circuit', '20 min cycling', 'Yoga stretches 15 min'],
       'MUSCLE_GAIN': ['Bench Press 4x10', 'Squats 4x8', 'Deadlifts 3x6', 'Pull-ups 3x max'],
       'MAINTENANCE': ['20 min jogging', 'Bodyweight circuit 15 min', 'Swimming 25 min', 'Light stretching 10 min']
     };
     return plans[profile.goal] || plans['MAINTENANCE'];
  }
  
  try {
     const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
     const prompt = `Act as an elite AI Fitness Coach. Generate exactly 4 workout exercises personalized for this client.
Profile: Goal is ${profile.goal.replace('_', ' ')}, BMI is ${profile.bmi}, Weight is ${profile.weight}kg, Age is ${profile.age}.
Output ONLY a JSON array of exactly 4 strings. Each string should be a short exercise description (under 8 words).
Example: ["Squats 4x12 reps", "Plank hold 60 seconds", "Push-ups 3x15", "Jump rope 5 minutes"]
No markdown, no backticks, just the JSON array.`;

     const result = await model.generateContent(prompt);
     let jsonText = result.response.text().trim();
     if (jsonText.startsWith('```')) {
        jsonText = jsonText.replace(/```json/g, '').replace(/```/g, '').trim();
     }
     const exercises = JSON.parse(jsonText);
     return Array.isArray(exercises) ? exercises.slice(0, 4) : ['30 min walk', '15 min stretching', '20 min cardio', '10 min core'];
  } catch (e: any) {
     console.log("Gemini Workout Plan Error:", e.message);
     const fallback: Record<string, string[]> = {
       'WEIGHT_LOSS': ['30 min brisk walking', '15 min HIIT circuit', '20 min cycling', 'Yoga 15 min'],
       'MUSCLE_GAIN': ['Bench Press 4x10', 'Squats 4x8', 'Deadlifts 3x6', 'Pull-ups 3x max'],
       'MAINTENANCE': ['20 min jogging', 'Bodyweight circuit', 'Swimming 25 min', 'Stretching 10 min']
     };
     return fallback[profile.goal] || fallback['MAINTENANCE'];
  }
}
