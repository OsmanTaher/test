import { BookOpen, Bookmark, ScrollText } from "lucide-react";

interface ContentCardProps {
  item: any; // قم بتعريف الواجهة (Interface) بناءً على بياناتك
  index: number;
  darkMode: boolean;
}

export default function ContentCard({ item, index, darkMode }: ContentCardProps) {
  return (
    <article
      id={item.id}
      className={`scroll-mt-32 rounded-2xl overflow-hidden transition-all duration-500
        ${
          darkMode
            ? "bg-slate-800/40 border border-slate-700 hover:border-slate-600"
            : "bg-white border border-amber-100 shadow-sm hover:shadow-md"
        }
      `}
    >
      {/* رأس البطاقة */}
      <div
        className={`p-6 md:p-8 border-b ${
          darkMode
            ? "bg-slate-800/80 border-slate-700"
            : "bg-linear-to-r from-amber-50/50 to-white border-amber-100"
        }`}
      >
        <div className="flex items-center gap-3 mb-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold
            ${
              darkMode
                ? "bg-amber-900/30 text-amber-400"
                : "bg-amber-100 text-amber-800"
            }
          `}
          >
            {item.type === "intro" ? "مقدمة" : `الحديث رقم ${index}`}
          </span>
        </div>
        <h2
          className={`text-2xl md:text-3xl lg:text-4xl font-bold font-amiri leading-normal
          ${darkMode ? "text-slate-100" : "text-slate-800"}
        `}
        >
          {item.title}
        </h2>
      </div>

      {/* محتوى البطاقة */}
      <div className="p-6 md:p-8 space-y-10">
        {item.type === "intro" ? (
          <div
            className={`prose prose-lg max-w-none leading-loose font-amiri text-lg md:text-xl
              ${darkMode ? "text-slate-300" : "text-slate-700"}
            `}
          >
            {item.content.split("\n").map((paragraph: string, idx: number) => (
              <p key={idx} className="mb-4">
                {paragraph}
              </p>
            ))}
          </div>
        ) : (
          <>
            {/* قسم المتن */}
            <section className="relative">
              <div
                className={`relative hadith-text p-6 rounded-xl text-center overflow-hidden
                  ${
                    darkMode
                      ? "bg-slate-900/50 border border-slate-700"
                      : "bg-[#fdfbf7] border-y-2 border-amber-100"
                  }`}
              >
                <div
                  className={`absolute top-0 right-0 p-2 opacity-10 pointer-events-none ${
                    darkMode ? "text-white" : "text-black"
                  }`}
                >
                  <ScrollText size={20} />
                </div>

                <p
                  className={`text-xl md:text-2xl font-amiri leading-loose font-bold
                  ${darkMode ? "text-amber-200" : "text-amber-900"}
                `}
                >
                  {item.matn}
                </p>
              </div>
            </section>

            {/* قسم الفوائد */}
            <section>
              <h3
                className={`flex items-center gap-2 text-xl font-bold mb-4 font-amiri
                ${darkMode ? "text-green-400" : "text-green-700"}
              `}
              >
                <Bookmark className="w-5 h-5" />
                الفوائد المستنبطة
              </h3>
              <ul className="space-y-3 pr-2">
                {item.fawaid.map((fayda: string, idx: number) => (
                  <li
                    key={idx}
                    className={`flex items-start gap-3 text-base md:text-lg leading-relaxed
                      ${darkMode ? "text-slate-300" : "text-slate-700"}
                    `}
                  >
                    <span
                      className={`mt-2 w-2 h-2 rounded-full shrink-0
                      ${darkMode ? "bg-green-500" : "bg-green-600"}
                    `}
                    />
                    <span>{fayda}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* قسم الشرح */}
            <section>
              <h3
                className={`flex items-center gap-2 text-xl font-bold mb-4 font-amiri
                ${darkMode ? "text-blue-400" : "text-blue-800"}
              `}
              >
                <BookOpen className="w-5 h-5" />
                شرح الشيخ ابن عثيمين
              </h3>
              <div
                className={`prose prose-lg max-w-none text-base md:text-lg leading-loose text-justify
                  ${darkMode ? "text-slate-300" : "text-slate-700"}
                `}
              >
                {item.sharh.split("\n").map((line: string, idx: number) => (
                  <p key={idx} className="mb-4">
                    {line}
                  </p>
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </article>
  );
}