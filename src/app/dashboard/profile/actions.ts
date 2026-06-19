'use server'

import { createClient } from '@/utils/supabase/server'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'
import { generateDietPlan } from '@/lib/dietEngine'

export async function createProfile(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const age = parseInt(formData.get('age') as string)
  const weight = parseFloat(formData.get('weight') as string)
  const height = parseFloat(formData.get('height') as string)
  const gender = formData.get('gender') as 'MALE' | 'FEMALE' | 'OTHER'
  const goal = formData.get('goal') as 'WEIGHT_LOSS' | 'MAINTENANCE' | 'MUSCLE_GAIN'
  const dietPreference = formData.get('dietPreference') as any || 'NON_VEGETARIAN'
  
  const allergiesRaw = formData.get('allergies') as string || ''
  const allergies = allergiesRaw ? allergiesRaw.split(',').map(s => s.trim()).filter(Boolean) : []

  // Body Measurements
  const chestRaw = formData.get('chest') as string
  const waistRaw = formData.get('waist') as string
  const hipRaw = formData.get('hip') as string
  const chest = chestRaw ? parseFloat(chestRaw) : null
  const waist = waistRaw ? parseFloat(waistRaw) : null
  const hip = hipRaw ? parseFloat(hipRaw) : null
  
  let bodyShape: string | null = null
  if (chest && waist && hip) {
     const hcDiff = Math.abs(hip - chest)
     if (waist <= chest * 0.82 && waist <= hip * 0.82 && hcDiff <= chest * 0.05) {
         bodyShape = 'Hourglass'
     } else if (hip >= chest * 1.05) {
         bodyShape = 'Pear (Triangle)'
     } else if (chest >= hip * 1.05) {
         bodyShape = 'Apple (Inverted Triangle)'
     } else {
         bodyShape = 'Rectangle (Straight)'
     }
  }

  // BMI Calculation
  const heightInMeters = height / 100
  const bmi = parseFloat((weight / (heightInMeters * heightInMeters)).toFixed(1))

  // BMR Calculation using Mifflin-St Jeor Equation
  let bmr = (10 * weight) + (6.25 * height) - (5 * age)
  if (gender === 'MALE') {
    bmr += 5
  } else if (gender === 'FEMALE') {
    bmr -= 161
  }

  // TDEE: Assume Lightly Active multiplier (1.375) as standard baseline
  const tdee = bmr * 1.375

  // Goal adjustment
  let calories = Math.round(tdee)
  if (goal === 'WEIGHT_LOSS') {
    calories -= 500
  } else if (goal === 'MUSCLE_GAIN') {
    calories += 300
  }

  // Ensure public User record exists matching Supabase UUID
  await prisma.user.upsert({
    where: { id: user.id },
    update: { email: user.email! },
    create: { id: user.id, email: user.email! }
  })

  // Create Profile Metrics
  const profile = await prisma.profile.upsert({
    where: { userId: user.id },
    update: { age, weight, height, gender, goal, bmi, calories, dietPreference, allergies, chest, waist, hip, bodyShape },
    create: { userId: user.id, age, weight, height, gender, goal, bmi, calories, dietPreference, allergies, chest, waist, hip, bodyShape }
  })

  // Trigger Diet Generation
  await generateDietPlan(profile.id)

  // Dispatch Automated NodeMailer
  const { sendDietPlanEmail } = await import('@/lib/mailer')
  const generatedProfile = await prisma.profile.findUnique({ where: { id: profile.id }, include: { meals: true }})
  if (generatedProfile?.meals && generatedProfile.meals.length > 0 && user.email) {
     await sendDietPlanEmail(user.email, generatedProfile.meals, profile.calories || 0, 'Optimal Baseline (Initial)')
  }

  redirect('/dashboard')
}

export async function updateVitals(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const systolicRaw = formData.get('systolic') as string
  const diastolicRaw = formData.get('diastolic') as string
  const heartRateRaw = formData.get('heartRate') as string

  const systolic = systolicRaw ? parseInt(systolicRaw) : null
  const diastolic = diastolicRaw ? parseInt(diastolicRaw) : null
  const heartRate = heartRateRaw ? parseInt(heartRateRaw) : null

  // Fetch current Profile for baseline measurements
  const currentProfile = await prisma.profile.findUnique({ where: { userId: user.id } })
  if (!currentProfile) redirect('/dashboard')

  // Health Oversight Constraint Engine
  let healthFlag = 'Optimal Baseline'
  if (systolic && diastolic && (systolic > 130 || diastolic > 80)) {
     healthFlag = 'Hypertension Risk (Limit Sodium)'
  } else if (heartRate && heartRate > 100) {
     healthFlag = 'Tachycardia Alert'
  } else if (currentProfile.bmi && currentProfile.bmi > 30) {
     healthFlag = 'Obesity Category Risk'
  } else if (currentProfile.bmi && currentProfile.bmi < 18.5) {
     healthFlag = 'Underweight Priority'
  }

  // Update Main Profile Vitals
  await prisma.profile.update({
    where: { userId: user.id },
    data: { systolic, diastolic, heartRate }
  })

  // Append entry to Historical Tracking Log
  await prisma.progressLog.create({
    data: {
      profileId: currentProfile.id,
      weight: currentProfile.weight,
      bmi: currentProfile.bmi,
      systolic,
      diastolic,
      heartRate,
      healthFlag
    }
  })

  // Re-generate diet with fresh medical overrides if needed
  await generateDietPlan(currentProfile.id)

  // Dispatch Medical Update NodeMailer
  const { sendDietPlanEmail } = await import('@/lib/mailer')
  const generatedProfile = await prisma.profile.findUnique({ where: { id: currentProfile.id }, include: { meals: true }})
  if (generatedProfile?.meals && generatedProfile.meals.length > 0 && user.email) {
     await sendDietPlanEmail(user.email, generatedProfile.meals, currentProfile.calories || 0, healthFlag)
  }

  redirect('/dashboard')
}

export async function analyzePhoto(formData: FormData) {
  const photo = formData.get('photo') as File
  if (!photo || photo.size === 0) {
    redirect('/dashboard?visionTip=No photo was uploaded. Please select a valid image file.')
  }

  const { getVisionHealthTips } = await import('@/lib/claudeClient')
  
  const arrayBuffer = await photo.arrayBuffer()
  const base64 = Buffer.from(arrayBuffer).toString('base64')
  
  const tip = await getVisionHealthTips(base64, photo.type)
  redirect('/dashboard?visionTip=' + encodeURIComponent(tip))
}
