import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (login(email, password)) {
      if (email === 'developer@sharjah.com') {
        navigate('/suggestions');
      } else {
        navigate('/dashboard');
      }
    } else {
      setError('البريد الإلكتروني أو كلمة المرور غير صحيحة. يرجى التحقق من بيانات الدخول.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] dark:bg-[#0B1120] px-4 py-12 transition-colors duration-300 selection:bg-[#4F46E5]/20 relative overflow-hidden">
      
      {/* Subtle Ambient Glows */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#4F46E5]/10 dark:bg-[#4F46E5]/15 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#F97316]/10 dark:bg-[#F97316]/10 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Theme Toggle */}
      <button 
        onClick={toggleTheme}
        className="absolute top-6 left-6 p-3.5 text-slate-600 dark:text-slate-300 bg-white dark:bg-[#151E32] rounded-full shadow-sm hover:shadow-md hover:text-[#4F46E5] dark:hover:text-[#818CF8] transition-all duration-200 border border-slate-200 dark:border-[#26334D] z-20"
        title={theme === 'light' ? 'تفعيل الوضع الداكن' : 'تفعيل الوضع الفاتح'}
      >
        {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
      </button>

      {/* Main Login Card */}
      <div className="max-w-md w-full space-y-7 bg-white dark:bg-[#151E32] p-8 sm:p-10 rounded-3xl shadow-xl border border-slate-200 dark:border-[#26334D] relative overflow-hidden transition-colors duration-300 z-10">
        
        {/* Top Accent Gradient Bar (Indigo -> Orange) */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-l from-[#4F46E5] via-[#6366F1] to-[#F97316]"></div>

        <div className="text-center pb-2 relative z-10">
          <h2 className="mt-2 text-4xl font-['Aref_Ruqaa'] font-bold text-[#4F46E5] dark:text-[#818CF8] leading-normal">الجامع التاريخى</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 font-semibold tracking-wide">لشواهد البحث فى لغة القرآن الكريم</p>
        </div>
        
        {error && (
          <div className="bg-[#FEE2E2] dark:bg-red-950/40 border-r-4 border-[#EF4444] text-[#DC2626] dark:text-red-400 p-4 rounded-xl text-sm" role="alert">
            <p className="font-bold mb-1">خطأ في المصادقة</p>
            <p>{error}</p>
          </div>
        )}

        <form className="mt-6 space-y-5 relative z-10" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">البريد الإلكتروني</label>
              <input
                type="email"
                required
                className="appearance-none block w-full px-4 py-3 bg-[#F8FAFC] dark:bg-[#1E293B] border border-slate-200 dark:border-[#26334D] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/25 focus:border-[#4F46E5] dark:focus:border-[#6366F1] focus:bg-white dark:focus:bg-[#151E32] transition-all duration-200 text-[#0F172A] dark:text-[#F8FAFC] placeholder-slate-400 sm:text-sm"
                placeholder="أدخل بريدك الإلكتروني"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">كلمة المرور</label>
              <input
                type="password"
                required
                className="appearance-none block w-full px-4 py-3 bg-[#F8FAFC] dark:bg-[#1E293B] border border-slate-200 dark:border-[#26334D] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/25 focus:border-[#4F46E5] dark:focus:border-[#6366F1] focus:bg-white dark:focus:bg-[#151E32] transition-all duration-200 text-[#0F172A] dark:text-[#F8FAFC] placeholder-slate-400 sm:text-sm"
                placeholder="أدخل كلمة المرور"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div className="pt-1">
            <button
              type="submit"
              className="w-full flex justify-center py-3.5 px-4 text-[15px] font-bold rounded-xl text-white bg-[#4F46E5] hover:bg-[#4338CA] focus:outline-none focus:ring-4 focus:ring-[#4F46E5]/25 shadow-sm hover:shadow-md transition-all duration-200"
            >
              تسجيل الدخول
            </button>
          </div>
        </form>

        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-[#26334D] relative z-10">
          <h3 className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4 text-center">حسابات النظام واللجان (للمعاينة)</h3>
          <div className="grid grid-cols-2 gap-3.5">
            <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-2.5">
              <li className="flex flex-col"><span className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">الراصد</span> <span className="text-[#4F46E5] dark:text-[#818CF8]">observer1@sharjah.com</span></li>
              <li className="flex flex-col"><span className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">المنسق</span> <span className="text-[#4F46E5] dark:text-[#818CF8]">coordinator1@sharjah.com</span></li>
              <li className="flex flex-col"><span className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">لجنة المراجعة</span> <span className="text-[#4F46E5] dark:text-[#818CF8]">review@sharjah.com</span></li>
              <li className="flex flex-col"><span className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">لجنة الاستدراك</span> <span className="text-[#4F46E5] dark:text-[#818CF8]">correction@sharjah.com</span></li>
              <li className="flex flex-col"><span className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">المنسق الرئيس</span> <span className="text-[#4F46E5] dark:text-[#818CF8]">main@sharjah.com</span></li>
            </ul>
            <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-2.5">
              <li className="flex flex-col"><span className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">لجنة التدقيق والتحرير</span> <span className="text-[#4F46E5] dark:text-[#818CF8]">auditor@sharjah.com</span></li>
              <li className="flex flex-col"><span className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">اللجنة العلمية</span> <span className="text-[#4F46E5] dark:text-[#818CF8]">scientific@sharjah.com</span></li>
              <li className="flex flex-col"><span className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">لجنة الاعتماد</span> <span className="text-[#4F46E5] dark:text-[#818CF8]">approval@sharjah.com</span></li>
              <li className="flex flex-col"><span className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">المشرف المساعد</span> <span className="text-[#4F46E5] dark:text-[#818CF8]">assistant@sharjah.com</span></li>
              <li className="flex flex-col"><span className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">المشرف العام</span> <span className="text-[#EA580C] dark:text-orange-400">admin@sharjah.com</span></li>
              <li className="flex flex-col"><span className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">المبرمج</span> <span className="text-[#EA580C] dark:text-orange-400">developer@sharjah.com</span></li>
            </ul>
          </div>
          <p className="text-[11px] text-center text-slate-400 dark:text-slate-500 mt-4 font-medium">(كلمة المرور لجميع الحسابات: 123456)</p>
        </div>
      </div>
    </div>
  );
}
