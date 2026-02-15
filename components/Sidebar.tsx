import { ScrollText } from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
  items: any[]; // يفضل استبدال any بـ type البيانات الحقيقي
  activeSection: string;
  onNavigate: (id: any) => void;
}

export default function Sidebar({
  isOpen,
  onClose,
  darkMode,
  items,
  activeSection,
  onNavigate,
}: SidebarProps) {
  return (
    <>
      <aside
        className={`
            fixed top-0 right-0 h-full w-80 z-50 transform transition-transform duration-300 ease-in-out
            ${isOpen ? "translate-x-0" : "translate-x-full"}
            ${
              darkMode
                ? "bg-slate-900/95 border-l border-slate-800"
                : "bg-white/95 border-l border-amber-100"
            }
            shadow-2xl backdrop-blur-lg overflow-y-auto no-scrollbar
        `}
      >
        <div className="p-4 pt-20 lg:pt-6">
          <div
            className={`flex items-center gap-2 mb-6 px-2 ${
              darkMode ? "text-amber-500" : "text-amber-700"
            }`}
          >
            <ScrollText size={18} />
            <h3 className="font-bold text-sm uppercase tracking-wider">
              فهرس الأحاديث
            </h3>
          </div>

          <nav className="space-y-1.5">
            {items.map((section) => (
              <button
                key={section.id}
                onClick={() => onNavigate(section.id)}
                className={`w-full text-right px-4 py-3 rounded-lg text-sm transition-all duration-200 flex items-center gap-3 group
                  ${
                    activeSection === section.id
                      ? darkMode
                        ? "bg-amber-900/20 text-amber-400 font-bold border-r-4 border-amber-500"
                        : "bg-amber-50 text-amber-900 font-bold border-r-4 border-amber-600 shadow-sm"
                      : darkMode
                      ? "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                      : "text-slate-600 hover:bg-white hover:text-amber-800 hover:shadow-sm"
                  }
                `}
              >
                <span
                  className={`shrink-0 w-6 h-6 flex items-center justify-center rounded text-[10px] font-bold
                    ${
                      activeSection === section.id
                        ? darkMode
                          ? "bg-amber-500 text-slate-900"
                          : "bg-amber-600 text-white"
                        : darkMode
                        ? "bg-slate-800 text-slate-500"
                        : "bg-slate-100 text-slate-500 group-hover:bg-amber-100 group-hover:text-amber-700"
                    }
                  `}
                >
                  {section.id === "intro" ? "م" : section.id.replace("h", "")}
                </span>
                <span className="truncate font-amiri text-base">
                  {section.title}
                </span>
              </button>
            ))}
          </nav>
        </div>
      </aside>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-30 backdrop-blur-sm"
          onClick={onClose}
        />
      )}
    </>
  );
}