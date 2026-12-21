import React, { useState, useEffect } from 'react';
import { TableProperties, UploadCloud, Plus, Trash2, CheckCircle, Search, FileEdit, Pencil } from 'lucide-react';

export default function ObserverView() {
  const [activeTab, setActiveTab] = useState('draft'); // 'draft' or 'table'
  const [bookName, setBookName] = useState('');
  const [quoteText, setQuoteText] = useState('');
  const [tableData, setTableData] = useState([]);
  const [toastMessage, setToastMessage] = useState(null);

  // Load existing table data if any
  useEffect(() => {
    const saved = localStorage.getItem('observer_draft_table');
    if (saved) {
      try {
        setTableData(JSON.parse(saved));
      } catch (e) {}
    }
  }, []);

  // Save table data automatically
  useEffect(() => {
    localStorage.setItem('observer_draft_table', JSON.stringify(tableData));
  }, [tableData]);

  // Listen for extractions from the global Shamela Widget
  useEffect(() => {
    const handleShamelaExtract = (e) => {
      const { book, quote } = e.detail;
      setBookName(book);
      setQuoteText(quote);
      setActiveTab('draft');
      showToast('تم استخراج الشاهد من المكتبة الشاملة بنجاح');
    };

    window.addEventListener('shamela_extract', handleShamelaExtract);
    return () => window.removeEventListener('shamela_extract', handleShamelaExtract);
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleSendToTable = () => {
    if (!bookName.trim() || !quoteText.trim()) {
      showToast('يرجى تعبئة اسم الكتاب ونص الشاهد');
      return;
    }
    
    const newEntry = {
      id: Date.now().toString(),
      bookName: bookName.trim(),
      quote: quoteText.trim(),
      timestamp: new Date().toLocaleString('ar-EG')
    };

    setTableData(prev => [...prev, newEntry]);
    setBookName('');
    setQuoteText('');
    setActiveTab('table');
    showToast('تمت الإضافة إلى جدول الرصد بنجاح');
  };

  const handleDeleteRow = (id) => {
    setTableData(prev => prev.filter(row => row.id !== id));
  };

  const handleEditRow = (row) => {
    setBookName(row.bookName);
    setQuoteText(row.quote);
    handleDeleteRow(row.id);
    setActiveTab('draft');
    showToast('تم نقل الشاهد إلى المسودة لتعديله');
  };

  const handleSubmitData = () => {
    if (tableData.length === 0) {
      showToast('جدول الرصد فارغ، لا يوجد ما يتم رفعه.');
      return;
    }

    const payload = {
      data: tableData,
      currentStage: 'Level 2',
      submittedAt: new Date().toISOString()
    };
    
    localStorage.setItem('mission_3_submission', JSON.stringify(payload));
    setTableData([]); // Clear table after submission
    localStorage.removeItem('observer_draft_table'); // Clear draft
    setActiveTab('draft');
    showToast('تم رفع إرسالية الرصد بنجاح إلى المنسق!');
  };

  return (
    <div className="space-y-4 sm:space-y-6 lg:space-y-8 max-w-6xl mx-auto animate-in fade-in duration-500">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 sm:top-24 lg:top-28 left-1/2 -translate-x-1/2 z-50 bg-[#0F172A] dark:bg-[#1E293B] text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-full border border-slate-700 shadow-xl backdrop-blur-md flex items-center gap-2 sm:gap-3 animate-in slide-in-from-top-4 max-w-[90vw]">
          <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#22C55E] shrink-0" />
          <span className="font-bold text-xs sm:text-sm truncate">{toastMessage}</span>
        </div>
      )}

      {/* ─── Header Section ─── */}
      <div className="bg-white dark:bg-[#151E32] rounded-2xl sm:rounded-3xl shadow-sm border border-slate-200 dark:border-[#26334D] border-t-4 border-t-[#4F46E5] dark:border-t-[#6366F1] p-5 sm:p-7 lg:p-10 relative overflow-hidden transition-colors duration-300">
        
        <div className="relative z-10 text-center mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold mb-2 text-[#0F172A] dark:text-[#F8FAFC] font-['Aref_Ruqaa']">إرسالية رصد (3)</h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-semibold">المسار التقني لرصد الشاهد ومعالجته ورفعه</p>
        </div>

        {/* ─── The 3 Main Action Buttons ─── */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">

          <button 
            onClick={() => setActiveTab('draft')}
            className={`flex flex-row sm:flex-col items-center sm:justify-center gap-4 sm:gap-0 p-4 sm:p-6 lg:p-7 rounded-xl sm:rounded-2xl border-2 transition-all duration-200 group ${
              activeTab === 'draft'
              ? 'bg-[#4F46E5]/5 dark:bg-[#6366F1]/15 border-[#4F46E5] dark:border-[#6366F1] shadow-sm' 
              : 'bg-[#F8FAFC] dark:bg-[#0B1120]/50 border-slate-200 dark:border-[#26334D] hover:border-[#4F46E5]/50 dark:hover:border-[#6366F1]/50'
            }`}
          >
            <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center sm:mb-3 transition-all duration-200 shrink-0 ${
              activeTab === 'draft'
              ? 'bg-[#4F46E5] text-white shadow-sm'
              : 'bg-[#4F46E5]/10 dark:bg-[#6366F1]/20 text-[#4F46E5] dark:text-[#818CF8] group-hover:bg-[#4F46E5] group-hover:text-white'
            }`}>
              <FileEdit className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <div className="text-right sm:text-center">
              <span className="font-bold text-base sm:text-lg text-[#0F172A] dark:text-[#F8FAFC] block">مسودة المعالجة</span>
              <span className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-1 block">أولاً: طلب الشاهد ومعالجته</span>
            </div>
          </button>

          <button 
            onClick={() => setActiveTab('table')}
            className={`flex flex-row sm:flex-col items-center sm:justify-center gap-4 sm:gap-0 p-4 sm:p-6 lg:p-7 rounded-xl sm:rounded-2xl border-2 transition-all duration-200 group ${
              activeTab === 'table' 
              ? 'bg-[#4F46E5]/5 dark:bg-[#6366F1]/15 border-[#4F46E5] dark:border-[#6366F1] shadow-sm' 
              : 'bg-[#F8FAFC] dark:bg-[#0B1120]/50 border-slate-200 dark:border-[#26334D] hover:border-[#4F46E5]/50 dark:hover:border-[#6366F1]/50'
            }`}
          >
            <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center sm:mb-3 transition-all duration-200 relative shrink-0 ${
              activeTab === 'table'
              ? 'bg-[#4F46E5] text-white shadow-sm'
              : 'bg-[#4F46E5]/10 dark:bg-[#6366F1]/20 text-[#4F46E5] dark:text-[#818CF8] group-hover:bg-[#4F46E5] group-hover:text-white'
            }`}>
              <TableProperties className="w-6 h-6 sm:w-7 sm:h-7" />
              {tableData.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#EA580C] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm">
                  {tableData.length}
                </span>
              )}
            </div>
            <div className="text-right sm:text-center">
              <span className="font-bold text-base sm:text-lg text-[#0F172A] dark:text-[#F8FAFC] block">فتح الجدول</span>
              <span className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-1 block">ثانياً: يضع الراصد الشاهد موضعه</span>
            </div>
          </button>

          <button 
            onClick={handleSubmitData}
            className="flex flex-row sm:flex-col items-center sm:justify-center gap-4 sm:gap-0 p-4 sm:p-6 lg:p-7 rounded-xl sm:rounded-2xl border-2 border-orange-200 dark:border-orange-500/30 bg-orange-50/50 dark:bg-orange-950/20 hover:border-[#EA580C] hover:bg-orange-50 dark:hover:bg-orange-950/40 transition-all duration-200 group"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#EA580C] group-hover:bg-[#C2410C] text-white flex items-center justify-center sm:mb-3 transition-all duration-200 shadow-sm shrink-0">
              <UploadCloud className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <div className="text-right sm:text-center">
              <span className="font-bold text-base sm:text-lg text-[#0F172A] dark:text-[#F8FAFC] block">رفع الجدول</span>
              <span className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-1 block">أخيراً: رفع المنجز إلى المنسق عبر المنصة</span>
            </div>
          </button>
        </div>
      </div>

      {/* ─── Main Content Area ─── */}
      <div className="bg-white dark:bg-[#151E32] rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-[#26334D] shadow-sm p-4 sm:p-6 lg:p-10 min-h-[300px] sm:min-h-[400px]">
        
        {/* ─── VIEW 1: DRAFTING AREA ─── */}
        {activeTab === 'draft' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-3xl mx-auto space-y-4 sm:space-y-6">
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#4F46E5]/10 dark:bg-[#6366F1]/20 flex items-center justify-center text-[#4F46E5] dark:text-[#818CF8] shrink-0">
                <Search className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC] font-['Aref_Ruqaa']">مسودة المعالجة (خارج الجدول)</h3>
            </div>
            
            <div className="space-y-2">
              <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300">اسم الكتاب / المصدر</label>
              <input 
                type="text" 
                value={bookName}
                onChange={(e) => setBookName(e.target.value)}
                placeholder="مثال: لسان العرب"
                className="w-full px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl text-[#0F172A] dark:text-[#F8FAFC] bg-[#F8FAFC] dark:bg-[#1E293B] border border-slate-200 dark:border-[#26334D] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/25 focus:border-[#4F46E5] dark:focus:border-[#6366F1] focus:bg-white dark:focus:bg-[#151E32] transition-all placeholder-slate-400 dark:placeholder-slate-500 text-sm sm:text-base"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300">الصق الشاهد هنا للتحرير والمعالجة</label>
              <textarea 
                value={quoteText}
                onChange={(e) => setQuoteText(e.target.value)}
                placeholder="قم بنسخ الشاهد من المكتبة الشاملة ولصقه هنا لمعالجته قبل إرساله للجدول..."
                rows={5}
                className="w-full px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl text-[#0F172A] dark:text-[#F8FAFC] bg-[#F8FAFC] dark:bg-[#1E293B] border border-slate-200 dark:border-[#26334D] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/25 focus:border-[#4F46E5] dark:focus:border-[#6366F1] focus:bg-white dark:focus:bg-[#151E32] transition-all placeholder-slate-400 dark:placeholder-slate-500 resize-y text-sm sm:text-base"
              />
            </div>

            <div className="pt-2 sm:pt-4">
              <button 
                onClick={handleSendToTable}
                className="w-full sm:w-auto sm:float-left bg-[#4F46E5] hover:bg-[#4338CA] text-white px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl font-bold shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                <Plus className="w-5 h-5" />
                إرسال إلى جدول الرصد
              </button>
              <div className="clear-both" />
            </div>
          </div>
        )}

        {/* ─── VIEW 2: OBSERVATION TABLE ─── */}
        {activeTab === 'table' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 sm:mb-6">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#4F46E5]/10 dark:bg-[#6366F1]/20 flex items-center justify-center text-[#4F46E5] dark:text-[#818CF8] shrink-0">
                  <TableProperties className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC] font-['Aref_Ruqaa']">جدول الرصد</h3>
              </div>
              <div className="text-xs sm:text-sm font-bold text-[#4F46E5] dark:text-[#818CF8] bg-[#4F46E5]/10 dark:bg-[#6366F1]/20 px-3 sm:px-4 py-1.5 rounded-full">
                إجمالي الشواهد: {tableData.length}
              </div>
            </div>

            {/* ─── Mobile Card View ─── */}
            <div className="block sm:hidden space-y-3">
              {tableData.length > 0 ? (
                tableData.map(row => (
                  <div key={row.id} className="bg-[#F8FAFC] dark:bg-[#0B1120]/60 border border-slate-200 dark:border-[#26334D] rounded-xl p-4 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-bold text-sm text-[#0F172A] dark:text-[#F8FAFC] block">{row.bookName}</span>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 block" dir="ltr">{row.timestamp}</span>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button 
                          onClick={() => handleEditRow(row)}
                          className="p-1.5 text-[#4F46E5] hover:bg-indigo-50 dark:text-[#818CF8] dark:hover:bg-indigo-950/40 rounded-lg transition-colors"
                          title="تعديل الشاهد"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDeleteRow(row.id)}
                          className="p-1.5 text-[#EF4444] hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40 rounded-lg transition-colors"
                          title="حذف الشاهد"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap border-t border-slate-200 dark:border-[#26334D] pt-3">{row.quote}</p>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 text-slate-400 dark:text-slate-500 font-semibold text-sm">
                  الجدول فارغ. قم بطلب الشاهد من المكتبة ومعالجته في المسودة أولاً.
                </div>
              )}
            </div>

            {/* ─── Desktop Table View ─── */}
            <div className="hidden sm:block overflow-x-auto rounded-xl border border-slate-200 dark:border-[#26334D]">
              <table className="w-full text-right text-sm sm:text-[15px] min-w-[500px]">
                <thead className="bg-[#F8FAFC] dark:bg-[#1E293B] border-b border-slate-200 dark:border-[#26334D]">
                  <tr>
                    <th className="px-4 sm:px-6 py-3.5 text-slate-700 dark:text-slate-200 font-bold w-[25%]">اسم الكتاب</th>
                    <th className="px-4 sm:px-6 py-3.5 text-slate-700 dark:text-slate-200 font-bold w-[60%]">نص الشاهد المعالج</th>
                    <th className="px-4 sm:px-6 py-3.5 text-slate-700 dark:text-slate-200 font-bold text-center w-[15%]">الإجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-[#26334D] bg-white dark:bg-[#151E32]">
                  {tableData.length > 0 ? (
                    tableData.map(row => (
                      <tr key={row.id} className="hover:bg-slate-50 dark:hover:bg-[#1E293B]/50 transition-colors">
                        <td className="px-4 sm:px-6 py-4">
                          <span className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">{row.bookName}</span>
                          <span className="block text-[11px] text-slate-500 dark:text-slate-400 mt-1" dir="ltr">{row.timestamp}</span>
                        </td>
                        <td className="px-4 sm:px-6 py-4">
                          <p className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">{row.quote}</p>
                        </td>
                        <td className="px-4 sm:px-6 py-4 text-center">
                          <div className="flex items-center justify-center gap-1 sm:gap-2">
                            <button 
                              onClick={() => handleEditRow(row)}
                              className="p-2 text-[#4F46E5] hover:bg-indigo-50 dark:text-[#818CF8] dark:hover:bg-indigo-950/40 rounded-lg transition-colors"
                              title="تعديل الشاهد"
                            >
                              <Pencil className="w-4 h-4 sm:w-5 sm:h-5 mx-auto" />
                            </button>
                            <button 
                              onClick={() => handleDeleteRow(row.id)}
                              className="p-2 text-[#EF4444] hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40 rounded-lg transition-colors"
                              title="حذف الشاهد"
                            >
                              <Trash2 className="w-4 h-4 sm:w-5 sm:h-5 mx-auto" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={3} className="px-6 py-16 text-center text-slate-400 dark:text-slate-500 font-semibold">
                        الجدول فارغ. قم بطلب الشاهد من المكتبة ومعالجته في المسودة أولاً.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {tableData.length > 0 && (
              <div className="mt-6 sm:mt-8">
                <button 
                  onClick={handleSubmitData}
                  className="w-full sm:w-auto bg-[#EA580C] hover:bg-[#C2410C] text-white px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl font-bold shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  <UploadCloud className="w-5 h-5" />
                  رفع الجدول إلى المنسق
                </button>
              </div>
            )}
          </div>
        )}
      </div>

    </div>
  );
}
