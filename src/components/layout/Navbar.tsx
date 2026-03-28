"use client";

import { FileCode2, Github, Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { createClient } from "@/utils/supabase/client";

interface CMSPage {
    title: string;
    slug: string;
}

interface SiteSettings {
    site_name: string;
    site_logo: string | null;
}

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const { theme, setTheme, resolvedTheme } = useTheme();
    const [mounted, setMounted] = useState(false);
    const [navPages, setNavPages] = useState<CMSPage[]>([]);
    const [settings, setSettings] = useState<SiteSettings | null>(null);
    const supabase = createClient();

    // Ensure component is mounted to avoid hydration mismatch
    useEffect(() => {
        setMounted(true);
        
        async function fetchData() {
            // Fetch CMS Pages
            const { data: pages } = await supabase
                .from("cms_pages")
                .select("title, slug")
                .eq("status", "Published")
                .limit(5);
            
            if (pages) setNavPages(pages);

            // Fetch Settings
            const { data: siteSettings } = await supabase
                .from("site_settings")
                .select("site_name, site_logo")
                .eq("id", 1)
                .single();
            
            if (siteSettings) setSettings(siteSettings);
        }
        
        fetchData();
    }, [supabase]);

    const toggleTheme = () => {
        setTheme(resolvedTheme === "dark" ? "light" : "dark");
    };

    const siteName = settings?.site_name || "FileMorph";

    return (
        <nav className="glass sticky top-0 z-50 w-full border-b border-border shadow-sm">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-2">
                    <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-90 w-full justify-center md:justify-start">
                        {settings?.site_logo ? (
                            <img src={settings.site_logo} alt={siteName} className="h-8 md:h-9 w-auto" />
                        ) : (
                            <div className="glow-primary flex h-10 w-10 md:h-11 md:w-11 items-center justify-center rounded-2xl bg-primary-600 text-white shadow-xl shadow-primary-500/30 transition-transform hover:scale-105 active:scale-95">
                                <FileCode2 className="h-5 w-5 md:h-6 md:w-6" />
                            </div>
                        )}
                        <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-lg md:text-xl font-bold tracking-tight text-transparent sm:text-2xl">
                            {siteName}
                        </span>
                    </Link>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden md:flex md:items-center md:gap-8">
                    <Link href="/pricing" className="text-sm font-medium text-secondary-600 transition-colors hover:text-primary-600 dark:text-secondary-400 dark:hover:text-primary-400">
                        Pricing
                    </Link>
                    
                    {navPages.map((page) => (
                        <Link 
                            key={page.slug} 
                            href={page.slug} 
                            className="text-sm font-medium text-secondary-600 transition-colors hover:text-primary-600 dark:text-secondary-400 dark:hover:text-primary-400"
                        >
                            {page.title}
                        </Link>
                    ))}
                    
                    <div className="h-4 w-px bg-secondary-200 dark:bg-secondary-800" />
                    
                    {/* Theme Toggle Desktop */}
                    <button
                        onClick={toggleTheme}
                        className="glass flex h-10 w-10 items-center justify-center rounded-xl border-border text-secondary-600 shadow-sm transition-all hover:bg-white/50 hover:text-primary-600 dark:text-secondary-400 dark:hover:bg-white/5 dark:hover:text-primary-400"
                        aria-label="Toggle theme"
                    >
                        {mounted && (resolvedTheme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />)}
                        {!mounted && <div className="h-5 w-5" />}
                    </button>
                </div>

                {/* Mobile controls */}
                <div className="flex items-center gap-2 md:hidden">
                    {/* Theme Toggle Mobile */}
                    <button
                        onClick={toggleTheme}
                        className="flex h-10 w-10 items-center justify-center rounded-lg text-secondary-600 hover:bg-secondary-100 dark:text-secondary-400 dark:hover:bg-secondary-800"
                        aria-label="Toggle theme"
                    >
                        {mounted && (resolvedTheme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />)}
                        {!mounted && <div className="h-5 w-5" />}
                    </button>
                    
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="inline-flex items-center justify-center rounded-lg p-2 text-secondary-600 hover:bg-secondary-100 dark:text-secondary-400 dark:hover:bg-secondary-800"
                    >
                        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation - Only for secondary links not in BottomNav */}
            {isOpen && (
                <div className="border-t border-secondary-200 bg-background px-4 py-4 dark:border-secondary-800 md:hidden absolute left-0 right-0 top-16 shadow-2xl animate-in slide-in-from-top duration-300">
                    <div className="flex flex-col gap-4">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-secondary-400 px-2">More Links</p>
                        {navPages.map((page) => (
                            <Link 
                                key={page.slug} 
                                href={page.slug} 
                                onClick={() => setIsOpen(false)}
                                className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-secondary-50 dark:bg-secondary-900/50 text-base font-medium text-secondary-700 dark:text-secondary-300 transition-all hover:bg-primary-50 hover:text-primary-600"
                            >
                                <span className="h-1.5 w-1.5 rounded-full bg-primary-500" />
                                {page.title}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
}
