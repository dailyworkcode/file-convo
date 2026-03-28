"use client";

import Link from "next/link";
import {
  FileText,
  CreditCard,
  LayoutDashboard,
  Settings,
  LogOut,
  Mail,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";

interface AdminSidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function AdminSidebar({ isOpen, onClose }: AdminSidebarProps) {
  const router = useRouter();
  const supabase = createClient();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/admin/login");
    if (onClose) onClose();
  };

  const sidebarContent = (
    <>
      <div className="h-16 flex items-center justify-between px-6 border-b border-gray-200 dark:border-zinc-800">
        <Link href="/admin" className="flex items-center gap-2 font-bold text-xl text-indigo-600 dark:text-indigo-400">
          <LayoutDashboard className="h-6 w-6" />
          <span>Admin Panel</span>
        </Link>
        <button 
          onClick={onClose}
          className="p-2 -mr-2 text-gray-500 hover:text-indigo-600 md:hidden transition-colors"
          aria-label="Close Menu"
        >
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 py-6 px-4 space-y-1">
        <Link
          href="/admin"
          onClick={onClose}
          className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-zinc-800/50 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
        >
          <LayoutDashboard className="h-5 w-5" />
          Dashboard
        </Link>
        <Link
          href="/admin/cms"
          onClick={onClose}
          className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-zinc-800/50 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
        >
          <FileText className="h-5 w-5" />
          CMS Content
        </Link>
        <Link
          href="/admin/plans"
          onClick={onClose}
          className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-zinc-800/50 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
        >
          <CreditCard className="h-5 w-5" />
          Subscription Plans
        </Link>
        <Link
          href="/admin/inbox"
          onClick={onClose}
          className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-zinc-800/50 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
        >
          <Mail className="h-5 w-5" />
          Inbox
        </Link>
      </div>

      <div className="p-4 border-t border-gray-200 dark:border-zinc-800">
        <Link
          href="/admin/settings"
          onClick={onClose}
          className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-zinc-800/50 transition-colors"
        >
          <Settings className="h-5 w-5" />
          Settings
        </Link>
        <button 
          onClick={handleSignOut}
          className="flex w-full items-center gap-3 px-3 py-2 mt-1 rounded-md text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
        >
          <LogOut className="h-5 w-5" />
          Sign Out
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="w-64 flex-shrink-0 border-r border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-y-auto hidden md:flex flex-col h-full">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 left-0 w-72 max-w-[85vw] z-50 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xl shadow-2xl flex flex-col md:hidden border-r border-white/20 dark:border-zinc-800/50"
          >
            {sidebarContent}
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
