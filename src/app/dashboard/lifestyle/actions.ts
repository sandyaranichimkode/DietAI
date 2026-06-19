"use server";

import { createClient } from '@/utils/supabase/server';
import { prisma } from '@/lib/prisma';

export async function updateWaterIntake(glasses: number) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  await prisma.profile.update({
    where: { userId: user.id },
    data: { waterGlasses: glasses }
  });

  return { success: true };
}

export async function updateSleepHours(hours: number) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  await prisma.profile.update({
    where: { userId: user.id },
    data: { sleepHours: hours }
  });

  return { success: true };
}
