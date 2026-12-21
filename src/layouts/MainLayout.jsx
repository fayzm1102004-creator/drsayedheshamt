import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Outlet, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, MessageSquare, LogOut, UserCircle, Moon, Sun, CheckSquare, ClipboardList, Menu, X, Library } from 'lucide-react';
import ShamelaWidget from '../components/ShamelaWidget';

export default function MainLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const allNavItems = [
    { name: 'لوحة التحكم', path: '/dashboard', icon: LayoutDashboard },
    { name: 'إرساليات الرصد', path: '/observer', icon: ClipboardList },
    { name: 'المهام', path: '/tasks', icon: CheckSquare },
    { name: 'المكتبة الشاملة', action: 'open_library', icon: Library },
    { name: 'الشكاوى والاقتراحات', path: '/suggestions', icon: MessageSquare },
  ];

  const navItems = user?.role === 'developer' 
    ? allNavItems.filter(item => item.path === '/suggestions')
    : allNavItems;

  const handleNavClick = (item) => {
    if (item.action === 'open_library') {
      window.dispatchEvent(new CustomEvent('open_shamela'));
    } else if (item.path) {
      navigate(item.path);
    }
    setIsMobileMenuOpen(false);
  };

  /* ── Sidebar Content (shared between desktop & mobile) ── */
  const SidebarContent = () => (
    <>
      <div className="p-6 lg:p-8 flex flex-col items-center justify-center border-b border-slate-200 dark:border-[#1E293B] relative z-10 pb-7 lg:pb-9 pt-8 lg:pt-10">
        <div className="text-center w-full">
          <h1 className="text-2xl lg:text-[2.25rem] leading-[1.3] font-['Aref_Ruqaa'] font-bold text-[#4F46E5] dark:text-[#818CF8]">
            الجامع التاريخى
          </h1>
          <p className="text-xs lg:text-sm font-semibold text-slate-500 dark:text-slate-400 mt-2 tracking-wide">
            لشواهد البحث فى لغة القرآن الكريم
          </p>
        </div>
      </div>
      
      <nav className="flex-1 px-3 lg:px-4 py-5 lg:py-6 space-y-1.5 relative z-10 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = item.path && location.pathname.startsWith(item.path);
          return (
            <button
              key={item.name}
              onClick={() => handleNavClick(item)}
              className={`w-full flex items-center space-x-3 space-x-reverse px-4 lg:px-5 py-3 lg:py-3.5 rounded-xl transition-all duration-200 ease-out group text-right ${
                isActive 
                ? 'bg-[#4F46E5]/10 dark:bg-[#6366F1]/20 border-r-4 border-[#4F46E5] dark:border-[#818CF8] text-[#4F46E5] dark:text-white font-bold' 
                : 'hover:bg-slate-100 dark:hover:bg-[#151E32] text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border-r-4 border-transparent font-medium'
              }`}
            >
              <item.icon className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                isActive 
                ? 'text-[#4F46E5] dark:text-[#818CF8] scale-105' 
                : 'text-slate-400 dark:text-slate-400 group-hover:text-[#4F46E5] dark:group-hover:text-[#818CF8] group-hover:scale-105'
              }`} />
              <span className="text-sm">{item.name}</span>
            </button>
          );
        })}
      </nav>
      
      <div className="p-4 lg:p-5 border-t border-slate-200 dark:border-[#1E293B] bg-slate-50/70 dark:bg-[#0B1120]/60 relative z-10">
         <div className="text-[11px] font-medium text-slate-400 dark:text-slate-500 text-center uppercase tracking-widest">v2.0.0 Enterprise</div>
      </div>
    </>
  );

  const sidebarBg = "bg-white dark:bg-[#0B1120] text-slate-900 dark:text-slate-50 overflow-hidden border-l border-slate-200 dark:border-[#1E293B]";

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] text-[#0F172A] dark:text-[#F8FAFC] transition-colors duration-300 font-sans selection:bg-[#4F46E5]/20 selection:text-[#4F46E5]">
      
      {/* ══════════════════════════════════════════════════
          DESKTOP SIDEBAR (hidden on mobile, visible on lg+)
         ══════════════════════════════════════════════════ */}
      <div className={`hidden lg:flex lg:fixed lg:inset-y-0 lg:right-0 lg:z-30 lg:w-[20rem] lg:flex-col ${sidebarBg} shadow-[0_0_25px_rgba(15,23,42,0.03)] dark:shadow-[0_0_35px_rgba(0,0,0,0.4)]`}>
        <SidebarContent />
      </div>

      {/* ══════════════════════════════════════════════════
          MOBILE SIDEBAR OVERLAY (shown only when menu is open)
         ══════════════════════════════════════════════════ */}
      {isMobileMenuOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm z-[60] lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          {/* Drawer */}
          <div className={`fixed inset-y-0 right-0 z-[70] w-[280px] flex flex-col lg:hidden ${sidebarBg} shadow-[-10px_0_40px_rgba(0,0,0,0.2)] animate-in slide-in-from-right duration-300`}>
            {/* Close Button */}
            <button 
              className="absolute top-4 left-4 z-20 p-2 text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#1E293B] rounded-full transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X className="w-5 h-5" />
            </button>
            <SidebarContent />
          </div>
        </>
      )}

      {/* ══════════════════════════════════════════════════
          MAIN CONTENT AREA
         ══════════════════════════════════════════════════ */}
      <div className="lg:mr-[20rem] flex flex-col min-h-screen">
        
        {/* ── Top Navbar ── */}
        <header className="h-14 sm:h-16 lg:h-20 sticky top-0 z-40 backdrop-blur-xl bg-white/85 dark:bg-[#0B1120]/85 border-b border-slate-200 dark:border-[#1E293B] flex items-center justify-between px-3 sm:px-4 lg:px-10 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors duration-300">
          
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            {/* Mobile Hamburger */}
            <button 
              className="lg:hidden p-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#151E32] rounded-xl transition-colors shrink-0"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <h2 className="text-base sm:text-lg lg:text-2xl font-['Amiri'] font-bold text-[#0F172A] dark:text-[#F8FAFC] truncate">
              {navItems.find(item => item.path && location.pathname.startsWith(item.path))?.name || 'مرحباً بك'}
            </h2>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 lg:gap-4 shrink-0">
            <button 
              onClick={toggleTheme}
              className="p-2 text-slate-500 hover:text-[#4F46E5] dark:text-slate-400 dark:hover:text-[#818CF8] hover:bg-slate-100 dark:hover:bg-[#151E32] rounded-xl transition-all duration-200"
              title={theme === 'light' ? 'تفعيل الوضع الداكن' : 'تفعيل الوضع الفاتح'}
            >
              {theme === 'light' ? <Moon className="w-4 h-4 sm:w-5 sm:h-5" /> : <Sun className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>
            
            <div className="hidden sm:block h-7 w-px bg-slate-200 dark:bg-[#1E293B]"></div>
            
            {/* User Info - hidden on mobile */}
            <div className="hidden md:flex items-center space-x-3 space-x-reverse bg-[#F8FAFC] dark:bg-[#151E32] px-3 py-1.5 rounded-full border border-slate-200 dark:border-[#26334D]">
              <div className="w-8 h-8 rounded-full bg-[#4F46E5]/10 dark:bg-[#6366F1]/20 flex items-center justify-center text-[#4F46E5] dark:text-[#818CF8]">
                <UserCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC] leading-tight">{user?.name}</p>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{user?.roleText}</p>
              </div>
            </div>

            <button
              onClick={logout}
              className="p-2 text-slate-500 hover:text-[#EF4444] dark:text-slate-400 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-xl transition-all duration-200"
              title="تسجيل الخروج"
            >
              <LogOut className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </header>

        {/* ── Page Content ── */}
        <main className="flex-1 overflow-auto p-3 sm:p-4 md:p-6 lg:p-10 relative z-10">
          <div className="max-w-7xl mx-auto">
             <Outlet />
          </div>
        </main>
      </div>

      {/* Global Shamela Widget */}
      <ShamelaWidget />
    </div>
  );
}
