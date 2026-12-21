import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

export default function Landing() {
  return (
    <div className="h-screen w-full bg-[#0B1120] flex flex-col relative overflow-hidden font-sans selection:bg-[#4F46E5]/30">
      
      {/* 1. Deep Midnight Navy Background with Indigo & Orange ambient glows */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B1120] via-[#111936] to-[#0B1120] z-0"></div>
      <div className="absolute -top-32 right-1/4 w-[45vw] h-[45vw] max-w-[600px] max-h-[600px] bg-[#4F46E5]/20 rounded-full blur-[130px] pointer-events-none z-0"></div>
      <div className="absolute -bottom-32 left-1/4 w-[40vw] h-[40vw] max-w-[520px] max-h-[520px] bg-[#F97316]/15 rounded-full blur-[130px] pointer-events-none z-0"></div>

      {/* 2. Subtle Geometric Side Pattern */}
      <div className="absolute top-0 left-0 w-full md:w-[45vw] h-full bg-[url('data:image/svg+xml,%3Csvg width=\'120\' height=\'120\' viewBox=\'0 0 120 120\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23818cf8\' fill-opacity=\'0.07\'%3E%3Cpath d=\'M60 0L0 60l60 60 60-60L60 0zm0 10l40 40-40 40L20 50 60 10zm0 15l25 25-25 25-25-25 25-25zm0 10l15 15-15 15-15-15 15-15z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-70 z-0 pointer-events-none" style={{ WebkitMaskImage: 'linear-gradient(to right, black 20%, transparent 100%)' }}></div>
      <div className="absolute top-0 right-0 w-full md:w-[45vw] h-full bg-[url('data:image/svg+xml,%3Csvg width=\'120\' height=\'120\' viewBox=\'0 0 120 120\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23818cf8\' fill-opacity=\'0.07\'%3E%3Cpath d=\'M60 0L0 60l60 60 60-60L60 0zm0 10l40 40-40 40L20 50 60 10zm0 15l25 25-25 25-25-25 25-25zm0 10l15 15-15 15-15-15 15-15z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-70 z-0 pointer-events-none transform scale-x-[-1]" style={{ WebkitMaskImage: 'linear-gradient(to right, black 20%, transparent 100%)' }}></div>

      {/* 3. Top Header */}
      <header className="relative z-20 flex justify-end items-center px-6 md:px-16 py-6 w-full animate-in fade-in slide-in-from-top-8 duration-700">
        <h2 className="text-[#818CF8] font-['Aref_Ruqaa'] text-lg md:text-2xl tracking-wide">الجامع التاريخي لشواهد البحث في لغة القرآن الكريم</h2>
      </header>

      {/* 4. Main Content */}
      <main className="flex-1 relative z-10 flex flex-col items-center justify-center px-4 text-center">
        
        {/* Hero Title */}
        <h1 className="text-[2.75rem] md:text-[5rem] lg:text-[6.5rem] leading-[1.2] md:leading-[1.12] font-['Aref_Ruqaa'] font-bold mb-6 animate-in zoom-in-95 duration-700 delay-150">
          <span className="bg-clip-text text-transparent bg-gradient-to-l from-[#F8FAFC] via-[#C7D2FE] to-[#FB923C] drop-shadow-[0_12px_28px_rgba(15,23,42,0.7)]">
            الجامع التاريخى لشواهد
            <br />
            البحث فى لغة القرآن الكريم
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-base md:text-xl text-slate-300 max-w-3xl leading-relaxed font-semibold mb-10 animate-in slide-in-from-bottom-6 duration-700 delay-300">
          أهلاً بكم في الصرح الجامع للأدلة البحثية في لغة القرآن الكريم.
        </p>

        {/* Grand CTA Button (Indigo -> Orange Hero Gradient) */}
        <div className="animate-in slide-in-from-bottom-10 duration-700 delay-500">
          <Link 
            to="/login" 
            className="relative group px-12 md:px-14 py-4 md:py-5 bg-gradient-to-l from-[#4F46E5] via-[#6366F1] to-[#EA580C] rounded-full border border-white/20 shadow-[0_15px_45px_rgba(79,70,229,0.45)] transition-all duration-300 hover:scale-105 hover:shadow-[0_20px_60px_rgba(234,88,12,0.45)] overflow-hidden flex items-center justify-center cursor-pointer"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]"></div>
            <span className="text-[1.6rem] md:text-[2.25rem] font-['Aref_Ruqaa'] font-bold text-white relative z-10 drop-shadow-sm tracking-wide">
              دُخُولُ المِنَصَّةِ
            </span>
          </Link>
        </div>
      </main>

      {/* 5. Decorative Icon on Bottom Left */}
      <div className="absolute bottom-8 left-6 md:bottom-12 md:left-12 z-10 opacity-25 pointer-events-none">
        <BookOpen className="w-24 h-24 md:w-36 md:h-36 text-[#818CF8]" strokeWidth={0.75} />
      </div>

      {/* 6. Footer */}
      <footer className="relative z-20 py-4 text-center animate-in fade-in duration-700 delay-700">
        <p className="text-[11px] md:text-xs font-semibold text-slate-400 tracking-wider">
          جميع الحقوق محفوظة - جامع الشارقة التاريخي
        </p>
      </footer>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}} />
    </div>
  );
}
