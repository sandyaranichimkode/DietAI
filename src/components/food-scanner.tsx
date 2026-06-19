"use client";

import { useState, useEffect, useRef } from 'react';
import { Camera, Search, UploadCloud, ScanLine, X, Loader2, CheckCircle2 } from 'lucide-react';
import { scanFoodNutrients, searchOpenFoodFacts, trackConsumedFood } from '@/app/dashboard/tracker/actions';

export default function FoodScanner() {
  const [activeTab, setActiveTab] = useState<'PHOTO' | 'BARCODE' | 'SEARCH'>('PHOTO');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  
  // Search state
  const [query, setQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);

  // Barcode state
  const scannerRef = useRef<HTMLDivElement>(null);
  const [scanning, setScanning] = useState(false);

  // File Upload Logic
  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setResult(null);
    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64 = (reader.result as string).split(',')[1];
        const res = await scanFoodNutrients(base64, file.type);
        setResult(res);
      };
      reader.readAsDataURL(file);
    } catch (err) {
      console.error(err);
      alert("Failed to analyze photo");
    } finally {
      setLoading(false);
    }
  };

  // Searching OpenFoodFacts
  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;
    setLoading(true);
    try {
      const data = await searchOpenFoodFacts(query);
      setSearchResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Select Item to Save
  const saveFood = async (foodData: any, source: string) => {
    setLoading(true);
    try {
      await trackConsumedFood({ ...foodData, source });
      setResult(null);
      setSearchResults([]);
      alert("Food Logged Successfully! 🎉");
      window.location.reload();
    } catch (err) {
      alert("Failed to save food log.");
    } finally {
      setLoading(false);
    }
  };

  // Init Barcode Scanner
  useEffect(() => {
    let html5QrcodeScanner: any = null;
    
    if (activeTab === 'BARCODE' && !scanning) {
        setScanning(true);
        // Dynamic import to avoid SSR issues
        import('html5-qrcode').then(({ Html5QrcodeScanner }) => {
            html5QrcodeScanner = new Html5QrcodeScanner(
                "reader",
                { fps: 10, qrbox: {width: 250, height: 250} },
                false
            );
            
            html5QrcodeScanner.render(async (decodedText: string) => {
                // Stop scanning when found
                html5QrcodeScanner.clear();
                setScanning(false);
                setLoading(true);
                
                try {
                   // Fetch from OpenFoodFacts via Barcode
                   const res = await fetch(`https://world.openfoodfacts.org/api/v2/product/${decodedText}.json`);
                   const json = await res.json();
                   if (json.status === 1) {
                      const p = json.product;
                      setResult({
                         name: p.product_name || "Unknown Product",
                         calories: p.nutriments?.['energy-kcal'] || 0,
                         protein: p.nutriments?.proteins || 0,
                         carbs: p.nutriments?.carbohydrates || 0,
                         fats: p.nutriments?.fat || 0,
                         servingSize: p.quantity || "1 serving"
                      });
                   } else {
                      alert("Product not found in OpenFoodFacts database.");
                   }
                } catch (e) {
                   alert("Network error fetching barcode.");
                } finally {
                   setLoading(false);
                }
            }, (err: any) => {
                // Ignore frequent scan errors
            });
        });
    }

    return () => {
        if (html5QrcodeScanner) {
            html5QrcodeScanner.clear().catch(console.error);
        }
    };
  }, [activeTab]);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
      
      {/* Tabs */}
      <div className="flex border-b border-slate-100 dark:border-slate-800">
        <button 
          onClick={() => setActiveTab('PHOTO')} 
          className={`flex-1 flex items-center justify-center gap-2 py-5 font-black text-sm uppercase tracking-wider transition-colors ${activeTab === 'PHOTO' ? 'bg-primary-50 text-primary-600 border-b-2 border-primary-500' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}
        >
          <Camera className="w-5 h-5"/> AI Photo
        </button>
        <button 
          onClick={() => setActiveTab('BARCODE')} 
          className={`flex-1 flex items-center justify-center gap-2 py-5 font-black text-sm uppercase tracking-wider transition-colors ${activeTab === 'BARCODE' ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-500' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}
        >
          <ScanLine className="w-5 h-5"/> Barcode
        </button>
        <button 
          onClick={() => setActiveTab('SEARCH')} 
          className={`flex-1 flex items-center justify-center gap-2 py-5 font-black text-sm uppercase tracking-wider transition-colors ${activeTab === 'SEARCH' ? 'bg-emerald-50 text-emerald-600 border-b-2 border-emerald-500' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}
        >
          <Search className="w-5 h-5"/> Manual Search
        </button>
      </div>

      <div className="p-8">
        
        {/* Loading Overlay */}
        {loading && (
           <div className="flex flex-col items-center justify-center py-12">
             <Loader2 className="w-12 h-12 text-primary-500 animate-spin mb-4" />
             <p className="text-slate-500 font-bold animate-pulse">Processing Food Data...</p>
           </div>
        )}

        {/* PHOTO TAB */}
        {!loading && activeTab === 'PHOTO' && !result && (
          <div className="text-center py-8">
             <div className="w-24 h-24 bg-primary-50 dark:bg-primary-900/20 text-primary-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <UploadCloud className="w-10 h-10" />
             </div>
             <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2">Gemini AI Food Vision</h3>
             <p className="text-slate-500 font-medium mb-8 max-w-sm mx-auto">Snap a picture of your plate. Our AI will automatically estimate the calories and macronutrients.</p>
             <div className="relative inline-block">
                <input type="file" accept="image/*" onChange={handlePhotoUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
                <button className="px-8 py-4 bg-primary-500 text-white font-black rounded-2xl shadow-lg hover:scale-105 active:scale-95 transition-all">
                   Upload Food Photo
                </button>
             </div>
          </div>
        )}

        {/* BARCODE TAB */}
        {!loading && activeTab === 'BARCODE' && !result && (
          <div className="text-center">
             <h3 className="text-xl font-black text-slate-900 dark:text-white mb-4">Scan Product Barcode</h3>
             <p className="text-slate-500 font-medium mb-6 text-sm">Align the barcode inside the camera frame.</p>
             <div id="reader" className="mx-auto max-w-sm overflow-hidden rounded-[2rem] border-4 border-blue-100 dark:border-blue-900/30"></div>
          </div>
        )}

        {/* SEARCH TAB */}
        {!loading && activeTab === 'SEARCH' && !result && searchResults.length === 0 && (
          <div>
            <form onSubmit={handleSearch} className="flex gap-4">
               <input 
                 value={query} onChange={e => setQuery(e.target.value)} 
                 placeholder="Search global database (e.g. Oats, Banana)..." 
                 className="flex-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 rounded-2xl font-bold dark:text-white outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all"
               />
               <button type="submit" className="px-8 bg-emerald-500 text-white font-black rounded-2xl hover:bg-emerald-600 transition-colors">
                 Search
               </button>
            </form>
          </div>
        )}

        {/* SEARCH RESULTS */}
        {!loading && searchResults.length > 0 && !result && (
          <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar mt-6">
             <div className="flex justify-between items-center mb-4">
                <h4 className="font-bold text-slate-500">Found {searchResults.length} matches</h4>
                <button onClick={() => setSearchResults([])} className="text-red-500 font-bold text-sm"><X className="w-4 h-4 inline-block"/> Clear</button>
             </div>
             {searchResults.map((item, i) => (
                <div key={i} className="p-4 border border-slate-100 dark:border-slate-800 rounded-2xl flex justify-between items-center hover:border-emerald-300 transition-colors cursor-pointer" onClick={() => setResult(item)}>
                   <div>
                     <h5 className="font-black text-slate-900 dark:text-white text-lg">{item.name}</h5>
                     <span className="text-xs font-bold text-slate-500">{item.servingSize}</span>
                   </div>
                   <div className="text-right">
                     <span className="block font-black text-amber-500 text-xl">{item.calories} <span className="text-xs">kcal</span></span>
                   </div>
                </div>
             ))}
          </div>
        )}

        {/* RESULT CARD (READY TO SAVE) */}
        {!loading && result && (
           <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className="flex justify-between items-center mb-6">
               <h3 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                 <CheckCircle2 className="text-emerald-500" /> Log this Food?
               </h3>
               <button onClick={() => setResult(null)} className="p-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 rounded-full"><X className="w-5 h-5"/></button>
             </div>
             
             <div className="p-6 bg-slate-50 rounded-3xl border border-slate-200 dark:bg-slate-800/50 dark:border-slate-700/50 mb-6">
                <h4 className="text-2xl font-black text-center mb-6 capitalize">{result.name}</h4>
                <div className="grid grid-cols-4 gap-4 text-center">
                   <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-sm">
                      <span className="block text-2xl font-black text-slate-900 dark:text-white mb-1">{result.calories}</span>
                      <span className="text-[10px] font-black uppercase text-slate-400">Calories</span>
                   </div>
                   <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-2xl">
                      <span className="block text-xl font-black text-blue-600 dark:text-blue-400 mb-1">{result.protein}g</span>
                      <span className="text-[10px] font-black uppercase text-blue-400/80">Protein</span>
                   </div>
                   <div className="bg-emerald-50 dark:bg-emerald-900/20 p-4 rounded-2xl">
                      <span className="block text-xl font-black text-emerald-600 dark:text-emerald-400 mb-1">{result.carbs}g</span>
                      <span className="text-[10px] font-black uppercase text-emerald-400/80">Carbs</span>
                   </div>
                   <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-2xl">
                      <span className="block text-xl font-black text-amber-600 dark:text-amber-400 mb-1">{result.fats}g</span>
                      <span className="text-[10px] font-black uppercase text-amber-400/80">Fats</span>
                   </div>
                </div>
             </div>
             
             <button onClick={() => saveFood(result, activeTab)} className="w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black rounded-2xl text-lg hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-slate-900/20">
                Log {result.calories} kcal to Diary
             </button>
           </div>
        )}

      </div>
    </div>
  )
}
