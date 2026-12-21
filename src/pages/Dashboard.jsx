import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useWorkflow } from '../context/WorkflowContext';
import { 
  UploadCloud, CheckCircle2, XCircle, 
  Send, ExternalLink, Download
} from 'lucide-react';

export default function Dashboard() {
  const { role } = useAuth();

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-7xl mx-auto pb-16 pt-2">
      {role === 'level1' && <ObserverView />}
      {role === 'level2' && <CoordinatorView />}
      {role === 'review_committee' && <ReviewCommitteeView />}
      {role === 'correction_committee' && <CorrectionCommitteeView />}
      {role === 'level3' && <MainCoordinatorView />}
      {role === 'level4' && <AuditorView />}
      {role === 'scientific_committee' && <ScientificCommitteeView />}
      {role === 'approval_committee' && <ApprovalCommitteeView />}
      {role === 'level5' && <AssistantSupervisorView />}
      {role === 'level6' && <GeneralSupervisorView />}
    </div>
  );
}

// ----------------------------------------------------
// SHARED COMPONENTS
// ----------------------------------------------------
const approveBtnClass =
  "px-4 py-2 rounded-xl text-xs font-bold bg-[#16A34A] hover:bg-[#15803D] dark:bg-emerald-600/20 text-white dark:text-emerald-400 border border-transparent dark:border-emerald-500/40 dark:hover:bg-[#16A34A] dark:hover:text-white w-full transition-all duration-200 shadow-sm";

const rejectBtnClass =
  "px-4 py-2 rounded-xl text-xs font-bold bg-white dark:bg-[#1E293B] text-[#DC2626] dark:text-red-400 border border-red-200 dark:border-red-900/50 hover:bg-red-50 dark:hover:bg-red-950/40 w-full transition-all duration-200";

