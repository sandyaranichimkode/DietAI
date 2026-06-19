'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'

export async function login(formData: FormData) {
  const supabase = await createClient()

  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  }

  const { error } = await supabase.auth.signInWithPassword(data)

  if (error) {
    redirect('/login?message=' + error.message)
  }

  revalidatePath('/', 'layout')
  redirect('/dashboard') // Route to the dashboard upon successful auth
}

export async function signup(formData: FormData) {
  const supabase = await createClient()

  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  }

  const { data: authData, error } = await supabase.auth.signUp(data)

  if (error) {
    redirect('/register?message=' + error.message)
  }

  if (!authData.session) {
    // If Supabase required email verification, session is null.
    // They cannot access dashboard yet!
    redirect('/login?message=Account created successfully! However, Supabase requires you to verify your email address. Please click the link in your inbox or completely turn off "Confirm Email" in Supabase settings.')
  }

  revalidatePath('/', 'layout')
  redirect('/dashboard')
}

export async function logout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/login')
}
