
import React, { useState } from 'react';

const DeploymentGuide: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(1);

  const steps = [
    {
      id: 1,
      title: "1. Download Files",
      icon: "📥",
      content: (
        <div className="space-y-3">
          <p className="text-[11px] text-slate-600 leading-relaxed">
            Download the project as a ZIP. Ensure your local folder structure has <code>index.html</code>, <code>index.tsx</code>, and <code>netlify.toml</code> at the top level.
          </p>
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
            <p className="text-[10px] font-bold text-slate-700">Crucial Files Check:</p>
            <ul className="text-[9px] text-slate-500 space-y-1">
              <li>✅ index.html (Includes entry script)</li>
              <li>✅ netlify.toml (Fixes routing)</li>
              <li>✅ manifest.json (For PWA install)</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      id: 2,
      title: "2. Deploy to Netlify",
      icon: "🚀",
      content: (
        <div className="space-y-3">
          <p className="text-[11px] text-slate-600 leading-relaxed">
            Drag the entire folder to the Netlify "Sites" area.
          </p>
          <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 space-y-2">
            <p className="text-[10px] text-blue-800 font-bold">Fixing Blank Screen:</p>
            <p className="text-[9px] text-blue-700 leading-tight">
              The updated <code>index.html</code> now explicitly calls <code>index.tsx</code>. If you still see a blank screen, ensure <code>index.tsx</code> is in the root directory.
            </p>
          </div>
        </div>
      )
    },
    {
      id: 3,
      title: "3. App Secret Key",
      icon: "🔑",
      content: (
        <div className="space-y-3">
          <p className="text-[11px] text-slate-600 leading-relaxed">
            AI features require the API key to be set in the Netlify Dashboard.
          </p>
          <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100 space-y-2">
            <ol className="text-[10px] text-amber-900 list-decimal ml-4 space-y-1">
              <li>Site Settings -> Environment variables.</li>
              <li>Add <strong>API_KEY</strong>.</li>
              <li><strong>IMPORTANT:</strong> Go to "Deploys" and click <strong>Trigger deploy -> Clear cache and deploy site</strong> for the key to take effect.</li>
            </ol>
          </div>
        </div>
      )
    },
    {
      id: 4,
      title: "4. AAB Generation",
      icon: "📦",
      content: (
        <div className="space-y-3">
          <p className="text-[11px] text-slate-600 leading-relaxed">
            Once your Netlify link is working and the app is visible:
          </p>
          <div className="bg-green-50 p-4 rounded-2xl border border-green-100 space-y-2">
            <ol className="text-[10px] text-green-900 list-decimal ml-4 space-y-1">
              <li>Use your <code>.netlify.app</code> URL in <a href="https://pwabuilder.com" target="_blank" className="font-bold underline">PWABuilder</a>.</li>
              <li>Download the Android package.</li>
              <li>Upload the <code>.aab</code> to Google Play Console.</li>
            </ol>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm text-left space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-teal-100 rounded-2xl flex items-center justify-center text-teal-600 text-xl shadow-inner border border-teal-200">
            ◈
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest leading-none mb-1">Netlify Fix</h3>
            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-[0.2em]">Deployment Guide</p>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="flex gap-2">
        {steps.map((s) => (
          <div 
            key={s.id} 
            className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${activeStep >= s.id ? 'bg-teal-500' : 'bg-slate-100'}`}
          />
        ))}
      </div>

      <div className="min-h-[160px]">
        <div className="flex items-center gap-2 mb-3">
           <span className="text-xl">{steps[activeStep-1].icon}</span>
           <h4 className="text-xs font-bold text-slate-800 uppercase tracking-widest">{steps[activeStep-1].title}</h4>
        </div>
        {steps[activeStep-1].content}
      </div>

      <div className="flex gap-3 pt-4 border-t border-slate-50">
        <button 
          onClick={() => setActiveStep(Math.max(1, activeStep - 1))}
          disabled={activeStep === 1}
          className="flex-1 py-3 rounded-xl border border-slate-200 text-[10px] font-bold uppercase tracking-widest text-slate-400 disabled:opacity-30 transition-all active:scale-95"
        >
          Back
        </button>
        <button 
          onClick={() => setActiveStep(Math.min(4, activeStep + 1))}
          className={`flex-1 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all active:scale-95 shadow-md ${
            activeStep === 4 
            ? 'bg-green-600 text-white shadow-green-100' 
            : 'bg-slate-800 text-white shadow-slate-200'
          }`}
        >
          {activeStep === 4 ? "Done!" : "Next"}
        </button>
      </div>
    </div>
  );
};

export default DeploymentGuide;
