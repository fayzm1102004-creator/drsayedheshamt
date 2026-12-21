import React, { useState, useEffect, useRef } from 'react';
import { Search, Book, Library, Loader2, AlertCircle, X, ChevronDown, CheckCircle2, Copy } from 'lucide-react';
import { searchShamela } from '../lib/scraperApi';

export default function ShamelaWidget({ onExtract }) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState([]);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [extractedIndex, setExtractedIndex] = useState(null);

  const panelRef = useRef(null);

  useEffect(() => {
    const handleOpenShamela = () => {
      setIsOpen(true);
    };

    window.addEventListener('open_shamela', handleOpenShamela);
    return () => {
      window.removeEventListener('open_shamela', handleOpenShamela);
    };
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    setError(null);
    setHasSearched(true);
    
    try {
      const data = await searchShamela(query.trim());
      setResults(data.results || []);
    } catch (err) {
      setError(err.message);
      setResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const handleExtract = (result, index) => {
    setExtractedIndex(index);
    if (onExtract) {
      onExtract(result.bookTitle, result.quoteText);
    }
    window.dispatchEvent(new CustomEvent('shamela_extract', { 
      detail: { book: result.bookTitle, quote: result.quoteText } 
    }));
    setTimeout(() => setExtractedIndex(null), 2000);
  };

  const handleCopy = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="fixed bottom-4 sm:bottom-6 left-4 sm:left-6 z-[100]" dir="rtl" ref={panelRef}>
      
      {/* Widget Panel */}
      {isOpen && (
        <div className="
          absolute bottom-16 left-0
          w-[calc(100vw-2rem)] sm:w-[380px] 
          h-[450px] sm:h-[550px]
          bg-white dark:bg-[#151E32] 
          rounded-2xl sm:rounded-3xl 
          shadow-[0_20px_50px_rgba(15,23,42,0.18)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.6)] 
          border border-slate-200 dark:border-[#26334D] 
          flex flex-col overflow-hidden 
          animate-widget-in origin-bottom-left
          z-[110]
        ">
          
          {/* Header - calm monochromatic indigo gradient */}
          <div className="bg-gradient-to-br from-[#4F46E5] to-[#6366F1] p-3.5 sm:p-4 flex items-center justify-between shadow-sm relative overflow-hidden">
            <div className="flex items-center gap-2.5 sm:gap-3 relative z-10">
              <div className="bg-white/15 p-2 rounded-xl backdrop-blur-sm">
                <Library className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <div>
                <h3 className="text-white font-bold font-['Aref_Ruqaa'] text-base sm:text-lg leading-tight">المكتبة الشاملة</h3>
                <p className="text-indigo-100 text-[10px] sm:text-xs">بحث واستخراج الشواهد</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="relative z-10 text-white/80 hover:text-white hover:bg-white/15 p-1.5 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search Area */}
          <div className="p-3 sm:p-4 bg-[#F8FAFC] dark:bg-[#0B1120] border-b border-slate-200 dark:border-[#26334D]">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="ابحث عن الشواهد أو الكتب..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-2.5 sm:py-3 rounded-xl bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-[#26334D] text-[#0F172A] dark:text-[#F8FAFC] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/25 focus:border-[#4F46E5] text-sm"
              />
              <button 
                type="submit"
                disabled={isSearching}
                className="absolute left-1.5 top-1.5 bottom-1.5 w-10 bg-[#4F46E5] hover:bg-[#4338CA] text-white rounded-lg flex items-center justify-center transition-colors disabled:opacity-50"
              >
                {isSearching ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
              </button>
            </form>
          </div>

          {/* Results Area */}
          <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 bg-[#F8FAFC] dark:bg-[#0B1120]/70">
            
            {isSearching && (
              <div className="flex flex-col items-center justify-center py-10 space-y-3 text-[#4F46E5] dark:text-[#818CF8]">
                <Loader2 className="w-8 h-8 animate-spin" />
                <p className="font-bold text-sm">جاري البحث في المكتبة...</p>
              </div>
            )}

            {error && !isSearching && (
              <div className="bg-[#FEE2E2] dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 rounded-xl p-3 sm:p-4 flex gap-3 text-[#DC2626] dark:text-red-400">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <p className="text-xs sm:text-sm font-medium">{error}</p>
              </div>
            )}

            {!isSearching && !error && hasSearched && results.length === 0 && (
              <div className="flex flex-col items-center justify-center py-10 text-center text-slate-500 dark:text-slate-400">
                <Search className="w-10 h-10 mb-3 opacity-30" />
                <p className="font-bold text-sm">لم يتم العثور على نتائج</p>
                <p className="text-xs mt-1">جرّب كلمات مفتاحية مختلفة</p>
              </div>
            )}

            {!isSearching && !error && !hasSearched && (
              <div className="flex flex-col items-center justify-center py-12 text-center text-slate-400 dark:text-slate-500">
                <Library className="w-12 h-12 mb-3 opacity-30" />
                <p className="text-sm font-medium">أدخل الكلمة للبحث في ملايين الصفحات</p>
              </div>
            )}

            {!isSearching && !error && results.length > 0 && (
              <div className="space-y-3">
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">تم العثور على {results.length} نتيجة (عرض سريع)</p>
                
                {results.map((result, idx) => (
                  <div key={idx} className="bg-white dark:bg-[#151E32] border border-slate-200 dark:border-[#26334D] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
                    <div className="p-3 bg-[#F8FAFC] dark:bg-[#1E293B] border-b border-slate-200 dark:border-[#26334D] flex justify-between items-start gap-2">
                      <div className="min-w-0">
                        <a href={result.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-[#4F46E5] dark:text-[#818CF8] text-xs sm:text-sm hover:underline line-clamp-1 block">
                          {result.bookTitle}
                        </a>
                        <p className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 mt-1 truncate">{result.referenceInfo}</p>
                      </div>
                      <Book className="w-4 h-4 text-[#4F46E5] dark:text-[#818CF8] shrink-0 mt-0.5" />
                    </div>
                    <div className="p-3 relative group">
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed text-justify line-clamp-4">
                        {result.quoteText}
                      </p>
                      
                      <div className="absolute top-2 left-2 flex gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => handleCopy(result.quoteText, idx)}
                          title="نسخ النص"
                          className="p-1.5 bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-[#26334D] rounded-md shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
                        >
                          {copiedIndex === idx ? <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>
                    <div className="p-2.5 border-t border-slate-100 dark:border-[#26334D] bg-[#F8FAFC]/60 dark:bg-[#0B1120]/40 flex justify-end">
                      <button 
                        onClick={() => handleExtract(result, idx)}
                        className={`text-xs font-bold px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
                          extractedIndex === idx 
                          ? 'bg-[#DCFCE7] text-[#15803D] dark:bg-emerald-950/50 dark:text-emerald-400' 
                          : 'bg-[#EA580C] hover:bg-[#C2410C] text-white shadow-sm'
                        }`}
                      >
                        {extractedIndex === idx ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" /> تم الاستخراج
                          </>
                        ) : (
                          'استخراج الشاهد'
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 z-[120] relative ${
          isOpen 
          ? 'bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 text-white' 
          : 'bg-gradient-to-br from-[#4F46E5] to-[#6366F1] hover:from-[#4338CA] hover:to-[#4F46E5] text-white'
        }`}
      >
        {isOpen ? <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6" /> : <Library className="w-5 h-5 sm:w-6 sm:h-6" />}
      </button>

    </div>
  );
}