function RejectionModal({ isOpen, onClose, onConfirm }) {
  const [reason, setReason] = useState('');

  useEffect(() => {
    if (isOpen) setReason('');
  }, [isOpen]);

  if (!isOpen) return null;

  const handleConfirm = () => {
    if (!reason.trim()) return;
    onConfirm(reason);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 dark:bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-[#151E32] rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 dark:border-[#26334D] border-t-4 border-t-[#EF4444] p-6 sm:p-8 max-w-lg w-full relative overflow-hidden animate-in zoom-in-95 duration-200">
        <h3 className="text-2xl sm:text-[1.75rem] font-['Aref_Ruqaa'] font-bold text-[#0F172A] dark:text-[#F8FAFC] mb-2 relative z-10 flex items-center gap-3">
          <XCircle className="w-7 h-7 text-[#EF4444]" />
          طلب تعديل على الملف
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 relative z-10 font-medium">يرجى توضيح سبب إرجاع الملف للزميل السابق ليتم تدارك الأخطاء.</p>
        
        <div className="relative z-10 space-y-5">
          <div>
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">سبب طلب التعديل أو الملاحظات</label>
            <textarea 
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full h-32 px-4 py-3 bg-[#F8FAFC] dark:bg-[#1E293B] border border-slate-200 dark:border-[#26334D] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/25 focus:border-[#4F46E5] dark:text-slate-100 transition-all text-slate-800 resize-none font-medium"
              placeholder="يرجى كتابة الملاحظات بدقة..."
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button onClick={onClose} className="px-6 py-2.5 rounded-xl text-sm font-bold bg-slate-100 dark:bg-[#1E293B] hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors">إلغاء</button>
            <button onClick={handleConfirm} disabled={!reason.trim()} className="px-6 py-2.5 rounded-xl text-sm font-bold bg-[#EF4444] hover:bg-[#DC2626] text-white flex items-center gap-2 transition-all duration-200 shadow-sm disabled:opacity-50">
              تأكيد وإرجاع <Send className="w-4 h-4 rotate-180" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const RejectReason = ({ history }) => {
  if (!history || history.length === 0) return null;
  const lastRejection = history[0];
  if (lastRejection.action !== 'reject') return null;
  
  return (
    <p className="text-xs text-[#DC2626] dark:text-red-400 mt-2 font-semibold flex flex-col gap-1 bg-[#FEE2E2]/60 dark:bg-red-950/30 p-3 rounded-xl border border-red-200/80 dark:border-red-900/40">
      <span className="text-[10px] text-red-500/90 dark:text-red-400/80 uppercase tracking-wider">ملاحظات التعديل:</span>
      <span className="leading-relaxed">{lastRejection.reason}</span>
    </p>
  );
};

const ParallelBadge = ({ status }) => {
  if (status === 'approved') return <span className="px-4 py-2 rounded-xl text-xs font-bold border bg-[#DCFCE7] dark:bg-emerald-950/40 text-[#15803D] dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/60 flex items-center justify-center gap-1.5 w-full"><CheckCircle2 className="w-4 h-4"/> تم القبول</span>;
  if (status === 'rejected') return <span className="px-4 py-2 rounded-xl text-xs font-bold border bg-[#FEE2E2] dark:bg-red-950/40 text-[#DC2626] dark:text-red-400 border-red-200 dark:border-red-800/60 flex items-center justify-center gap-1.5 w-full"><XCircle className="w-4 h-4"/> محتاج تعديل</span>;
  return null;
};

const FileLink = ({ file }) => {
  const handleDownload = () => {
    if (file.fileData) {
      const a = document.createElement('a');
      a.href = file.fileData;
      a.download = file.name;
      a.click();
    } else {
      const blob = new Blob(["هذا ملف تجريبي للعرض فقط نظراً لأنه من البيانات الافتراضية الأولية للمنصة."], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = file.name;
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  const handleOpen = () => {
    if (file.fileData) {
      const w = window.open();
      if (w) {
        w.document.write(`<iframe src="${file.fileData}" frameborder="0" style="border:0; top:0px; left:0px; bottom:0px; right:0px; width:100%; height:100%; position:absolute;" allowfullscreen></iframe>`);
        w.document.title = file.name;
      }
    } else {
      const w = window.open();
      if (w) {
        w.document.write(`
          <div style="display:flex; justify-content:center; align-items:center; height:100vh; font-family:system-ui, sans-serif; background:#F8FAFC; color:#0F172A; flex-direction:column; gap:20px;">
            <svg width="90" height="90" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
            <h2 style="font-size: 26px; margin: 0; font-weight: bold;">${file.name}</h2>
            <p style="color: #64748B; font-size: 16px;">هذا الملف هو بيان تجريبي (Mock Data). يمكنك رفع ملفات حقيقية من حساب الراصد لتجربة فتحها.</p>
          </div>
        `);
        w.document.title = file.name;
      }
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-3">
        <span className="text-[#0F172A] dark:text-[#F8FAFC] text-[15px]">{file.name}</span>
        <div className="flex gap-1.5 opacity-85 hover:opacity-100 transition-opacity">
          <button onClick={handleOpen} title="فتح ومعاينة الملف" className="p-2 text-[#4F46E5] dark:text-[#818CF8] hover:text-white bg-indigo-50 dark:bg-indigo-950/50 hover:bg-[#4F46E5] dark:hover:bg-[#6366F1] rounded-lg border border-indigo-200/70 dark:border-indigo-800/50 transition-all">
            <ExternalLink className="w-4 h-4" />
          </button>
          <button onClick={handleDownload} title="تحميل الملف" className="p-2 text-[#EA580C] dark:text-orange-400 hover:text-white bg-orange-50 dark:bg-orange-950/40 hover:bg-[#EA580C] dark:hover:bg-[#EA580C] rounded-lg border border-orange-200/70 dark:border-orange-800/50 transition-all">
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>
      <RejectReason history={file.history} />
    </div>
  );
};

const CardLayout = ({ children, title }) => (
  <div className="bg-white dark:bg-[#151E32] rounded-2xl sm:rounded-3xl shadow-sm border border-slate-200 dark:border-[#26334D] border-t-4 border-t-[#4F46E5] dark:border-t-[#6366F1] p-4 sm:p-6 lg:p-8 relative overflow-hidden transition-colors duration-300">
    <h3 className="text-xl sm:text-2xl lg:text-3xl font-['Aref_Ruqaa'] font-bold text-[#0F172A] dark:text-[#F8FAFC] mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-slate-200 dark:border-[#26334D] relative z-10">{title}</h3>
    <div className="relative z-10">
      {children}
    </div>
  </div>
);

// ----------------------------------------------------
// OBSERVER
// ----------------------------------------------------
function ObserverView() {
  const { files, uploadFile } = useWorkflow();
  const { user } = useAuth();
  const fileInputRef = useRef(null);
  const myFiles = files.filter(f => f.uploadedBy === user?.name || f.currentStage === 'observer');

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("حجم الملف كبير جداً، يرجى رفع ملف أقل من 5 ميجابايت للنسخة التجريبية.");
        e.target.value = null;
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        uploadFile({
          id: Math.random().toString(36).substr(2, 9),
          name: file.name,
          type: 'review',
          date: new Date().toISOString().split('T')[0],
          status: 'تم الرفع للمنسق',
          color: 'bg-[#FEF3C7] dark:bg-amber-950/40 text-[#B45309] dark:text-amber-400 border-amber-200 dark:border-amber-800/60',
          currentStage: 'coordinator',
          history: [],
          uploadedBy: user.name,
          fileData: reader.result
        });
      };
      reader.readAsDataURL(file);
      e.target.value = null;
    }
  };

  return (
    <div className="space-y-8">
      <CardLayout title="رفع ملف جديد">
        <div className="flex flex-col items-center">
          <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileUpload} />
          <div onClick={() => fileInputRef.current.click()} className="w-full bg-[#F8FAFC] dark:bg-[#0B1120]/60 rounded-2xl p-8 sm:p-12 lg:p-14 border-2 border-dashed border-indigo-300 dark:border-indigo-500/30 hover:border-[#4F46E5] dark:hover:border-[#6366F1] hover:bg-indigo-50/50 dark:hover:bg-indigo-950/20 cursor-pointer flex flex-col items-center transition-all duration-200 group">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#4F46E5]/10 dark:bg-[#6366F1]/20 flex items-center justify-center mb-4 group-hover:scale-105 group-hover:bg-[#4F46E5] transition-all duration-200">
              <UploadCloud className="w-8 h-8 sm:w-9 sm:h-9 text-[#4F46E5] dark:text-[#818CF8] group-hover:text-white transition-colors" />
            </div>
            <p className="text-base sm:text-lg lg:text-xl font-['Aref_Ruqaa'] font-bold text-[#0F172A] dark:text-[#F8FAFC] text-center">اسحب وأفلت الملف هنا لرفعه للمنسق</p>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 font-medium">الحد الأقصى للتجربة: 5 ميجابايت</p>
          </div>
        </div>
      </CardLayout>
      
      <CardLayout title="جدول الملفات المرفوعة وحالتها">
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#26334D]">
          <table className="w-full text-sm sm:text-[15px] text-right min-w-[400px]">
            <thead className="bg-[#F8FAFC] dark:bg-[#1E293B] border-b border-slate-200 dark:border-[#26334D]">
              <tr>
                <th className="px-4 sm:px-6 py-3.5 text-slate-700 dark:text-slate-200 font-bold">اسم الملف</th>
                <th className="px-4 sm:px-6 py-3.5 text-center text-slate-700 dark:text-slate-200 font-bold">الحالة الحالية</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-[#26334D] bg-white dark:bg-[#151E32]">
              {myFiles.map(file => (
                <tr key={file.id} className="hover:bg-slate-50 dark:hover:bg-[#1E293B]/50 transition-colors duration-150">
                  <td className="px-4 sm:px-6 py-4 font-bold">
                    <FileLink file={file} />
                  </td>
                  <td className="px-4 sm:px-6 py-4 text-center">
                    <span className={`px-3 sm:px-4 py-1.5 rounded-full text-xs font-bold border ${file.color} inline-block`}>{file.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardLayout>
    </div>
  );
}

// ----------------------------------------------------
// COORDINATOR
// ----------------------------------------------------
function CoordinatorView() {
  const { files, passFile, returnFile } = useWorkflow();
  const [activeObserver, setActiveObserver] = useState('all');
  const [rejectModal, setRejectModal] = useState({ isOpen: false, payload: null });

  const allCoordinatorFiles = files.filter(f => f.currentStage === 'coordinator' || f.level2_status !== 'pending');
  const coordinatorFiles = activeObserver === 'all' 
    ? allCoordinatorFiles 
    : allCoordinatorFiles.filter(f => f.uploadedBy === activeObserver);

  const confirmReject = (reason) => {
    returnFile(rejectModal.payload.id, 'observer', reason, 'coordinator');
    setRejectModal({ isOpen: false, payload: null });
  };

  const observersList = [
    { id: 'all', label: 'الكل' },
    { id: 'الراصد 1', label: 'أحمد مصطفى (الراصد 1)' },
    { id: 'الراصد 2', label: 'محمود علي (الراصد 2)' },
    { id: 'الراصد 3', label: 'يوسف عمر (الراصد 3)' },
    { id: 'الراصد 4', label: 'عبد الله حسن (الراصد 4)' }
  ];

  return (
    <div className="space-y-8">
      <CardLayout title="مراجعة ملفات الرصاد">
        <div className="mb-6 flex bg-[#F1F5F9] dark:bg-[#0B1120] p-1.5 rounded-xl border border-slate-200 dark:border-[#26334D] overflow-x-auto gap-1.5">
          {observersList.map(obs => (
            <button
              key={obs.id}
              onClick={() => setActiveObserver(obs.id)}
              className={`px-5 py-2.5 rounded-lg text-sm font-bold whitespace-nowrap transition-all duration-200 ${
                activeObserver === obs.id 
                  ? 'bg-[#4F46E5] text-white shadow-sm' 
                  : 'text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white hover:bg-white/80 dark:hover:bg-[#1E293B]'
              }`}
            >
              {obs.label}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#26334D]">
          <table className="w-full text-[15px] text-right">
            <thead className="bg-[#F8FAFC] dark:bg-[#1E293B] border-b border-slate-200 dark:border-[#26334D]">
              <tr>
                <th className="px-6 py-3.5 text-slate-700 dark:text-slate-200 font-bold w-40">الراصد</th>
                <th className="px-6 py-3.5 text-slate-700 dark:text-slate-200 font-bold">اسم الملف</th>
                <th className="px-6 py-3.5 text-center text-slate-700 dark:text-slate-200 font-bold w-72">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-[#26334D] bg-white dark:bg-[#151E32]">
              {coordinatorFiles.map(item => (
                <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-[#1E293B]/50 transition-colors duration-150">
                  <td className="px-6 py-4 text-slate-700 dark:text-slate-300 font-bold whitespace-nowrap">{item.uploadedBy}</td>
                  <td className="px-6 py-4 font-bold">
                    <FileLink file={item} />
                  </td>
                  <td className="px-6 py-4 text-center">
                    {item.level2_status === 'pending' ? (
                      <div className="flex justify-center gap-2.5">
                        <button onClick={() => passFile(item.id, 'l3')} className={approveBtnClass}><CheckCircle2 className="w-4 h-4 inline ml-1"/> قبول وتمرير</button>
                        <button onClick={() => setRejectModal({ isOpen: true, payload: { id: item.id } })} className={rejectBtnClass}><XCircle className="w-4 h-4 inline ml-1"/> إرجاع</button>
                      </div>
                    ) : (
                      <ParallelBadge status={item.level2_status} />
                    )}
                  </td>
                </tr>
              ))}
              {coordinatorFiles.length === 0 && (
                <tr>
                  <td colSpan="3" className="text-center py-12 text-slate-400 dark:text-slate-500 font-medium text-base">لا توجد ملفات لهذا الراصد</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardLayout>
      <RejectionModal isOpen={rejectModal.isOpen} onClose={() => setRejectModal({ isOpen: false, payload: null })} onConfirm={confirmReject} />
    </div>
  );
}

// ----------------------------------------------------
// L3: REVIEW COMMITTEE
// ----------------------------------------------------
function ReviewCommitteeView() {
  const { files, passParallelFile, rejectParallelFile } = useWorkflow();
  const committeeFiles = files.filter(f => f.currentStage === 'l3' || f.level3_review_status !== 'pending');
  const [rejectModal, setRejectModal] = useState({ isOpen: false, payload: null });

  const confirmReject = (reason) => {
    rejectParallelFile(rejectModal.payload.id, 'l3', 'review', reason);
    setRejectModal({ isOpen: false, payload: null });
  };

  return (
    <div className="space-y-8">
      <CardLayout title="مساحة عمل لجنة المراجعة">
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#26334D]">
          <table className="w-full text-[15px] text-right">
            <thead className="bg-[#F8FAFC] dark:bg-[#1E293B] border-b border-slate-200 dark:border-[#26334D]">
              <tr>
                <th className="px-6 py-3.5 text-slate-700 dark:text-slate-200 font-bold">بيان الشاهد</th>
                <th className="px-6 py-3.5 text-center text-slate-700 dark:text-slate-200 font-bold w-72">حالة اللجنة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-[#26334D] bg-white dark:bg-[#151E32]">
              {committeeFiles.map(item => (
                <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-[#1E293B]/50 transition-colors duration-150">
                  <td className="px-6 py-4 font-bold">
                    <FileLink file={item} />
                  </td>
                  <td className="px-6 py-4 text-center">
                    {item.level3_review_status === 'pending' ? (
                      <div className="flex justify-center gap-2.5">
                        <button onClick={() => passParallelFile(item.id, 'l3', 'review')} className={approveBtnClass}><CheckCircle2 className="w-4 h-4 inline ml-1"/> قبول</button>
                        <button onClick={() => setRejectModal({ isOpen: true, payload: { id: item.id } })} className={rejectBtnClass}><XCircle className="w-4 h-4 inline ml-1"/> رفض</button>
                      </div>
                    ) : (
                      <ParallelBadge status={item.level3_review_status} />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardLayout>
      <RejectionModal isOpen={rejectModal.isOpen} onClose={() => setRejectModal({ isOpen: false, payload: null })} onConfirm={confirmReject} />
    </div>
  );
}

// ----------------------------------------------------
// L3: CORRECTION COMMITTEE
// ----------------------------------------------------
function CorrectionCommitteeView() {
  const { files, passParallelFile, rejectParallelFile } = useWorkflow();
  const l3Files = files.filter(f => f.currentStage === 'l3' || f.level3_correction_status !== 'pending');
  const [rejectModal, setRejectModal] = useState({ isOpen: false, payload: null });

  const confirmReject = (reason) => {
    rejectParallelFile(rejectModal.payload.id, 'l3', 'correction', reason);
    setRejectModal({ isOpen: false, payload: null });
  };

  return (
    <div className="space-y-8">
      <CardLayout title="مساحة عمل لجنة الاستدراك">
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#26334D]">
          <table className="w-full text-[15px] text-right">
            <thead className="bg-[#F8FAFC] dark:bg-[#1E293B] border-b border-slate-200 dark:border-[#26334D]">
              <tr>
                <th className="px-6 py-3.5 text-slate-700 dark:text-slate-200 font-bold">بيان الاستدراك</th>
                <th className="px-6 py-3.5 text-center text-slate-700 dark:text-slate-200 font-bold w-72">حالة اللجنة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-[#26334D] bg-white dark:bg-[#151E32]">
              {l3Files.map(item => (
                <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-[#1E293B]/50 transition-colors duration-150">
                  <td className="px-6 py-4 font-bold">
                    <FileLink file={item} />
                  </td>
                  <td className="px-6 py-4 text-center">
                    {item.level3_correction_status === 'pending' ? (
                      <div className="flex justify-center gap-2.5">
                        <button onClick={() => passParallelFile(item.id, 'l3', 'correction')} className={approveBtnClass}><CheckCircle2 className="w-4 h-4 inline ml-1"/> قبول</button>
                        <button onClick={() => setRejectModal({ isOpen: true, payload: { id: item.id } })} className={rejectBtnClass}><XCircle className="w-4 h-4 inline ml-1"/> رفض</button>
                      </div>
                    ) : (
                      <ParallelBadge status={item.level3_correction_status} />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardLayout>
      <RejectionModal isOpen={rejectModal.isOpen} onClose={() => setRejectModal({ isOpen: false, payload: null })} onConfirm={confirmReject} />
    </div>
  );
}

// ----------------------------------------------------
// L3: MAIN COORDINATOR
// ----------------------------------------------------
function MainCoordinatorView() {
  const { files, passParallelFile, rejectParallelFile } = useWorkflow();
  const [activeTab, setActiveTab] = useState('review');
  const l3Files = files.filter(f => f.currentStage === 'l3' || f.level3_review_status !== 'pending' || f.level3_correction_status !== 'pending');
  const [rejectModal, setRejectModal] = useState({ isOpen: false, payload: null });

  const confirmReject = (reason) => {
    rejectParallelFile(rejectModal.payload.id, 'l3', rejectModal.payload.tabType, reason);
    setRejectModal({ isOpen: false, payload: null });
  };

  const currentStatusProp = activeTab === 'review' ? 'level3_review_status' : 'level3_correction_status';
  const currentActionType = activeTab === 'review' ? 'review' : 'correction';

  return (
    <div className="space-y-8">
      <CardLayout title="إدارة اللجان الموازية (المستوى 3)">
        <div className="mb-6 flex bg-[#F1F5F9] dark:bg-[#0B1120] p-1.5 rounded-xl border border-slate-200 dark:border-[#26334D] w-fit gap-1">
          <button onClick={() => setActiveTab('review')} className={`px-6 py-2.5 rounded-lg text-sm font-bold transition-all duration-200 ${activeTab === 'review' ? 'bg-[#4F46E5] text-white shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'}`}>لجنة المراجعة</button>
          <button onClick={() => setActiveTab('correction')} className={`px-6 py-2.5 rounded-lg text-sm font-bold transition-all duration-200 ${activeTab === 'correction' ? 'bg-[#4F46E5] text-white shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'}`}>لجنة الاستدراك</button>
        </div>
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#26334D]">
          <table className="w-full text-[15px] text-right">
            <thead className="bg-[#F8FAFC] dark:bg-[#1E293B] border-b border-slate-200 dark:border-[#26334D]">
              <tr>
                <th className="px-6 py-3.5 text-slate-700 dark:text-slate-200 font-bold">الملف</th>
                <th className="px-6 py-3.5 text-center text-slate-700 dark:text-slate-200 font-bold w-72">الحالة ({activeTab === 'review' ? 'المراجعة' : 'الاستدراك'})</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-[#26334D] bg-white dark:bg-[#151E32]">
              {l3Files.map(item => (
                <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-[#1E293B]/50 transition-colors duration-150">
                  <td className="px-6 py-4 font-bold">
                    <FileLink file={item} />
                  </td>
                  <td className="px-6 py-4 text-center">
                    {item[currentStatusProp] === 'pending' ? (
                      <div className="flex justify-center gap-2.5">
                        <button onClick={() => passParallelFile(item.id, 'l3', currentActionType)} className={approveBtnClass}><CheckCircle2 className="w-4 h-4 inline ml-1"/> قبول</button>
                        <button onClick={() => setRejectModal({ isOpen: true, payload: { id: item.id, tabType: currentActionType } })} className={rejectBtnClass}><XCircle className="w-4 h-4 inline ml-1"/> رفض</button>
                      </div>
                    ) : (
                      <ParallelBadge status={item[currentStatusProp]} />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardLayout>
      <RejectionModal isOpen={rejectModal.isOpen} onClose={() => setRejectModal({ isOpen: false, payload: null })} onConfirm={confirmReject} />
    </div>
  );
}

// ----------------------------------------------------
// AUDITOR
// ----------------------------------------------------
function AuditorView() {
  const { files, passFile, returnFile } = useWorkflow();
  const tasks = files.filter(f => f.currentStage === 'auditor' || f.level4_status !== 'pending');
  const [rejectModal, setRejectModal] = useState({ isOpen: false, payload: null });

  const confirmReject = (reason) => {
    returnFile(rejectModal.payload.id, 'coordinator', reason, 'auditor'); 
    setRejectModal({ isOpen: false, payload: null });
  };

  return (
    <div className="space-y-8">
      <CardLayout title="تدقيق الملفات الواردة (مكتملة الموافقة)">
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#26334D]">
          <table className="w-full text-[15px] text-right">
            <thead className="bg-[#F8FAFC] dark:bg-[#1E293B] border-b border-slate-200 dark:border-[#26334D]">
              <tr>
                <th className="px-6 py-3.5 text-slate-700 dark:text-slate-200 font-bold">بيان الملف</th>
                <th className="px-6 py-3.5 text-center text-slate-700 dark:text-slate-200 font-bold w-72">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-[#26334D] bg-white dark:bg-[#151E32]">
              {tasks.map(task => (
                <tr key={task.id} className="hover:bg-slate-50 dark:hover:bg-[#1E293B]/50 transition-colors duration-150">
                  <td className="px-6 py-4 font-bold">
                    <FileLink file={task} />
                  </td>
                  <td className="px-6 py-4 text-center">
                    {task.level4_status === 'pending' ? (
                      <div className="flex justify-center gap-2.5">
                        <button onClick={() => passFile(task.id, 'l5')} className={approveBtnClass}><CheckCircle2 className="w-4 h-4 inline ml-1"/> تمرير للجان العليا</button>
                        <button onClick={() => setRejectModal({ isOpen: true, payload: { id: task.id } })} className={rejectBtnClass}><XCircle className="w-4 h-4 inline ml-1"/> إرجاع</button>
                      </div>
                    ) : (
                      <ParallelBadge status={task.level4_status} />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardLayout>
      <RejectionModal isOpen={rejectModal.isOpen} onClose={() => setRejectModal({ isOpen: false, payload: null })} onConfirm={confirmReject} />
    </div>
  );
}

// ----------------------------------------------------
// L5: SCIENTIFIC COMMITTEE
// ----------------------------------------------------
function ScientificCommitteeView() {
  const { files, passParallelFile, rejectParallelFile } = useWorkflow();
  const data = files.filter(f => f.currentStage === 'l5' || f.level5_scientific_status !== 'pending');
  const [rejectModal, setRejectModal] = useState({ isOpen: false, payload: null });

  const confirmReject = (reason) => {
    rejectParallelFile(rejectModal.payload.id, 'l5', 'scientific', reason);
    setRejectModal({ isOpen: false, payload: null });
  };

  return (
    <div className="space-y-8">
      <CardLayout title="اللجنة العلمية">
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#26334D]">
          <table className="w-full text-[15px] text-right">
            <thead className="bg-[#F8FAFC] dark:bg-[#1E293B] border-b border-slate-200 dark:border-[#26334D]">
              <tr>
                <th className="px-6 py-3.5 text-slate-700 dark:text-slate-200 font-bold">البيان</th>
                <th className="px-6 py-3.5 text-center text-slate-700 dark:text-slate-200 font-bold w-72">الاعتماد</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-[#26334D] bg-white dark:bg-[#151E32]">
              {data.map(item => (
                <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-[#1E293B]/50 transition-colors duration-150">
                  <td className="px-6 py-4 font-bold">
                    <FileLink file={item} />
                  </td>
                  <td className="px-6 py-4 text-center">
                    {item.level5_scientific_status === 'pending' ? (
                      <div className="flex justify-center gap-2.5">
                        <button onClick={() => passParallelFile(item.id, 'l5', 'scientific')} className={approveBtnClass}><CheckCircle2 className="w-4 h-4 inline ml-1"/> إجازة</button>
                        <button onClick={() => setRejectModal({ isOpen: true, payload: { id: item.id } })} className={rejectBtnClass}><XCircle className="w-4 h-4 inline ml-1"/> رفض</button>
                      </div>
                    ) : (
                      <ParallelBadge status={item.level5_scientific_status} />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardLayout>
      <RejectionModal isOpen={rejectModal.isOpen} onClose={() => setRejectModal({ isOpen: false, payload: null })} onConfirm={confirmReject} />
    </div>
  );
}

// ----------------------------------------------------
// L5: APPROVAL COMMITTEE
// ----------------------------------------------------
function ApprovalCommitteeView() {
  const { files, passParallelFile, rejectParallelFile } = useWorkflow();
  const data = files.filter(f => f.currentStage === 'l5' || f.level5_final_status !== 'pending');
  const [rejectModal, setRejectModal] = useState({ isOpen: false, payload: null });

  const confirmReject = (reason) => {
    rejectParallelFile(rejectModal.payload.id, 'l5', 'final', reason);
    setRejectModal({ isOpen: false, payload: null });
  };

  return (
    <div className="space-y-8">
      <CardLayout title="لجنة الاعتماد النهائي">
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#26334D]">
          <table className="w-full text-[15px] text-right">
            <thead className="bg-[#F8FAFC] dark:bg-[#1E293B] border-b border-slate-200 dark:border-[#26334D]">
              <tr>
                <th className="px-6 py-3.5 text-slate-700 dark:text-slate-200 font-bold">البيان</th>
                <th className="px-6 py-3.5 text-center text-slate-700 dark:text-slate-200 font-bold w-72">الاعتماد</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-[#26334D] bg-white dark:bg-[#151E32]">
              {data.map(item => (
                <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-[#1E293B]/50 transition-colors duration-150">
                  <td className="px-6 py-4 font-bold">
                    <FileLink file={item} />
                  </td>
                  <td className="px-6 py-4 text-center">
                    {item.level5_final_status === 'pending' ? (
                      <div className="flex justify-center gap-2.5">
                        <button onClick={() => passParallelFile(item.id, 'l5', 'final')} className={approveBtnClass}><CheckCircle2 className="w-4 h-4 inline ml-1"/> اعتماد</button>
                        <button onClick={() => setRejectModal({ isOpen: true, payload: { id: item.id } })} className={rejectBtnClass}><XCircle className="w-4 h-4 inline ml-1"/> رفض</button>
                      </div>
                    ) : (
                      <ParallelBadge status={item.level5_final_status} />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardLayout>
      <RejectionModal isOpen={rejectModal.isOpen} onClose={() => setRejectModal({ isOpen: false, payload: null })} onConfirm={confirmReject} />
    </div>
  );
}

// ----------------------------------------------------
// L5: ASSISTANT SUPERVISOR
// ----------------------------------------------------
function AssistantSupervisorView() {
  const { files, passParallelFile, rejectParallelFile } = useWorkflow();
  const [activeTab, setActiveTab] = useState('scientific');
  const l5Files = files.filter(f => f.currentStage === 'l5' || f.level5_scientific_status !== 'pending' || f.level5_final_status !== 'pending');
  const [rejectModal, setRejectModal] = useState({ isOpen: false, payload: null });

  const confirmReject = (reason) => {
    rejectParallelFile(rejectModal.payload.id, 'l5', rejectModal.payload.tabType, reason);
    setRejectModal({ isOpen: false, payload: null });
  };

  const currentStatusProp = activeTab === 'scientific' ? 'level5_scientific_status' : 'level5_final_status';
  const currentActionType = activeTab === 'scientific' ? 'scientific' : 'final';

  return (
    <div className="space-y-8">
      <CardLayout title="إدارة اللجان الموازية العليا (المستوى 5)">
        <div className="mb-6 flex bg-[#F1F5F9] dark:bg-[#0B1120] p-1.5 rounded-xl border border-slate-200 dark:border-[#26334D] w-fit gap-1">
          <button onClick={() => setActiveTab('scientific')} className={`px-6 py-2.5 rounded-lg text-sm font-bold transition-all duration-200 ${activeTab === 'scientific' ? 'bg-[#4F46E5] text-white shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'}`}>اللجنة العلمية</button>
          <button onClick={() => setActiveTab('final')} className={`px-6 py-2.5 rounded-lg text-sm font-bold transition-all duration-200 ${activeTab === 'final' ? 'bg-[#4F46E5] text-white shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'}`}>لجنة الاعتماد النهائي</button>
        </div>
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#26334D]">
          <table className="w-full text-[15px] text-right">
            <thead className="bg-[#F8FAFC] dark:bg-[#1E293B] border-b border-slate-200 dark:border-[#26334D]">
              <tr>
                <th className="px-6 py-3.5 text-slate-700 dark:text-slate-200 font-bold">البيان</th>
                <th className="px-6 py-3.5 text-center text-slate-700 dark:text-slate-200 font-bold w-72">الحالة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-[#26334D] bg-white dark:bg-[#151E32]">
              {l5Files.map(item => (
                <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-[#1E293B]/50 transition-colors duration-150">
                  <td className="px-6 py-4 font-bold">
                    <FileLink file={item} />
                  </td>
                  <td className="px-6 py-4 text-center">
                    {item[currentStatusProp] === 'pending' ? (
                      <div className="flex justify-center gap-2.5">
                        <button onClick={() => passParallelFile(item.id, 'l5', currentActionType)} className={approveBtnClass}><CheckCircle2 className="w-4 h-4 inline ml-1"/> قبول</button>
                        <button onClick={() => setRejectModal({ isOpen: true, payload: { id: item.id, tabType: currentActionType } })} className={rejectBtnClass}><XCircle className="w-4 h-4 inline ml-1"/> رفض</button>
                      </div>
                    ) : (
                      <ParallelBadge status={item[currentStatusProp]} />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardLayout>
      <RejectionModal isOpen={rejectModal.isOpen} onClose={() => setRejectModal({ isOpen: false, payload: null })} onConfirm={confirmReject} />
    </div>
  );
}

// ----------------------------------------------------
// L6: GENERAL SUPERVISOR
// ----------------------------------------------------
function GeneralSupervisorView() {
  const { files } = useWorkflow();
  const finalFiles = files.filter(f => f.currentStage === 'general_supervisor');

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-br from-[#4F46E5] to-[#6366F1] dark:from-[#151E32] dark:to-[#1E293B] rounded-2xl sm:rounded-3xl shadow-md border border-indigo-500/30 dark:border-[#26334D] p-8 sm:p-12 relative overflow-hidden text-center text-white transition-colors duration-300">
        <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-['Aref_Ruqaa'] font-bold mb-3 text-white relative z-10 leading-normal">لوحة المشرف العام</h2>
        <p className="text-indigo-100 dark:text-slate-300 font-medium text-base sm:text-lg max-w-2xl mx-auto relative z-10">النسخ المعتمدة نهائياً من جميع اللجان المختصة، جاهزة للإصدار.</p>
      </div>
      
      <CardLayout title="الملفات المعتمدة الجاهزة للإصدار">
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#26334D]">
          <table className="w-full text-[15px] text-right">
            <thead className="bg-[#F8FAFC] dark:bg-[#1E293B] border-b border-slate-200 dark:border-[#26334D]">
              <tr>
                <th className="px-6 py-3.5 text-slate-700 dark:text-slate-200 font-bold">اسم المجلد / الملف النهائي</th>
                <th className="px-6 py-3.5 text-center text-slate-700 dark:text-slate-200 font-bold w-64">الإصدار</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-[#26334D] bg-white dark:bg-[#151E32]">
              {finalFiles.map(file => (
                <tr key={file.id} className="hover:bg-slate-50 dark:hover:bg-[#1E293B]/50 transition-colors duration-150">
                  <td className="px-6 py-5 font-bold">
                    <FileLink file={file} />
                  </td>
                  <td className="px-6 py-5 text-center">
                    <button onClick={() => {
                      if(file.fileData) {
                        const a = document.createElement('a');
                        a.href = file.fileData;
                        a.download = file.name;
                        a.click();
                      } else {
                        const blob = new Blob(["هذا ملف تجريبي للعرض فقط نظراً لأنه من البيانات الافتراضية الأولية للمنصة."], { type: "text/plain" });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = file.name;
                        a.click();
                        URL.revokeObjectURL(url);
                      }
                    }} className="text-white bg-[#EA580C] hover:bg-[#C2410C] px-6 py-3 rounded-xl font-bold transition-all duration-200 shadow-sm hover:shadow-md flex items-center justify-center gap-2 mx-auto w-full">
                      تحميل للنشر <Download className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {finalFiles.length === 0 && <tr><td colSpan="2" className="text-center py-12 text-slate-400 dark:text-slate-500 font-medium">لا يوجد ملفات مكتملة حتى الآن</td></tr>}
            </tbody>
          </table>
        </div>
      </CardLayout>
    </div>
  );
}
