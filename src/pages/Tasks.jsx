import React, { useState } from 'react';
import { CheckCircle2, Clock, AlertCircle, FileText, Calendar } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const CardLayout = ({ children, title }) => (
  <div className="bg-white dark:bg-[#151E32] rounded-2xl sm:rounded-3xl shadow-sm border border-slate-200 dark:border-[#26334D] border-t-4 border-t-[#4F46E5] dark:border-t-[#6366F1] p-4 sm:p-6 lg:p-8 relative overflow-hidden transition-colors duration-300">
    <h3 className="text-xl sm:text-2xl lg:text-3xl font-['Aref_Ruqaa'] font-bold text-[#0F172A] dark:text-[#F8FAFC] mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-slate-200 dark:border-[#26334D] relative z-10">{title}</h3>
    <div className="relative z-10">
      {children}
    </div>
  </div>
);

const userTasks = [
  { id: 1, title: 'مراجعة شواهد الراصد الأول', description: 'يرجى تدقيق الشواهد المرفوعة في قسم العصر العباسي', deadline: '2026-07-01', status: 'جديدة' },
  { id: 2, title: 'تدقيق نحوي لكتاب العقد الفريد', description: 'مراجعة الباب الأول والثاني من الكتاب', deadline: '2026-07-05', status: 'قيد التنفيذ' },
  { id: 3, title: 'اعتماد الملاحظات من لجنة المراجعة', description: 'مراجعة ردود لجنة التدقيق والتحرير', deadline: '2026-06-30', status: 'قيد التنفيذ' },
  { id: 4, title: 'استكمال رفع شواهد العصر الأموي', description: 'رفع باقي الملفات المتبقية', deadline: '2026-06-25', status: 'منجزة' },
  { id: 5, title: 'التواصل مع المنسق الرئيسي', description: 'لمناقشة خطة العمل للأسبوع القادم', deadline: '2026-07-03', status: 'جديدة' },
];

export default function Tasks() {
  const { user } = useAuth();
  const [filter, setFilter] = useState('الكل');

  const filteredTasks = filter === 'الكل' ? userTasks : userTasks.filter(t => t.status === filter);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'جديدة':
        return <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950/50 text-[#4F46E5] dark:text-[#818CF8] border border-indigo-200 dark:border-indigo-800/60"><AlertCircle className="w-3 h-3 ml-1" /> {status}</span>;
      case 'قيد التنفيذ':
        return <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#FEF3C7] dark:bg-amber-950/40 text-[#B45309] dark:text-amber-400 border border-amber-200 dark:border-amber-800/60"><Clock className="w-3 h-3 ml-1" /> {status}</span>;
      case 'منجزة':
        return <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#DCFCE7] dark:bg-emerald-950/40 text-[#15803D] dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60"><CheckCircle2 className="w-3 h-3 ml-1" /> {status}</span>;
      default:
        return <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">{status}</span>;
    }
  };

  const stats = [
    { label: 'إجمالي المهام', value: userTasks.length, icon: FileText, color: 'text-[#4F46E5] dark:text-[#818CF8]', bg: 'bg-indigo-50 dark:bg-indigo-950/40' },
    { label: 'جديدة', value: userTasks.filter(t => t.status === 'جديدة').length, icon: AlertCircle, color: 'text-[#4F46E5] dark:text-[#818CF8]', bg: 'bg-indigo-50 dark:bg-indigo-950/40' },
    { label: 'قيد التنفيذ', value: userTasks.filter(t => t.status === 'قيد التنفيذ').length, icon: Clock, color: 'text-[#D97706] dark:text-amber-400', bg: 'bg-[#FEF3C7] dark:bg-amber-950/40' },
    { label: 'منجزة', value: userTasks.filter(t => t.status === 'منجزة').length, icon: CheckCircle2, color: 'text-[#16A34A] dark:text-emerald-400', bg: 'bg-[#DCFCE7] dark:bg-emerald-950/40' },
  ];

  return (
    <div className="space-y-8">
      
      {/* User Greeting & Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white dark:bg-[#151E32] rounded-2xl p-4 sm:p-6 flex items-center justify-between border border-slate-200 dark:border-[#26334D] shadow-sm transition-transform hover:-translate-y-0.5 duration-200">
            <div>
              <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm font-semibold mb-1">{stat.label}</p>
              <h4 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">{stat.value}</h4>
            </div>
            <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
              <stat.icon className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
          </div>
        ))}
      </div>

      <CardLayout title="جدول المهام الموكلة إليك">
        {/* Filters */}
        <div className="mb-4 sm:mb-6 flex items-center gap-4">
          <div className="flex bg-[#F1F5F9] dark:bg-[#0B1120] p-1.5 rounded-xl border border-slate-200 dark:border-[#26334D] overflow-x-auto gap-1">
            {['الكل', 'جديدة', 'قيد التنفيذ', 'منجزة'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 sm:px-5 py-2 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 ${
                  filter === f 
                    ? 'bg-[#4F46E5] text-white shadow-sm' 
                    : 'text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white hover:bg-white/70 dark:hover:bg-[#1E293B]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Tasks Table */}
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#26334D]">
          <table className="w-full text-[15px] text-right">
            <thead className="bg-[#F8FAFC] dark:bg-[#1E293B] border-b border-slate-200 dark:border-[#26334D]">
              <tr>
                <th className="px-4 sm:px-6 py-3.5 text-slate-700 dark:text-slate-200 font-bold w-1/2">تفاصيل المهمة</th>
                <th className="px-4 sm:px-6 py-3.5 text-slate-700 dark:text-slate-200 font-bold">تاريخ الاستحقاق</th>
                <th className="px-4 sm:px-6 py-3.5 text-center text-slate-700 dark:text-slate-200 font-bold">الحالة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-[#26334D] bg-white dark:bg-[#151E32]">
              {filteredTasks.length > 0 ? (
                filteredTasks.map(task => (
                  <tr key={task.id} className="hover:bg-slate-50 dark:hover:bg-[#1E293B]/50 transition-colors duration-150">
                    <td className="px-4 sm:px-6 py-4">
                      <p className="font-bold text-[#0F172A] dark:text-[#F8FAFC] text-sm sm:text-base mb-1">{task.title}</p>
                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">{task.description}</p>
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center text-slate-600 dark:text-slate-300 font-medium text-sm">
                        <Calendar className="w-4 h-4 ml-2 text-slate-400" />
                        <span dir="ltr">{task.deadline}</span>
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-center">
                      {getStatusBadge(task.status)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="px-8 py-14 text-center text-slate-400 dark:text-slate-500 font-semibold">
                    لا توجد مهام مطابقة للفلتر المحدد
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardLayout>
    </div>
  );
}
