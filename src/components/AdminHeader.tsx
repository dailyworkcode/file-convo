"use client";

import { Bell, Moon, Search, Sun, Menu } from "lucide-react";
import { useTheme } from "next-themes";
import { usePathname } from "next/navigation";

interface AdminHeaderProps {
  onMenuClick?: () => void;
}

export function AdminHeader({ onMenuClick }: AdminHeaderProps) {
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();

  // Simple breadcrumb logic
  const segments = pathname.split("/").filter(Boolean);
  const pageTitle = segments[segments.length - 1]?.replace(/-/g, " ") || "Dashboard";

  return (
    <header className="h-16 border-b border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 md:px-8 flex items-center justify-between sticky top-0 z-30 shadow-sm shadow-black/5">
      <div className="flex items-center gap-2 md:gap-4">
        {/* Mobile Menu Button */}
        <button
          onClick={onMenuClick}
          className="p-2 -ml-2 text-gray-500 hover:text-indigo-600 md:hidden transition-colors"
          aria-label="Toggle Menu"
        >
          <Menu size={20} />
        </button>

        <h2 className="text-sm font-semibold capitalize text-gray-900 dark:text-gray-100 hidden sm:block">
          <span className="text-gray-400 font-normal hidden md:inline">Admin / </span> {pageTitle}
        </h2>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        {/* Search Placeholder */}
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="pl-10 pr-4 py-1.5 text-xs bg-gray-50 dark:bg-zinc-800 border border-transparent focus:border-indigo-500 rounded-full transition-all w-32 lg:w-48 focus:lg:w-64 outline-none"
          />
        </div>

        {/* Theme Toggle */}
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="p-2 text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Notifications */}
        <button className="p-2 text-gray-500 hover:text-indigo-600 transition-colors relative">
          <Bell size={18} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-zinc-900"></span>
        </button>

        <div className="h-6 w-px bg-gray-200 dark:bg-zinc-800 mx-1 md:mx-2" />

        {/* User Profile */}
        <div className="flex items-center gap-2 md:gap-3 pl-1 md:pl-2">
            <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-gray-900 dark:text-gray-100">Admin User</p>
                <p className="text-[10px] text-gray-500">Super Admin</p>
            </div>
            <div className="h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-bold ring-2 ring-indigo-500/20">
                AD
            </div>
        </div>
      </div>
    </header>
  );
}
