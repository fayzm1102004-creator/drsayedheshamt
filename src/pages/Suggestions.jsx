import React, { useState, useEffect } from 'react';
import * as Toast from '@radix-ui/react-toast';
import { Send, MessageSquarePlus, Mail, Calendar as CalendarIcon, User, Inbox, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Suggestions() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'developer';
  
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ title: '', category: 'عام', description: '' });
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    if (isAdmin) {
      const saved = localStorage.getItem('system_complaints');
      if (saved) {
        setComplaints(JSON.parse(saved));
      }
    }
  }, [isAdmin]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      const newComplaint = {
        id: Date.now(),
        title: formData.title,
        category: formData.category,
        description: formData.description,
        date: new Date().toLocaleDateString('ar-EG'),
        senderName: user?.name || 'مستخدم غير معروف',
        senderEmail: user?.email || 'بدون إيميل',
        status: 'جديدة'
      };

      const existing = localStorage.getItem('system_complaints');
      const complaintsArray = existing ? JSON.parse(existing) : [];
      complaintsArray.unshift(newComplaint);
      localStorage.setItem('system_complaints', JSON.stringify(complaintsArray));

      setIsSubmitting(false);
      setOpen(false); 
      setTimeout(() => {
        setOpen(true);
        setFormData({ title: '', category: 'عام', description: '' });
      }, 100);
    }, 800);
  };

  if (isAdmin) {
    return (
      <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in duration-500 py-2">
        <div className="flex items-center gap-4 mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#4F46E5] text-white shadow-sm">
            <Inbox className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-3xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] font-['Aref_Ruqaa']">صندوق الوارد للإدارة</h2>
            <p className="text-slate-500 dark:text-slate-400 font-semibold mt-1">الشكاوى والاقتراحات المرسلة من المستخدمين</p>
          </div>
        </div>

        <div className="bg-white dark:bg-[#151E32] rounded-2xl sm:rounded-3xl shadow-sm border border-slate-200 dark:border-[#26334D] p-6 sm:p-8">
          {complaints.length === 0 ? (
            <div className="text-center py-16">
              <Inbox className="w-16 h-16 mx-auto text-slate-300 dark:text-slate-600 mb-4" />
              <p className="text-lg font-bold text-slate-400 dark:text-slate-400">لا توجد شكاوى أو اقتراحات حالياً</p>
            </div>
          ) : (
            <div className="grid gap-5">
              {complaints.map(comp => (
                <div key={comp.id} className="bg-[#F8FAFC] dark:bg-[#0B1120]/60 p-6 rounded-2xl border border-slate-200 dark:border-[#26334D] transition-colors">
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <div>
                      <span className="inline-block px-3 py-1 bg-indigo-50 dark:bg-indigo-950/50 text-[#4F46E5] dark:text-[#818CF8] text-xs font-bold rounded-full mb-2 border border-indigo-200 dark:border-indigo-800/60">{comp.category}</span>
                      <h3 className="text-xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">{comp.title}</h3>
                    </div>
                    <div className="flex items-center text-sm font-semibold text-slate-500 dark:text-slate-400 bg-white dark:bg-[#151E32] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-[#26334D]">
                      <CalendarIcon className="w-4 h-4 ml-2" />
                      {comp.date}
                    </div>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-5 bg-white dark:bg-[#151E32] p-4 rounded-xl border border-slate-200/70 dark:border-[#26334D]">
                    {comp.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-slate-200 dark:border-[#26334D] text-sm font-semibold text-slate-600 dark:text-slate-400">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-[#4F46E5] dark:text-[#818CF8]" />
                      <span>{comp.senderName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[#4F46E5] dark:text-[#818CF8]" />
                      <span dir="ltr">{comp.senderEmail}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Normal User View
  return (
    <Toast.Provider swipeDirection="right">
      <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500 py-2">
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#4F46E5]/10 dark:bg-[#6366F1]/20 text-[#4F46E5] dark:text-[#818CF8] mb-3">
            <MessageSquarePlus className="w-7 h-7" />
          </div>
          <h2 className="text-3xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] font-['Aref_Ruqaa']">قسم الشكاوى والاقتراحات</h2>
          <p className="text-slate-500 dark:text-slate-400 font-semibold mt-2 text-base">نحن نثمن رأيك. يسعدنا استقبال مقترحاتكم البناءة لتطوير منصة المعجم التاريخي.</p>
        </div>

        <div className="bg-white dark:bg-[#151E32] rounded-2xl sm:rounded-3xl shadow-sm border border-slate-200 dark:border-[#26334D] border-t-4 border-t-[#4F46E5] dark:border-t-[#6366F1] p-6 sm:p-10 relative overflow-hidden transition-colors duration-300">
          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">عنوان الاقتراح أو الشكوى</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full px-4 py-3 bg-[#F8FAFC] dark:bg-[#1E293B] border border-slate-200 dark:border-[#26334D] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/25 focus:border-[#4F46E5] dark:focus:border-[#6366F1] focus:bg-white dark:focus:bg-[#151E32] transition-all text-[#0F172A] dark:text-[#F8FAFC] font-medium placeholder-slate-400 dark:placeholder-slate-500"
                  placeholder="أدخل عنواناً موجزاً وواضحاً..."
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">التصنيف الرئيسي</label>
                <div className="relative">
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full px-4 py-3 bg-[#F8FAFC] dark:bg-[#1E293B] border border-slate-200 dark:border-[#26334D] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/25 focus:border-[#4F46E5] dark:focus:border-[#6366F1] focus:bg-white dark:focus:bg-[#151E32] transition-all text-[#0F172A] dark:text-[#F8FAFC] font-medium appearance-none cursor-pointer"
                  >
                    <option>عام (مقترح عام)</option>
                    <option>مشكلة تقنية في النظام</option>
                    <option>اقتراح لتطوير واجهة المستخدم</option>
                    <option>استفسار علمي أو لغوي</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center px-4 text-slate-400">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">التفاصيل والشرح</label>
              <textarea
                required
                rows={6}
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full px-4 py-3.5 bg-[#F8FAFC] dark:bg-[#1E293B] border border-slate-200 dark:border-[#26334D] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/25 focus:border-[#4F46E5] dark:focus:border-[#6366F1] focus:bg-white dark:focus:bg-[#151E32] transition-all text-[#0F172A] dark:text-[#F8FAFC] font-medium placeholder-slate-400 dark:placeholder-slate-500 resize-y"
                placeholder="يرجى كتابة كافة التفاصيل المتعلقة بمقترحك أو الشكوى هنا ليتمكن الفريق المختص من مراجعتها بدقة..."
              />
            </div>

            <div className="flex justify-end pt-4 border-t border-slate-200 dark:border-[#26334D]">
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-[#4F46E5] hover:bg-[#4338CA] text-white font-bold px-8 py-3.5 rounded-xl shadow-sm hover:shadow-md focus:outline-none focus:ring-4 focus:ring-[#4F46E5]/25 transition-all duration-200 flex items-center gap-3 disabled:opacity-70"
              >
                {isSubmitting ? 'جاري الإرسال...' : 'إرسال الطلب'} <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </div>

      <Toast.Root
        className="bg-white dark:bg-[#151E32] border border-emerald-200 dark:border-emerald-800/60 rounded-2xl shadow-xl p-5 grid grid-cols-[auto_max-content] items-center gap-x-4 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:slide-in-from-bottom-[50px] data-[state=closed]:slide-out-to-bottom-[50px] data-[state=open]:fade-in data-[state=closed]:fade-out duration-300"
        open={open}
        onOpenChange={setOpen}
      >
        <div className="flex gap-4 items-center">
           <div className="bg-[#DCFCE7] dark:bg-emerald-950/60 p-2.5 rounded-full shrink-0">
             <CheckCircle2 className="w-6 h-6 text-[#16A34A] dark:text-emerald-400" />
           </div>
           <div>
             <Toast.Title className="font-bold text-[#0F172A] dark:text-[#F8FAFC] text-[15px]">تم الإرسال بنجاح</Toast.Title>
             <Toast.Description className="mt-1 text-[13px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
               شكرًا لك. لقد تم استلام مقترحك وسيقوم الفريق بمراجعته.
             </Toast.Description>
           </div>
        </div>
        
        <Toast.Close className="absolute top-3 left-3 text-slate-400 hover:text-slate-700 dark:hover:text-white bg-slate-100 dark:bg-[#1E293B] p-1.5 rounded-md transition-colors">
          <span aria-hidden>
             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </span>
        </Toast.Close>
      </Toast.Root>
      <Toast.Viewport className="fixed bottom-10 left-10 flex flex-col p-6 gap-2 w-[420px] max-w-[100vw] m-0 list-none z-[100] outline-none" />
    </Toast.Provider>
  );
}
