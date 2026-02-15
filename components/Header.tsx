import { BookOpen, Menu, Moon, Sun, X } from "lucide-react";

interface HeaderProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  onScrollToTop: () => void;
}

export default function Header({
  darkMode,
  toggleDarkMode,
  isSidebarOpen,
  toggleSidebar,
  onScrollToTop,
}: HeaderProps) {
  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 shadow-sm backdrop-blur-md ${
        darkMode
          ? "bg-slate-900/90 border-b border-slate-700"
          : "bg-white/90 border-b border-amber-200/50"
      }`}
    >
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={onScrollToTop}
            className="group flex items-center gap-3 focus:outline-none"
            title="العودة لأول الصفحة"
          >
            <div
              className={`p-2.5 rounded-xl transition-transform duration-300 group-hover:scale-105 shadow-sm ${
                darkMode
                  ? "bg-linear-to-br from-amber-600 to-amber-700 text-white"
                  : "bg-linear-to-br from-amber-500 to-amber-600 text-white"
              }`}
            >
              <BookOpen size={20} strokeWidth={2} />
            </div>
            <div className="flex flex-col items-start">
              <h1 className="text-xl md:text-2xl font-bold font-amiri tracking-wide text-transparent bg-clip-text bg-linear-to-l from-amber-600 to-amber-800 dark:from-amber-400 dark:to-amber-200">
                شرح الأربعين النووية
              </h1>
              <span
                className={`text-xs md:text-sm font-medium ${
                  darkMode ? "text-slate-400" : "text-slate-500"
                }`}
              >
                للفضيلة الشيخ ابن عثيمين
              </span>
            </div>
          </button>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <button
            onClick={toggleDarkMode}
            className={`p-2.5 rounded-full transition-all duration-300 hover:rotate-12 ${
              darkMode
                ? "bg-slate-800 text-amber-400 hover:bg-slate-700 border border-slate-700"
                : "bg-amber-50 text-amber-600 hover:bg-amber-100 border border-amber-100"
            }`}
            aria-label="تبديل الوضع الليلي"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button
            onClick={toggleSidebar}
            className={` p-2.5 rounded-lg transition-colors ${
              darkMode
                ? "hover:bg-slate-800 text-slate-200"
                : "hover:bg-amber-50 text-slate-700"
            }`}
          >
            {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
}