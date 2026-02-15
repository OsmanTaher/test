import { ExternalLink, BookOpen, ScrollText } from "lucide-react";

interface HeroSectionProps {
  darkMode: boolean;
}

export default function HeroSection({ darkMode }: HeroSectionProps) {
  return (
    <div
      className={`rounded-3xl p-8 mb-8 text-center relative overflow-hidden ${
        darkMode ? "bg-slate-800/40" : "bg-amber-50/50"
      }`}
    >
      <div className="absolute top-0 right-0 p-8 opacity-5">
        <ScrollText size={120} />
      </div>
      <div className="relative z-10 flex flex-col items-center">
        <ScrollText
          className={`w-14 h-14 mb-4 ${
            darkMode ? "text-amber-500" : "text-amber-700"
          }`}
        />
        <h2 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
          شرح الأربعين النووية
        </h2>
        <p
          className={`text-lg md:text-xl max-w-2xl mb-8 ${
            darkMode ? "text-slate-300" : "text-slate-600"
          }`}
        >
          شرح نفيس للعلامة محمد بن صالح العثيمين، يوضح معاني جوامع كلم النبي ﷺ،
          ويستنبط منها الفوائد والأحكام بأسلوب ميسر وعلم رصين.
        </p>

        <a
          href="https://drive.google.com/file/d/1GolyBJwQOsQJR4uovyhvohvdJr033jua/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-flex items-center gap-3 bg-linear-to-r from-amber-600 to-amber-500 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-amber-500/40 hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-amber-500/50"
        >
          <BookOpen
            size={24}
            className="group-hover:rotate-12 transition-transform duration-300"
          />
          <span>افتح الكتاب</span>
          <ExternalLink
            size={18}
            className="opacity-70 group-hover:opacity-100 transition-opacity"
          />
        </a>
      </div>
    </div>
  );
}