import { Activity } from 'lucide-react'
import { createProfile } from '@/app/dashboard/profile/actions'

export default function ProfileSetupPage() {
  return (
    <div className="max-w-2xl mx-auto py-8">
      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-10 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-4 mb-10">
          <div className="w-14 h-14 bg-primary-100 dark:bg-primary-900/30 rounded-2xl flex items-center justify-center shadow-inner">
            <Activity className="w-7 h-7 text-primary-600 dark:text-primary-400" />
          </div>
          <div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400">Complete Your Profile</h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium">Provide your metrics to calculate a personalized plan.</p>
          </div>
        </div>

        <form action={createProfile} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1 mb-1 block">Age (years)</label>
              <input type="number" name="age" required min="10" max="120" className="auth-input bg-slate-50 dark:bg-slate-800/50 border-transparent" placeholder="e.g. 25" />
            </div>
            
            <div>
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1 mb-1 block">Gender</label>
              <select name="gender" required className="auth-input bg-slate-50 dark:bg-slate-800/50 border-transparent cursor-pointer">
                <option value="MALE">Male</option>
                <option value="FEMALE">Female</option>
                <option value="OTHER">Other</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1 mb-1 block">Weight (kg)</label>
              <input type="number" name="weight" required step="0.1" min="30" max="300" className="auth-input bg-slate-50 dark:bg-slate-800/50 border-transparent" placeholder="e.g. 70.5" />
            </div>

            <div>
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1 mb-1 block">Height (cm)</label>
              <input type="number" name="height" required min="100" max="250" className="auth-input bg-slate-50 dark:bg-slate-800/50 border-transparent" placeholder="e.g. 175" />
            </div>

            <div>
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1 mb-1 block">Diet Preference</label>
              <select name="dietPreference" required className="auth-input bg-slate-50 dark:bg-slate-800/50 border-transparent cursor-pointer">
                <option value="NON_VEGETARIAN">Non-Vegetarian</option>
                <option value="VEGETARIAN">Vegetarian (Veg)</option>
                <option value="VEGAN">Vegan</option>
                <option value="EGGETARIAN">Eggetarian</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1 mb-1 block">Allergies (Optional)</label>
              <input type="text" name="allergies" className="auth-input bg-slate-50 dark:bg-slate-800/50 border-transparent" placeholder="e.g. Peanuts, Gluten" />
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 ml-1 mb-4">Body Shape Tracking (Optional)</h3>
            <p className="text-xs text-slate-500 ml-1 mb-4">Used to generate your exact body shape ratio (Hourglass, Rectangle, etc).</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1 mb-1 block">Chest / Bust (cm)</label>
                <input type="number" name="chest" step="0.1" min="50" max="200" className="auth-input bg-slate-50 dark:bg-slate-800/50 border-transparent" placeholder="e.g. 90" />
              </div>
              <div>
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1 mb-1 block">Waist (cm)</label>
                <input type="number" name="waist" step="0.1" min="40" max="200" className="auth-input bg-slate-50 dark:bg-slate-800/50 border-transparent" placeholder="e.g. 70" />
              </div>
              <div>
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1 mb-1 block">Hips (cm)</label>
                <input type="number" name="hip" step="0.1" min="50" max="200" className="auth-input bg-slate-50 dark:bg-slate-800/50 border-transparent" placeholder="e.g. 95" />
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 ml-1 mb-4">Primary Goal</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <label className="cursor-pointer group">
                <input type="radio" name="goal" value="WEIGHT_LOSS" className="peer sr-only" required />
                <div className="p-5 rounded-2xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/30 peer-checked:border-primary-500 peer-checked:bg-primary-50 dark:peer-checked:bg-primary-900/20 peer-checked:shadow-md transition-all text-center group-hover:border-primary-300">
                  <span className="block font-bold text-slate-900 dark:text-white">Weight Loss</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 mt-1 block font-medium">Burn fat & tone</span>
                </div>
              </label>

              <label className="cursor-pointer group">
                <input type="radio" name="goal" value="MAINTENANCE" className="peer sr-only" />
                <div className="p-5 rounded-2xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/30 peer-checked:border-primary-500 peer-checked:bg-primary-50 dark:peer-checked:bg-primary-900/20 peer-checked:shadow-md transition-all text-center group-hover:border-primary-300">
                  <span className="block font-bold text-slate-900 dark:text-white">Maintenance</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 mt-1 block font-medium">Stay healthy</span>
                </div>
              </label>

              <label className="cursor-pointer group">
                <input type="radio" name="goal" value="MUSCLE_GAIN" className="peer sr-only" />
                <div className="p-5 rounded-2xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/30 peer-checked:border-primary-500 peer-checked:bg-primary-50 dark:peer-checked:bg-primary-900/20 peer-checked:shadow-md transition-all text-center group-hover:border-primary-300">
                  <span className="block font-bold text-slate-900 dark:text-white">Muscle Gain</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 mt-1 block font-medium">Build strength</span>
                </div>
              </label>
            </div>
          </div>

          <button type="submit" className="w-full py-5 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-2xl font-bold text-lg hover:from-primary-600 hover:to-primary-700 transition-all shadow-lg shadow-primary-500/25 mt-10 active:scale-[0.98]">
            Calculate Master Plan
          </button>
        </form>
      </div>
    </div>
  )
}
