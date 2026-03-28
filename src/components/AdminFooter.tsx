"use client";

export function AdminFooter() {
  return (
    <footer className="py-6 px-8 border-t border-gray-200 dark:border-zinc-800 mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
        <p>© {new Date().getFullYear()} FileMorph Admin Console. All rights reserved.</p>
        <div className="flex items-center gap-6">
            <a href="#" className="hover:text-indigo-600 transition-colors">Documentation</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Support</a>
            <span>v1.0.0</span>
        </div>
      </div>
    </footer>
  );
}
