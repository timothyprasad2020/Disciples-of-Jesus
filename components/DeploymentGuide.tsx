
import React, { useState } from 'react';

const DeploymentGuide: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(1);

  const steps = [
    {
      id: 1,
      title: "1. Get a Public URL",
      icon: "🌐",
      content: (
        <div className="space-y-3">
          <p className="text-[11px] text-slate-600 leading-relaxed">
            Google needs to crawl your app. You must host this code on a public link.
          </p>
          <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 space-y-2">
            <p className="text-[10px] font-bold text-blue-800">The Vercel Method:</p>
            <ol className="text-[10px] text-blue-700 list-decimal ml-4 space-y-1">
              <li>Download your project files.</li>
              <li>Drop the folder into <a href="https://vercel.com" target="_blank" className="underline font-bold">Vercel</a>.</li>
              <li>You will get a link like <code>disciples.vercel.app</code>.</li>
            </ol>
          </div>
        </div>
      )
    },
    {
      id: 2,
      title: "2. Generate the .AAB",
      icon: "📦",
      content: (
        <div className="space-y-3">
          <p className="text-[11px] text-slate-600 leading-relaxed">
            Google Play requires an <strong>Android App Bundle (.aab)</strong>.
          </p>
          <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100 space-y-2">
            <ol className="text-[10px] text-amber-900 list-decimal ml-4 space-y-1">
              <li>Go to <a href="https://pwabuilder.com" target="_blank" className="text-amber-700 font-bold underline">PWABuilder.com</a>.</li>
              <li>Enter your <strong>Vercel URL</strong>.</li>
              <li>Click "Package for Store" -> "Android".</li>
              <li>Download the ZIP and keep the <code>.aab</code> file safe.</li>
            </ol>
          </div>
        </div>
      )
    },
    {
      id: 3,
      title: "3. Console Checklist",
      icon: "📋",
      content: (
        <div className="space-y-3">
          <p className="text-[11px] text-slate-600 leading-relaxed">
            Inside Google Play Console, you must complete the "Dashboard" tasks:
          </p>
          <div className="bg-slate-900 p-4 rounded-2xl text-white space-y-3">
            <ul className="text-[10px] text-slate-400 space-y-1">
              <li>• <strong>Privacy Policy:</strong> Provide a link to your policy.</li>
              <li>• <strong>Data Safety:</strong> Declare that you don't sell data.</li>
              <li>• <strong>App Content:</strong> Declare if you have News or COVID features (Select NO).</li>
              <li>• <strong>Store Listing:</strong> Copy-paste the text from the generator below!</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      id: 4,
      title: "4. The 20-Tester Rule",
      icon: "👥",
      content: (
        <div className="space-y-3">
          <p className="text-[11px] text-slate-600 leading-relaxed">
            Google now requires all new personal accounts to have testers.
          </p>
          <div className="bg-green-50 p-4 rounded-2xl border border-green-100 space-y-2">
            <p className="text-[10px] text-green-800 leading-tight">
              Go to <strong>Closed Testing</strong>, upload your <code>.aab</code>, and add 20 email addresses. They must "opt-in" and keep the app for 14 days. 
            </p>
            <p className="text-[9px] font-bold text-green-700 uppercase mt-2">After 14 days, you can go Live!</p>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm text-left space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-600 text-xl shadow-inner border border-amber-200">
            🎯
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest leading-none mb-1">Play Store Path</h3>
            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-[0.2em]">Step {activeStep} of 4</p>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="flex gap-2">
        {steps.map((s) => (
          <div 
            key={s.id} 
            className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${activeStep >= s.id ? 'bg-amber-500' : 'bg-slate-100'}`}
          />
        ))}
      </div>

      {/* Step Content */}
      <div className="min-h-[160px] animate-in fade-in slide-in-from-right-2 duration-300">
        <div className="flex items-center gap-2 mb-3">
           <span className="text-xl">{steps[activeStep-1].icon}</span>
           <h4 className="text-xs font-bold text-slate-800 uppercase tracking-widest">{steps[activeStep-1].title}</h4>
        </div>
        {steps[activeStep-1].content}
      </div>

      {/* Navigation */}
      <div className="flex gap-3 pt-4 border-t border-slate-50">
        <button 
          onClick={() => setActiveStep(Math.max(1, activeStep - 1))}
          disabled={activeStep === 1}
          className="flex-1 py-3 rounded-xl border border-slate-200 text-[10px] font-bold uppercase tracking-widest text-slate-400 disabled:opacity-30 transition-all active:scale-95"
        >
          Prev
        </button>
        <button 
          onClick={() => setActiveStep(Math.min(4, activeStep + 1))}
          className={`flex-1 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all active:scale-95 shadow-md ${
            activeStep === 4 
            ? 'bg-green-600 text-white shadow-green-100' 
            : 'bg-slate-800 text-white shadow-slate-200'
          }`}
        >
          {activeStep === 4 ? "Ready to Go!" : "Next Step"}
        </button>
      </div>

      <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
        <p className="text-[9px] text-slate-500 italic">
          Need a Privacy Policy? Use the tool below to help generate your store text.
        </p>
      </div>
    </div>
  );
};

export default DeploymentGuide;
