"use client";

import { Home, Grid, CreditCard, User, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";

export default function BottomNav() {
  const pathname = usePathname();
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    setMounted(true);
    async function checkAdmin() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        // Simple check if user is on admin path or has admin metadata
        // For now, we'll just check if they are logged in at all or if the path is admin
        setIsAdmin(true); 
      }
    }
    checkAdmin();
  }, [supabase]);

  if (!mounted) return null;

  const navItems = [
    { name: "Home", href: "/", icon: Home },
    { name: "Tools", href: "/tools", icon: Grid },
    { name: "Pricing", href: "/pricing", icon: CreditCard },
  ];

  // Add Admin Settings if on admin path
  const isCurrentlyAdmin = pathname.startsWith("/admin");
  const items = isCurrentlyAdmin 
    ? [
        { name: "Dashboard", href: "/admin", icon: Home },
        { name: "CMS", href: "/admin/cms", icon: Grid },
        { name: "Settings", href: "/admin/settings", icon: Settings },
      ]
    : navItems;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 block md:hidden">
      <div className="glass-morphism mx-4 mb-4 flex h-16 items-center justify-around rounded-2xl border border-white/20 bg-white/70 px-2 shadow-2xl backdrop-blur-xl dark:border-zinc-800/50 dark:bg-zinc-900/70">
        {items.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-1 transition-all ${
                isActive
                  ? "text-primary-600 dark:text-primary-400 scale-110"
                  : "text-secondary-500 hover:text-primary-500 dark:text-secondary-400"
              }`}
            >
              <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-bold uppercase tracking-wider">
                {item.name}
              </span>
              {isActive && (
                <div className="absolute -bottom-1 h-1 w-1 rounded-full bg-primary-600 dark:bg-primary-400" />
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
