"use server";

import { createClient } from '@/utils/supabase/server';
import { prisma } from '@/lib/prisma';
import { getFoodScannedNutrients } from '@/lib/claudeClient';

// Gemini AI Food Photo Analyzer
export async function scanFoodNutrients(base64: string, mimeType: string) {
  try {
    const result = await getFoodScannedNutrients(base64, mimeType);
    return result;
  } catch (error: any) {
    console.log("Food scan error:", error.message);
    // Return a graceful fallback instead of crashing
    return {
      name: "Detected Food Item",
      calories: 250,
      protein: 12,
      carbs: 30,
      fats: 8,
      servingSize: "1 serving (estimated)",
      note: "AI is offline — values are estimated. Add a valid GEMINI_API_KEY in .env.local for accurate scanning."
    };
  }
}

// OpenFoodFacts Manual Text Search
export async function searchOpenFoodFacts(query: string) {
  const url = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&search_simple=1&action=process&json=1&page_size=10`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    return data.products.map((p: any) => ({
      name: p.product_name,
      calories: p.nutriments?.['energy-kcal'] || 0,
      protein: p.nutriments?.proteins || 0,
      carbs: p.nutriments?.carbohydrates || 0,
      fats: p.nutriments?.fat || 0,
      servingSize: p.quantity || "1 serving"
    })).filter((p: any) => p.name && p.calories > 0);
  } catch (error) {
    console.error(error);
    return [];
  }
}

// Log into Daily ConsumedFood DB Timeline
export async function trackConsumedFood(foodData: {
  name: string, calories: number, protein: number, carbs: number, fats: number, servingSize: string, source: string
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  const profile = await prisma.profile.findUnique({
    where: { userId: user.id }
  });

  if (!profile) throw new Error("Profile not found");

  await prisma.consumedFood.create({
    data: {
      profileId: profile.id,
      name: foodData.name,
      calories: Math.round(foodData.calories),
      protein: foodData.protein || 0,
      carbs: foodData.carbs || 0,
      fats: foodData.fats || 0,
      servingSize: foodData.servingSize,
      source: foodData.source
    }
  });

  return { success: true };
}
