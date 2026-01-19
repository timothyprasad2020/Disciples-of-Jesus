
import React, { useState } from 'react';

const DiscipleshipPartnering: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    place: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const subject = `Discipleship Partnership Request from ${formData.name}`;
    const body = `Name: ${formData.name}\nPlace: ${formData.place}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
    
    const mailtoLink = `mailto:timothyprasad2020@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    window.location.href = mailtoLink;
    setSubmitted(true);
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-right duration-500 pb-16">
      <div className="px-1 flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-serif font-bold text-slate-800 tracking-tight">Partnering</h2>
          <p className="text-slate-500 text-[11px] font-medium uppercase tracking-widest mt-1 italic">Join Our Mission</p>
        </div>
        <div className="bg-amber-100 p-2 rounded-xl text-amber-700">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
           </svg>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50 rounded-full -mr-16 -mt-16 opacity-40"></div>
        <div className="relative z-10">
          <p className="text-slate-600 text-sm leading-relaxed mb-8 font-serif italic">
            "Go therefore and make disciples of all nations..." 
            <br/><span className="text-[10px] font-bold text-amber-600 uppercase tracking-widest mt-2 block">— Matthew 28:19</span>
          </p>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Your Name</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Place</label>
                  <input 
                    type="text" 
                    name="place"
                    required
                    value={formData.place}
                    onChange={handleChange}
                    placeholder="City / Country"
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Email</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Short Message</label>
                <textarea 
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us how you'd like to partner with us..."
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all resize-none"
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-amber-600 text-white font-bold py-5 rounded-2xl shadow-lg shadow-amber-200 hover:bg-amber-700 active:scale-95 transition-all text-xs uppercase tracking-[0.2em] mt-4"
              >
                Send Message
              </button>
            </form>
          ) : (
            <div className="text-center py-12 animate-in zoom-in duration-500">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-serif font-bold text-slate-800 mb-2">Message Prepared</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-8 px-4">
                Your partnership request has been prepared in your email app. Please send it to <span className="text-amber-600 font-bold">timothyprasad2020@gmail.com</span> to complete your request.
              </p>
              <button 
                onClick={() => setSubmitted(false)}
                className="text-amber-600 text-[10px] font-bold uppercase tracking-widest hover:underline"
              >
                Edit message and try again
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-full h-1 bg-amber-500"></div>
        <div className="relative z-10 flex flex-col items-center text-center">
           <h4 className="text-lg font-serif font-bold text-amber-400 mb-2 italic">Direct Contact</h4>
           <p className="text-slate-400 text-xs mb-6">If you prefer direct communication, you can always reach out to us at:</p>
           <a 
             href="mailto:timothyprasad2020@gmail.com" 
             className="bg-white/10 hover:bg-white/20 transition-all border border-white/20 px-6 py-4 rounded-2xl flex items-center gap-3 group"
           >
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-500 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
             </svg>
             <span className="text-sm font-medium">timothyprasad2020@gmail.com</span>
           </a>
        </div>
      </div>
    </div>
  );
};

export default DiscipleshipPartnering;
