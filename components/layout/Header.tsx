"use client"; 

import { useTheme } from "@/context/contextTheme";
import { Sun, Moon } from "lucide-react";

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="p-4 flex justify-between items-center bg-(--header-bg) transition-colors">
      <h1 className="font-bold">LMS Project</h1>
      <button 
        onClick={toggleTheme}
        className="p-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10"
      >
        {theme === "light" ? <Moon size={24} /> : <Sun size={24} />}
      </button>
    </header>
  );
}