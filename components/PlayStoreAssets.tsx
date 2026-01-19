
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";

const PlayStoreAssets: React.FC = () => {
  const [assets, setAssets] = useState<{title: string, shortDesc: string, fullDesc: string} | null>(null);
  const [loading, setLoading] = useState(false);

  const generateAssets = async () => {
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: (process as any).env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: "Generate Google Play Store listing assets for an app called 'Disciples of Jesus'. Include a Title (max 30 chars), a Short Description (max 80 chars), and a Full Description (max 4000 chars). Focus on spiritual growth, the words of Jesus, and community. Format as JSON with keys: title, shortDesc, fullDesc.",
        config: { responseMimeType: "application/json" }
      });
      setAssets(JSON.parse(response.text));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white space-y-6 shadow-2xl border border-amber-500/30">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-amber-500 rounded-2xl flex items-center justify-center text-amber-950 font-bold">GS</div>
        <div>
          <h3 className="text-lg font-serif font-bold text-amber-400">Play Store Listing</h3>
          <p className="text-[10px] text-slate-400 uppercase tracking-widest">Store Content Generator</p>
        </div>
      </div>

      {!assets ? (
        <button 
          onClick={generateAssets}
          disabled={loading}
          className="w-full bg-amber-600 hover:bg-amber-500 py-4 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all active:scale-95 disabled:opacity-50"
        >
          {loading ? "Generating Listing..." : "Generate Store Assets"}
        </button>
      ) : (
        <div className="space-y-6 animate-in fade-in duration-500 text-left">
          <div>
            <label className="text-[9px] font-bold text-amber-500 uppercase tracking-widest mb-1 block">App Title (Max 30)</label>
            <div className="bg-white/5 border border-white/10 p-4 rounded-xl text-sm font-medium select-all cursor-pointer hover:bg-white/10">
              {assets.title}
            </div>
          </div>
          <div>
            <label className="text-[9px] font-bold text-amber-500 uppercase tracking-widest mb-1 block">Short Description (Max 80)</label>
            <div className="bg-white/5 border border-white/10 p-4 rounded-xl text-sm leading-relaxed select-all cursor-pointer hover:bg-white/10">
              {assets.shortDesc}
            </div>
          </div>
          <div>
            <label className="text-[9px] font-bold text-amber-500 uppercase tracking-widest mb-1 block">Full Description</label>
            <div className="bg-white/5 border border-white/10 p-4 rounded-xl text-[11px] leading-relaxed h-32 overflow-y-auto select-all cursor-pointer hover:bg-white/10">
              {assets.fullDesc}
            </div>
          </div>
          <button 
            onClick={() => setAssets(null)}
            className="text-[9px] text-amber-500/50 hover:text-amber-500 font-bold uppercase tracking-[0.2em] w-full"
          >
            Regenerate Assets
          </button>
        </div>
      )}
    </div>
  );
};

export default PlayStoreAssets;
