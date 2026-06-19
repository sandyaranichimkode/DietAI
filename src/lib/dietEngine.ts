import { prisma } from '@/lib/prisma'
import { generateClaudeDietJSON } from './claudeClient'

export async function generateDietPlan(profileId: string) {
  const profile = await prisma.profile.findUnique({ 
     where: { id: profileId },
     include: { progressLogs: { orderBy: { createdAt: 'desc' }, take: 1 } }
  })
  if (!profile || !profile.calories) return

  // Diagnostic Flag Extractions
  const latestFlag = profile.progressLogs?.[0]?.healthFlag || 'Optimal'
  const isUnderweight = latestFlag.includes('Underweight')

  let TDEE = profile.calories
  if (isUnderweight) TDEE += 300 // Medical safety buffer

  // Clear existing meals to regenerate fresh
  await prisma.meal.deleteMany({ where: { profileId } })
  let mealsToCreate: any[] = []

  // Attempt AI Generation Engine
  const aiMeals = await generateClaudeDietJSON(profile, TDEE, latestFlag)
  
  if (aiMeals && aiMeals.length > 0) {
      mealsToCreate = aiMeals.map((m: any) => ({
         profileId,
         type: m.type,
         name: m.name,
         calories: Math.round(m.calories),
         protein: Math.round(m.protein),
         carbs: Math.round(m.carbs),
         fats: Math.round(m.fats),
         imageUrl: 'https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg'
      }))
  } else {
      // Graceful Fallback: System Rule-Based Engine
      const isHypertension = latestFlag.includes('Hypertension')
      const isTachycardia = latestFlag.includes('Tachycardia')
      const fatMultiplier = isHypertension || isTachycardia ? 0.35 : 0.30

      const breakfastCals = Math.round(TDEE * 0.25)
      const lunchCals = Math.round(TDEE * 0.35)
      const snackCals = Math.round(TDEE * 0.15)
      const dinnerCals = Math.round(TDEE * 0.25)
      
      mealsToCreate.push({
         profileId, type: 'Breakfast',
         name: profile.dietPreference === 'VEGAN' ? 'Oatmeal & Almond Milk' : 'Eggs & Whole Wheat Toast',
         calories: breakfastCals, protein: Math.round((breakfastCals * 0.3)/4), carbs: Math.round((breakfastCals * 0.4)/4), fats: Math.round((breakfastCals * fatMultiplier)/9),
         imageUrl: 'https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg'
      })
      
      mealsToCreate.push({
         profileId, type: 'Lunch',
         name: profile.dietPreference === 'NON_VEGETARIAN' ? 'Grilled Chicken Salad' : 'Paneer Power Bowl',
         calories: lunchCals, protein: Math.round((lunchCals * 0.35)/4), carbs: Math.round((lunchCals * 0.45)/4), fats: Math.round((lunchCals * 0.2)/9),
         imageUrl: 'https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg'
      })
      
      mealsToCreate.push({
         profileId, type: 'Snack',
         name: profile.dietPreference === 'VEGAN' ? 'Mixed Nuts' : 'Greek Yogurt',
         calories: snackCals, protein: Math.round((snackCals * 0.2)/4), carbs: Math.round((snackCals * 0.5)/4), fats: Math.round((snackCals * 0.3)/9),
         imageUrl: 'https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg'
      })

      mealsToCreate.push({
         profileId, type: 'Dinner',
         name: profile.dietPreference === 'NON_VEGETARIAN' ? 'Baked Salmon' : 'Tofu Stir Fry',
         calories: dinnerCals, protein: Math.round((dinnerCals * 0.4)/4), carbs: Math.round((dinnerCals * 0.3)/4), fats: Math.round((dinnerCals * 0.3)/9),
         imageUrl: 'https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg'
      })
  }

  await prisma.meal.createMany({ data: mealsToCreate })
}

