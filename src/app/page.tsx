"use client";
import { useState, useEffect } from "react";
import { Abnothemen } from "../../lib/data";
import Header from "../../components/Header";
import Sidebar from "../../components/Sidebar";
import HeroSection from "../../components/HeroSection";
import VideoPlayer from "../../components/VideoPlayer";
import ContentCard from "../../components/ContentCard";

const bookContent = Abnothemen;

export default function SharhAlArbaeen() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeSection, setActiveSection] = useState("intro");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setActiveSection("intro");
  };

  const scrollToSection = (id: any) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });

      setActiveSection(id);
      setIsSidebarOpen(false);
    }
  };

  return (
    <div
      dir="rtl"
      className={`min-h-screen transition-colors duration-300 font-sans selection:bg-amber-200 selection:text-amber-900 ${
        darkMode ? "bg-slate-900 text-slate-100" : "bg-[#fcfbf9] text-slate-800"
      }`}
    >
      <Header
        darkMode={darkMode}
        toggleDarkMode={() => setDarkMode(!darkMode)}
        isSidebarOpen={isSidebarOpen}
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        onScrollToTop={scrollToTop}
      />

      <div className="container mx-auto px-4 py-8 flex gap-8 items-start relative">
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          darkMode={darkMode}
          items={bookContent}
          activeSection={activeSection}
          onNavigate={scrollToSection}
        />

        <main className="flex-1 min-w-0 pb-20 lg:p-12">
          <div className="space-y-12">
            <HeroSection darkMode={darkMode} />
            
            <VideoPlayer darkMode={darkMode} videoId="LS3DsGsNQ-Q" />

            {bookContent.map((item, index) => (
              <ContentCard
                key={item.id}
                item={item}
                index={index}
                darkMode={darkMode}
              />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}